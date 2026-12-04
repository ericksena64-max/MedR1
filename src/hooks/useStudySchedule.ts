import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  Flashcard,
  GrandeAreaId,
  MedicalQuestion,
  UserAnswerRecord,
} from '../types/medical';
import type {
  ScheduleConfigSyncPayload,
  SyncPullResponse,
  TheoryCompletionSyncPayload,
} from '../types/sync';
import {
  ScheduleStorageFacade,
  createDefaultAnnualScheduleState,
  sanitizeScheduleConfigV2,
  toScheduleConfigSyncPayload,
  toTheoryCompletionSyncPayloads,
  type AnnualSchedulePersistedState,
  type DateHoursOverride,
  type ScheduleConfigV2,
  type TheoryCompletion,
  type TheorySelfRating,
} from '../lib/annualStudyPlan';
import {
  WEEKLY_SCHEDULE_UPDATED_EVENT,
  buildWeeklyScheduleV2,
  type WeeklyScheduleResultV2,
} from '../lib/weeklySchedule';
import {
  computeScheduleHealthMetrics,
  type ScheduleHealthMetrics,
} from '../lib/scheduleMetrics';
import { enqueueOutboxEvents, generateClientUuid } from '../lib/syncOutbox';

export interface UseStudyScheduleInput {
  answers: readonly UserAnswerRecord[];
  flashcards: readonly Flashcard[];
  questions: readonly MedicalQuestion[];
  weekOffset?: number;
}

export interface UseStudyScheduleReturn {
  planHydrated: boolean;
  config: ScheduleConfigV2;
  theoryCompletions: Record<string, TheoryCompletion>;
  scheduleV2: WeeklyScheduleResultV2;
  healthMetrics: ScheduleHealthMetrics;
  updateScheduleConfigV2: (
    updater: (prev: ScheduleConfigV2) => ScheduleConfigV2
  ) => void;
  setScheduleDateOverride: (
    dateKey: string,
    hours: number,
    reason?: DateHoursOverride['reason']
  ) => void;
  removeScheduleDateOverride: (dateKey: string) => void;
  recordTheoryCompletion: (input: {
    subtemaSlug: string;
    temaSlug: string;
    grandeAreaId: GrandeAreaId;
    rating: TheorySelfRating;
  }) => void;
  applyRemoteScheduleSnapshot: (
    snapshot: Pick<SyncPullResponse, 'scheduleConfig' | 'theoryCompletions'>
  ) => Promise<void>;
}

function mergeScheduleConfigLww(
  localCfg: ScheduleConfigV2,
  remoteCfg: ScheduleConfigSyncPayload
): ScheduleConfigV2 {
  const sanitizedRemote = sanitizeScheduleConfigV2(
    remoteCfg as unknown as Partial<ScheduleConfigV2>
  );
  const localMs = Date.parse(localCfg.clientUpdatedAt);
  const remoteMs = Date.parse(sanitizedRemote.clientUpdatedAt);

  // Merge per-date overrides by each override's updatedAt
  const mergedOverrides: Record<string, DateHoursOverride> = {
    ...localCfg.dateOverrides,
  };
  for (const [k, entry] of Object.entries(sanitizedRemote.dateOverrides)) {
    const prev = mergedOverrides[k];
    const prevMs = prev ? Date.parse(prev.updatedAt) : -Infinity;
    const nextMs = Date.parse(entry.updatedAt);
    if (!prev || (Number.isFinite(nextMs) && nextMs >= (Number.isFinite(prevMs) ? prevMs : -Infinity))) {
      mergedOverrides[k] = entry;
    }
  }

  if (Number.isFinite(remoteMs) && (!Number.isFinite(localMs) || remoteMs >= localMs)) {
    return {
      ...sanitizedRemote,
      dateOverrides: mergedOverrides,
    };
  }
  return {
    ...localCfg,
    dateOverrides: mergedOverrides,
  };
}

function mergeTheoryCompletionsLww(
  localMap: Record<string, TheoryCompletion>,
  remoteList: TheoryCompletionSyncPayload[]
): Record<string, TheoryCompletion> {
  const merged: Record<string, TheoryCompletion> = { ...localMap };
  for (const item of remoteList) {
    const prev = merged[item.subtemaSlug];
    const prevMs = prev ? Date.parse(prev.clientUpdatedAt) : -Infinity;
    const nextMs = Date.parse(item.clientUpdatedAt);
    if (!prev || (Number.isFinite(nextMs) && nextMs >= (Number.isFinite(prevMs) ? prevMs : -Infinity))) {
      merged[item.subtemaSlug] = {
        subtemaSlug: item.subtemaSlug,
        temaSlug: item.temaSlug,
        grandeAreaId: item.grandeAreaId as GrandeAreaId,
        completedAt: item.completedAt,
        rating: item.rating,
        clientUpdatedAt: item.clientUpdatedAt,
      };
    }
  }
  return merged;
}

export function useStudySchedule(
  input: UseStudyScheduleInput
): UseStudyScheduleReturn {
  const { answers, flashcards, questions, weekOffset = 0 } = input;

  const [planHydrated, setPlanHydrated] = useState(false);
  const [persistedState, setPersistedState] = useState<AnnualSchedulePersistedState>(() => {
    const bootCfg = ScheduleStorageFacade.readBootCache();
    const base = createDefaultAnnualScheduleState();
    return bootCfg ? { ...base, config: bootCfg } : base;
  });

  const stateRef = useRef(persistedState);
  stateRef.current = persistedState;

  // Hydrate from IndexedDB first (gate: planHydrated) before any migration/enqueue
  useEffect(() => {
    let active = true;
    const hydrate = async () => {
      const { state, migratedFromV1 } = await ScheduleStorageFacade.loadState();
      if (!active) return;
      stateRef.current = state;
      setPersistedState(state);
      setPlanHydrated(true);

      // Enqueue SCHEDULE_CONFIG_UPSERT ONLY when real v1 data was migrated (with epoch 0)
      if (migratedFromV1) {
        void enqueueOutboxEvents([
          {
            eventId: generateClientUuid(),
            type: 'SCHEDULE_CONFIG_UPSERT',
            payload: toScheduleConfigSyncPayload(state.config),
          },
        ]);
      }
    };
    void hydrate();

    const onExternalUpdate = () => {
      void ScheduleStorageFacade.loadState().then(({ state }) => {
        if (!active) return;
        stateRef.current = state;
        setPersistedState(state);
      });
    };
    window.addEventListener(WEEKLY_SCHEDULE_UPDATED_EVENT, onExternalUpdate);
    return () => {
      active = false;
      window.removeEventListener(WEEKLY_SCHEDULE_UPDATED_EVENT, onExternalUpdate);
    };
  }, []);

  const commitState = useCallback(
    (
      nextState: AnnualSchedulePersistedState,
      outboxEvent?:
        | { type: 'SCHEDULE_CONFIG_UPSERT' }
        | { type: 'SCHEDULE_STATE_UPSERT'; completion: TheoryCompletion }
    ) => {
      stateRef.current = nextState;
      setPersistedState(nextState);
      void ScheduleStorageFacade.saveState(nextState).then(() => {
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new Event(WEEKLY_SCHEDULE_UPDATED_EVENT));
        }
      });

      if (outboxEvent?.type === 'SCHEDULE_CONFIG_UPSERT') {
        void enqueueOutboxEvents([
          {
            eventId: generateClientUuid(),
            type: 'SCHEDULE_CONFIG_UPSERT',
            payload: toScheduleConfigSyncPayload(nextState.config),
          },
        ]);
      } else if (outboxEvent?.type === 'SCHEDULE_STATE_UPSERT') {
        void enqueueOutboxEvents([
          {
            eventId: generateClientUuid(),
            type: 'SCHEDULE_STATE_UPSERT',
            payload: {
              theoryCompletions: toTheoryCompletionSyncPayloads({
                [outboxEvent.completion.subtemaSlug]: outboxEvent.completion,
              }),
            },
          },
        ]);
      }
    },
    []
  );

  const updateScheduleConfigV2 = useCallback(
    (updater: (prev: ScheduleConfigV2) => ScheduleConfigV2) => {
      if (!planHydrated) return;
      const nowIso = new Date().toISOString();
      const prev = stateRef.current;
      const updatedConfig = sanitizeScheduleConfigV2({
        ...updater(prev.config),
        schemaVersion: 2,
        isConfigured: true,
        clientUpdatedAt: nowIso,
      });
      commitState(
        { ...prev, config: updatedConfig },
        { type: 'SCHEDULE_CONFIG_UPSERT' }
      );
    },
    [commitState, planHydrated]
  );

  const setScheduleDateOverride = useCallback(
    (dateKey: string, hours: number, reason: DateHoursOverride['reason'] = 'manual') => {
      const nowIso = new Date().toISOString();
      const clamped = Math.max(0, Math.min(12, Math.round(hours * 2) / 2));
      updateScheduleConfigV2((prev) => ({
        ...prev,
        dateOverrides: {
          ...prev.dateOverrides,
          [dateKey]: {
            dateKey,
            hours: clamped,
            reason,
            deleted: false,
            updatedAt: nowIso,
          },
        },
      }));
    },
    [updateScheduleConfigV2]
  );

  const removeScheduleDateOverride = useCallback(
    (dateKey: string) => {
      const nowIso = new Date().toISOString();
      updateScheduleConfigV2((prev) => {
        const existing = prev.dateOverrides[dateKey];
        if (!existing) return prev;
        return {
          ...prev,
          dateOverrides: {
            ...prev.dateOverrides,
            [dateKey]: {
              ...existing,
              deleted: true,
              updatedAt: nowIso,
            },
          },
        };
      });
    },
    [updateScheduleConfigV2]
  );

  const recordTheoryCompletion = useCallback(
    (payload: {
      subtemaSlug: string;
      temaSlug: string;
      grandeAreaId: GrandeAreaId;
      rating: TheorySelfRating;
    }) => {
      if (!planHydrated) return;
      const nowIso = new Date().toISOString();
      const completion: TheoryCompletion = {
        subtemaSlug: payload.subtemaSlug,
        temaSlug: payload.temaSlug,
        grandeAreaId: payload.grandeAreaId,
        completedAt: nowIso,
        rating: payload.rating,
        clientUpdatedAt: nowIso,
      };
      const prev = stateRef.current;
      commitState(
        {
          ...prev,
          theoryCompletions: {
            ...prev.theoryCompletions,
            [completion.subtemaSlug]: completion,
          },
        },
        { type: 'SCHEDULE_STATE_UPSERT', completion }
      );
    },
    [commitState, planHydrated]
  );

  const applyRemoteScheduleSnapshot = useCallback(
    async (
      snapshot: Pick<SyncPullResponse, 'scheduleConfig' | 'theoryCompletions'>
    ) => {
      const { state: current } = await ScheduleStorageFacade.loadState();
      const nextConfig = snapshot.scheduleConfig
        ? mergeScheduleConfigLww(current.config, snapshot.scheduleConfig)
        : current.config;
      const nextCompletions = Array.isArray(snapshot.theoryCompletions)
        ? mergeTheoryCompletionsLww(current.theoryCompletions, snapshot.theoryCompletions)
        : current.theoryCompletions;
      const merged: AnnualSchedulePersistedState = {
        schemaVersion: 2,
        config: nextConfig,
        theoryCompletions: nextCompletions,
      };
      await ScheduleStorageFacade.saveState(merged);
      stateRef.current = merged;
      setPersistedState(merged);
    },
    []
  );

  const scheduleV2 = useMemo(
    () =>
      buildWeeklyScheduleV2({
        config: persistedState.config,
        theoryCompletions: persistedState.theoryCompletions,
        answers,
        flashcards,
        questions,
        weekOffset,
      }),
    [persistedState.config, persistedState.theoryCompletions, answers, flashcards, questions, weekOffset]
  );

  const healthMetrics = useMemo(
    () =>
      computeScheduleHealthMetrics({
        config: persistedState.config,
        projection: scheduleV2.macroPlan,
        theoryCompletions: persistedState.theoryCompletions,
        answers,
        flashcards,
        questions,
      }),
    [persistedState.config, scheduleV2.macroPlan, persistedState.theoryCompletions, answers, flashcards, questions]
  );

  return {
    planHydrated,
    config: persistedState.config,
    theoryCompletions: persistedState.theoryCompletions,
    scheduleV2,
    healthMetrics,
    updateScheduleConfigV2,
    setScheduleDateOverride,
    removeScheduleDateOverride,
    recordTheoryCompletion,
    applyRemoteScheduleSnapshot,
  };
}
