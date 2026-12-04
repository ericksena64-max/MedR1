/**
 * Camada 1 — Macro-Plano Anual Persistido & Projeção em Memória (MedR1 v2).
 *
 * Persiste apenas dois fatos autorados pelo aluno:
 *   1. `ScheduleConfigV2` (grade hoursByWeekday, exceções dateOverrides, targetExams, examDates)
 *   2. `TheoryCompletion` (marcação manual de teoria concluída + autoavaliação por subtemaSlug)
 *
 * Projeções derivadas (poda por domínio nos 44 temas, compressão reversível,
 * fila de revisões diluída em 7–10 dias e trilha dos 262 subtemas) são recalculadas
 * de forma pura e determinística em memória a partir de `answers` e `flashcards`.
 */
import taxonomyJson from '../data/taxonomy/medr1_taxonomy_v1.json';
import type {
  Flashcard,
  GrandeAreaId,
  MedicalQuestion,
  UserAnswerRecord,
} from '../types/medical';
import type {
  ScheduleConfigSyncPayload,
  TheoryCompletionSyncPayload,
} from '../types/sync';
import {
  TARGET_EXAM_BOARDS,
  buildBankIncidenceByBoard,
  resolveTopicIncidenceFromBank,
  type BankBoardIncidenceProfile,
  type TargetExamBoard,
} from './examWeights';
import {
  computeExamCalendarSummary,
  computeUrgencyAdjustedExamWeights,
  normalizeLocalMidnight,
  parseIsoDateLocal,
  resolveExamWeekTaperMultiplier,
  type ExamCalendarSummary,
  type ExamDateMap,
  type StudyPhaseMeta,
} from './examCalendar';
import { idbGet, idbSet } from './indexedDbKv';

export type WeekdayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type StudyPaceMode = 'prova' | 'estudo';
export type TargetExamPreset = TargetExamBoard;
export type TheorySelfRating = 'facil' | 'medio' | 'dificil';
export type WeekdayHoursMap = Record<WeekdayIndex, number>;

export interface DateHoursOverride {
  dateKey: string; // YYYY-MM-DD local
  hours: number; // 0 = plantão/indisponível; >0 = dia livre/extra
  reason?: 'plantao' | 'folga' | 'viagem' | 'manual';
  deleted?: boolean;
  updatedAt: string; // ISO timestamp
}

export interface ScheduleConfigV2 {
  schemaVersion: 2;
  activationDate: string; // YYYY-MM-DD local
  hoursByWeekday: WeekdayHoursMap;
  dateOverrides: Record<string, DateHoursOverride>;
  paceMode: StudyPaceMode;
  targetExams: TargetExamPreset[];
  examDates: ExamDateMap;
  simuladoWeekday: WeekdayIndex | null;
  isConfigured: boolean;
  clientUpdatedAt: string;
}

export interface TheoryCompletion {
  subtemaSlug: string;
  temaSlug: string;
  grandeAreaId: GrandeAreaId;
  completedAt: string; // ISO timestamp
  rating: TheorySelfRating;
  clientUpdatedAt: string; // ISO timestamp
}

export interface AnnualSchedulePersistedState {
  schemaVersion: 2;
  config: ScheduleConfigV2;
  theoryCompletions: Record<string, TheoryCompletion>;
}

export interface LegacyWeeklyScheduleConfigV1 {
  activeDays: WeekdayIndex[];
  hoursPerDay: number;
  paceMode: StudyPaceMode;
  targetExam?: TargetExamPreset;
  targetExams?: TargetExamPreset[];
  examDates?: ExamDateMap;
  simuladoWeekday?: WeekdayIndex | null;
}

export interface MigrateV1ToV2Result {
  state: AnnualSchedulePersistedState;
  migratedFromV1: boolean;
}

export interface DayBudgetResult {
  dateKey: string;
  weekday: WeekdayIndex;
  baseHours: number;
  effectiveHours: number;
  dailyMinutes: number;
  reviewBudgetMinutes: number;
  newStudyBudgetMinutes: number;
  phase: StudyPhaseMeta;
  taperMultiplier: number;
  isExamDay: boolean;
  isExamEve: boolean;
  isOverridden: boolean;
  overrideReason?: DateHoursOverride['reason'];
}

export interface TemaGraduationResult {
  temaSlug: string;
  temaLabel: string;
  grandeAreaId: GrandeAreaId;
  answeredCount: number;
  accuracyPct: number;
  matureCardCount: number;
  medianStabilityDays: number | null;
  isGraduated: boolean;
  usedNoCardFallback: boolean;
  regressedFromMastery: boolean;
  longCycleDays: 45 | 60;
}

export interface SubtemaTrackItem {
  subtemaSlug: string;
  subtemaLabel: string;
  temaSlug: string;
  temaLabel: string;
  grandeAreaId: GrandeAreaId;
  pesoBanca: number;
  inPareto80: boolean;
  theoryCompleted: boolean;
  theoryRating: TheorySelfRating | null;
  theoryCompletedAt: string | null;
  compressedOut: boolean;
  nextReviewDate: string | null;
  isReviewDue: boolean;
}

export interface DilutedReviewItem {
  temaSlug: string;
  temaLabel: string;
  subtemaSlug?: string;
  subtemaLabel?: string;
  grandeAreaId: GrandeAreaId;
  pesoBanca: number;
  accuracyPct: number;
  priorityScore: number;
  dueDateKey: string;
  assignedDateKey: string;
  overdueDays: number;
}

export interface AnnualMacroPlanProjection {
  todayKey: string;
  horizonEndKey: string;
  horizonDays: number;
  remainingNetNewHours: number;
  requiredNewHours: number;
  dilutionWindowDays: 7 | 10;
  graduatedTemaSlugs: ReadonlySet<string>;
  compressedTemaSlugs: ReadonlySet<string>;
  temaGraduations: Record<string, TemaGraduationResult>;
  paretoTemaSlugs: ReadonlySet<string>;
  subtemaTrack: SubtemaTrackItem[];
  dilutedReviews: DilutedReviewItem[];
  overflowReviewCount: number;
}

export const LEGACY_WEEKLY_SCHEDULE_V1_KEY = 'medr1_weekly_schedule_v1';
export const WEEKLY_SCHEDULE_V2_STORAGE_KEY = 'medr1_weekly_schedule_v2';
export const ANNUAL_SCHEDULE_IDB_KEY = 'medr1_annual_schedule_v2';
export const MIGRATION_EPOCH_ISO = '1970-01-01T00:00:00.000Z';

export const THEORY_INITIAL_INTERVAL_DAYS: Record<TheorySelfRating, number> = {
  facil: 7,
  medio: 4,
  dificil: 2,
};

export const SUBTEMA_HOURS_COST: Record<StudyPaceMode, number> = {
  estudo: 0.75,
  prova: 0.6,
};

export const DEFAULT_HOURS_BY_WEEKDAY: WeekdayHoursMap = {
  0: 0,
  1: 3,
  2: 3,
  3: 3,
  4: 3,
  5: 3,
  6: 3,
};

interface RawSubtema {
  slug: string;
  label: string;
}
interface RawTema {
  slug: string;
  label: string;
  subtemas: RawSubtema[];
}
interface RawArea {
  slug: string;
  label: string;
  temas: RawTema[];
}

export interface CanonicalTemaMeta {
  temaSlug: string;
  temaLabel: string;
  grandeAreaId: GrandeAreaId;
  subtemas: Array<{ subtemaSlug: string; subtemaLabel: string }>;
}

const AREA_SLUG_TO_GRANDE_AREA_ID: Record<string, GrandeAreaId> = {
  cm: 'clinica_medica',
  cg: 'cirurgia_geral',
  go: 'ginecologia_obstetricia',
  ped: 'pediatria',
  mp: 'medicina_preventiva',
};

const CANONICAL_TEMAS_CACHE: CanonicalTemaMeta[] = (() => {
  const areas = (taxonomyJson as { grandeAreas: RawArea[] }).grandeAreas;
  const list: CanonicalTemaMeta[] = [];
  for (const area of areas) {
    const grandeAreaId = AREA_SLUG_TO_GRANDE_AREA_ID[area.slug] ?? 'clinica_medica';
    for (const tema of area.temas) {
      list.push({
        temaSlug: tema.slug,
        temaLabel: tema.label,
        grandeAreaId,
        subtemas: tema.subtemas.map((s) => ({
          subtemaSlug: s.slug,
          subtemaLabel: s.label,
        })),
      });
    }
  }
  return list;
})();

export function getCanonicalTemas(): readonly CanonicalTemaMeta[] {
  return CANONICAL_TEMAS_CACHE;
}

export function toLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysLocalKey(dateKey: string, deltaDays: number): string {
  const base = parseIsoDateLocal(dateKey) ?? normalizeLocalMidnight(new Date());
  const next = new Date(base);
  next.setDate(base.getDate() + deltaDays);
  return toLocalDateKey(next);
}

export function diffDaysLocalKeys(aKey: string, bKey: string): number {
  const a = parseIsoDateLocal(aKey);
  const b = parseIsoDateLocal(bKey);
  if (!a || !b) return 0;
  return Math.round((a.getTime() - b.getTime()) / 86_400_000);
}

function normalizeTopicKey(label: string): string {
  return label
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function clampHours(val: unknown, fallback = 0): number {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(12, Math.round(n * 2) / 2));
}

function sanitizeTargetExams(
  targetExams?: unknown,
  targetExam?: unknown
): TargetExamPreset[] {
  const validSet = new Set<string>(TARGET_EXAM_BOARDS);
  if (Array.isArray(targetExams) && targetExams.length > 0) {
    const deduped: TargetExamPreset[] = [];
    for (const item of targetExams) {
      if (typeof item === 'string' && validSet.has(item) && !deduped.includes(item as TargetExamPreset)) {
        deduped.push(item as TargetExamPreset);
      }
    }
    if (deduped.length > 0) return deduped;
  }
  if (typeof targetExam === 'string' && validSet.has(targetExam)) {
    return [targetExam as TargetExamPreset];
  }
  return ['UEPA'];
}

export function createDefaultScheduleConfigV2(
  referenceDate: Date = new Date()
): ScheduleConfigV2 {
  return {
    schemaVersion: 2,
    activationDate: toLocalDateKey(normalizeLocalMidnight(referenceDate)),
    hoursByWeekday: { ...DEFAULT_HOURS_BY_WEEKDAY },
    dateOverrides: {},
    paceMode: 'estudo',
    targetExams: ['UEPA'],
    examDates: {},
    simuladoWeekday: 6,
    isConfigured: false,
    clientUpdatedAt: MIGRATION_EPOCH_ISO,
  };
}

export function createDefaultAnnualScheduleState(
  referenceDate: Date = new Date()
): AnnualSchedulePersistedState {
  return {
    schemaVersion: 2,
    config: createDefaultScheduleConfigV2(referenceDate),
    theoryCompletions: {},
  };
}

export function sanitizeScheduleConfigV2(
  raw: Partial<ScheduleConfigV2> | null | undefined,
  referenceDate: Date = new Date()
): ScheduleConfigV2 {
  const fallback = createDefaultScheduleConfigV2(referenceDate);
  if (!raw || typeof raw !== 'object') return fallback;

  const hoursByWeekday: WeekdayHoursMap = { ...DEFAULT_HOURS_BY_WEEKDAY };
  if (raw.hoursByWeekday && typeof raw.hoursByWeekday === 'object') {
    for (const day of [0, 1, 2, 3, 4, 5, 6] as WeekdayIndex[]) {
      hoursByWeekday[day] = clampHours(
        (raw.hoursByWeekday as Record<number, unknown>)[day],
        DEFAULT_HOURS_BY_WEEKDAY[day]
      );
    }
  }

  const dateOverrides: Record<string, DateHoursOverride> = {};
  if (raw.dateOverrides && typeof raw.dateOverrides === 'object') {
    for (const [k, v] of Object.entries(raw.dateOverrides)) {
      if (!parseIsoDateLocal(k) || !v || typeof v !== 'object') continue;
      dateOverrides[k] = {
        dateKey: k,
        hours: clampHours(v.hours, 0),
        reason: v.reason,
        deleted: Boolean(v.deleted),
        updatedAt: typeof v.updatedAt === 'string' ? v.updatedAt : MIGRATION_EPOCH_ISO,
      };
    }
  }

  const validExamSet = new Set<string>(TARGET_EXAM_BOARDS);
  const examDates: ExamDateMap = {};
  if (raw.examDates && typeof raw.examDates === 'object') {
    for (const [k, v] of Object.entries(raw.examDates)) {
      if (validExamSet.has(k) && typeof v === 'string' && parseIsoDateLocal(v)) {
        examDates[k as TargetExamPreset] = v.trim();
      }
    }
  }

  let simuladoWeekday: WeekdayIndex | null = 6;
  if (raw.simuladoWeekday === null) {
    simuladoWeekday = null;
  } else if (
    typeof raw.simuladoWeekday === 'number' &&
    Number.isInteger(raw.simuladoWeekday) &&
    raw.simuladoWeekday >= 0 &&
    raw.simuladoWeekday <= 6
  ) {
    simuladoWeekday = raw.simuladoWeekday as WeekdayIndex;
  }

  const clientUpdatedAt =
    typeof raw.clientUpdatedAt === 'string' && raw.clientUpdatedAt.trim()
      ? raw.clientUpdatedAt
      : MIGRATION_EPOCH_ISO;
  const hasUserModifications =
    clientUpdatedAt !== MIGRATION_EPOCH_ISO ||
    Object.keys(examDates).length > 0 ||
    Object.values(dateOverrides).some((o) => !o.deleted);

  return {
    schemaVersion: 2,
    activationDate:
      typeof raw.activationDate === 'string' && parseIsoDateLocal(raw.activationDate)
        ? raw.activationDate.trim()
        : fallback.activationDate,
    hoursByWeekday,
    dateOverrides,
    paceMode: raw.paceMode === 'prova' || raw.paceMode === 'estudo' ? raw.paceMode : 'estudo',
    targetExams: sanitizeTargetExams(raw.targetExams),
    examDates,
    simuladoWeekday,
    isConfigured: typeof raw.isConfigured === 'boolean' ? raw.isConfigured : hasUserModifications,
    clientUpdatedAt,
  };
}

/**
 * Non-destructive migration from `medr1_weekly_schedule_v1` JSON to `v2`.
 * - Never deletes or mutates `medr1_weekly_schedule_v1` (kept intact as read-only backup).
 * - Stamps `clientUpdatedAt = MIGRATION_EPOCH_ISO` (epoch 0) so a migrated device
 *   never overwrites a newer cloud `v2` config via LWW.
 */
export function migrateScheduleV1ToV2(
  v1RawJson: string | null,
  referenceDate: Date = new Date()
): MigrateV1ToV2Result {
  if (!v1RawJson || !v1RawJson.trim()) {
    return {
      state: createDefaultAnnualScheduleState(referenceDate),
      migratedFromV1: false,
    };
  }

  try {
    const parsed = JSON.parse(v1RawJson) as Partial<LegacyWeeklyScheduleConfigV1>;
    if (!parsed || typeof parsed !== 'object') {
      return {
        state: createDefaultAnnualScheduleState(referenceDate),
        migratedFromV1: false,
      };
    }

    const activeDays = Array.isArray(parsed.activeDays)
      ? new Set(
          parsed.activeDays.filter(
            (d): d is WeekdayIndex =>
              typeof d === 'number' && Number.isInteger(d) && d >= 0 && d <= 6
          )
        )
      : new Set<WeekdayIndex>([1, 2, 3, 4, 5, 6]);

    const hoursPerDay = clampHours(parsed.hoursPerDay, 3);
    const hoursByWeekday: WeekdayHoursMap = {
      0: activeDays.has(0) ? hoursPerDay : 0,
      1: activeDays.has(1) ? hoursPerDay : 0,
      2: activeDays.has(2) ? hoursPerDay : 0,
      3: activeDays.has(3) ? hoursPerDay : 0,
      4: activeDays.has(4) ? hoursPerDay : 0,
      5: activeDays.has(5) ? hoursPerDay : 0,
      6: activeDays.has(6) ? hoursPerDay : 0,
    };

    const config = sanitizeScheduleConfigV2(
      {
        schemaVersion: 2,
        activationDate: toLocalDateKey(normalizeLocalMidnight(referenceDate)),
        hoursByWeekday,
        dateOverrides: {},
        paceMode: parsed.paceMode,
        targetExams: sanitizeTargetExams(parsed.targetExams, parsed.targetExam),
        examDates: parsed.examDates,
        simuladoWeekday: parsed.simuladoWeekday ?? 6,
        isConfigured: true,
        clientUpdatedAt: MIGRATION_EPOCH_ISO,
      },
      referenceDate
    );

    return {
      state: {
        schemaVersion: 2,
        config,
        theoryCompletions: {},
      },
      migratedFromV1: true,
    };
  } catch {
    return {
      state: createDefaultAnnualScheduleState(referenceDate),
      migratedFromV1: false,
    };
  }
}

/**
 * Unified local storage facade:
 * - IndexedDB (`idbGet`/`idbSet`) is the sole local source of truth.
 * - `localStorage` (`medr1_weekly_schedule_v2`) is a synchronous boot cache only.
 * - NEVER calls `loadOrMigrateHeavyState` so `medr1_weekly_schedule_v1` is preserved read-only.
 */
export const ScheduleStorageFacade = {
  async loadState(
    referenceDate: Date = new Date()
  ): Promise<{ state: AnnualSchedulePersistedState; migratedFromV1: boolean }> {
    const existing = await idbGet<AnnualSchedulePersistedState>(ANNUAL_SCHEDULE_IDB_KEY);
    if (existing && existing.schemaVersion === 2 && existing.config) {
      const sanitized: AnnualSchedulePersistedState = {
        schemaVersion: 2,
        config: sanitizeScheduleConfigV2(existing.config, referenceDate),
        theoryCompletions:
          existing.theoryCompletions && typeof existing.theoryCompletions === 'object'
            ? existing.theoryCompletions
            : {},
      };
      this.writeBootCache(sanitized.config);
      return { state: sanitized, migratedFromV1: false };
    }

    // Check boot cache v2 before attempting v1 migration
    const bootConfig = this.readBootCache(referenceDate);
    if (bootConfig) {
      const state: AnnualSchedulePersistedState = {
        schemaVersion: 2,
        config: bootConfig,
        theoryCompletions: {},
      };
      await idbSet(ANNUAL_SCHEDULE_IDB_KEY, state);
      return { state, migratedFromV1: false };
    }

    // Read legacy v1 non-destructively (never remove LEGACY_WEEKLY_SCHEDULE_V1_KEY)
    let v1Raw: string | null = null;
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        v1Raw = window.localStorage.getItem(LEGACY_WEEKLY_SCHEDULE_V1_KEY);
      } catch {
        v1Raw = null;
      }
    }

    const migrated = migrateScheduleV1ToV2(v1Raw, referenceDate);
    await idbSet(ANNUAL_SCHEDULE_IDB_KEY, migrated.state);
    this.writeBootCache(migrated.state.config);
    return migrated;
  },

  async saveState(state: AnnualSchedulePersistedState): Promise<void> {
    await idbSet(ANNUAL_SCHEDULE_IDB_KEY, state);
    this.writeBootCache(state.config);
  },

  readBootCache(referenceDate: Date = new Date()): ScheduleConfigV2 | null {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    try {
      const raw = window.localStorage.getItem(WEEKLY_SCHEDULE_V2_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<ScheduleConfigV2>;
      if (!parsed || parsed.schemaVersion !== 2) return null;
      return sanitizeScheduleConfigV2(parsed, referenceDate);
    } catch {
      return null;
    }
  },

  writeBootCache(config: ScheduleConfigV2): void {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      window.localStorage.setItem(WEEKLY_SCHEDULE_V2_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  },
};

export function toScheduleConfigSyncPayload(
  config: ScheduleConfigV2
): ScheduleConfigSyncPayload {
  return {
    schemaVersion: 2,
    activationDate: config.activationDate,
    hoursByWeekday: { ...config.hoursByWeekday },
    dateOverrides: { ...config.dateOverrides },
    paceMode: config.paceMode,
    targetExams: [...config.targetExams],
    examDates: { ...(config.examDates as Record<string, string>) },
    simuladoWeekday: config.simuladoWeekday,
    isConfigured: config.isConfigured,
    clientUpdatedAt: config.clientUpdatedAt,
  };
}

export function toTheoryCompletionSyncPayloads(
  completions: Record<string, TheoryCompletion>
): TheoryCompletionSyncPayload[] {
  return Object.values(completions).map((item) => ({
    subtemaSlug: item.subtemaSlug,
    temaSlug: item.temaSlug,
    grandeAreaId: item.grandeAreaId,
    completedAt: item.completedAt,
    rating: item.rating,
    clientUpdatedAt: item.clientUpdatedAt,
  }));
}

/**
 * Resolves raw scheduled hours for a given local YYYY-MM-DD date, applying
 * non-deleted `dateOverrides` over `hoursByWeekday`.
 */
export function resolveDayHours(dateKey: string, config: ScheduleConfigV2): {
  hours: number;
  isOverridden: boolean;
  reason?: DateHoursOverride['reason'];
} {
  const override = config.dateOverrides[dateKey];
  if (override && !override.deleted) {
    return {
      hours: clampHours(override.hours, 0),
      isOverridden: true,
      reason: override.reason,
    };
  }
  const dt = parseIsoDateLocal(dateKey) ?? normalizeLocalMidnight(new Date());
  const weekday = dt.getDay() as WeekdayIndex;
  return {
    hours: clampHours(config.hoursByWeekday[weekday], 0),
    isOverridden: false,
  };
}

/**
 * Shared pure daily budget calculator used by both `examRoadmap.ts` and `weeklySchedule.ts`.
 */
export function resolveDayBudget(
  dateKey: string,
  config: ScheduleConfigV2,
  calendarSummary?: ExamCalendarSummary
): DayBudgetResult {
  const dt = parseIsoDateLocal(dateKey) ?? normalizeLocalMidnight(new Date());
  const weekday = dt.getDay() as WeekdayIndex;
  const summary =
    calendarSummary ??
    computeExamCalendarSummary(config.targetExams, config.examDates, dt);
  const phase = summary.activePhase;

  const isExamDay = summary.entries.some((e) => !e.isPast && e.daysRemaining === 0);
  const isExamEve = summary.entries.some((e) => !e.isPast && e.daysRemaining === 1);
  const nextDaysRemaining = summary.nextExam ? summary.nextExam.daysRemaining : null;

  const taperMultiplier =
    phase.id === 'semana_prova'
      ? resolveExamWeekTaperMultiplier(nextDaysRemaining)
      : isExamDay || isExamEve
      ? 0
      : phase.loadMultiplier;

  const { hours: baseHours, isOverridden, reason } = resolveDayHours(dateKey, config);
  const effectiveHours = Number((baseHours * taperMultiplier).toFixed(2));
  const dailyMinutes = Math.round(effectiveHours * 60);
  const reviewBudgetMinutes = Math.floor(dailyMinutes * phase.reviewCap);
  const newStudyBudgetMinutes = phase.blockNewContent
    ? 0
    : Math.max(0, dailyMinutes - reviewBudgetMinutes);

  return {
    dateKey,
    weekday,
    baseHours,
    effectiveHours,
    dailyMinutes,
    reviewBudgetMinutes,
    newStudyBudgetMinutes,
    phase,
    taperMultiplier,
    isExamDay,
    isExamEve,
    isOverridden,
    overrideReason: reason,
  };
}

function computeMedian(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

/**
 * Evaluates mastery graduation (pruning) at the 44-tema level:
 * - Primary rule (when >= 1 mature flashcard with `card.reps >= 2` exists for the tema):
 *   `answeredCount >= 10 && accuracyPct >= 85 && median(card.stability) >= 21`
 * - Fallback rule (when `matureCards.length === 0`, avoiding deadlock with newly created `reps < 2` cards):
 *   `answeredCount >= 15 && accuracyPct >= 85 && >= 2 distinct local dates >= 7 days apart`
 * - Automatic regression: if `accuracyPct < 80`, graduation is revoked.
 */
export function evaluateTemaGraduation(
  temaSlug: string,
  temaLabel: string,
  grandeAreaId: GrandeAreaId,
  answers: readonly UserAnswerRecord[],
  flashcards: readonly Flashcard[],
  questionsById: ReadonlyMap<string, MedicalQuestion>,
  isPareto80: boolean
): TemaGraduationResult {
  const normTema = normalizeTopicKey(temaLabel);
  let answeredCount = 0;
  let correctCount = 0;
  const distinctDateKeys = new Set<string>();

  for (const ans of answers) {
    const q = questionsById.get(ans.questionId);
    if (!q) continue;
    const matchesSlug = q.temaSlug === temaSlug;
    const matchesLabel = !q.temaSlug && normalizeTopicKey(q.tema) === normTema;
    if (!matchesSlug && !matchesLabel) continue;

    answeredCount += 1;
    if (ans.isCorrect) correctCount += 1;
    const parsed = new Date(ans.answeredAt);
    if (!Number.isNaN(parsed.getTime())) {
      distinctDateKeys.add(toLocalDateKey(parsed));
    }
  }

  const accuracyPct =
    answeredCount > 0 ? Number(((correctCount / answeredCount) * 100).toFixed(1)) : 50;

  const matureStabilities: number[] = [];
  for (const card of flashcards) {
    if (normalizeTopicKey(card.tema) !== normTema) continue;
    if ((card.reps ?? 0) >= 2 && Number.isFinite(card.stability)) {
      matureStabilities.push(card.stability);
    }
  }

  const medianStabilityDays = computeMedian(matureStabilities);
  const longCycleDays: 45 | 60 = isPareto80 ? 45 : 60;

  let isGraduated = false;
  let usedNoCardFallback = false;

  if (matureStabilities.length > 0) {
    isGraduated =
      answeredCount >= 10 &&
      accuracyPct >= 85 &&
      medianStabilityDays !== null &&
      medianStabilityDays >= 21;
  } else {
    usedNoCardFallback = true;
    const sortedDates = Array.from(distinctDateKeys).sort();
    const spanDays =
      sortedDates.length >= 2
        ? diffDaysLocalKeys(sortedDates[sortedDates.length - 1], sortedDates[0])
        : 0;
    isGraduated =
      answeredCount >= 15 &&
      accuracyPct >= 85 &&
      sortedDates.length >= 2 &&
      spanDays >= 7;
  }

  const regressedFromMastery = answeredCount >= 10 && accuracyPct < 80;
  if (regressedFromMastery) {
    isGraduated = false;
  }

  return {
    temaSlug,
    temaLabel,
    grandeAreaId,
    answeredCount,
    accuracyPct,
    matureCardCount: matureStabilities.length,
    medianStabilityDays:
      medianStabilityDays !== null ? Number(medianStabilityDays.toFixed(1)) : null,
    isGraduated,
    usedNoCardFallback,
    regressedFromMastery,
    longCycleDays,
  };
}

/**
 * Stateless post-theory cadence:
 * 1st interval from theory rating (7/4/2d), then [14d, 30d], or 45/60d if tema is graduated.
 */
export function computeNextReviewDateKey(
  completion: TheoryCompletion | undefined,
  lastTemaAnswerDateKey: string | null,
  temaReviewSessions: number,
  graduatedCycleDays: 45 | 60 | null
): string | null {
  const anchorKey =
    lastTemaAnswerDateKey ??
    (completion ? toLocalDateKey(new Date(completion.completedAt)) : null);
  if (!anchorKey) return null;

  if (graduatedCycleDays !== null) {
    return addDaysLocalKey(anchorKey, graduatedCycleDays);
  }

  const initialInterval = completion
    ? THEORY_INITIAL_INTERVAL_DAYS[completion.rating]
    : 4;
  const ladder = [initialInterval, 14, 30];
  const idx = Math.min(ladder.length - 1, Math.max(0, temaReviewSessions));
  return addDaysLocalKey(anchorKey, ladder[idx]);
}

export interface ProjectAnnualMacroPlanInput {
  config: ScheduleConfigV2;
  theoryCompletions: Record<string, TheoryCompletion>;
  answers: readonly UserAnswerRecord[];
  flashcards: readonly Flashcard[];
  questions: readonly MedicalQuestion[];
  referenceDate?: Date;
}

/**
 * Pure in-memory Macro-Plan projection:
 * - Scores the 44 canonical temas via `examWeights.ts`
 * - Evaluates tema-level mastery graduation
 * - Projects remaining net hours day-by-day until the farthest active exam (or 365d rolling for sem_data)
 * - Compresses lowest-weight non-Pareto temas in memory when net hours are tight
 * - Distributes overdue reviews across a 7–10 day dilution window ordered by `peso_banca × (1 - accuracyPct/100 + 0.15)`
 */
export function projectAnnualMacroPlan(
  input: ProjectAnnualMacroPlanInput
): AnnualMacroPlanProjection {
  const ref = normalizeLocalMidnight(input.referenceDate ?? new Date());
  const todayKey = toLocalDateKey(ref);
  const { config, theoryCompletions, answers, flashcards, questions } = input;

  const questionsById = new Map<string, MedicalQuestion>();
  for (const q of questions) {
    questionsById.set(q.id, q);
  }

  // Build board profiles & urgency weights across targetExams
  const calendarSummary = computeExamCalendarSummary(
    config.targetExams,
    config.examDates,
    ref
  );
  const examWeights = computeUrgencyAdjustedExamWeights(
    config.targetExams,
    config.examDates,
    ref
  );
  const bankProfiles = new Map<TargetExamBoard, BankBoardIncidenceProfile>();
  for (const exam of config.targetExams) {
    bankProfiles.set(exam, buildBankIncidenceByBoard(questions as MedicalQuestion[], exam));
  }

  // Horizon: today -> farthest upcoming exam date (or 365 days rolling for sem_data)
  const upcomingEntries = calendarSummary.entries.filter((e) => !e.isPast);
  const hasExamHorizon = upcomingEntries.length > 0;
  const horizonDays = hasExamHorizon
    ? Math.max(1, Math.max(...upcomingEntries.map((e) => e.daysRemaining)))
    : 365;
  const horizonEndKey = addDaysLocalKey(todayKey, horizonDays);

  // Sum net new-study hours across horizon
  let remainingNetNewHours = 0;
  for (let offset = 0; offset < horizonDays; offset += 1) {
    const dKey = addDaysLocalKey(todayKey, offset);
    const budget = resolveDayBudget(dKey, config);
    remainingNetNewHours += budget.newStudyBudgetMinutes / 60;
  }
  remainingNetNewHours = Number(remainingNetNewHours.toFixed(1));

  // Track last answer date & distinct study days per tema
  const lastAnswerDateByTema = new Map<string, string>();
  const studyDatesByTema = new Map<string, Set<string>>();
  for (const ans of answers) {
    const q = questionsById.get(ans.questionId);
    if (!q || !q.temaSlug) continue;
    const dt = new Date(ans.answeredAt);
    if (Number.isNaN(dt.getTime())) continue;
    const dKey = toLocalDateKey(dt);
    const prev = lastAnswerDateByTema.get(q.temaSlug);
    if (!prev || dKey > prev) lastAnswerDateByTema.set(q.temaSlug, dKey);
    let set = studyDatesByTema.get(q.temaSlug);
    if (!set) {
      set = new Set<string>();
      studyDatesByTema.set(q.temaSlug, set);
    }
    set.add(dKey);
  }

  // Score and evaluate graduation for all 44 canonical temas
  const canonicalTemas = getCanonicalTemas();
  const temaMetaScored = canonicalTemas.map((tema) => {
    let weightedIncidence = 0;
    let inPareto80 = false;
    for (const exam of config.targetExams) {
      const profile = bankProfiles.get(exam);
      if (!profile) continue;
      const resolved = resolveTopicIncidenceFromBank(
        tema.temaLabel,
        tema.grandeAreaId,
        profile
      );
      weightedIncidence += (examWeights[exam] ?? 0) * resolved.incidence;
      if (resolved.inPareto80) inPareto80 = true;
    }
    const graduation = evaluateTemaGraduation(
      tema.temaSlug,
      tema.temaLabel,
      tema.grandeAreaId,
      answers,
      flashcards,
      questionsById,
      inPareto80
    );
    return {
      tema,
      pesoBanca: Math.max(0.001, Number(weightedIncidence.toFixed(4))),
      inPareto80,
      graduation,
    };
  });

  // Sort temas by Pareto core first, then pesoBanca descending
  temaMetaScored.sort((a, b) => {
    if (a.inPareto80 !== b.inPareto80) return a.inPareto80 ? -1 : 1;
    if (b.pesoBanca !== a.pesoBanca) return b.pesoBanca - a.pesoBanca;
    return a.tema.temaSlug.localeCompare(b.tema.temaSlug);
  });

  const paretoTemaSlugs = new Set<string>();
  const graduatedTemaSlugs = new Set<string>();
  const temaGraduations: Record<string, TemaGraduationResult> = {};

  for (const entry of temaMetaScored) {
    if (entry.inPareto80) paretoTemaSlugs.add(entry.tema.temaSlug);
    if (entry.graduation.isGraduated) graduatedTemaSlugs.add(entry.tema.temaSlug);
    temaGraduations[entry.tema.temaSlug] = entry.graduation;
  }

  // Compute reversible bottom-up compression (only when an exam date exists)
  const costPerSubtema = SUBTEMA_HOURS_COST[config.paceMode];
  const unstudiedCountByTema = new Map<string, number>();
  let totalUnstudiedSubtemas = 0;
  for (const entry of temaMetaScored) {
    let unstudied = 0;
    for (const sub of entry.tema.subtemas) {
      if (!theoryCompletions[sub.subtemaSlug]) {
        unstudied += 1;
      }
    }
    unstudiedCountByTema.set(entry.tema.temaSlug, unstudied);
    totalUnstudiedSubtemas += unstudied;
  }

  const requiredNewHours = Number((totalUnstudiedSubtemas * costPerSubtema).toFixed(1));
  const compressedTemaSlugs = new Set<string>();

  if (hasExamHorizon && requiredNewHours > remainingNetNewHours) {
    let deficitHours = requiredNewHours - remainingNetNewHours;
    // Compress lowest-weight non-Pareto temas bottom-up, protecting Pareto 80% core
    for (let i = temaMetaScored.length - 1; i >= 0 && deficitHours > 0; i -= 1) {
      const entry = temaMetaScored[i];
      if (entry.inPareto80) continue;
      const unstudied = unstudiedCountByTema.get(entry.tema.temaSlug) ?? 0;
      if (unstudied === 0) continue;
      compressedTemaSlugs.add(entry.tema.temaSlug);
      deficitHours -= unstudied * costPerSubtema;
    }
  }

  // Build 262-subtema track & collect overdue review candidates
  const subtemaTrack: SubtemaTrackItem[] = [];
  const rawOverdueReviews: Array<Omit<DilutedReviewItem, 'assignedDateKey'>> = [];

  for (const entry of temaMetaScored) {
    const { tema, pesoBanca, inPareto80, graduation } = entry;
    const isCompressed = compressedTemaSlugs.has(tema.temaSlug);
    const temaSessions = Math.max(0, (studyDatesByTema.get(tema.temaSlug)?.size ?? 1) - 1);
    const lastTemaAnswerKey = lastAnswerDateByTema.get(tema.temaSlug) ?? null;

    for (const sub of tema.subtemas) {
      const comp = theoryCompletions[sub.subtemaSlug];
      const nextReviewDate = computeNextReviewDateKey(
        comp,
        comp ? lastTemaAnswerKey : null,
        temaSessions,
        graduation.isGraduated ? graduation.longCycleDays : null
      );
      const isReviewDue = Boolean(nextReviewDate && nextReviewDate <= todayKey);

      subtemaTrack.push({
        subtemaSlug: sub.subtemaSlug,
        subtemaLabel: sub.subtemaLabel,
        temaSlug: tema.temaSlug,
        temaLabel: tema.temaLabel,
        grandeAreaId: tema.grandeAreaId,
        pesoBanca,
        inPareto80,
        theoryCompleted: Boolean(comp),
        theoryRating: comp?.rating ?? null,
        theoryCompletedAt: comp?.completedAt ?? null,
        compressedOut: isCompressed,
        nextReviewDate,
        isReviewDue,
      });

      if (isReviewDue && nextReviewDate) {
        const overdueDays = Math.max(0, diffDaysLocalKeys(todayKey, nextReviewDate));
        const errorFactor = 1 - graduation.accuracyPct / 100 + 0.15;
        rawOverdueReviews.push({
          temaSlug: tema.temaSlug,
          temaLabel: tema.temaLabel,
          subtemaSlug: sub.subtemaSlug,
          subtemaLabel: sub.subtemaLabel,
          grandeAreaId: tema.grandeAreaId,
          pesoBanca,
          accuracyPct: graduation.accuracyPct,
          priorityScore: Number((pesoBanca * errorFactor).toFixed(5)),
          dueDateKey: nextReviewDate,
          overdueDays,
        });
      }
    }
  }

  // Sort overdue reviews by priorityScore DESC (peso_banca × taxa_erro_ajustada)
  rawOverdueReviews.sort((a, b) => {
    if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
    return b.overdueDays - a.overdueDays;
  });

  // Determine 7 vs 10 day dilution window based on today's review capacity
  const todayBudget = resolveDayBudget(todayKey, config, calendarSummary);
  const reviewSlotMinutes = 15; // ~5 review questions or mixed mini-block
  const dailyReviewSlots = Math.max(1, Math.floor(todayBudget.reviewBudgetMinutes / reviewSlotMinutes));
  const dilutionWindowDays: 7 | 10 =
    rawOverdueReviews.length > dailyReviewSlots * 3 ? 10 : 7;

  // Collect next `dilutionWindowDays` active days (effectiveHours > 0)
  const activeDilutionDays: Array<{ dateKey: string; capacitySlots: number }> = [];
  for (let offset = 0; offset < 28 && activeDilutionDays.length < dilutionWindowDays; offset += 1) {
    const dKey = addDaysLocalKey(todayKey, offset);
    const b = resolveDayBudget(dKey, config);
    if (b.reviewBudgetMinutes > 0) {
      activeDilutionDays.push({
        dateKey: dKey,
        capacitySlots: Math.max(1, Math.floor(b.reviewBudgetMinutes / reviewSlotMinutes)),
      });
    }
  }

  const dilutedReviews: DilutedReviewItem[] = [];
  let overflowReviewCount = 0;
  let dayIdx = 0;
  let usedInDay = 0;

  for (const item of rawOverdueReviews) {
    while (
      dayIdx < activeDilutionDays.length &&
      usedInDay >= activeDilutionDays[dayIdx].capacitySlots
    ) {
      dayIdx += 1;
      usedInDay = 0;
    }

    if (dayIdx >= activeDilutionDays.length) {
      overflowReviewCount += 1;
      const lastDay = activeDilutionDays[activeDilutionDays.length - 1]?.dateKey ?? todayKey;
      dilutedReviews.push({ ...item, assignedDateKey: lastDay });
    } else {
      dilutedReviews.push({
        ...item,
        assignedDateKey: activeDilutionDays[dayIdx].dateKey,
      });
      usedInDay += 1;
    }
  }

  return {
    todayKey,
    horizonEndKey,
    horizonDays,
    remainingNetNewHours,
    requiredNewHours,
    dilutionWindowDays,
    graduatedTemaSlugs,
    compressedTemaSlugs,
    temaGraduations,
    paretoTemaSlugs,
    subtemaTrack,
    dilutedReviews,
    overflowReviewCount,
  };
}
