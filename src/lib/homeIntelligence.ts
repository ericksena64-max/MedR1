import { GRANDES_AREAS } from '../data/taxonomy';
import { BASE_SEED_FLASHCARD_IDS } from '../data/flashcardsSeed';
import type {
  CutoffTargetConfig,
  Flashcard,
  GrandeAreaId,
  MedicalQuestion,
  SimuladoRecord,
  UserAnswerRecord,
} from '../types/medical';
import {
  getCanonicalTemas,
  resolveDayBudget,
  toLocalDateKey,
  type ScheduleConfigV2,
} from './annualStudyPlan';
import { computeUrgencyAdjustedExamWeights } from './examCalendar';
import {
  buildBankIncidenceByBoard,
  normalizeMedicalText,
  questionMatchesTargetBoard,
  resolveTopicIncidenceFromBank,
  type TargetExamBoard,
} from './examWeights';
import { computeRetrievability, isCardDueToday } from './srs';
import type { WeeklyScheduleResultV2 } from './weeklySchedule';
import {
  calcularEstimativaResidencia,
  identificarGargaloPrioritario,
  parseEstimatorConfigJson,
  type AreaMedica,
  type ConfiguracaoProva,
  type DesempenhoArea,
} from './residenciaEstimator';
import {
  computeCutoffProjection,
  type CutoffProjectionResult,
  type SimuladoChartPoint,
} from './cutoffProjection';

export interface HomeAreaInput {
  grandeAreaId: GrandeAreaId;
  label: string;
  shortLabel: string;
  answered: number;
  correct: number;
}

export interface HomeAreaTableRow {
  grandeAreaId: GrandeAreaId;
  label: string;
  shortLabel: string;
  weightPct: number;
  answered: number;
  correct: number;
  accuracyPct: number;
  ci95: [number, number];
  belowMinSample: boolean;
}

export interface HomeBottleneck {
  grandeAreaId: GrandeAreaId;
  label: string;
  shortLabel: string;
  accuracyPct: number;
  answered: number;
  potentialScoreGain: number;
  potentialApprovalGainPp: number;
}

export interface HomeIntelligenceInput {
  areaRows: HomeAreaInput[];
  simulados: SimuladoRecord[];
  cutoffTarget: CutoffTargetConfig;
  estimatorConfig: ConfiguracaoProva;
}

export interface HomeIntelligenceSummary {
  hasSufficientData: boolean;
  projectedScore: number;
  ci95: [number, number];
  predictionInterval95: [number, number];
  approvalProbabilityPct: number;
  cutoffScore: number;
  cutoffSd: number;
  operationalTarget: number;
  distanceToCutoff: number;
  distanceToOperational: number;
  totalExamQuestions: number;
  usarSuavizacaoLaplace: boolean;
  bottleneck: HomeBottleneck | null;
  areaTableRows: HomeAreaTableRow[];
  trajectoryPoints: SimuladoChartPoint[];
  cutoffProjection: CutoffProjectionResult;
}

export function readPersistedEstimatorConfig(
  rawJson: string | null,
  fallbackCutoff: number
): ConfiguracaoProva {
  return parseEstimatorConfigJson(rawJson, fallbackCutoff);
}

export function applyTargetExamPresetToEstimatorConfig(
  baseConfig: ConfiguracaoProva,
  preset: { defaultCutoff: number; totalQuestions: number }
): ConfiguracaoProva {
  return {
    ...baseConfig,
    notaCorteMedia: preset.defaultCutoff,
    totalQuestoesProva: preset.totalQuestions,
  };
}

export function buildHomeIntelligenceSummary({
  areaRows,
  simulados,
  cutoffTarget,
  estimatorConfig,
}: HomeIntelligenceInput): HomeIntelligenceSummary {
  const areaById = new Map(areaRows.map((r) => [r.grandeAreaId, r]));

  const desempenho: DesempenhoArea[] = GRANDES_AREAS.map((area) => {
    const row = areaById.get(area.id);
    return {
      area: area.id as AreaMedica,
      acertos: row?.correct ?? 0,
      total: row?.answered ?? 0,
      peso: 0.2,
    };
  });

  const estimativa = calcularEstimativaResidencia(desempenho, estimatorConfig);
  const gargalo = identificarGargaloPrioritario(desempenho, estimatorConfig, estimativa, 10);
  const cutoffProjection = computeCutoffProjection(simulados, cutoffTarget);

  const areaTableRows: HomeAreaTableRow[] = estimativa.detalhePorArea.map((detalhe) => {
    const meta = GRANDES_AREAS.find((a) => a.id === detalhe.area);
    const inputRow = areaById.get(detalhe.area);
    return {
      grandeAreaId: detalhe.area,
      label: inputRow?.label ?? meta?.name ?? detalhe.area,
      shortLabel: inputRow?.shortLabel ?? meta?.shortName ?? detalhe.area,
      weightPct: Math.round(detalhe.peso * 100),
      answered: detalhe.total,
      correct: detalhe.acertos,
      accuracyPct: detalhe.percentual,
      ci95: detalhe.ic95,
      belowMinSample: detalhe.abaixoDoMinimo,
    };
  });

  let bottleneck: HomeBottleneck | null = null;
  if (gargalo) {
    const row = areaTableRows.find((r) => r.grandeAreaId === gargalo.area);
    bottleneck = {
      grandeAreaId: gargalo.area,
      label: row?.label ?? gargalo.area,
      shortLabel: row?.shortLabel ?? gargalo.area,
      accuracyPct: gargalo.percentualAtual,
      answered: row?.answered ?? 0,
      potentialScoreGain: gargalo.ganhoNotaGeral,
      potentialApprovalGainPp: gargalo.ganhoProbabilidadePp,
    };
  } else if (areaTableRows.length > 0) {
    const lowest = [...areaTableRows].sort((a, b) => a.accuracyPct - b.accuracyPct)[0];
    bottleneck = {
      grandeAreaId: lowest.grandeAreaId,
      label: lowest.label,
      shortLabel: lowest.shortLabel,
      accuracyPct: lowest.accuracyPct,
      answered: lowest.answered,
      potentialScoreGain: 0,
      potentialApprovalGainPp: 0,
    };
  }

  const cutoffScore = Number(estimatorConfig.notaCorteMedia.toFixed(1));
  const operationalTarget = Number(
    Math.min(100, cutoffScore + Math.max(0, cutoffTarget.safetyMargin)).toFixed(1)
  );
  const distanceToCutoff = Number((estimativa.notaEstimada - cutoffScore).toFixed(1));
  const distanceToOperational = Number((estimativa.notaEstimada - operationalTarget).toFixed(1));

  return {
    hasSufficientData: estimativa.status === 'valido',
    projectedScore: estimativa.notaEstimada,
    ci95: estimativa.icDominio95,
    predictionInterval95: estimativa.ipDiaProva95,
    approvalProbabilityPct: estimativa.probabilidadeAprovacao,
    cutoffScore,
    cutoffSd: estimatorConfig.notaCorteDesvioPadrao ?? 0,
    operationalTarget,
    distanceToCutoff,
    distanceToOperational,
    totalExamQuestions: estimatorConfig.totalQuestoesProva,
    usarSuavizacaoLaplace: Boolean(estimatorConfig.usarSuavizacaoLaplace),
    bottleneck,
    areaTableRows,
    trajectoryPoints: cutoffProjection.chartPoints,
    cutoffProjection,
  };
}

// ---------------------------------------------------------------------------
// Canonical Home (Início) & Bayesian / FSRS-6 Priority Engine
// ---------------------------------------------------------------------------

export type HomeDayMode = 'regular' | 'simulado' | 'rest_zero_hours' | 'exam_day';

export type PriorityReasonTag =
  | 'Baixo acerto'
  | 'Alto peso na banca'
  | 'Sem revisar há Xd'
  | 'Retenção FSRS baixa'
  | 'Calibração inicial';

export interface CanonicalAreaSummary {
  grandeAreaId: GrandeAreaId;
  label: string;
  shortLabel: string;
  answeredUnique: number;
  correctUnique: number;
  rawAccuracyPct: number | null;
  calibrationFloor: 25;
  isCalibrated: boolean;
}

export interface CanonicalSubtemaBreakdown {
  subtema: string;
  answeredUnique: number;
  correctUnique: number;
  rawAccuracyPct: number;
}

export interface CanonicalTemaSummary {
  temaSlug: string;
  temaLabel: string;
  grandeAreaId: GrandeAreaId;
  grandeAreaShortLabel: string;
  bankValidCount: number;
  isReducedBank: boolean;
  answeredUnique: number;
  correctUnique: number;
  rawAccuracyPct: number;
  posteriorAccuracy: number;
  boardWeight: number;
  hybridRetention: number;
  priorityScore: number;
  isCalibrated: boolean;
  reasonTag: PriorityReasonTag;
  reasonDetail: string;
  subtemas: CanonicalSubtemaBreakdown[];
}

export interface RecommendedSessionPlan {
  dayMode: HomeDayMode;
  targetQuestionCount: number;
  estimatedMinutes: number;
  questionIds: string[];
  primaryTemaLabels: string[];
  source: 'annual_schedule_v2' | 'priority_fallback' | 'light_review';
  simuladoMetadata?: {
    title: string;
    targetBoard: string;
    questionCount: number;
  };
}

export interface CanonicalHomeIntelligence {
  totalValidAnsweredUnique: number;
  isColdStart: boolean;
  calibratedTemasCount: number;
  realDueFlashcardsCount: number;
  areas: CanonicalAreaSummary[];
  allTemas: CanonicalTemaSummary[];
  topStrengths: CanonicalTemaSummary[];
  topWeaknesses: CanonicalTemaSummary[];
  reducedBankTemas: CanonicalTemaSummary[];
  coldStartCandidates: CanonicalTemaSummary[];
  recommendedSession: RecommendedSessionPlan;
}

export interface CanonicalHomeIntelligenceInput {
  questions: readonly MedicalQuestion[];
  answers: Record<string, UserAnswerRecord> | readonly UserAnswerRecord[];
  flashcards: readonly Flashcard[];
  scheduleConfig?: ScheduleConfigV2;
  scheduleV2?: WeeklyScheduleResultV2;
  now?: Date;
}

const TEMA_FLOOR = 10;
const AREA_FLOOR = 25;
const BAYES_GLOBAL_PRIOR_WEIGHT = 15;
const BAYES_GLOBAL_PRIOR_RATE = 0.6;
const BAYES_AREA_PRIOR_WEIGHT = 10;
const BAYES_TEMA_SMOOTHING = 6;
const MIN_RECYCLE_MISSED_DAYS = 7;

const DAY_MS = 86_400_000;

function round1(value: number): number {
  return Number(value.toFixed(1));
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

function computeMedian(values: readonly number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[mid];
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

const CANONICAL_TEMAS = getCanonicalTemas();
const CANONICAL_TEMA_BY_SLUG = new Map(CANONICAL_TEMAS.map((t) => [t.temaSlug, t]));
const CANONICAL_TEMA_BY_NORM_LABEL = new Map<string, string>();
const CANONICAL_SUBTEMA_TO_TEMA_SLUG = new Map<string, string>();

for (const tema of CANONICAL_TEMAS) {
  CANONICAL_TEMA_BY_NORM_LABEL.set(normalizeMedicalText(tema.temaLabel), tema.temaSlug);
  for (const sub of tema.subtemas) {
    CANONICAL_SUBTEMA_TO_TEMA_SLUG.set(
      normalizeMedicalText(sub.subtemaLabel),
      tema.temaSlug
    );
  }
}

function resolveQuestionTemaSlug(q: MedicalQuestion): string | null {
  if (q.temaSlug && CANONICAL_TEMA_BY_SLUG.has(q.temaSlug)) {
    return q.temaSlug;
  }
  const normTema = normalizeMedicalText(q.tema ?? '');
  if (normTema && CANONICAL_TEMA_BY_NORM_LABEL.has(normTema)) {
    return CANONICAL_TEMA_BY_NORM_LABEL.get(normTema)!;
  }
  const normSub = normalizeMedicalText(q.subtema ?? '');
  if (normSub && CANONICAL_SUBTEMA_TO_TEMA_SLUG.has(normSub)) {
    return CANONICAL_SUBTEMA_TO_TEMA_SLUG.get(normSub)!;
  }
  if (normTema) {
    const candidates = CANONICAL_TEMAS.filter((t) => {
      if (q.grandeAreaId && t.grandeAreaId !== q.grandeAreaId) return false;
      const nt = normalizeMedicalText(t.temaLabel);
      return nt.includes(normTema) || normTema.includes(nt);
    });
    if (candidates.length === 1) return candidates[0].temaSlug;
  }
  return null;
}

/**
 * Counts only real due FSRS-6 reviews (reviewed cards with stability > 0, or
 * user-created cards outside the untouched initial seed decks).
 */
export function countRealDueFsrsFlashcards(
  flashcards: readonly Flashcard[],
  now: Date = new Date()
): number {
  let count = 0;
  for (const card of flashcards) {
    if (!isCardDueToday(card, now)) continue;
    const isReviewedActive =
      card.state !== 'New' && card.reps >= 1 && card.stability > 0;
    const isUserCreated =
      !card.id.startsWith('fc-anki-') && !BASE_SEED_FLASHCARD_IDS.has(card.id);
    if (isReviewedActive || isUserCreated) {
      count += 1;
    }
  }
  return count;
}

/**
 * Resolves a Flashcard to a canonical `temaSlug` in 3 deterministic steps:
 * 1) inherit from linked `questionId` when present in `questionById`
 * 2) match normalized `card.tema` / `card.subtema` against canonical taxonomy
 * 3) return `null` when unmatched (caller places it in `geral_${grandeAreaId}`)
 */
export function resolveFlashcardTemaSlug(
  card: Flashcard,
  questionById: ReadonlyMap<string, MedicalQuestion>
): string | null {
  if (card.questionId) {
    const linked = questionById.get(card.questionId);
    if (linked) {
      const resolved = resolveQuestionTemaSlug(linked);
      if (resolved) return resolved;
    }
  }

  const normTema = normalizeMedicalText(card.tema ?? '');
  if (normTema) {
    const exact = CANONICAL_TEMA_BY_NORM_LABEL.get(normTema);
    if (exact) return exact;

    // Handle legacy slash labels like "Cirurgia / Pré e Pós-Operatório"
    const segments = (card.tema ?? '')
      .split('/')
      .map((s) => normalizeMedicalText(s))
      .filter((s) => s.length >= 4);

    for (const seg of segments) {
      const segExact = CANONICAL_TEMA_BY_NORM_LABEL.get(seg);
      if (segExact) return segExact;
      const segSub = CANONICAL_SUBTEMA_TO_TEMA_SLUG.get(seg);
      if (segSub) return segSub;
    }

    const partialMatches = CANONICAL_TEMAS.filter((t) => {
      if (card.grandeAreaId && t.grandeAreaId !== card.grandeAreaId) return false;
      const nt = normalizeMedicalText(t.temaLabel);
      return (
        nt.includes(normTema) ||
        normTema.includes(nt) ||
        segments.some((seg) => nt.includes(seg) || seg.includes(nt))
      );
    });
    if (partialMatches.length === 1) {
      return partialMatches[0].temaSlug;
    }
  }

  const normSub = normalizeMedicalText(card.subtema ?? '');
  if (normSub && CANONICAL_SUBTEMA_TO_TEMA_SLUG.has(normSub)) {
    return CANONICAL_SUBTEMA_TO_TEMA_SLUG.get(normSub)!;
  }

  return null;
}

function normalizeAnswersMap(
  answers: Record<string, UserAnswerRecord> | readonly UserAnswerRecord[],
  validQuestionById: ReadonlyMap<string, MedicalQuestion>
): Map<string, UserAnswerRecord> {
  const map = new Map<string, UserAnswerRecord>();
  const list = Array.isArray(answers)
    ? (answers as readonly UserAnswerRecord[])
    : Object.values(answers as Record<string, UserAnswerRecord>);

  for (const record of list) {
    if (!record || !record.questionId) continue;
    if (!validQuestionById.has(record.questionId)) continue;
    const prev = map.get(record.questionId);
    if (!prev) {
      map.set(record.questionId, record);
      continue;
    }
    const prevMs = Date.parse(prev.answeredAt);
    const nextMs = Date.parse(record.answeredAt);
    if (!Number.isFinite(prevMs) || (Number.isFinite(nextMs) && nextMs >= prevMs)) {
      map.set(record.questionId, record);
    }
  }
  return map;
}

export interface BuildRecommendedQueueInput {
  validQuestions: readonly MedicalQuestion[];
  validAnswersByQId: ReadonlyMap<string, UserAnswerRecord>;
  temas: readonly CanonicalTemaSummary[];
  scheduleConfig?: ScheduleConfigV2;
  scheduleV2?: WeeklyScheduleResultV2;
  now?: Date;
}

export function buildRecommendedSessionQueue({
  validQuestions,
  validAnswersByQId,
  temas,
  scheduleConfig,
  scheduleV2,
  now = new Date(),
}: BuildRecommendedQueueInput): RecommendedSessionPlan {
  const todayKey = toLocalDateKey(now);
  const todayPlan =
    scheduleV2?.todayPlan ??
    scheduleV2?.days.find((d) => d.dateKey === todayKey) ??
    null;
  const budget = scheduleConfig ? resolveDayBudget(todayKey, scheduleConfig) : null;

  const isExamDayOrEve = Boolean(
    todayPlan?.isExamDay ||
      todayPlan?.isExamEve ||
      budget?.isExamDay ||
      budget?.isExamEve
  );
  const isConfigured = Boolean(scheduleConfig?.isConfigured);
  const hasSimuladoBlock = Boolean(
    isConfigured && todayPlan?.blocks.some((b) => b.kind === 'simulado')
  );
  const isZeroHoursDay = Boolean(
    isConfigured &&
      ((todayPlan && (!todayPlan.isActive || todayPlan.hours <= 0)) ||
        (budget && budget.effectiveHours <= 0))
  );

  let dayMode: HomeDayMode = 'regular';
  if (isExamDayOrEve) {
    dayMode = 'exam_day';
  } else if (hasSimuladoBlock) {
    dayMode = 'simulado';
  } else if (isZeroHoursDay) {
    dayMode = 'rest_zero_hours';
  }

  const targetBoards: TargetExamBoard[] =
    scheduleConfig && scheduleConfig.targetExams.length > 0
      ? scheduleConfig.targetExams
      : ['UEPA'];
  const primaryBoard = targetBoards[0] ?? 'UEPA';

  const targetCount = dayMode === 'regular' ? 18 : 15;
  const temaBySlug = new Map(temas.map((t) => [t.temaSlug, t]));

  // Determine ordered candidate tema slugs
  const scheduledTemaSlugs: string[] = [];
  if (isConfigured && dayMode === 'regular' && todayPlan) {
    for (const block of todayPlan.blocks) {
      if (
        block.temaSlug &&
        temaBySlug.has(block.temaSlug) &&
        !scheduledTemaSlugs.includes(block.temaSlug)
      ) {
        scheduledTemaSlugs.push(block.temaSlug);
      }
    }
    scheduledTemaSlugs.sort((a, b) => {
      const ta = temaBySlug.get(a)!;
      const tb = temaBySlug.get(b)!;
      if (tb.priorityScore !== ta.priorityScore) return tb.priorityScore - ta.priorityScore;
      return a.localeCompare(b);
    });
  }

  const totalAnswered = validAnswersByQId.size;
  const fallbackRanked = [...temas]
    .filter((t) => t.bankValidCount > 0)
    .sort((a, b) => {
      if (totalAnswered < 10) {
        if (b.boardWeight !== a.boardWeight) return b.boardWeight - a.boardWeight;
        return a.temaSlug.localeCompare(b.temaSlug);
      }
      if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
      if (b.boardWeight !== a.boardWeight) return b.boardWeight - a.boardWeight;
      return a.temaSlug.localeCompare(b.temaSlug);
    })
    .map((t) => t.temaSlug);

  const orderedCandidateSlugs: string[] = [...scheduledTemaSlugs];
  for (const slug of fallbackRanked) {
    if (!orderedCandidateSlugs.includes(slug)) {
      orderedCandidateSlugs.push(slug);
    }
  }

  // Group valid questions per temaSlug in preference buckets:
  // 1) unseen (target board first, balanced by subtema), 2) missed >= 7d ago (oldest first), 3) other >= 30d ago
  const nowMs = now.getTime();
  const bucketsByTema = new Map<
    string,
    {
      unseen: MedicalQuestion[];
      missedAged: MedicalQuestion[];
      reviewAged: MedicalQuestion[];
    }
  >();

  for (const q of validQuestions) {
    const slug = resolveQuestionTemaSlug(q);
    if (!slug) continue;
    let bucket = bucketsByTema.get(slug);
    if (!bucket) {
      bucket = { unseen: [], missedAged: [], reviewAged: [] };
      bucketsByTema.set(slug, bucket);
    }
    const ans = validAnswersByQId.get(q.id);
    if (!ans) {
      bucket.unseen.push(q);
    } else {
      const ageDays = Math.max(0, (nowMs - Date.parse(ans.answeredAt)) / DAY_MS);
      if (!ans.isCorrect && ageDays >= MIN_RECYCLE_MISSED_DAYS) {
        bucket.missedAged.push(q);
      } else if (ageDays >= 30) {
        bucket.reviewAged.push(q);
      }
    }
  }

  for (const bucket of bucketsByTema.values()) {
    bucket.unseen.sort((a, b) => {
      const aMatch = targetBoards.some((board) => questionMatchesTargetBoard(a, board)) ? 1 : 0;
      const bMatch = targetBoards.some((board) => questionMatchesTargetBoard(b, board)) ? 1 : 0;
      if (bMatch !== aMatch) return bMatch - aMatch;
      return (b.ano ?? 0) - (a.ano ?? 0);
    });
    const sortByOldestAnswer = (a: MedicalQuestion, b: MedicalQuestion) => {
      const ta = Date.parse(validAnswersByQId.get(a.id)?.answeredAt ?? '');
      const tb = Date.parse(validAnswersByQId.get(b.id)?.answeredAt ?? '');
      return (Number.isFinite(ta) ? ta : 0) - (Number.isFinite(tb) ? tb : 0);
    };
    bucket.missedAged.sort(sortByOldestAnswer);
    bucket.reviewAged.sort(sortByOldestAnswer);
  }

  // Round-robin interleave across top 3 candidate temas first, then expand if pool is small
  const selectedIds: string[] = [];
  const selectedSet = new Set<string>();
  const selectedTemaCounts = new Map<string, number>();

  const pickNextFromTema = (slug: string, allowAgedReview: boolean): boolean => {
    const bucket = bucketsByTema.get(slug);
    if (!bucket) return false;
    const pool =
      bucket.unseen.length > 0
        ? bucket.unseen
        : bucket.missedAged.length > 0
        ? bucket.missedAged
        : allowAgedReview && bucket.reviewAged.length > 0
        ? bucket.reviewAged
        : null;
    if (!pool) return false;
    while (pool.length > 0) {
      const q = pool.shift()!;
      if (selectedSet.has(q.id)) continue;
      selectedSet.add(q.id);
      selectedIds.push(q.id);
      selectedTemaCounts.set(slug, (selectedTemaCounts.get(slug) ?? 0) + 1);
      return true;
    }
    return false;
  };

  const primaryPoolSlugs = orderedCandidateSlugs.slice(0, 3);
  let madeProgress = true;
  while (selectedIds.length < targetCount && madeProgress) {
    madeProgress = false;
    for (const slug of primaryPoolSlugs) {
      if (selectedIds.length >= targetCount) break;
      if (pickNextFromTema(slug, false)) {
        madeProgress = true;
      }
    }
  }

  // Backfill from remaining ordered temas (unseen/missed >= 7d) if top 3 ran dry
  if (selectedIds.length < targetCount) {
    for (const slug of orderedCandidateSlugs.slice(3)) {
      while (selectedIds.length < targetCount && pickNextFromTema(slug, false)) {
        // fill up to targetCount
      }
      if (selectedIds.length >= targetCount) break;
    }
  }

  // Final backfill with aged review questions (>= 30d) if still under target
  if (selectedIds.length < targetCount) {
    for (const slug of orderedCandidateSlugs) {
      while (selectedIds.length < targetCount && pickNextFromTema(slug, true)) {
        // fill
      }
      if (selectedIds.length >= targetCount) break;
    }
  }

  const primaryTemaLabels = Array.from(selectedTemaCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([slug]) => temaBySlug.get(slug)?.temaLabel ?? slug);

  const source: RecommendedSessionPlan['source'] =
    dayMode === 'rest_zero_hours' || dayMode === 'exam_day'
      ? 'light_review'
      : scheduledTemaSlugs.length > 0
      ? 'annual_schedule_v2'
      : 'priority_fallback';

  let simuladoMetadata: RecommendedSessionPlan['simuladoMetadata'];
  if (dayMode === 'simulado') {
    const simuladoBlock = todayPlan?.blocks.find((b) => b.kind === 'simulado');
    const boardQuestionsCount = validQuestions.filter((q) =>
      questionMatchesTargetBoard(q, primaryBoard)
    ).length;
    simuladoMetadata = {
      title: simuladoBlock?.temaLabel ?? `Simulado · ${primaryBoard}`,
      targetBoard: primaryBoard,
      questionCount:
        simuladoBlock?.estimatedQuestions ??
        (boardQuestionsCount > 0 ? Math.min(100, boardQuestionsCount) : 100),
    };
  }

  return {
    dayMode,
    targetQuestionCount: selectedIds.length,
    estimatedMinutes: Math.max(10, Math.round(selectedIds.length * 1.5)),
    questionIds: selectedIds,
    primaryTemaLabels,
    source,
    simuladoMetadata,
  };
}

export function buildCanonicalHomeIntelligence({
  questions,
  answers,
  flashcards,
  scheduleConfig,
  scheduleV2,
  now = new Date(),
}: CanonicalHomeIntelligenceInput): CanonicalHomeIntelligence {
  const nowMs = now.getTime();
  const validQuestions = questions.filter((q) => q && !q.anulada && !q.desatualizada);
  const validQuestionById = new Map(validQuestions.map((q) => [q.id, q]));
  const validAnswersByQId = normalizeAnswersMap(answers, validQuestionById);

  // Tally Grande Área unique valid counts and global totals
  const areaAnswered = new Map<GrandeAreaId, number>();
  const areaCorrect = new Map<GrandeAreaId, number>();
  let totalAnswered = 0;
  let totalCorrect = 0;

  // Tally per-Tema bank questions, answered records, and subtema breakdowns
  const temaBankCounts = new Map<string, number>();
  const temaAnswers = new Map<
    string,
    Array<{ question: MedicalQuestion; record: UserAnswerRecord }>
  >();

  for (const q of validQuestions) {
    const tSlug = resolveQuestionTemaSlug(q);
    if (tSlug) {
      temaBankCounts.set(tSlug, (temaBankCounts.get(tSlug) ?? 0) + 1);
    }
    const rec = validAnswersByQId.get(q.id);
    if (!rec) continue;

    totalAnswered += 1;
    if (rec.isCorrect) totalCorrect += 1;
    areaAnswered.set(q.grandeAreaId, (areaAnswered.get(q.grandeAreaId) ?? 0) + 1);
    if (rec.isCorrect) {
      areaCorrect.set(q.grandeAreaId, (areaCorrect.get(q.grandeAreaId) ?? 0) + 1);
    }

    if (tSlug) {
      const arr = temaAnswers.get(tSlug) ?? [];
      arr.push({ question: q, record: rec });
      temaAnswers.set(tSlug, arr);
    }
  }

  const areas: CanonicalAreaSummary[] = GRANDES_AREAS.map((meta) => {
    const answeredUnique = areaAnswered.get(meta.id) ?? 0;
    const correctUnique = areaCorrect.get(meta.id) ?? 0;
    const isCalibrated = answeredUnique >= AREA_FLOOR;
    return {
      grandeAreaId: meta.id,
      label: meta.name,
      shortLabel: meta.shortName,
      answeredUnique,
      correctUnique,
      rawAccuracyPct: isCalibrated ? round1((correctUnique / answeredUnique) * 100) : null,
      calibrationFloor: AREA_FLOOR,
      isCalibrated,
    };
  });

  // Group active FSRS-6 flashcards by resolved canonical temaSlug (unmatched -> null, ignored per-tema)
  const activeFsrsCardsByTema = new Map<string, Flashcard[]>();
  for (const card of flashcards) {
    if (card.state === 'New' || card.stability <= 0 || card.reps < 1) continue;
    const resolvedSlug = resolveFlashcardTemaSlug(card, validQuestionById);
    if (!resolvedSlug) continue;
    const list = activeFsrsCardsByTema.get(resolvedSlug) ?? [];
    list.push(card);
    activeFsrsCardsByTema.set(resolvedSlug, list);
  }

  // Target exam board incidence profile
  const targetExams: TargetExamBoard[] =
    scheduleConfig && scheduleConfig.targetExams.length > 0
      ? scheduleConfig.targetExams
      : ['UEPA'];
  const primaryBoardLabel = targetExams[0] ?? 'UEPA';
  const boardWeights = computeUrgencyAdjustedExamWeights(
    targetExams,
    scheduleConfig?.examDates ?? {},
    now
  );
  const boardProfiles = targetExams.map((board) => ({
    board,
    weight: boardWeights[board] ?? 1 / targetExams.length,
    profile: buildBankIncidenceByBoard(validQuestions as MedicalQuestion[], board),
  }));
  const maxBankCountGlobal = Math.max(
    1,
    ...CANONICAL_TEMAS.map((t) => temaBankCounts.get(t.temaSlug) ?? 0)
  );

  // Global stabilized mean \tilde{\mu}_0
  const mu0 =
    (totalCorrect + BAYES_GLOBAL_PRIOR_WEIGHT * BAYES_GLOBAL_PRIOR_RATE) /
    (totalAnswered + BAYES_GLOBAL_PRIOR_WEIGHT);

  const areaShortById = new Map(GRANDES_AREAS.map((a) => [a.id, a.shortName]));

  const allTemas: CanonicalTemaSummary[] = CANONICAL_TEMAS.map((tema) => {
    const bankValidCount = temaBankCounts.get(tema.temaSlug) ?? 0;
    const isReducedBank = bankValidCount < TEMA_FLOOR;
    const records = temaAnswers.get(tema.temaSlug) ?? [];
    const answeredUnique = records.length;
    const correctUnique = records.filter((r) => r.record.isCorrect).length;
    const rawAccuracyPct =
      answeredUnique > 0 ? round1((correctUnique / answeredUnique) * 100) : 0;

    // Leave-one-out Grande Área prior \tilde{\mu}_{A \setminus t}
    const parentAnswered = areaAnswered.get(tema.grandeAreaId) ?? 0;
    const parentCorrect = areaCorrect.get(tema.grandeAreaId) ?? 0;
    const areaExclAnswered = Math.max(0, parentAnswered - answeredUnique);
    const areaExclCorrect = Math.max(0, parentCorrect - correctUnique);
    const muAreaExcl =
      (areaExclCorrect + BAYES_AREA_PRIOR_WEIGHT * mu0) /
      (areaExclAnswered + BAYES_AREA_PRIOR_WEIGHT);

    // Single Bayesian smoothing (m = 6)
    const posteriorAccuracy =
      (correctUnique + BAYES_TEMA_SMOOTHING * muAreaExcl) /
      (answeredUnique + BAYES_TEMA_SMOOTHING);

    // Temporal question decay R_Q(t)
    const agesDays = records
      .map((r) => {
        const ms = Date.parse(r.record.answeredAt);
        return Number.isFinite(ms) ? Math.max(0, (nowMs - ms) / DAY_MS) : 0;
      })
      .sort((a, b) => a - b);

    const dtRecent = agesDays[0] ?? 0;
    const dtLast5 = computeMedian(agesDays.slice(0, 5));
    const dtEff = answeredUnique === 0 ? 0 : 0.6 * dtRecent + 0.4 * dtLast5;
    const halfLifeQ = 18 + 30 * posteriorAccuracy;
    const questionDecay =
      answeredUnique === 0 ? 0.5 : Math.max(0.15, Math.pow(2, -dtEff / halfLifeQ));

    // Active FSRS-6 retrievability blend (>= 3 active cards)
    const activeCards = activeFsrsCardsByTema.get(tema.temaSlug) ?? [];
    let meanFsrs = 0;
    if (activeCards.length > 0) {
      let sumR = 0;
      for (const fc of activeCards) {
        const lastMs = fc.lastReviewedAt ? Date.parse(fc.lastReviewedAt) : NaN;
        const elapsed = Number.isFinite(lastMs)
          ? Math.max(0, (nowMs - lastMs) / DAY_MS)
          : Math.max(0, fc.elapsed_days ?? 0);
        sumR += computeRetrievability(elapsed, fc.stability);
      }
      meanFsrs = sumR / activeCards.length;
    }

    const usedFsrsBlend = activeCards.length >= 3;
    const alpha = usedFsrsBlend
      ? Math.min(0.7, activeCards.length / (activeCards.length + 2))
      : 0;
    const hybridRetention = Number(
      (usedFsrsBlend
        ? alpha * meanFsrs + (1 - alpha) * questionDecay
        : questionDecay
      ).toFixed(4)
    );

    // Target board weight W_banca(t) in [0.70, 1.30]
    let weightedIncidence = 0;
    let totalWeightUsed = 0;
    let allProfilesFallback = true;
    for (const bp of boardProfiles) {
      if (!bp.profile.usedFallback) allProfilesFallback = false;
      const res = resolveTopicIncidenceFromBank(
        tema.temaLabel,
        tema.grandeAreaId,
        bp.profile
      );
      weightedIncidence += bp.weight * res.incidence;
      totalWeightUsed += bp.weight;
    }
    const incidence = allProfilesFallback
      ? bankValidCount / maxBankCountGlobal
      : totalWeightUsed > 0
      ? weightedIncidence / totalWeightUsed
      : bankValidCount / maxBankCountGlobal;
    const boardWeight = Number((0.7 + 0.6 * clamp01(incidence)).toFixed(4));

    const priorityScore = Number(
      (
        (1 - posteriorAccuracy) *
        boardWeight *
        (1 + 0.45 * (1 - hybridRetention))
      ).toFixed(6)
    );

    const isCalibrated = answeredUnique >= TEMA_FLOOR && !isReducedBank;

    // Explainable short reason tag & detail
    let reasonTag: PriorityReasonTag;
    let reasonDetail: string;
    if (!isCalibrated) {
      reasonTag = 'Calibração inicial';
      reasonDetail = isReducedBank
        ? `Banco reduzido (${answeredUnique}/${bankValidCount})`
        : `Faltam ${TEMA_FLOOR - answeredUnique} inéditas`;
    } else if (usedFsrsBlend && meanFsrs < 0.75 && 1 - meanFsrs >= 1 - questionDecay) {
      reasonTag = 'Retenção FSRS baixa';
      reasonDetail = `Retenção FSRS em ${Math.round(meanFsrs * 100)}%`;
    } else if (dtEff >= 10 && questionDecay < 0.78) {
      reasonTag = 'Sem revisar há Xd';
      reasonDetail = `Sem revisar há ${Math.round(dtEff)}d`;
    } else if (boardWeight >= 1.05) {
      reasonTag = 'Alto peso na banca';
      reasonDetail = `Alto peso ${primaryBoardLabel}`;
    } else {
      reasonTag = 'Baixo acerto';
      reasonDetail = `${Math.round(rawAccuracyPct)}% de acerto`;
    }

    // Raw subtema breakdown for click-to-expand inspection
    const subMap = new Map<string, { answered: number; correct: number }>();
    for (const r of records) {
      const label = r.question.subtema?.trim() || 'Geral';
      const entry = subMap.get(label) ?? { answered: 0, correct: 0 };
      entry.answered += 1;
      if (r.record.isCorrect) entry.correct += 1;
      subMap.set(label, entry);
    }
    const subtemas: CanonicalSubtemaBreakdown[] = Array.from(subMap.entries())
      .map(([subtema, stat]) => ({
        subtema,
        answeredUnique: stat.answered,
        correctUnique: stat.correct,
        rawAccuracyPct: round1((stat.correct / stat.answered) * 100),
      }))
      .sort((a, b) => {
        if (b.answeredUnique !== a.answeredUnique) {
          return b.answeredUnique - a.answeredUnique;
        }
        if (a.rawAccuracyPct !== b.rawAccuracyPct) {
          return a.rawAccuracyPct - b.rawAccuracyPct;
        }
        return a.subtema.localeCompare(b.subtema);
      });

    return {
      temaSlug: tema.temaSlug,
      temaLabel: tema.temaLabel,
      grandeAreaId: tema.grandeAreaId,
      grandeAreaShortLabel: areaShortById.get(tema.grandeAreaId) ?? tema.grandeAreaId,
      bankValidCount,
      isReducedBank,
      answeredUnique,
      correctUnique,
      rawAccuracyPct,
      posteriorAccuracy: Number(posteriorAccuracy.toFixed(4)),
      boardWeight,
      hybridRetention,
      priorityScore,
      isCalibrated,
      reasonTag,
      reasonDetail,
      subtemas,
    };
  });

  const calibratedTemas = allTemas.filter((t) => t.isCalibrated);

  const topStrengths = calibratedTemas
    .filter((t) => t.posteriorAccuracy >= 0.7)
    .sort((a, b) => {
      if (b.posteriorAccuracy !== a.posteriorAccuracy) {
        return b.posteriorAccuracy - a.posteriorAccuracy;
      }
      if (b.answeredUnique !== a.answeredUnique) {
        return b.answeredUnique - a.answeredUnique;
      }
      return a.temaSlug.localeCompare(b.temaSlug);
    })
    .slice(0, 3);

  const strengthSlugs = new Set(topStrengths.map((t) => t.temaSlug));

  const topWeaknesses = calibratedTemas
    .filter((t) => !strengthSlugs.has(t.temaSlug) && t.posteriorAccuracy < 0.8)
    .sort((a, b) => {
      if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
      if (b.boardWeight !== a.boardWeight) return b.boardWeight - a.boardWeight;
      if (a.answeredUnique !== b.answeredUnique) return a.answeredUnique - b.answeredUnique;
      return a.temaSlug.localeCompare(b.temaSlug);
    })
    .slice(0, 3);

  const reducedBankTemas = allTemas
    .filter((t) => t.isReducedBank)
    .sort((a, b) => {
      if (b.answeredUnique !== a.answeredUnique) return b.answeredUnique - a.answeredUnique;
      if (b.bankValidCount !== a.bankValidCount) return b.bankValidCount - a.bankValidCount;
      return a.temaSlug.localeCompare(b.temaSlug);
    });

  const coldStartCandidates = allTemas
    .filter((t) => !t.isReducedBank && !t.isCalibrated && t.bankValidCount > 0)
    .sort((a, b) => {
      if (b.answeredUnique !== a.answeredUnique) return b.answeredUnique - a.answeredUnique;
      if (b.boardWeight !== a.boardWeight) return b.boardWeight - a.boardWeight;
      return a.temaSlug.localeCompare(b.temaSlug);
    })
    .slice(0, 3);

  const recommendedSession = buildRecommendedSessionQueue({
    validQuestions,
    validAnswersByQId,
    temas: allTemas,
    scheduleConfig,
    scheduleV2,
    now,
  });

  return {
    totalValidAnsweredUnique: totalAnswered,
    isColdStart: calibratedTemas.length === 0,
    calibratedTemasCount: calibratedTemas.length,
    realDueFlashcardsCount: countRealDueFsrsFlashcards(flashcards, now),
    areas,
    allTemas,
    topStrengths,
    topWeaknesses,
    reducedBankTemas,
    coldStartCandidates,
    recommendedSession,
  };
}
