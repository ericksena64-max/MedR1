import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Coffee,
  Layers,
  Loader2,
  Play,
  Settings2,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import type {
  GrandeAreaId,
  MedicalQuestion,
  StudentFilterStatus,
} from '../../types/medical';
import type { ScheduleConfigV2, TheorySelfRating } from '../../lib/annualStudyPlan';
import type { WeeklyScheduleResultV2 } from '../../lib/weeklySchedule';
import type {
  CanonicalHomeIntelligence,
  CanonicalTemaSummary,
} from '../../lib/homeIntelligence';
import type { HomeEntrySource } from '../../lib/homeTelemetry';
import { cn } from '../../lib/utils';

interface CanonicalHomeViewProps {
  intelligence: CanonicalHomeIntelligence;
  scheduleConfig: ScheduleConfigV2;
  scheduleV2: WeeklyScheduleResultV2;
  planHydrated: boolean;
  catalogLoading?: boolean;
  dailyGoalAnswered: number;
  dailyGoalTarget: number;
  onStartRecommendedSession: (
    questionIds: string[],
    title: string,
    entrySource: HomeEntrySource
  ) => void;
  onStartSimuladoToday: () => void | Promise<void>;
  onGoToFlashcards: () => void;
  onGoToQuestionBank: () => void;
  onGoToSimulados: () => void;
  onPracticeArea: (grandeAreaId: GrandeAreaId) => void;
  onPracticeTema: (payload: {
    topicLabel: string;
    matchedTema?: string;
    matchedSubtema?: string;
    grandeAreaId?: GrandeAreaId;
    status?: StudentFilterStatus;
    entrySource: HomeEntrySource;
  }) => void;
  onOpenRoutineConfig: () => void;
  onRecordTheoryCompletion: (input: {
    subtemaSlug: string;
    temaSlug: string;
    grandeAreaId: GrandeAreaId;
    rating: TheorySelfRating;
  }) => void;
}

function TemaDiagnosticRow({
  tema,
  tone,
  expanded,
  onToggleExpand,
  onPractice,
}: {
  tema: CanonicalTemaSummary;
  tone: 'weakness' | 'strength' | 'calibrating';
  expanded: boolean;
  onToggleExpand: () => void;
  onPractice: () => void;
}) {
  const pillStyle =
    tone === 'weakness'
      ? 'bg-[#FF3B30]/10 text-[#D70015] dark:bg-red-500/15 dark:text-red-300'
      : tone === 'strength'
      ? 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
      : 'bg-[#F5F5F7] text-[#86868B] dark:bg-white/[0.06] dark:text-slate-400';

  return (
    <div className="rounded-xl border border-black/5 bg-[#F5F5F7]/55 dark:border-white/[0.07] dark:bg-[#0B0F17] overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <button
          type="button"
          onClick={onToggleExpand}
          aria-expanded={expanded}
          className="min-w-0 flex-1 text-left cursor-pointer group"
        >
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#1D1D1F] dark:text-white truncate group-hover:text-[#007AFF] transition-colors">
              {tema.temaLabel}
            </span>
            <span className="shrink-0 text-[11px] font-medium text-[#86868B]">
              {tema.grandeAreaShortLabel}
            </span>
            {expanded ? (
              <ChevronUp size={14} strokeWidth={1.5} className="shrink-0 text-[#86868B]" />
            ) : (
              <ChevronDown size={14} strokeWidth={1.5} className="shrink-0 text-[#86868B]" />
            )}
          </div>

          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold tabular-nums text-[#1D1D1F] dark:text-slate-100">
              {tema.rawAccuracyPct.toFixed(1)}%
            </span>
            <span className="text-[11px] text-[#86868B] tabular-nums">
              {tema.correctUnique}/{tema.answeredUnique} inéditas
            </span>
            <span className={cn('rounded-full px-2 py-0.5 text-[11px] font-medium', pillStyle)}>
              {tema.reasonDetail}
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={onPractice}
          className="shrink-0 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-[#1D1D1F] hover:border-[#007AFF] hover:text-[#007AFF] dark:border-white/10 dark:bg-[#131926] dark:text-slate-200 transition cursor-pointer"
        >
          Praticar
        </button>
      </div>

      {expanded && (
        <div className="border-t border-black/5 bg-white/80 px-4 py-2.5 dark:border-white/[0.06] dark:bg-[#131926]/70 space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B]">
            Subtemas respondidos (bruto)
          </p>
          {tema.subtemas.length === 0 ? (
            <p className="text-xs text-[#86868B]">Nenhuma questão respondida neste tema ainda.</p>
          ) : (
            <div className="space-y-1">
              {tema.subtemas.map((sub) => (
                <div
                  key={sub.subtema}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <span className="text-[#1D1D1F] dark:text-slate-200 truncate">
                    {sub.subtema}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#86868B]">
                    {sub.correctUnique}/{sub.answeredUnique} ({sub.rawAccuracyPct.toFixed(0)}%)
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function CanonicalHomeView({
  intelligence,
  scheduleConfig,
  scheduleV2,
  planHydrated,
  catalogLoading = false,
  dailyGoalAnswered,
  dailyGoalTarget,
  onStartRecommendedSession,
  onStartSimuladoToday,
  onGoToFlashcards,
  onGoToQuestionBank,
  onGoToSimulados,
  onPracticeArea,
  onPracticeTema,
  onOpenRoutineConfig,
  onRecordTheoryCompletion,
}: CanonicalHomeViewProps) {
  const [selectedDayKey, setSelectedDayKey] = useState<string | null>(null);
  const [mobilePodiumTab, setMobilePodiumTab] = useState<'melhorar' | 'fortes'>('melhorar');
  const [expandedTemaSlugs, setExpandedTemaSlugs] = useState<Set<string>>(() => new Set());
  const [showReducedBank, setShowReducedBank] = useState(false);
  const [launchingSimulado, setLaunchingSimulado] = useState(false);

  const toggleExpandedTema = (slug: string) => {
    setExpandedTemaSlugs((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  const { recommendedSession, realDueFlashcardsCount } = intelligence;
  const { dayMode, targetQuestionCount, estimatedMinutes, questionIds, primaryTemaLabels } =
    recommendedSession;

  const sessionTopicSummary =
    primaryTemaLabels.length > 0
      ? primaryTemaLabels.join(' · ')
      : 'Temas prioritários do seu cronograma';

  const fsrsPillText = useMemo(() => {
    if (realDueFlashcardsCount > 20) {
      return `Revisar 20 hoje (${realDueFlashcardsCount} pendentes)`;
    }
    if (realDueFlashcardsCount > 0) {
      return `Revisar ${realDueFlashcardsCount} ${
        realDueFlashcardsCount === 1 ? 'flashcard vencido' : 'flashcards vencidos'
      }`;
    }
    return 'Sem flashcards vencidos hoje';
  }, [realDueFlashcardsCount]);

  const handleLaunchSimuladoToday = async () => {
    if (launchingSimulado) return;
    setLaunchingSimulado(true);
    try {
      await onStartSimuladoToday();
    } finally {
      setLaunchingSimulado(false);
    }
  };

  const reducedTemasWithProgress = useMemo(
    () => intelligence.reducedBankTemas.filter((t) => t.answeredUnique > 0 || t.bankValidCount > 0),
    [intelligence.reducedBankTemas]
  );

  return (
    <div className="space-y-6">
      {/* BLOCO 1 — HERO ACTION CARD (Acima da dobra) */}
      <section
        aria-label="Próxima sessão recomendada"
        className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] dark:border-white/[0.08] dark:bg-[#131926] space-y-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#007AFF]/10 px-2.5 py-0.5 text-xs font-medium text-[#007AFF] dark:bg-sky-500/15 dark:text-sky-300">
                {dayMode === 'simulado' ? (
                  <>
                    <ClipboardCheck size={14} strokeWidth={1.5} />
                    <span>Dia de Simulado · {scheduleV2.targetExamsLabel}</span>
                  </>
                ) : dayMode === 'rest_zero_hours' || dayMode === 'exam_day' ? (
                  <>
                    <Coffee size={14} strokeWidth={1.5} />
                    <span>
                      {dayMode === 'exam_day'
                        ? 'Dia de Prova · Revisão Leve'
                        : 'Dia de Descanso / Plantão (0h)'}
                    </span>
                  </>
                ) : scheduleConfig.isConfigured ? (
                  <>
                    <Target size={14} strokeWidth={1.5} />
                    <span>
                      Bloco de hoje · {scheduleV2.targetExamsLabel} · {scheduleV2.weekPhase.shortLabel}
                    </span>
                  </>
                ) : (
                  <>
                    <Sparkles size={14} strokeWidth={1.5} />
                    <span>Recomendação por prioridade · {scheduleV2.targetExamsLabel}</span>
                  </>
                )}
              </span>

              {catalogLoading && (
                <span className="inline-flex items-center gap-1 text-[11px] text-[#86868B]">
                  <Loader2 size={12} strokeWidth={1.5} className="animate-spin text-[#007AFF]" />
                  <span>Sincronizando provas...</span>
                </span>
              )}
            </div>

            {dayMode === 'simulado' && recommendedSession.simuladoMetadata ? (
              <>
                <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white">
                  {recommendedSession.simuladoMetadata.title}
                </h1>
                <p className="text-sm text-[#86868B] dark:text-slate-400 tabular-nums">
                  {recommendedSession.simuladoMetadata.questionCount} questões cronometradas para
                  calibrar tempo e nota de corte.
                </p>
              </>
            ) : dayMode === 'rest_zero_hours' || dayMode === 'exam_day' ? (
              <>
                <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white">
                  {dayMode === 'exam_day'
                    ? 'Foco no exame sem sobrecarga'
                    : 'Sem meta obrigatória hoje'}
                </h1>
                <p className="text-sm text-[#86868B] dark:text-slate-400">
                  {dayMode === 'exam_day'
                    ? 'Seu calendário marca prova ou véspera. Se quiser aquecer, faça uma revisão leve opcional.'
                    : 'Dia configurado com 0h na sua rotina. Descanse ou faça uma revisão leve opcional sem impacto na meta.'}
                </p>
              </>
            ) : (
              <>
                <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white">
                  {intelligence.isColdStart
                    ? 'Sua sessão diagnóstica inicial está pronta'
                    : 'Sua próxima sessão está pronta'}
                </h1>
                <p className="text-sm text-[#86868B] dark:text-slate-400 tabular-nums">
                  {targetQuestionCount > 0
                    ? `${targetQuestionCount} questões (~${estimatedMinutes} min) · ${sessionTopicSummary}`
                    : 'Preparando bateria prioritária de questões...'}
                </p>
              </>
            )}
          </div>

          {/* Discreet FSRS-6 shortcut pill */}
          <button
            type="button"
            onClick={onGoToFlashcards}
            className={cn(
              'inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition cursor-pointer tabular-nums shrink-0',
              realDueFlashcardsCount > 0
                ? 'border-black/10 bg-[#F5F5F7] text-[#1D1D1F] hover:border-[#007AFF] hover:text-[#007AFF] dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200'
                : 'border-black/5 bg-[#F5F5F7]/60 text-[#86868B] hover:text-[#1D1D1F] dark:border-white/[0.06] dark:bg-white/[0.03]'
            )}
          >
            <Layers size={16} strokeWidth={1.5} className="text-[#86868B]" />
            <span>{fsrsPillText}</span>
          </button>
        </div>

        {/* Primary CTA + Secondary Actions */}
        <div className="flex flex-wrap items-center gap-3">
          {dayMode === 'simulado' ? (
            <>
              <button
                type="button"
                disabled={launchingSimulado}
                onClick={() => void handleLaunchSimuladoToday()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#007AFF] px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-[#0066D6] disabled:opacity-60 transition cursor-pointer"
              >
                {launchingSimulado ? (
                  <Loader2 size={16} strokeWidth={1.5} className="animate-spin" />
                ) : (
                  <Play size={16} strokeWidth={1.5} />
                )}
                <span>Iniciar Simulado de Hoje</span>
              </button>
              <button
                type="button"
                disabled={questionIds.length === 0}
                onClick={() =>
                  onStartRecommendedSession(
                    questionIds,
                    `Sessão Rápida Recomendada · ${sessionTopicSummary}`,
                    'recommended_cta'
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white px-4 py-2.5 text-sm font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] disabled:opacity-50 dark:border-white/10 dark:bg-[#0B0F17] dark:text-slate-200 transition cursor-pointer tabular-nums"
              >
                <span>Sessão Rápida Recomendada ({targetQuestionCount}q)</span>
              </button>
            </>
          ) : dayMode === 'rest_zero_hours' || dayMode === 'exam_day' ? (
            <button
              type="button"
              disabled={questionIds.length === 0}
              onClick={() =>
                onStartRecommendedSession(
                  questionIds,
                  `Revisão Leve Opcional · ${sessionTopicSummary}`,
                  'recommended_cta'
                )
              }
              className="inline-flex items-center gap-2 rounded-lg bg-[#007AFF] px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-[#0066D6] disabled:opacity-50 transition cursor-pointer tabular-nums"
            >
              <Play size={16} strokeWidth={1.5} />
              <span>Revisão Leve ({targetQuestionCount}q)</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={questionIds.length === 0}
              onClick={() =>
                onStartRecommendedSession(
                  questionIds,
                  `Sessão Recomendada · ${sessionTopicSummary}`,
                  'recommended_cta'
                )
              }
              className="inline-flex items-center gap-2 rounded-lg bg-[#007AFF] px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-[#0066D6] disabled:opacity-50 transition cursor-pointer tabular-nums"
            >
              <Play size={16} strokeWidth={1.5} />
              <span>
                Iniciar Sessão Recomendada ({targetQuestionCount > 0 ? `${targetQuestionCount}q` : '...'})
              </span>
            </button>
          )}
        </div>

        {/* Discreet footer utility links + today's goal */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/5 pt-3.5 text-xs text-[#86868B] dark:border-white/[0.06] dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onGoToQuestionBank}
              className="inline-flex items-center gap-1.5 hover:text-[#1D1D1F] dark:hover:text-white transition cursor-pointer"
            >
              <BookOpen size={16} strokeWidth={1.5} className="text-[#86868B]" />
              <span>Praticar tema livre</span>
            </button>
            <button
              type="button"
              onClick={onGoToSimulados}
              className="inline-flex items-center gap-1.5 hover:text-[#1D1D1F] dark:hover:text-white transition cursor-pointer"
            >
              <ClipboardCheck size={16} strokeWidth={1.5} className="text-[#86868B]" />
              <span>Simulados</span>
            </button>
          </div>
          <span className="font-mono tabular-nums">
            Hoje: {dailyGoalAnswered}/{dailyGoalTarget} questões
          </span>
        </div>
      </section>

      {/* BLOCO 2 — FAIXA COMPACTA DE 7 DIAS (Cronograma Anual v2 integrado) */}
      <section
        aria-label="Cronograma da Semana"
        className="rounded-2xl border border-black/5 bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] dark:border-white/[0.08] dark:bg-[#131926] space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <CalendarDays size={18} strokeWidth={1.5} className="text-[#86868B]" />
              <h2 className="text-sm font-semibold text-[#1D1D1F] dark:text-white">
                Cronograma da Semana · {scheduleV2.targetExamsLabel}
              </h2>
              <span className="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-medium text-[#86868B] dark:bg-white/[0.06] dark:text-slate-300">
                {scheduleV2.weekPhase.shortLabel}
              </span>
            </div>
            <p className="text-xs text-[#86868B] tabular-nums">
              {scheduleV2.weekLabel} · {scheduleV2.totalWeeklyHours}h/sem ·{' '}
              {scheduleV2.totalWeeklyQuestions}q previstas
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenRoutineConfig}
            className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] dark:border-white/10 dark:bg-[#0B0F17] dark:text-white transition cursor-pointer"
          >
            <Settings2 size={16} strokeWidth={1.5} className="text-[#86868B]" />
            <span>{scheduleConfig.isConfigured ? 'Ajustar Rotina' : 'Configurar Rotina'}</span>
          </button>
        </div>

        {!scheduleConfig.isConfigured && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F5F5F7] px-3.5 py-2 text-xs text-[#86868B] dark:bg-white/[0.04] dark:text-slate-300">
            <span>
              Personalize seus dias, horas disponíveis, plantões e datas de prova para alinhar os blocos diários.
            </span>
            <button
              type="button"
              onClick={onOpenRoutineConfig}
              className="font-medium text-[#007AFF] hover:underline cursor-pointer shrink-0"
            >
              Configurar agora
            </button>
          </div>
        )}

        {!planHydrated ? (
          <div className="h-20 animate-pulse rounded-xl bg-[#F5F5F7] dark:bg-white/[0.04]" />
        ) : (
          <>
            <div className="grid grid-cols-7 gap-1.5">
              {scheduleV2.days.map((day) => {
                const activeKey =
                  selectedDayKey ?? scheduleV2.todayPlan?.dateKey ?? scheduleV2.days[0]?.dateKey;
                const isSelected = day.dateKey === activeKey;
                return (
                  <button
                    key={day.dateKey}
                    type="button"
                    onClick={() => setSelectedDayKey(day.dateKey)}
                    className={cn(
                      'flex flex-col items-center rounded-xl border px-2 py-2 text-center transition cursor-pointer',
                      isSelected
                        ? 'border-[#007AFF] bg-[#007AFF]/10 text-[#007AFF]'
                        : 'border-black/5 bg-[#F5F5F7]/70 text-[#1D1D1F] hover:bg-[#F5F5F7] dark:border-white/[0.06] dark:bg-[#0B0F17] dark:text-slate-200'
                    )}
                  >
                    <span className="text-[11px] font-medium text-[#86868B]">
                      {day.shortLabel}
                    </span>
                    <span className="text-xs font-semibold tabular-nums">{day.dayNumber}</span>
                    <span className="mt-0.5 font-mono text-[10px] tabular-nums text-[#86868B]">
                      {day.isExamDay
                        ? 'Prova'
                        : day.isExamEve
                        ? 'Véspera'
                        : day.hours > 0
                        ? `${day.hours}h`
                        : day.isOverridden
                        ? 'Plantão'
                        : 'Off'}
                    </span>
                  </button>
                );
              })}
            </div>

            {(() => {
              const activeKey =
                selectedDayKey ?? scheduleV2.todayPlan?.dateKey ?? scheduleV2.days[0]?.dateKey;
              const currentDay =
                scheduleV2.days.find((d) => d.dateKey === activeKey) ?? scheduleV2.days[0];
              if (!currentDay) return null;

              if (!currentDay.isActive || currentDay.blocks.length === 0) {
                return (
                  <div className="rounded-xl border border-black/5 bg-[#F5F5F7] px-4 py-2.5 text-xs text-[#86868B] dark:border-white/[0.06] dark:bg-[#0B0F17]">
                    {currentDay.isExamDay
                      ? 'Dia de prova: descanso e foco total no exame.'
                      : currentDay.isExamEve
                      ? 'Véspera de prova: descanso programado (0h).'
                      : currentDay.isOverridden
                      ? 'Dia marcado como indisponível/plantão (0h). O cronograma rebalanceou automaticamente.'
                      : 'Dia de descanso na sua grade semanal.'}
                  </div>
                );
              }

              return (
                <div className="space-y-2">
                  {currentDay.blocks.map((block) => (
                    <div
                      key={block.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/5 bg-[#F5F5F7]/60 px-4 py-2.5 dark:border-white/[0.07] dark:bg-[#0B0F17]"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md border border-black/5 bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#86868B] dark:bg-[#131926]">
                            {block.kind === 'estudo_novo'
                              ? 'Estudo Novo'
                              : block.kind === 'revisao_ativa'
                              ? 'Revisão Ativa'
                              : block.kind === 'revisao_leve'
                              ? 'Revisão Leve'
                              : 'Simulado'}
                          </span>
                          <span className="text-xs font-semibold text-[#1D1D1F] dark:text-white truncate">
                            {block.subtemaLabel ?? block.temaLabel}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#86868B] tabular-nums">
                          {block.temaLabel} · {block.plannedMinutes} min
                          {block.estimatedQuestions > 0
                            ? ` · ${block.estimatedQuestions} questões`
                            : ''}
                          {block.flashcardsAllocated > 0
                            ? ` · ${block.flashcardsAllocated} flashcards FSRS`
                            : ''}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {block.kind === 'estudo_novo' &&
                          block.subtemaSlug &&
                          block.temaSlug && (
                            <div className="inline-flex items-center gap-1 rounded-lg bg-[#E5E5EA]/70 p-0.5 dark:bg-white/[0.06]">
                              {(['facil', 'medio', 'dificil'] as TheorySelfRating[]).map(
                                (rating) => (
                                  <button
                                    key={rating}
                                    type="button"
                                    onClick={() =>
                                      onRecordTheoryCompletion({
                                        subtemaSlug: block.subtemaSlug!,
                                        temaSlug: block.temaSlug!,
                                        grandeAreaId: block.grandeAreaId,
                                        rating,
                                      })
                                    }
                                    className={cn(
                                      'inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition cursor-pointer',
                                      block.theoryRating === rating
                                        ? 'bg-white text-[#1D1D1F] shadow-xs dark:bg-[#182030] dark:text-white'
                                        : 'text-[#86868B] hover:text-[#1D1D1F]'
                                    )}
                                  >
                                    {block.theoryRating === rating && (
                                      <CheckCircle2
                                        size={12}
                                        strokeWidth={1.5}
                                        className="text-[#007AFF]"
                                      />
                                    )}
                                    <span>
                                      {rating === 'facil'
                                        ? 'Fácil'
                                        : rating === 'medio'
                                        ? 'Médio'
                                        : 'Difícil'}
                                    </span>
                                  </button>
                                )
                              )}
                            </div>
                          )}

                        {block.kind === 'revisao_ativa' || block.kind === 'revisao_leve' ? (
                          <button
                            type="button"
                            onClick={onGoToFlashcards}
                            className="rounded-lg bg-[#007AFF] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0066D6] shadow-sm transition cursor-pointer"
                          >
                            Revisar
                          </button>
                        ) : block.kind === 'simulado' ? (
                          <button
                            type="button"
                            onClick={() => void handleLaunchSimuladoToday()}
                            className="rounded-lg bg-[#007AFF] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0066D6] shadow-sm transition cursor-pointer"
                          >
                            Iniciar Simulado
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              onPracticeTema({
                                topicLabel: block.subtemaLabel ?? block.temaLabel,
                                matchedTema: block.temaLabel,
                                matchedSubtema: block.subtemaLabel,
                                grandeAreaId: block.grandeAreaId,
                                status: 'nao_resolvidas',
                                entrySource: 'schedule_block',
                              })
                            }
                            className="rounded-lg bg-[#007AFF] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0066D6] shadow-sm transition cursor-pointer"
                          >
                            Praticar
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </>
        )}
      </section>

      {/* BLOCO 3 — EQUILÍBRIO MACRO: 5 GRANDES ÁREAS */}
      <section aria-label="Equilíbrio nas 5 Grandes Áreas" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#86868B] dark:text-slate-400">
            Equilíbrio nas 5 Grandes Áreas (mín. 25 questões inéditas)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {intelligence.areas.map((area) => {
            const pctFill = area.isCalibrated
              ? Math.min(100, Math.max(0, area.rawAccuracyPct ?? 0))
              : Math.min(100, Math.round((area.answeredUnique / area.calibrationFloor) * 100));

            return (
              <button
                key={area.grandeAreaId}
                type="button"
                onClick={() => onPracticeArea(area.grandeAreaId)}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-black/5 bg-white p-4 text-left shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:border-[#007AFF]/40 dark:border-white/[0.08] dark:bg-[#131926] transition cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1D1D1F] dark:text-white">
                    {area.shortLabel}
                  </span>
                  <ArrowRight size={14} strokeWidth={1.5} className="text-[#86868B] shrink-0" />
                </div>

                <div>
                  {area.isCalibrated && area.rawAccuracyPct !== null ? (
                    <div className="font-mono text-xl font-semibold tabular-nums text-[#1D1D1F] dark:text-white">
                      {area.rawAccuracyPct.toFixed(1)}%
                    </div>
                  ) : (
                    <div className="text-xs font-medium text-[#86868B]">Em calibração</div>
                  )}
                  <p className="mt-0.5 text-[11px] text-[#86868B] tabular-nums">
                    {area.isCalibrated
                      ? `${area.correctUnique}/${area.answeredUnique} inéditas`
                      : `${area.answeredUnique}/${area.calibrationFloor} inéditas`}
                  </p>
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F5F5F7] dark:bg-white/[0.06]">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all',
                      !area.isCalibrated
                        ? 'bg-[#86868B]/40'
                        : (area.rawAccuracyPct ?? 0) >= 70
                        ? 'bg-emerald-500'
                        : 'bg-[#FF3B30]'
                    )}
                    style={{ width: `${pctFill}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* BLOCO 4 — DIAGNÓSTICO ACIONÁVEL: TOP 3 A MELHORAR vs TOP 3 PONTOS FORTES */}
      <section
        aria-label="Pontos Fortes e Pontos a Melhorar"
        className="rounded-2xl border border-black/5 bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] dark:border-white/[0.08] dark:bg-[#131926] space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp size={18} strokeWidth={1.5} className="text-[#86868B]" />
              <h2 className="text-sm font-semibold text-[#1D1D1F] dark:text-white">
                Pontos Fortes e Pontos a Melhorar
              </h2>
            </div>
            <p className="text-xs text-[#86868B] tabular-nums">
              Diagnóstico por Tema canônico (mín. 10 questões inéditas · clique no tema para ver subtemas)
            </p>
          </div>

          {!intelligence.isColdStart && (
            <div
              role="radiogroup"
              aria-label="Alternar entre pontos a melhorar e pontos fortes"
              className="inline-flex lg:hidden bg-[#E5E5EA]/70 p-1 rounded-lg gap-1 dark:bg-white/[0.06]"
            >
              <button
                type="button"
                role="radio"
                aria-checked={mobilePodiumTab === 'melhorar'}
                onClick={() => setMobilePodiumTab('melhorar')}
                className={cn(
                  'px-3 py-1.5 text-xs font-medium rounded-md transition cursor-pointer',
                  mobilePodiumTab === 'melhorar'
                    ? 'bg-white text-[#1D1D1F] shadow-sm dark:bg-[#182030] dark:text-white'
                    : 'text-[#86868B] hover:text-[#1D1D1F]'
                )}
              >
                A Melhorar
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={mobilePodiumTab === 'fortes'}
                onClick={() => setMobilePodiumTab('fortes')}
                className={cn(
                  'px-3 py-1.5 text-xs font-medium rounded-md transition cursor-pointer',
                  mobilePodiumTab === 'fortes'
                    ? 'bg-white text-[#1D1D1F] shadow-sm dark:bg-[#182030] dark:text-white'
                    : 'text-[#86868B] hover:text-[#1D1D1F]'
                )}
              >
                Pontos Fortes
              </button>
            </div>
          )}
        </div>

        {intelligence.isColdStart ? (
          <div className="space-y-3">
            <div className="rounded-xl bg-[#F5F5F7] px-4 py-3 text-xs text-[#86868B] dark:bg-white/[0.04] dark:text-slate-300">
              Calibração inicial em andamento: responda 10 questões inéditas em um Tema para destravar seus primeiros rótulos confiáveis de Ponto Forte e Ponto a Melhorar.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {intelligence.coldStartCandidates.map((tema) => (
                <div
                  key={tema.temaSlug}
                  className="flex items-center justify-between gap-3 rounded-xl border border-black/5 bg-[#F5F5F7]/60 px-4 py-3 dark:border-white/[0.07] dark:bg-[#0B0F17]"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#1D1D1F] dark:text-white truncate">
                      {tema.temaLabel}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#86868B] tabular-nums">
                      Em calibração ({tema.answeredUnique}/10 inéditas)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onPracticeTema({
                        topicLabel: tema.temaLabel,
                        matchedTema: tema.temaLabel,
                        grandeAreaId: tema.grandeAreaId,
                        status: 'nao_resolvidas',
                        entrySource: 'tema_card',
                      })
                    }
                    className="shrink-0 rounded-lg bg-[#007AFF] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0066D6] transition cursor-pointer"
                  >
                    Calibrar
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Coluna A Melhorar */}
            <div
              className={cn(
                'space-y-2.5',
                mobilePodiumTab !== 'melhorar' && 'hidden lg:block'
              )}
            >
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D70015] dark:text-red-400">
                Top 3 Pontos a Melhorar
              </h3>

              {intelligence.topWeaknesses.length === 0 ? (
                <div className="rounded-xl border border-black/5 bg-[#F5F5F7]/70 px-4 py-4 text-xs text-[#86868B] dark:border-white/[0.06] dark:bg-[#0B0F17]">
                  Todos os temas calibrados estão acima de 80% — priorize a manutenção de revisões FSRS-6.
                </div>
              ) : (
                intelligence.topWeaknesses.map((tema) => (
                  <TemaDiagnosticRow
                    key={tema.temaSlug}
                    tema={tema}
                    tone="weakness"
                    expanded={expandedTemaSlugs.has(tema.temaSlug)}
                    onToggleExpand={() => toggleExpandedTema(tema.temaSlug)}
                    onPractice={() =>
                      onPracticeTema({
                        topicLabel: tema.temaLabel,
                        matchedTema: tema.temaLabel,
                        grandeAreaId: tema.grandeAreaId,
                        status: 'nao_resolvidas',
                        entrySource: 'tema_card',
                      })
                    }
                  />
                ))
              )}
            </div>

            {/* Coluna Pontos Fortes */}
            <div
              className={cn(
                'space-y-2.5',
                mobilePodiumTab !== 'fortes' && 'hidden lg:block'
              )}
            >
              <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Top 3 Pontos Fortes
              </h3>

              {intelligence.topStrengths.length === 0 ? (
                <div className="rounded-xl border border-black/5 bg-[#F5F5F7]/70 px-4 py-4 text-xs text-[#86868B] dark:border-white/[0.06] dark:bg-[#0B0F17]">
                  Nenhum tema calibrado atingiu 70% de acurácia consolidada ainda — continue praticando os tópicos em calibração.
                </div>
              ) : (
                intelligence.topStrengths.map((tema) => (
                  <TemaDiagnosticRow
                    key={tema.temaSlug}
                    tema={tema}
                    tone="strength"
                    expanded={expandedTemaSlugs.has(tema.temaSlug)}
                    onToggleExpand={() => toggleExpandedTema(tema.temaSlug)}
                    onPractice={() =>
                      onPracticeTema({
                        topicLabel: tema.temaLabel,
                        matchedTema: tema.temaLabel,
                        grandeAreaId: tema.grandeAreaId,
                        status: 'nao_resolvidas',
                        entrySource: 'tema_card',
                      })
                    }
                  />
                ))
              )}
            </div>
          </div>
        )}

        {/* Temas com banco reduzido (< 10 questões válidas) fora do pódio */}
        {reducedTemasWithProgress.length > 0 && (
          <div className="border-t border-black/5 pt-3 dark:border-white/[0.06]">
            <button
              type="button"
              onClick={() => setShowReducedBank((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-white transition cursor-pointer tabular-nums"
            >
              <span>
                Temas com banco reduzido ({reducedTemasWithProgress.length} fora do pódio Top 3)
              </span>
              {showReducedBank ? (
                <ChevronUp size={14} strokeWidth={1.5} />
              ) : (
                <ChevronDown size={14} strokeWidth={1.5} />
              )}
            </button>

            {showReducedBank && (
              <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {reducedTemasWithProgress.map((tema) => (
                  <button
                    key={tema.temaSlug}
                    type="button"
                    onClick={() =>
                      onPracticeTema({
                        topicLabel: tema.temaLabel,
                        matchedTema: tema.temaLabel,
                        grandeAreaId: tema.grandeAreaId,
                        status: 'todas',
                        entrySource: 'tema_card',
                      })
                    }
                    className="flex items-center justify-between gap-2 rounded-xl border border-black/5 bg-[#F5F5F7]/60 px-3 py-2 text-left text-xs hover:border-[#007AFF]/40 dark:border-white/[0.06] dark:bg-[#0B0F17] transition cursor-pointer"
                  >
                    <span className="font-medium text-[#1D1D1F] dark:text-slate-200 truncate">
                      {tema.temaLabel}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#86868B]">
                      Banco reduzido ({tema.answeredUnique}/{tema.bankValidCount})
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
