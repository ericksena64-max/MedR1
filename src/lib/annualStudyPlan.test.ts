import { describe, expect, it } from 'vitest';
import type { Flashcard, MedicalQuestion, UserAnswerRecord } from '../types/medical';
import {
  MIGRATION_EPOCH_ISO,
  createDefaultScheduleConfigV2,
  evaluateTemaGraduation,
  getCanonicalTemas,
  migrateScheduleV1ToV2,
  projectAnnualMacroPlan,
  resolveDayBudget,
} from './annualStudyPlan';
import { buildWeeklyScheduleV2 } from './weeklySchedule';
import { parseIsoDateLocal } from './examCalendar';

function makeQuestion(
  id: string,
  temaSlug: string,
  tema: string,
  subtemaSlug: string,
  subtema: string,
  grandeAreaId: MedicalQuestion['grandeAreaId'] = 'clinica_medica'
): MedicalQuestion {
  return {
    id,
    code: id.toUpperCase(),
    grandeAreaId,
    grandeArea: 'Clínica Médica',
    tema,
    subtema,
    temaSlug,
    subtemaSlug,
    banca: 'UEPA',
    instituicao: 'UEPA',
    estado: 'PA',
    regiao: 'Norte',
    ano: 2025,
    tipoProva: 'Acesso Direto',
    anulada: false,
    desatualizada: false,
    enunciado: `Enunciado ${id}`,
    alternativas: [
      { letter: 'A', text: 'A', explanation: 'ok', communityPct: 70 },
      { letter: 'B', text: 'B', explanation: 'no', communityPct: 30 },
    ],
    gabaritoOficial: 'A',
    totalRespostasComunidade: 100,
    taxaAcertoGlobal: 58.4,
    comentarioGeral: 'Comentário',
    perolaClinica: 'Pérola',
    referencias: [],
  };
}

function makeAnswer(
  questionId: string,
  isCorrect: boolean,
  answeredAt: string
): UserAnswerRecord {
  return {
    questionId,
    selectedLetter: isCorrect ? 'A' : 'B',
    isCorrect,
    answeredAt,
    mode: 'estudo',
    timeSpentSec: 60,
  };
}

function makeFlashcard(
  id: string,
  tema: string,
  reps: number,
  stability: number,
  dueAt: string
): Flashcard {
  return {
    id,
    grandeAreaId: 'clinica_medica',
    grandeArea: 'Clínica Médica',
    tema,
    front: `Front ${id}`,
    backPearl: `Back ${id}`,
    source: 'manual',
    state: reps > 0 ? 'Review' : 'New',
    stability,
    difficulty: 5,
    elapsed_days: 5,
    scheduled_days: 10,
    reps,
    lapses: 0,
    dueAt,
    createdAt: '2026-01-01T12:00:00.000Z',
  };
}

describe('annualStudyPlan — Camada 1 & Executor Semanal v2', () => {
  it('migra medr1_weekly_schedule_v1 para v2 com clientUpdatedAt em epoch 0 sem apagar v1', () => {
    const v1Raw = JSON.stringify({
      activeDays: [1, 2, 3, 4, 5],
      hoursPerDay: 2.5,
      paceMode: 'estudo',
      targetExams: ['UEPA', 'ENARE'],
      examDates: { UEPA: '2026-11-15' },
      simuladoWeekday: 6,
    });

    const ref = parseIsoDateLocal('2026-03-10')!;
    const result = migrateScheduleV1ToV2(v1Raw, ref);

    expect(result.migratedFromV1).toBe(true);
    expect(result.state.config.schemaVersion).toBe(2);
    expect(result.state.config.clientUpdatedAt).toBe(MIGRATION_EPOCH_ISO);
    expect(result.state.config.hoursByWeekday).toEqual({
      0: 0,
      1: 2.5,
      2: 2.5,
      3: 2.5,
      4: 2.5,
      5: 2.5,
      6: 0,
    });
    expect(result.state.config.targetExams).toEqual(['UEPA', 'ENARE']);
    expect(result.state.config.examDates).toEqual({ UEPA: '2026-11-15' });

    // Empty v1 should report migratedFromV1 = false
    const emptyRes = migrateScheduleV1ToV2(null, ref);
    expect(emptyRes.migratedFromV1).toBe(false);
    expect(emptyRes.state.config.clientUpdatedAt).toBe(MIGRATION_EPOCH_ISO);
  });

  it('gradua tema nos 44 temas com >=85% em >=10q e mediana card.stability >= 21d (apenas reps >= 2)', () => {
    const tema = getCanonicalTemas()[0];
    const sub = tema.subtemas[0];
    const questions = Array.from({ length: 10 }, (_, i) =>
      makeQuestion(`q-${i}`, tema.temaSlug, tema.temaLabel, sub.subtemaSlug, sub.subtemaLabel, tema.grandeAreaId)
    );
    const qMap = new Map(questions.map((q) => [q.id, q]));
    const answers = questions.map((q, i) =>
      makeAnswer(q.id, i < 9, `2026-03-0${(i % 9) + 1}T10:00:00.000Z`) // 90%
    );

    const flashcards = [
      makeFlashcard('fc-1', tema.temaLabel, 3, 25, '2026-04-01T10:00:00.000Z'),
      makeFlashcard('fc-2', tema.temaLabel, 4, 30, '2026-04-05T10:00:00.000Z'),
      // Newly created card with reps=0 must NOT lower the mature median or block graduation
      makeFlashcard('fc-new', tema.temaLabel, 0, 0.5, '2026-03-11T10:00:00.000Z'),
    ];

    const grad = evaluateTemaGraduation(
      tema.temaSlug,
      tema.temaLabel,
      tema.grandeAreaId,
      answers,
      flashcards,
      qMap,
      true
    );

    expect(grad.isGraduated).toBe(true);
    expect(grad.usedNoCardFallback).toBe(false);
    expect(grad.matureCardCount).toBe(2);
    expect(grad.medianStabilityDays).toBe(27.5);
    expect(grad.longCycleDays).toBe(45);
  });

  it('evita deadlock com cards recém-criados (reps < 2) acionando fallback de >=15q em >=2 datas >=7d', () => {
    const tema = getCanonicalTemas()[0];
    const sub = tema.subtemas[0];
    const questions = Array.from({ length: 15 }, (_, i) =>
      makeQuestion(`qf-${i}`, tema.temaSlug, tema.temaLabel, sub.subtemaSlug, sub.subtemaLabel, tema.grandeAreaId)
    );
    const qMap = new Map(questions.map((q) => [q.id, q]));
    const answers = questions.map((q, i) =>
      makeAnswer(
        q.id,
        i < 14, // 93.3%
        i < 8 ? '2026-03-01T10:00:00.000Z' : '2026-03-12T10:00:00.000Z' // 11 days apart
      )
    );
    // Only newly created cards (reps < 2)
    const immatureCards = [
      makeFlashcard('fc-imm-1', tema.temaLabel, 1, 2, '2026-03-15T10:00:00.000Z'),
    ];

    const grad = evaluateTemaGraduation(
      tema.temaSlug,
      tema.temaLabel,
      tema.grandeAreaId,
      answers,
      immatureCards,
      qMap,
      false
    );

    expect(grad.usedNoCardFallback).toBe(true);
    expect(grad.isGraduated).toBe(true);
    expect(grad.longCycleDays).toBe(60);

    // Regression below 80% revokes graduation
    const regressedAnswers = questions.map((q, i) =>
      makeAnswer(q.id, i < 10, i < 8 ? '2026-03-01T10:00:00.000Z' : '2026-03-12T10:00:00.000Z') // 66.7%
    );
    const regressed = evaluateTemaGraduation(
      tema.temaSlug,
      tema.temaLabel,
      tema.grandeAreaId,
      regressedAnswers,
      immatureCards,
      qMap,
      false
    );
    expect(regressed.isGraduated).toBe(false);
    expect(regressed.regressedFromMastery).toBe(true);
  });

  it('bloqueia 100% de conteúdo inédito na semana_prova com reviewCap=85% e descanso em D-1 e D-0', () => {
    const ref = parseIsoDateLocal('2026-11-10')!; // Tuesday, 5 days before exam on Nov 15
    const config = createDefaultScheduleConfigV2(ref);
    config.examDates = { UEPA: '2026-11-15' };
    config.hoursByWeekday = { 0: 3, 1: 3, 2: 3, 3: 3, 4: 3, 5: 3, 6: 3 };

    const budgetD5 = resolveDayBudget('2026-11-10', config);
    const budgetD2 = resolveDayBudget('2026-11-13', config);
    const budgetD1 = resolveDayBudget('2026-11-14', config);
    const budgetD0 = resolveDayBudget('2026-11-15', config);

    expect(budgetD5.phase.id).toBe('semana_prova');
    expect(budgetD5.phase.reviewCap).toBe(0.85);
    expect(budgetD5.newStudyBudgetMinutes).toBe(0);
    expect(budgetD5.taperMultiplier).toBe(0.6);
    expect(budgetD2.taperMultiplier).toBe(0.4);
    expect(budgetD1.effectiveHours).toBe(0);
    expect(budgetD0.effectiveHours).toBe(0);

    const schedule = buildWeeklyScheduleV2({
      config,
      theoryCompletions: {},
      answers: [],
      flashcards: [makeFlashcard('fc-1', 'Cardiologia', 2, 10, '2026-11-09T10:00:00.000Z')],
      questions: [],
      referenceDate: ref,
    });

    const newStudyBlocks = schedule.days.flatMap((d) =>
      d.blocks.filter((b) => b.kind === 'estudo_novo')
    );
    expect(newStudyBlocks).toHaveLength(0);
    const d1Plan = schedule.days.find((d) => d.dateKey === '2026-11-14');
    expect(d1Plan?.hours).toBe(0);
  });

  it('dilui revisões vencidas pós-falta em janela de 7–10 dias sem mutar FSRS e respeita plantão 0h', () => {
    const ref = parseIsoDateLocal('2026-04-10')!;
    const config = createDefaultScheduleConfigV2(ref);
    config.examDates = { UEPA: '2026-11-15' };
    config.hoursByWeekday = { 0: 2, 1: 1.5, 2: 1.5, 3: 1, 4: 1.5, 5: 1, 6: 4 };
    config.dateOverrides = {
      '2026-04-11': {
        dateKey: '2026-04-11',
        hours: 0,
        reason: 'plantao',
        updatedAt: '2026-04-09T10:00:00.000Z',
      },
    };

    // Simulate 15 completed subtemas overdue by >10 days
    const completions: Record<string, {
      subtemaSlug: string;
      temaSlug: string;
      grandeAreaId: MedicalQuestion['grandeAreaId'];
      completedAt: string;
      rating: 'dificil';
      clientUpdatedAt: string;
    }> = {};
    const temas = getCanonicalTemas();
    let count = 0;
    for (const tema of temas) {
      for (const sub of tema.subtemas) {
        if (count >= 15) break;
        completions[sub.subtemaSlug] = {
          subtemaSlug: sub.subtemaSlug,
          temaSlug: tema.temaSlug,
          grandeAreaId: tema.grandeAreaId,
          completedAt: '2026-03-20T10:00:00.000Z',
          rating: 'dificil',
          clientUpdatedAt: '2026-03-20T10:00:00.000Z',
        };
        count += 1;
      }
      if (count >= 15) break;
    }

    const originalDue = '2026-04-01T10:00:00.000Z';
    const card = makeFlashcard('fc-due', temas[0].temaLabel, 2, 8, originalDue);

    const macro = projectAnnualMacroPlan({
      config,
      theoryCompletions: completions,
      answers: [],
      flashcards: [card],
      questions: [],
      referenceDate: ref,
    });

    expect([7, 10]).toContain(macro.dilutionWindowDays);
    expect(macro.dilutedReviews.length).toBe(15);
    // Must never assign diluted reviews to the 0h plantão override date
    expect(macro.dilutedReviews.some((r) => r.assignedDateKey === '2026-04-11')).toBe(false);
    // Must spread across multiple days (not dump all 15 on today)
    const distinctAssignedDays = new Set(macro.dilutedReviews.map((r) => r.assignedDateKey));
    expect(distinctAssignedDays.size).toBeGreaterThan(1);
    // Must NEVER mutate FSRS card.dueAt
    expect(card.dueAt).toBe(originalDue);
  });

  it('respeita clamp em dias curtos (0.5h–1h) sem estourar dailyMinutes', () => {
    const ref = parseIsoDateLocal('2026-04-06')!; // Monday
    const config = createDefaultScheduleConfigV2(ref);
    config.examDates = { UEPA: '2026-11-15' };
    config.hoursByWeekday = { 0: 0, 1: 0.5, 2: 1, 3: 1, 4: 1, 5: 1, 6: 3 };
    config.simuladoWeekday = null;

    const schedule = buildWeeklyScheduleV2({
      config,
      theoryCompletions: {},
      answers: [],
      flashcards: [],
      questions: [],
      referenceDate: ref,
    });

    for (const day of schedule.days) {
      if (!day.isActive) continue;
      const totalPlanned = day.blocks.reduce((sum, b) => sum + b.plannedMinutes, 0);
      expect(totalPlanned).toBeLessThanOrEqual(day.dailyMinutes + 10);
      for (const block of day.blocks) {
        if (block.kind === 'estudo_novo') {
          expect(block.estimatedQuestions).toBeLessThanOrEqual(8);
        }
      }
    }
  });
});
