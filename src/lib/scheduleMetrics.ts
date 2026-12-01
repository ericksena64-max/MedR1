/**
 * Telemetria pura dos 4 indicadores anti-abandono do Cronograma Anual v2:
 *   1. Taxa de Aderência Semanal (>= 75%)
 *   2. Índice de Pressão de Revisão (< 20%)
 *   3. Recuperação Pós-Atraso em <= 48h (após >= 2 dias consecutivos sem estudo)
 *   4. Cobertura Pareto Pré-Reta Final (>= 85% dos temas Pareto 80%)
 */
import type { Flashcard, MedicalQuestion, UserAnswerRecord } from '../types/medical';
import {
  addDaysLocalKey,
  diffDaysLocalKeys,
  resolveDayBudget,
  toLocalDateKey,
  type AnnualMacroPlanProjection,
  type ScheduleConfigV2,
  type TheoryCompletion,
} from './annualStudyPlan';
import { normalizeLocalMidnight } from './examCalendar';

export interface ScheduleHealthMetrics {
  /** % of active planned days in last 7 days with recorded study activity (target >= 75%). */
  weeklyAdherencePct: number | null;
  activePlannedDays7d: number;
  completedActiveDays7d: number;
  /** % of active days in last 14 days where review demand hit the phase reviewCap (target < 20%). */
  reviewPressureIndexPct: number | null;
  reviewCapHitDays14d: number;
  activeDays14d: number;
  /** Whether the student resumed within 48h after the most recent >= 2-day absence streak. */
  postAbsenceRecoveryWithin48h: boolean | null;
  lastAbsenceStreakDays: number;
  recoveryHoursAfterAbsence: number | null;
  /** % of top-80% Pareto temas touched (answers or theory) before Reta Final (target >= 85%). */
  paretoPreRetaFinalCoveragePct: number;
  paretoCoveredTemas: number;
  paretoTotalTemas: number;
}

export interface ComputeScheduleHealthMetricsInput {
  config: ScheduleConfigV2;
  projection: AnnualMacroPlanProjection;
  theoryCompletions: Record<string, TheoryCompletion>;
  answers: readonly UserAnswerRecord[];
  flashcards: readonly Flashcard[];
  questions: readonly MedicalQuestion[];
  referenceDate?: Date;
}

export function computeScheduleHealthMetrics(
  input: ComputeScheduleHealthMetricsInput
): ScheduleHealthMetrics {
  const ref = normalizeLocalMidnight(input.referenceDate ?? new Date());
  const todayKey = toLocalDateKey(ref);
  const { config, projection, theoryCompletions, answers, flashcards, questions } = input;

  // Map all activity dates (answers + theory completions)
  const activityDateKeys = new Set<string>();
  const answeredTemaSlugs = new Set<string>();
  const questionsById = new Map<string, MedicalQuestion>();
  for (const q of questions) {
    questionsById.set(q.id, q);
  }

  for (const ans of answers) {
    const dt = new Date(ans.answeredAt);
    if (!Number.isNaN(dt.getTime())) {
      activityDateKeys.add(toLocalDateKey(dt));
    }
    const q = questionsById.get(ans.questionId);
    if (q?.temaSlug) answeredTemaSlugs.add(q.temaSlug);
  }
  for (const comp of Object.values(theoryCompletions)) {
    const dt = new Date(comp.completedAt);
    if (!Number.isNaN(dt.getTime())) {
      activityDateKeys.add(toLocalDateKey(dt));
    }
    answeredTemaSlugs.add(comp.temaSlug);
  }

  // 1. Weekly adherence (last 7 calendar days up to today)
  let activePlannedDays7d = 0;
  let completedActiveDays7d = 0;
  for (let offset = 6; offset >= 0; offset -= 1) {
    const dKey = addDaysLocalKey(todayKey, -offset);
    if (dKey < config.activationDate) continue;
    const budget = resolveDayBudget(dKey, config);
    if (budget.dailyMinutes <= 0) continue;
    activePlannedDays7d += 1;
    if (activityDateKeys.has(dKey)) {
      completedActiveDays7d += 1;
    }
  }
  const weeklyAdherencePct =
    activePlannedDays7d > 0
      ? Number(((completedActiveDays7d / activePlannedDays7d) * 100).toFixed(1))
      : null;

  // 2. Review pressure index (last 14 calendar days)
  let activeDays14d = 0;
  let reviewCapHitDays14d = 0;
  const dueByDay = new Map<string, number>();
  for (const card of flashcards) {
    if (!card.dueAt) continue;
    const dueDt = new Date(card.dueAt);
    if (Number.isNaN(dueDt.getTime())) continue;
    const dueKey = toLocalDateKey(dueDt);
    dueByDay.set(dueKey, (dueByDay.get(dueKey) ?? 0) + 1);
  }
  const dilutedCountByDay = new Map<string, number>();
  for (const rev of projection.dilutedReviews) {
    dilutedCountByDay.set(
      rev.assignedDateKey,
      (dilutedCountByDay.get(rev.assignedDateKey) ?? 0) + 1
    );
  }

  for (let offset = 13; offset >= 0; offset -= 1) {
    const dKey = addDaysLocalKey(todayKey, -offset);
    if (dKey < config.activationDate) continue;
    const budget = resolveDayBudget(dKey, config);
    if (budget.dailyMinutes <= 0) continue;
    activeDays14d += 1;
    const dueCardsMin = (dueByDay.get(dKey) ?? 0) * 0.5;
    const reviewItemsMin = (dilutedCountByDay.get(dKey) ?? 0) * 15;
    if (dueCardsMin + reviewItemsMin > budget.reviewBudgetMinutes) {
      reviewCapHitDays14d += 1;
    }
  }
  const reviewPressureIndexPct =
    activeDays14d > 0
      ? Number(((reviewCapHitDays14d / activeDays14d) * 100).toFixed(1))
      : null;

  // 3. Post-absence recovery within 48h (scan last 30 days for most recent >=2-day active absence)
  let currentMissStreak = 0;
  let lastAbsenceStreakDays = 0;
  let absenceEndKey: string | null = null;
  let recoveryKey: string | null = null;

  for (let offset = 29; offset >= 0; offset -= 1) {
    const dKey = addDaysLocalKey(todayKey, -offset);
    if (dKey < config.activationDate) continue;
    const budget = resolveDayBudget(dKey, config);
    if (budget.dailyMinutes <= 0) continue;

    if (!activityDateKeys.has(dKey)) {
      currentMissStreak += 1;
      if (currentMissStreak >= 2) {
        lastAbsenceStreakDays = currentMissStreak;
        absenceEndKey = dKey;
        recoveryKey = null;
      }
    } else {
      if (absenceEndKey !== null && recoveryKey === null) {
        recoveryKey = dKey;
      }
      currentMissStreak = 0;
    }
  }

  let postAbsenceRecoveryWithin48h: boolean | null = null;
  let recoveryHoursAfterAbsence: number | null = null;
  if (absenceEndKey !== null) {
    if (recoveryKey !== null) {
      const gapDays = Math.max(0, diffDaysLocalKeys(recoveryKey, absenceEndKey));
      recoveryHoursAfterAbsence = gapDays * 24;
      postAbsenceRecoveryWithin48h = recoveryHoursAfterAbsence <= 48;
    } else {
      const elapsedDays = Math.max(0, diffDaysLocalKeys(todayKey, absenceEndKey));
      recoveryHoursAfterAbsence = elapsedDays * 24;
      postAbsenceRecoveryWithin48h = elapsedDays <= 2 ? null : false;
    }
  }

  // 4. Pareto 80% tema coverage
  const paretoTotalTemas = projection.paretoTemaSlugs.size;
  let paretoCoveredTemas = 0;
  for (const slug of projection.paretoTemaSlugs) {
    if (answeredTemaSlugs.has(slug)) {
      paretoCoveredTemas += 1;
    }
  }
  const paretoPreRetaFinalCoveragePct =
    paretoTotalTemas > 0
      ? Number(((paretoCoveredTemas / paretoTotalTemas) * 100).toFixed(1))
      : 100;

  return {
    weeklyAdherencePct,
    activePlannedDays7d,
    completedActiveDays7d,
    reviewPressureIndexPct,
    reviewCapHitDays14d,
    activeDays14d,
    postAbsenceRecoveryWithin48h,
    lastAbsenceStreakDays,
    recoveryHoursAfterAbsence,
    paretoPreRetaFinalCoveragePct,
    paretoCoveredTemas,
    paretoTotalTemas,
  };
}
