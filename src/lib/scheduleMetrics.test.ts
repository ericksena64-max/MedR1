import { describe, expect, it } from 'vitest';
import type { UserAnswerRecord } from '../types/medical';
import {
  createDefaultScheduleConfigV2,
  getCanonicalTemas,
  projectAnnualMacroPlan,
} from './annualStudyPlan';
import { computeScheduleHealthMetrics } from './scheduleMetrics';
import { parseIsoDateLocal } from './examCalendar';

describe('scheduleMetrics — 4 indicadores anti-abandono', () => {
  it('calcula aderência semanal, pressão de revisão, recuperação pós-ausência <=48h e cobertura Pareto', () => {
    const ref = parseIsoDateLocal('2026-04-14')!;
    const config = createDefaultScheduleConfigV2(ref);
    config.activationDate = '2026-04-01';
    config.hoursByWeekday = { 0: 0, 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2 };
    config.examDates = { UEPA: '2026-11-15' };

    const tema0 = getCanonicalTemas()[0];
    const sub0 = tema0.subtemas[0];

    // Student missed 2 active days (Apr 6, Apr 7), then studied Apr 8, 9, 10, 11, 13, 14
    const studyDates = [
      '2026-04-08T10:00:00.000Z',
      '2026-04-09T10:00:00.000Z',
      '2026-04-10T10:00:00.000Z',
      '2026-04-11T10:00:00.000Z',
      '2026-04-13T10:00:00.000Z',
      '2026-04-14T10:00:00.000Z',
    ];
    const answers: UserAnswerRecord[] = studyDates.map((iso, i) => ({
      questionId: `q-${i}`,
      selectedLetter: 'A',
      isCorrect: true,
      answeredAt: iso,
      mode: 'estudo',
      timeSpentSec: 50,
    }));

    const theoryCompletions = {
      [sub0.subtemaSlug]: {
        subtemaSlug: sub0.subtemaSlug,
        temaSlug: tema0.temaSlug,
        grandeAreaId: tema0.grandeAreaId,
        completedAt: '2026-04-08T10:00:00.000Z',
        rating: 'medio' as const,
        clientUpdatedAt: '2026-04-08T10:00:00.000Z',
      },
    };

    const projection = projectAnnualMacroPlan({
      config,
      theoryCompletions,
      answers,
      flashcards: [],
      questions: [],
      referenceDate: ref,
    });

    const metrics = computeScheduleHealthMetrics({
      config,
      projection,
      theoryCompletions,
      answers,
      flashcards: [],
      questions: [],
      referenceDate: ref,
    });

    expect(metrics.weeklyAdherencePct).toBe(100);
    expect(metrics.reviewPressureIndexPct).toBe(0);
    expect(metrics.lastAbsenceStreakDays).toBeGreaterThanOrEqual(2);
    expect(metrics.postAbsenceRecoveryWithin48h).toBe(true);
    expect(metrics.paretoTotalTemas).toBeGreaterThan(0);
  });
});
