import { describe, expect, it } from 'vitest';
import {
  applyTargetExamPresetToEstimatorConfig,
  buildCanonicalHomeIntelligence,
  buildHomeIntelligenceSummary,
  countRealDueFsrsFlashcards,
  readPersistedEstimatorConfig,
  resolveFlashcardTemaSlug,
  type HomeAreaInput,
} from './homeIntelligence';
import { createDefaultScheduleConfigV2 } from './annualStudyPlan';
import { buildWeeklyScheduleV2 } from './weeklySchedule';
import type {
  CutoffTargetConfig,
  Flashcard,
  GrandeAreaId,
  MedicalQuestion,
  SimuladoRecord,
  UserAnswerRecord,
} from '../types/medical';

const TARGET: CutoffTargetConfig = {
  institution: 'UEPA',
  specialty: 'Clínica Médica',
  modality: 'Acesso Direto',
  historicalCutoff: 76,
  safetyMargin: 4,
  scaleType: 'bruta_100',
};

const SAMPLE_AREAS: HomeAreaInput[] = [
  { grandeAreaId: 'clinica_medica', label: 'Clínica Médica', shortLabel: 'Clínica', answered: 40, correct: 34 },
  { grandeAreaId: 'cirurgia_geral', label: 'Cirurgia Geral', shortLabel: 'Cirurgia', answered: 35, correct: 28 },
  { grandeAreaId: 'ginecologia_obstetricia', label: 'Ginecologia e Obstetrícia', shortLabel: 'GO', answered: 30, correct: 18 },
  { grandeAreaId: 'pediatria', label: 'Pediatria', shortLabel: 'Pediatria', answered: 32, correct: 25 },
  { grandeAreaId: 'medicina_preventiva', label: 'Medicina Preventiva e Social', shortLabel: 'Preventiva', answered: 28, correct: 23 },
];

const SAMPLE_SIMULADOS: SimuladoRecord[] = [
  {
    id: 's1',
    title: 'Simulado 1',
    date: '2026-10-01',
    validCorrect: 70,
    validTotal: 100,
    accuracyPct: 70,
    scaleType: 'bruta_100',
    estimatedScore: 70,
    source: 'app_simulado',
  },
  {
    id: 's2',
    title: 'Simulado 2',
    date: '2026-10-20',
    validCorrect: 76,
    validTotal: 100,
    accuracyPct: 76,
    scaleType: 'bruta_100',
    estimatedScore: 76,
    source: 'app_simulado',
  },
];

describe('homeIntelligence — derivação pura dos KPIs da Home', () => {
  it('calcula os 3 KPIs executivos, IC 95% e gargalo prioritário usando os motores reais', () => {
    const summary = buildHomeIntelligenceSummary({
      areaRows: SAMPLE_AREAS,
      simulados: SAMPLE_SIMULADOS,
      cutoffTarget: TARGET,
      estimatorConfig: {
        totalQuestoesProva: 100,
        notaCorteMedia: 76,
        notaCorteDesvioPadrao: 2.0,
        minimoQuestoesPorArea: 10,
        usarSuavizacaoLaplace: false,
      },
    });

    expect(summary.hasSufficientData).toBe(true);
    expect(summary.projectedScore).toBeGreaterThan(70);
    expect(summary.ci95[0]).toBeLessThanOrEqual(summary.projectedScore);
    expect(summary.ci95[1]).toBeGreaterThanOrEqual(summary.projectedScore);
    expect(summary.approvalProbabilityPct).toBeGreaterThanOrEqual(0);
    expect(summary.approvalProbabilityPct).toBeLessThanOrEqual(100);
    expect(summary.cutoffScore).toBe(76);
    expect(summary.bottleneck?.grandeAreaId).toBe('ginecologia_obstetricia');
    expect(summary.areaTableRows).toHaveLength(5);
    expect(summary.trajectoryPoints.length).toBeGreaterThanOrEqual(2);
  });

  it('responde imediatamente a mudanças de corte histórico e suavização de Laplace', () => {
    const base = buildHomeIntelligenceSummary({
      areaRows: SAMPLE_AREAS,
      simulados: SAMPLE_SIMULADOS,
      cutoffTarget: TARGET,
      estimatorConfig: {
        totalQuestoesProva: 100,
        notaCorteMedia: 74,
        notaCorteDesvioPadrao: 2.0,
        minimoQuestoesPorArea: 10,
        usarSuavizacaoLaplace: false,
      },
    });

    const harderCutoff = buildHomeIntelligenceSummary({
      areaRows: SAMPLE_AREAS,
      simulados: SAMPLE_SIMULADOS,
      cutoffTarget: TARGET,
      estimatorConfig: {
        totalQuestoesProva: 100,
        notaCorteMedia: 84,
        notaCorteDesvioPadrao: 2.0,
        minimoQuestoesPorArea: 10,
        usarSuavizacaoLaplace: true,
      },
    });

    expect(harderCutoff.cutoffScore).toBe(84);
    expect(harderCutoff.approvalProbabilityPct).toBeLessThan(base.approvalProbabilityPct);
    expect(harderCutoff.distanceToCutoff).toBeLessThan(base.distanceToCutoff);
  });

  it('lida com 0 respostas sem NaN e marca baixa amostra', () => {
    const emptyAreas: HomeAreaInput[] = SAMPLE_AREAS.map((a) => ({
      ...a,
      answered: 0,
      correct: 0,
    }));

    const summary = buildHomeIntelligenceSummary({
      areaRows: emptyAreas,
      simulados: [],
      cutoffTarget: TARGET,
      estimatorConfig: {
        totalQuestoesProva: 100,
        notaCorteMedia: 76,
        notaCorteDesvioPadrao: 2.0,
        minimoQuestoesPorArea: 10,
        usarSuavizacaoLaplace: false,
      },
    });

    expect(summary.hasSufficientData).toBe(false);
    expect(Number.isFinite(summary.projectedScore)).toBe(true);
    expect(Number.isFinite(summary.approvalProbabilityPct)).toBe(true);
    expect(summary.trajectoryPoints).toEqual([]);
    expect(summary.bottleneck).not.toBeNull();
  });

  it('readPersistedEstimatorConfig faz fallback seguro quando JSON está ausente ou corrompido', () => {
    const cfg = readPersistedEstimatorConfig('{broken', 78);
    expect(cfg.notaCorteMedia).toBe(78);
    expect(cfg.totalQuestoesProva).toBe(100);
    expect(cfg.usarSuavizacaoLaplace).toBe(false);
  });

  it('applyTargetExamPresetToEstimatorConfig aplica notaCorteMedia e totalQuestoesProva corretamente ao trocar banca', () => {
    const baseCfg = readPersistedEstimatorConfig(null, 76);
    const uepaCfg = applyTargetExamPresetToEstimatorConfig(baseCfg, {
      defaultCutoff: 72,
      totalQuestions: 100,
    });
    const uspCfg = applyTargetExamPresetToEstimatorConfig(baseCfg, {
      defaultCutoff: 84,
      totalQuestions: 120,
    });

    expect(uepaCfg.notaCorteMedia).toBe(72);
    expect(uepaCfg.totalQuestoesProva).toBe(100);
    expect(uspCfg.notaCorteMedia).toBe(84);
    expect(uspCfg.totalQuestoesProva).toBe(120);

    const uepaSummary = buildHomeIntelligenceSummary({
      areaRows: SAMPLE_AREAS,
      simulados: SAMPLE_SIMULADOS,
      cutoffTarget: TARGET,
      estimatorConfig: uepaCfg,
    });
    const uspSummary = buildHomeIntelligenceSummary({
      areaRows: SAMPLE_AREAS,
      simulados: SAMPLE_SIMULADOS,
      cutoffTarget: TARGET,
      estimatorConfig: uspCfg,
    });

    expect(uepaSummary.cutoffScore).toBe(72);
    expect(uepaSummary.totalExamQuestions).toBe(100);
    expect(uspSummary.cutoffScore).toBe(84);
    expect(uspSummary.totalExamQuestions).toBe(120);
    expect(uspSummary.approvalProbabilityPct).toBeLessThan(uepaSummary.approvalProbabilityPct);
  });
});

function makeCanonicalQuestion(
  id: string,
  overrides: Partial<MedicalQuestion> = {}
): MedicalQuestion {
  return {
    id,
    code: id.toUpperCase(),
    grandeAreaId: 'clinica_medica',
    grandeArea: 'Clínica Médica',
    tema: 'Cardiologia',
    subtema: 'Insuficiência Cardíaca',
    temaSlug: 'cm-cardio',
    subtemaSlug: 'cm-cardio-insuficiencia-cardiaca',
    banca: 'UEPA',
    instituicao: 'UEPA',
    estado: 'PA',
    regiao: 'Norte',
    ano: 2026,
    tipoProva: 'Acesso Direto',
    anulada: false,
    desatualizada: false,
    enunciado: `Enunciado ${id}`,
    alternativas: [
      { letter: 'A', text: 'Alt A', explanation: 'Exp A', communityPct: 60 },
      { letter: 'B', text: 'Alt B', explanation: 'Exp B', communityPct: 40 },
    ],
    gabaritoOficial: 'A',
    totalRespostasComunidade: 100,
    taxaAcertoGlobal: 65,
    comentarioGeral: 'Comentário.',
    perolaClinica: 'Pérola.',
    referencias: [],
    ...overrides,
  };
}

function makeAnswerRecord(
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
    timeSpentSec: 45,
  };
}

function makeCanonicalFlashcard(
  id: string,
  overrides: Partial<Flashcard> = {}
): Flashcard {
  return {
    id,
    grandeAreaId: 'clinica_medica',
    grandeArea: 'Clínica Médica',
    tema: 'Cardiologia',
    front: 'Frente',
    backPearl: 'Verso',
    source: 'manual',
    createdAt: '2026-11-01T10:00:00.000Z',
    dueAt: '2026-12-01T10:00:00.000Z',
    stability: 0,
    difficulty: 0,
    elapsed_days: 0,
    scheduled_days: 0,
    reps: 0,
    lapses: 0,
    state: 'New',
    ...overrides,
  };
}

describe('buildCanonicalHomeIntelligence — Motor Bayesiano + FSRS-6', () => {
  const now = new Date('2026-12-02T12:00:00.000Z');

  it('filtra anuladas/desatualizadas, aplica piso 25 áreas e 10 temas e marca banco reduzido (<10)', () => {
    const questions: MedicalQuestion[] = [];
    const answers: Record<string, UserAnswerRecord> = {};

    // 12 Cardiologia (10 respondidas corretas -> Ponto Forte), + 2 anuladas que devem ser ignoradas
    for (let i = 1; i <= 12; i += 1) {
      const id = `q-cardio-${i}`;
      questions.push(makeCanonicalQuestion(id));
      if (i <= 10) {
        answers[id] = makeAnswerRecord(id, true, '2026-11-30T10:00:00.000Z');
      }
    }
    questions.push(makeCanonicalQuestion('q-cardio-anulada', { anulada: true }));
    answers['q-cardio-anulada'] = makeAnswerRecord(
      'q-cardio-anulada',
      false,
      '2026-12-01T10:00:00.000Z'
    );

    // 12 Infectologia (10 respondidas: 2 acertos, 8 erros -> Ponto a Melhorar)
    for (let i = 1; i <= 12; i += 1) {
      const id = `q-infecto-${i}`;
      questions.push(
        makeCanonicalQuestion(id, {
          tema: 'Infectologia',
          temaSlug: 'cm-infecto',
          subtema: i <= 6 ? 'Sepse' : 'HIV/AIDS',
          subtemaSlug: i <= 6 ? 'cm-infecto-sepse' : 'cm-infecto-hiv',
        })
      );
      if (i <= 10) {
        answers[id] = makeAnswerRecord(id, i <= 2, '2026-11-10T10:00:00.000Z');
      }
    }

    // 6 Geriatria (< 10 questões válidas no banco -> Banco reduzido fora do pódio)
    for (let i = 1; i <= 6; i += 1) {
      const id = `q-ger-${i}`;
      questions.push(
        makeCanonicalQuestion(id, {
          tema: 'Geriatria e Oncologia Clínica',
          temaSlug: 'cm-geriatria',
          subtema: 'Polifarmácia',
        })
      );
      answers[id] = makeAnswerRecord(id, false, '2026-11-01T10:00:00.000Z');
    }

    const res = buildCanonicalHomeIntelligence({
      questions,
      answers,
      flashcards: [],
      now,
    });

    // Clínica Médica tem 10 + 10 + 6 = 26 questões válidas (>= 25 -> calibrada; anulada excluída)
    const cmArea = res.areas.find((a) => a.grandeAreaId === 'clinica_medica')!;
    expect(cmArea.answeredUnique).toBe(26);
    expect(cmArea.isCalibrated).toBe(true);
    expect(cmArea.rawAccuracyPct).toBe(46.2); // 12/26 = 46.15%

    // Top Pontos Fortes vs Pontos a Melhorar
    expect(res.isColdStart).toBe(false);
    expect(res.topStrengths.map((t) => t.temaSlug)).toEqual(['cm-cardio']);
    expect(res.topStrengths[0].rawAccuracyPct).toBe(100);
    expect(res.topWeaknesses.map((t) => t.temaSlug)).toEqual(['cm-infecto']);
    expect(res.topWeaknesses[0].rawAccuracyPct).toBe(20);
    expect(res.topWeaknesses[0].subtemas.length).toBe(2);

    // Geriatria fica fora do pódio como banco reduzido
    expect(res.reducedBankTemas.some((t) => t.temaSlug === 'cm-geriatria')).toBe(true);
    const ger = res.reducedBankTemas.find((t) => t.temaSlug === 'cm-geriatria')!;
    expect(ger.isReducedBank).toBe(true);
    expect(ger.isCalibrated).toBe(false);
    expect(ger.reasonDetail).toContain('Banco reduzido');
  });

  it('não conta seeds New como vencidos reais e mescla FSRS-6 apenas quando >= 3 cards ativos', () => {
    const questions = Array.from({ length: 12 }, (_, idx) =>
      makeCanonicalQuestion(`q-c-${idx + 1}`)
    );
    const answers: Record<string, UserAnswerRecord> = {};
    for (let i = 0; i < 10; i += 1) {
      answers[questions[i].id] = makeAnswerRecord(
        questions[i].id,
        i < 5,
        '2026-12-01T10:00:00.000Z'
      );
    }

    const untouchedSeeds: Flashcard[] = [
      makeCanonicalFlashcard('fc-q-usp-2025-cardio-01', {
        questionId: 'q-c-1',
        dueAt: '2026-11-30T10:00:00.000Z',
        state: 'New',
        reps: 0,
        stability: 0,
      }),
      makeCanonicalFlashcard('fc-anki-001', {
        dueAt: '2026-11-30T10:00:00.000Z',
        state: 'New',
        reps: 0,
        stability: 0,
      }),
    ];
    expect(countRealDueFsrsFlashcards(untouchedSeeds, now)).toBe(0);

    // 3 active FSRS-6 cards with low stability -> pulls hybridRetention down
    const activeCards: Flashcard[] = [
      makeCanonicalFlashcard('user-fc-1', {
        questionId: 'q-c-1',
        state: 'Review',
        reps: 2,
        stability: 1.5,
        lastReviewedAt: '2026-11-20T10:00:00.000Z',
        dueAt: '2026-11-25T10:00:00.000Z',
      }),
      makeCanonicalFlashcard('user-fc-2', {
        questionId: 'q-c-2',
        state: 'Review',
        reps: 2,
        stability: 1.5,
        lastReviewedAt: '2026-11-20T10:00:00.000Z',
        dueAt: '2026-11-25T10:00:00.000Z',
      }),
      makeCanonicalFlashcard('user-fc-3', {
        questionId: 'q-c-3',
        state: 'Review',
        reps: 2,
        stability: 1.5,
        lastReviewedAt: '2026-11-20T10:00:00.000Z',
        dueAt: '2026-11-25T10:00:00.000Z',
      }),
    ];
    expect(countRealDueFsrsFlashcards(activeCards, now)).toBe(3);

    const withoutCards = buildCanonicalHomeIntelligence({
      questions,
      answers,
      flashcards: untouchedSeeds,
      now,
    });
    const withCards = buildCanonicalHomeIntelligence({
      questions,
      answers,
      flashcards: activeCards,
      now,
    });

    const cardioWithout = withoutCards.allTemas.find((t) => t.temaSlug === 'cm-cardio')!;
    const cardioWith = withCards.allTemas.find((t) => t.temaSlug === 'cm-cardio')!;
    expect(cardioWith.hybridRetention).toBeLessThan(cardioWithout.hybridRetention);
    expect(cardioWith.priorityScore).toBeGreaterThan(cardioWithout.priorityScore);
  });

  it('resolveFlashcardTemaSlug herda de questionId, normaliza texto e cai em null quando desconhecido', () => {
    const q = makeCanonicalQuestion('q-1', {
      tema: 'Cardiologia',
      temaSlug: 'cm-cardio',
    });
    const qMap = new Map([[q.id, q]]);

    expect(
      resolveFlashcardTemaSlug(
        makeCanonicalFlashcard('c1', { questionId: 'q-1', tema: 'Qualquer' }),
        qMap
      )
    ).toBe('cm-cardio');

    expect(
      resolveFlashcardTemaSlug(
        makeCanonicalFlashcard('c2', {
          grandeAreaId: 'cirurgia_geral',
          tema: 'Trauma e ATLS',
        }),
        qMap
      )
    ).toBe('cg-trauma');

    expect(
      resolveFlashcardTemaSlug(
        makeCanonicalFlashcard('c3', {
          grandeAreaId: 'clinica_medica',
          tema: 'Texto livre sem correspondência 123',
        }),
        qMap
      )
    ).toBeNull();
  });

  it('buildRecommendedSessionQueue respeita 15-20q, reciclagem >= 7d, modo simulado (sábado) e dia 0h', () => {
    const questions: MedicalQuestion[] = [];
    const answers: Record<string, UserAnswerRecord> = {};
    for (let i = 1; i <= 25; i += 1) {
      const id = `q-pool-${i}`;
      questions.push(
        makeCanonicalQuestion(id, {
          temaSlug: i <= 15 ? 'cm-cardio' : 'cg-trauma',
          tema: i <= 15 ? 'Cardiologia' : 'Trauma e ATLS',
          grandeAreaId: i <= 15 ? 'clinica_medica' : 'cirurgia_geral',
        })
      );
      if (i <= 5) {
        // Missed 2 days ago (< 7d) -> must NOT be recycled
        answers[id] = makeAnswerRecord(id, false, '2026-11-30T10:00:00.000Z');
      } else if (i <= 7) {
        // Missed 12 days ago (>= 7d) -> eligible after unseen
        answers[id] = makeAnswerRecord(id, false, '2026-11-20T10:00:00.000Z');
      }
    }

    // 1) Regular Wednesday with configured schedule
    const wed = new Date('2026-12-02T12:00:00.000Z');
    const regularCfg = {
      ...createDefaultScheduleConfigV2(wed),
      isConfigured: true,
    };
    const regularSchedule = buildWeeklyScheduleV2({
      config: regularCfg,
      theoryCompletions: {},
      answers: Object.values(answers),
      flashcards: [],
      questions,
      referenceDate: wed,
    });
    const regHome = buildCanonicalHomeIntelligence({
      questions,
      answers,
      flashcards: [],
      scheduleConfig: regularCfg,
      scheduleV2: regularSchedule,
      now: wed,
    });
    expect(regHome.recommendedSession.dayMode).toBe('regular');
    expect(regHome.recommendedSession.questionIds.length).toBeGreaterThanOrEqual(15);
    expect(regHome.recommendedSession.questionIds.length).toBeLessThanOrEqual(20);
    // Recently missed (< 7d) must be excluded when unseen + >=7d pool exists
    expect(regHome.recommendedSession.questionIds).not.toContain('q-pool-1');

    // 2) Saturday configured as simuladoWeekday -> dayMode === 'simulado'
    const sat = new Date('2026-12-05T12:00:00.000Z');
    const satSchedule = buildWeeklyScheduleV2({
      config: regularCfg,
      theoryCompletions: {},
      answers: Object.values(answers),
      flashcards: [],
      questions,
      referenceDate: sat,
    });
    const satHome = buildCanonicalHomeIntelligence({
      questions,
      answers,
      flashcards: [],
      scheduleConfig: regularCfg,
      scheduleV2: satSchedule,
      now: sat,
    });
    expect(satHome.recommendedSession.dayMode).toBe('simulado');
    expect(satHome.recommendedSession.simuladoMetadata).toBeDefined();
    expect(satHome.recommendedSession.targetQuestionCount).toBe(15);

    // 3) Sunday (0h) -> dayMode === 'rest_zero_hours'
    const sun = new Date('2026-12-06T12:00:00.000Z');
    const sunSchedule = buildWeeklyScheduleV2({
      config: regularCfg,
      theoryCompletions: {},
      answers: Object.values(answers),
      flashcards: [],
      questions,
      referenceDate: sun,
    });
    const sunHome = buildCanonicalHomeIntelligence({
      questions,
      answers,
      flashcards: [],
      scheduleConfig: regularCfg,
      scheduleV2: sunSchedule,
      now: sun,
    });
    expect(sunHome.recommendedSession.dayMode).toBe('rest_zero_hours');
    expect(sunHome.recommendedSession.source).toBe('light_review');
  });
});
