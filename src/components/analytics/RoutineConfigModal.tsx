import React, { useEffect, useMemo, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Plus, Trash2, X } from 'lucide-react';
import type { Flashcard, MedicalQuestion } from '../../types/medical';
import {
  ScheduleStorageFacade,
  createDefaultScheduleConfigV2,
  type DateHoursOverride,
  type ScheduleConfigV2,
  type StudyPaceMode,
  type TargetExamPreset,
  type WeekdayIndex,
} from '../../lib/annualStudyPlan';
import {
  buildWeeklyScheduleV2,
  TARGET_EXAM_PRESETS,
  WEEKDAY_LABELS,
  WEEKLY_SCHEDULE_UPDATED_EVENT,
} from '../../lib/weeklySchedule';
import { cn } from '../../lib/utils';

export interface RoutineConfigModalProps {
  open: boolean;
  onClose: () => void;
  flashcards: Flashcard[];
  questions?: MedicalQuestion[];
  configV2?: ScheduleConfigV2;
  onUpdateConfigV2?: (updater: (prev: ScheduleConfigV2) => ScheduleConfigV2) => void;
  onSetDateOverride?: (
    dateKey: string,
    hours: number,
    reason?: DateHoursOverride['reason']
  ) => void;
  onRemoveDateOverride?: (dateKey: string) => void;
}

export function RoutineConfigModal({
  open,
  onClose,
  flashcards,
  questions = [],
  configV2,
  onUpdateConfigV2,
  onSetDateOverride,
  onRemoveDateOverride,
}: RoutineConfigModalProps): React.ReactElement | null {
  const [fallbackConfig, setFallbackConfig] = useState<ScheduleConfigV2>(
    () => ScheduleStorageFacade.readBootCache() ?? createDefaultScheduleConfigV2()
  );
  const [overrideDate, setOverrideDate] = useState('');
  const [overrideHours, setOverrideHours] = useState('0');
  const [overrideReason, setOverrideReason] =
    useState<NonNullable<DateHoursOverride['reason']>>('plantao');

  const config = configV2 ?? fallbackConfig;

  useEffect(() => {
    if (!open || configV2) return;
    void ScheduleStorageFacade.loadState().then(({ state }) => {
      setFallbackConfig(state.config);
    });
  }, [open, configV2]);

  useEffect(() => {
    if (!open) return;
    document.body.dataset.medr1ModalOpen = 'true';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      delete document.body.dataset.medr1ModalOpen;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const applyConfigUpdate = (updater: (prev: ScheduleConfigV2) => ScheduleConfigV2) => {
    if (onUpdateConfigV2) {
      onUpdateConfigV2(updater);
      return;
    }
    setFallbackConfig((prev) => {
      const next = {
        ...updater(prev),
        schemaVersion: 2 as const,
        isConfigured: true,
        clientUpdatedAt: new Date().toISOString(),
      };
      void ScheduleStorageFacade.loadState().then(({ state }) => {
        void ScheduleStorageFacade.saveState({ ...state, config: next }).then(() => {
          window.dispatchEvent(new Event(WEEKLY_SCHEDULE_UPDATED_EVENT));
        });
      });
      return next;
    });
  };

  const setWeekdayHours = (dayIndex: WeekdayIndex, rawHours: number) => {
    const clamped = Math.max(0, Math.min(12, Math.round(rawHours * 2) / 2));
    applyConfigUpdate((prev) => ({
      ...prev,
      hoursByWeekday: { ...prev.hoursByWeekday, [dayIndex]: clamped },
    }));
  };

  const setPaceMode = (paceMode: StudyPaceMode) => {
    applyConfigUpdate((prev) => ({ ...prev, paceMode }));
  };

  const selectedExams = config.targetExams.length > 0 ? config.targetExams : (['UEPA'] as TargetExamPreset[]);
  const availableExams = useMemo(
    () => TARGET_EXAM_PRESETS.filter((exam) => !selectedExams.includes(exam)),
    [selectedExams]
  );

  const applyTargetExams = (nextExams: TargetExamPreset[]) => {
    const safeNext = nextExams.length > 0 ? nextExams : (['UEPA'] as TargetExamPreset[]);
    applyConfigUpdate((prev) => ({ ...prev, targetExams: safeNext }));
  };

  const addTargetExam = (exam: TargetExamPreset) => {
    if (selectedExams.includes(exam)) return;
    applyTargetExams([...selectedExams, exam]);
  };

  const removeTargetExam = (exam: TargetExamPreset) => {
    if (selectedExams.length <= 1) return;
    applyTargetExams(selectedExams.filter((e) => e !== exam));
  };

  const moveTargetExam = (index: number, delta: -1 | 1) => {
    const targetIdx = index + delta;
    if (targetIdx < 0 || targetIdx >= selectedExams.length) return;
    const copy = [...selectedExams];
    const [item] = copy.splice(index, 1);
    copy.splice(targetIdx, 0, item);
    applyTargetExams(copy);
  };

  const setExamDate = (exam: TargetExamPreset, isoDate: string) => {
    applyConfigUpdate((prev) => {
      const nextDates = { ...prev.examDates };
      if (!isoDate.trim()) {
        delete nextDates[exam];
      } else {
        nextDates[exam] = isoDate.trim();
      }
      return { ...prev, examDates: nextDates };
    });
  };

  const setSimuladoWeekday = (dayIndex: WeekdayIndex | null) => {
    applyConfigUpdate((prev) => ({ ...prev, simuladoWeekday: dayIndex }));
  };

  const handleAddOverride = () => {
    if (!overrideDate) return;
    const hrs = Math.max(0, Math.min(12, Math.round(Number(overrideHours) * 2) / 2));
    if (onSetDateOverride) {
      onSetDateOverride(overrideDate, hrs, overrideReason);
    } else {
      const nowIso = new Date().toISOString();
      applyConfigUpdate((prev) => ({
        ...prev,
        dateOverrides: {
          ...prev.dateOverrides,
          [overrideDate]: {
            dateKey: overrideDate,
            hours: hrs,
            reason: overrideReason,
            deleted: false,
            updatedAt: nowIso,
          },
        },
      }));
    }
    setOverrideDate('');
  };

  const handleRemoveOverride = (dateKey: string) => {
    if (onRemoveDateOverride) {
      onRemoveDateOverride(dateKey);
      return;
    }
    const nowIso = new Date().toISOString();
    applyConfigUpdate((prev) => {
      const existing = prev.dateOverrides[dateKey];
      if (!existing) return prev;
      return {
        ...prev,
        dateOverrides: {
          ...prev.dateOverrides,
          [dateKey]: { ...existing, deleted: true, updatedAt: nowIso },
        },
      };
    });
  };

  const activeOverrides = useMemo(
    () =>
      Object.values(config.dateOverrides)
        .filter((o) => !o.deleted)
        .sort((a, b) => a.dateKey.localeCompare(b.dateKey)),
    [config.dateOverrides]
  );

  const preview = useMemo(
    () =>
      buildWeeklyScheduleV2({
        config,
        theoryCompletions: {},
        answers: [],
        flashcards,
        questions,
      }),
    [config, flashcards, questions]
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Configurar Rotina Anual e Prova Alvo"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-black/5 bg-white p-5 shadow-2xl dark:border-white/[0.08] dark:bg-[#131926] space-y-5">
        <div className="flex items-start justify-between gap-3 border-b border-black/5 pb-3 dark:border-white/[0.08]">
          <div>
            <h3 className="text-sm font-semibold text-[#1D1D1F] dark:text-white">
              Cronograma Anual &amp; Prova Alvo
            </h3>
            <p className="mt-0.5 text-xs text-[#86868B] dark:text-slate-400">
              Grade variável por dia da semana, plantões e revisão espaçada contínua
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar configuração de rotina"
            className="rounded-lg p-1.5 text-[#86868B] hover:bg-black/5 hover:text-[#1D1D1F] dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white transition cursor-pointer"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        {/* Multi-Exam Priority Selector */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#86868B]">
            Provas Alvo &amp; Datas
          </p>
          <div className="flex flex-wrap gap-1.5">
            {selectedExams.map((exam, idx) => (
              <div
                key={exam}
                className={cn(
                  'inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-medium',
                  idx === 0
                    ? 'border-[#007AFF]/45 bg-[#007AFF]/10 text-[#007AFF] dark:border-sky-400/45 dark:bg-sky-500/15 dark:text-sky-200'
                    : 'border-black/10 bg-[#F5F5F7] text-[#1D1D1F] dark:border-white/10 dark:bg-[#0B0F17] dark:text-slate-200'
                )}
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#007AFF] font-mono text-[10px] font-bold tabular-nums text-white">
                  {idx + 1}
                </span>
                <span>{exam}</span>
                {selectedExams.length > 1 && (
                  <span className="ml-0.5 inline-flex items-center gap-0.5 border-l border-current/15 pl-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveTargetExam(idx, -1)}
                      aria-label={`Aumentar prioridade de ${exam}`}
                      className="rounded p-0.5 hover:bg-black/5 disabled:opacity-30 cursor-pointer"
                    >
                      <ChevronLeft size={12} strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      disabled={idx === selectedExams.length - 1}
                      onClick={() => moveTargetExam(idx, 1)}
                      aria-label={`Reduzir prioridade de ${exam}`}
                      className="rounded p-0.5 hover:bg-black/5 disabled:opacity-30 cursor-pointer"
                    >
                      <ChevronRight size={12} strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeTargetExam(exam)}
                      aria-label={`Remover ${exam}`}
                      className="rounded p-0.5 hover:bg-[#FF3B30]/10 hover:text-[#D70015] cursor-pointer"
                    >
                      <X size={12} strokeWidth={1.5} />
                    </button>
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-1.5">
            {selectedExams.map((exam) => {
              const entry = preview.calendarSummary.entries.find((e) => e.exam === exam);
              return (
                <div
                  key={`date-${exam}`}
                  className="flex items-center justify-between gap-2 rounded-lg border border-black/5 bg-[#F5F5F7]/70 px-2.5 py-1.5 dark:border-white/[0.07] dark:bg-[#0B0F17]/70"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs font-semibold text-[#1D1D1F] dark:text-white">
                      {exam}
                    </span>
                    {entry && (
                      <span
                        className={cn(
                          'text-[11px] font-medium tabular-nums truncate',
                          entry.isPast ? 'text-[#86868B] line-through' : 'text-[#007AFF]'
                        )}
                      >
                        {entry.isPast
                          ? 'Realizada'
                          : entry.isToday
                          ? 'Hoje'
                          : `em ${entry.daysRemaining}d`}
                      </span>
                    )}
                  </div>
                  <input
                    type="date"
                    value={config.examDates?.[exam] ?? ''}
                    onChange={(e) => setExamDate(exam, e.target.value)}
                    aria-label={`Data da prova ${exam}`}
                    className="rounded-lg border border-[#D1D1D6] bg-white px-2 py-1 text-xs tabular-nums text-[#1D1D1F] focus:outline-none focus:border-[#007AFF] focus:ring-3 focus:ring-[#007AFF]/20 dark:border-white/15 dark:bg-[#182030] dark:text-white transition"
                  />
                </div>
              );
            })}
          </div>

          {availableExams.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-[#86868B]">Adicionar:</span>
              {availableExams.map((exam) => (
                <button
                  key={exam}
                  type="button"
                  onClick={() => addTargetExam(exam)}
                  className="inline-flex items-center gap-1 rounded-lg border border-dashed border-[#D1D1D6] bg-white px-2.5 py-1 text-xs font-medium text-[#1D1D1F] hover:border-[#007AFF] hover:text-[#007AFF] dark:border-white/15 dark:bg-[#0B0F17] dark:text-slate-300 transition cursor-pointer"
                >
                  <Plus size={12} strokeWidth={1.5} />
                  <span>{exam}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Hours by Weekday Grid (Seg–Dom) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#86868B]">
              Horas por Dia da Semana
            </p>
            <span className="font-mono text-xs font-semibold tabular-nums text-[#1D1D1F] dark:text-white">
              {preview.totalWeeklyHours}h/semana
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {WEEKDAY_LABELS.map((day) => {
              const hrs = config.hoursByWeekday[day.index] ?? 0;
              return (
                <label
                  key={day.index}
                  className="flex flex-col items-center gap-1 rounded-xl border border-black/5 bg-[#F5F5F7]/70 p-2 dark:border-white/[0.08] dark:bg-[#0B0F17]"
                >
                  <span className="text-[11px] font-medium text-[#86868B]">
                    {day.short}
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={12}
                    step={0.5}
                    value={hrs}
                    onChange={(e) => setWeekdayHours(day.index, Number(e.target.value))}
                    aria-label={`Horas em ${day.short}`}
                    className="w-full rounded-lg border border-[#D1D1D6] bg-white px-1 py-1 text-center font-mono text-xs font-semibold tabular-nums text-[#1D1D1F] focus:outline-none focus:border-[#007AFF] focus:ring-3 focus:ring-[#007AFF]/20 dark:border-white/15 dark:bg-[#182030] dark:text-white transition"
                  />
                </label>
              );
            })}
          </div>
        </div>

        {/* Date Overrides (Plantão 0h / Dia Livre +h) */}
        <div className="space-y-2">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#86868B]">
            <CalendarDays size={14} strokeWidth={1.5} />
            <span>Exceções Pontuais (Plantão 0h / Dia Livre)</span>
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="date"
              value={overrideDate}
              onChange={(e) => setOverrideDate(e.target.value)}
              aria-label="Data da exceção"
              className="flex-1 min-w-[130px] rounded-lg border border-[#D1D1D6] bg-white px-2.5 py-1.5 text-xs tabular-nums text-[#1D1D1F] focus:outline-none focus:border-[#007AFF] focus:ring-3 focus:ring-[#007AFF]/20 dark:border-white/15 dark:bg-[#182030] dark:text-white transition"
            />
            <input
              type="number"
              min={0}
              max={12}
              step={0.5}
              value={overrideHours}
              onChange={(e) => setOverrideHours(e.target.value)}
              aria-label="Horas da exceção"
              className="w-16 rounded-lg border border-[#D1D1D6] bg-white px-2 py-1.5 text-center font-mono text-xs tabular-nums text-[#1D1D1F] focus:outline-none focus:border-[#007AFF] focus:ring-3 focus:ring-[#007AFF]/20 dark:border-white/15 dark:bg-[#182030] dark:text-white transition"
            />
            <select
              value={overrideReason}
              onChange={(e) =>
                setOverrideReason(e.target.value as NonNullable<DateHoursOverride['reason']>)
              }
              aria-label="Motivo da exceção"
              className="rounded-lg border border-[#D1D1D6] bg-white px-2 py-1.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#007AFF] dark:border-white/15 dark:bg-[#182030] dark:text-white"
            >
              <option value="plantao">Plantão</option>
              <option value="folga">Dia Livre</option>
              <option value="viagem">Viagem</option>
              <option value="manual">Manual</option>
            </select>
            <button
              type="button"
              onClick={handleAddOverride}
              disabled={!overrideDate}
              className="rounded-lg bg-[#007AFF] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0066D6] disabled:opacity-40 transition cursor-pointer"
            >
              Adicionar
            </button>
          </div>
          {activeOverrides.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeOverrides.map((ov) => (
                <span
                  key={ov.dateKey}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-black/5 bg-[#F5F5F7] px-2.5 py-1 text-[11px] font-medium tabular-nums text-[#1D1D1F] dark:border-white/10 dark:bg-[#0B0F17] dark:text-slate-200"
                >
                  <span>
                    {ov.dateKey} · {ov.hours}h ({ov.reason ?? 'manual'})
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveOverride(ov.dateKey)}
                    aria-label={`Remover exceção ${ov.dateKey}`}
                    className="text-[#86868B] hover:text-[#D70015] cursor-pointer"
                  >
                    <Trash2 size={12} strokeWidth={1.5} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Pace Mode Segmented Control */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#86868B]">
            Ritmo de Questões
          </p>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#E5E5EA]/70 p-1 dark:bg-[#0B0F17]">
            <button
              type="button"
              onClick={() => setPaceMode('estudo')}
              aria-pressed={config.paceMode === 'estudo'}
              className={cn(
                'rounded-md px-2.5 py-2 text-xs font-medium transition cursor-pointer tabular-nums',
                config.paceMode === 'estudo'
                  ? 'bg-white text-[#1D1D1F] shadow-xs dark:bg-[#182030] dark:text-white'
                  : 'text-[#86868B] hover:text-[#1D1D1F]'
              )}
            >
              Estudo + Comentário (3,0 min/q)
            </button>
            <button
              type="button"
              onClick={() => setPaceMode('prova')}
              aria-pressed={config.paceMode === 'prova'}
              className={cn(
                'rounded-md px-2.5 py-2 text-xs font-medium transition cursor-pointer tabular-nums',
                config.paceMode === 'prova'
                  ? 'bg-white text-[#1D1D1F] shadow-xs dark:bg-[#182030] dark:text-white'
                  : 'text-[#86868B] hover:text-[#1D1D1F]'
              )}
            >
              Ritmo de Prova (2,2 min/q)
            </button>
          </div>
        </div>

        {/* Simulado Day Selector */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#86868B]">
            Dia Preferido para Simulado
          </p>
          <div className="flex flex-wrap gap-1.5">
            {WEEKDAY_LABELS.map((day) => {
              const selected = config.simuladoWeekday === day.index;
              return (
                <button
                  key={`sim-${day.index}`}
                  type="button"
                  onClick={() => setSimuladoWeekday(day.index)}
                  aria-pressed={selected}
                  className={cn(
                    'rounded-lg border px-2.5 py-1 text-xs font-medium transition cursor-pointer',
                    selected
                      ? 'border-[#007AFF] bg-[#007AFF]/10 text-[#007AFF]'
                      : 'border-black/10 bg-white text-[#86868B] hover:text-[#1D1D1F] dark:border-white/10 dark:bg-[#0B0F17]'
                  )}
                >
                  {day.short}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setSimuladoWeekday(null)}
              aria-pressed={config.simuladoWeekday === null}
              className={cn(
                'rounded-lg border px-2.5 py-1 text-xs font-medium transition cursor-pointer',
                config.simuladoWeekday === null
                  ? 'border-[#007AFF] bg-[#007AFF]/10 text-[#007AFF]'
                  : 'border-black/10 bg-white text-[#86868B] hover:text-[#1D1D1F] dark:border-white/10 dark:bg-[#0B0F17]'
              )}
            >
              Nenhum
            </button>
          </div>
        </div>

        {/* Phase & Horizon Summary */}
        <div className="rounded-xl border border-black/5 bg-[#F5F5F7] p-3 text-xs space-y-1 dark:border-white/[0.08] dark:bg-[#0B0F17]">
          <div className="flex items-center justify-between font-semibold text-[#1D1D1F] dark:text-white tabular-nums">
            <span>{preview.weekPhase.label}</span>
            <span>Teto Revisão: {Math.round(preview.weekPhase.reviewCap * 100)}%</span>
          </div>
          <p className="text-[11px] text-[#86868B] tabular-nums">
            Horizonte: {preview.macroPlan.horizonDays} dias · Saldo líquido novo: {preview.macroPlan.remainingNetNewHours}h · Temas graduados: {preview.macroPlan.graduatedTemaSlugs.size}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-black/5 pt-3 dark:border-white/[0.08]">
          <span className="font-mono text-xs tabular-nums text-[#86868B] truncate">
            {preview.targetExamsLabel} · {preview.totalWeeklyHours}h · {preview.totalWeeklyQuestions}q/sem
          </span>
          <button
            type="button"
            onClick={() => {
              if (!config.isConfigured) {
                applyConfigUpdate((prev) => ({ ...prev, isConfigured: true }));
              }
              onClose();
            }}
            className="rounded-lg bg-[#007AFF] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#0066D6] shadow-sm transition cursor-pointer"
          >
            Concluir
          </button>
        </div>
      </div>
    </div>
  );
}
