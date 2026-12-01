import type {
  GrandeAreaId,
  MedicalQuestion,
  QuestionFilters,
  UserAnswerRecord,
} from '../types/medical';
import { computeTaxonomyBreakdown } from './taxonomyAnalytics';

export interface WeeklyOfficialSimuladoConfig {
  examId: string;
  instituicao: string;
  ano: number;
  title: string;
  questionCount: number;
  estimatedCutoffPct: number;
  participantsCount: number;
}

export const WEEKLY_OFFICIAL_SIMULADO: WeeklyOfficialSimuladoConfig = {
  examId: 'uepa-2026',
  instituicao: 'UEPA',
  ano: 2026,
  title: 'UEPA 2026 — Prova Completa',
  questionCount: 100,
  estimatedCutoffPct: 68.5,
  participantsCount: 1284,
};

// These aliases control presentation and order. Only questions create cards.
const PRIMARY_BOARDS = [
  { id: 'uepa', label: 'UEPA', institutions: ['UEPA'], badge: 'Foco Principal' },
  { id: 'enare_enamed', label: 'ENARE / ENAMED', institutions: ['ENARE', 'ENAMED'], badge: 'Provas Nacionais' },
  { id: 'ieppa', label: 'IEPPA', institutions: ['IEPPA'], badge: 'Pará' },
  { id: 'usp', label: 'USP-SP / USP-RP', institutions: ['USP-SP', 'USP-RP'], badge: 'Casos Clínicos' },
  { id: 'unifesp_sus_sp', label: 'UNIFESP / SUS-SP', institutions: ['UNIFESP', 'SUS-SP'], badge: 'São Paulo' },
];

export interface ArenaBoardMetric {
  id: string;
  label: string;
  subtitle: string;
  institutions: string[];
  filter: NonNullable<QuestionFilters['arenaBoard']>;
  badge: string;
  isPrimary: boolean;
  editionCount: number;
  years: number[];
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  userAccuracyPct: number | null;
  communityAvgPct: number | null;
  deltaVsCommunity: number | null;
}

export interface ArenaBankSummary {
  totalQuestions: number;
  totalInstitutions: number;
  totalEditions: number;
  totalBoards: number;
  primaryBoardsCount: number;
  dynamicBoardsCount: number;
}

export interface ArenaPrioritySubtema {
  subtema: string;
  subtemaSlug: string;
  tema: string;
  grandeAreaId: GrandeAreaId;
  grandeAreaName: string;
  bankCount: number;
  answered: number;
  correct: number;
  accuracyPct: number | null;
  isAlert: boolean;
  source: 'user_weakness' | 'uepa_incidence';
}

export interface DistributionBenchmark {
  meanPct: number;
  stdDevPct: number;
}

export interface ArenaCommunityBenchmarks {
  overall: DistributionBenchmark;
  uepa: DistributionBenchmark;
  specialties: Record<string, DistributionBenchmark>;
}

export const ARENA_SPECIALTY_DISTRIBUTIONS: Record<string, DistributionBenchmark> = {
  Psiquiatria: { meanPct: 68.0, stdDevPct: 10.5 },
  'Clínica Médica': { meanPct: 69.2, stdDevPct: 10.0 },
  'Cirurgia Geral': { meanPct: 67.5, stdDevPct: 10.5 },
  Pediatria: { meanPct: 68.4, stdDevPct: 10.2 },
  'Ginecologia e Obstetrícia': { meanPct: 67.8, stdDevPct: 10.4 },
  Dermatologia: { meanPct: 73.5, stdDevPct: 9.2 },
  Anestesiologia: { meanPct: 70.1, stdDevPct: 9.8 },
  Neurologia: { meanPct: 70.8, stdDevPct: 9.8 },
  Ortopedia: { meanPct: 65.5, stdDevPct: 11.0 },
};

export const DEFAULT_ARENA_COMMUNITY_BENCHMARKS: ArenaCommunityBenchmarks = {
  overall: { meanPct: 64.8, stdDevPct: 11.5 },
  uepa: { meanPct: 65.4, stdDevPct: 11.2 },
  specialties: ARENA_SPECIALTY_DISTRIBUTIONS,
};

export interface ArenaPercentileBar {
  id: 'geral' | 'especialidade' | 'uepa';
  label: string;
  pillText: string;
  percentile: number | null;
  topPct: number | null;
  sampleCount: number;
  sampleAccuracyPct: number | null;
  barTone: 'blue' | 'emerald' | 'amber';
}

export interface ArenaPercentileSummary {
  targetSpecialty: string;
  globalAnswered: number;
  globalCorrect: number;
  globalAccuracyPct: number | null;
  uepaAnswered: number;
  uepaCorrect: number;
  uepaAccuracyPct: number | null;
  bars: ArenaPercentileBar[];
}

/** Abramowitz & Stegun 7.1.26 erf approximation (max error < 1.5e-7). */
function erfApprox(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const absX = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * absX);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) *
      t +
      0.254829592) *
      t *
      Math.exp(-absX * absX));
  return sign * y;
}

function normalCdf(z: number): number {
  return 0.5 * (1 + erfApprox(z / Math.SQRT2));
}

function estimatePercentileFromDistribution(
  accuracyPct: number,
  dist: DistributionBenchmark
): { percentile: number; topPct: number } {
  const std = Math.max(1, dist.stdDevPct);
  const z = (accuracyPct - dist.meanPct) / std;
  const percentile = Math.max(1, Math.min(99, Math.round(normalCdf(z) * 100)));
  const topPct = Math.max(1, Math.min(99, 100 - percentile));
  return { percentile, topPct };
}

export function resolveArenaTargetSpecialty(rawSpecialty?: string): string {
  const trimmed = (rawSpecialty ?? '').trim();
  if (!trimmed) return 'Psiquiatria';
  const match = Object.keys(ARENA_SPECIALTY_DISTRIBUTIONS).find(
    (k) => k.toLowerCase() === trimmed.toLowerCase()
  );
  return match ?? 'Psiquiatria';
}

function normalizeInstitution(value: string): string {
  return value
    .normalize('NFKC')
    .trim()
    .replace(/\s*[-–—]\s*/g, '-')
    .replace(/(?:[\s-]+(?:19|20)\d{2}|\s*\((?:19|20)\d{2}\))$/, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLocaleUpperCase('pt-BR');
}

export function computeArenaBoardMetrics(
  questions: MedicalQuestion[],
  answers: Record<string, UserAnswerRecord>
): ArenaBoardMetric[] {
  const buckets = new Map<string, {
    label: string;
    badge: string;
    priority: number;
    institutions: Set<string>;
    editions: Set<string>;
    years: Set<number>;
    questions: MedicalQuestion[];
  }>();

  for (const question of questions) {
    const institution = [question.instituicao, question.banca, question.provaId]
      .map((value) => normalizeInstitution(value ?? ''))
      .find(Boolean) ?? 'Instituição não informada';
    const priority = PRIMARY_BOARDS.findIndex((board) => board.institutions.includes(institution));
    const primary = PRIMARY_BOARDS[priority];
    const id = primary?.id ?? `dynamic:${institution}`;
    let bucket = buckets.get(id);
    if (!bucket) {
      bucket = {
        label: primary?.label ?? institution,
        badge: primary?.badge ?? 'Nova Banca',
        priority: primary ? priority : PRIMARY_BOARDS.length,
        institutions: new Set(),
        editions: new Set(),
        years: new Set(),
        questions: [],
      };
      buckets.set(id, bucket);
    }

    bucket.questions.push(question);
    bucket.institutions.add(institution);
    const year = Number.isInteger(question.ano) && question.ano > 0 ? question.ano : null;
    if (year !== null) bucket.years.add(year);
    bucket.editions.add(
      JSON.stringify([institution, question.provaId?.trim().toUpperCase() || year, question.tipoProva])
    );
  }

  return [...buckets.entries()]
    .sort(([, a], [, b]) =>
      a.priority - b.priority ||
      b.questions.length - a.questions.length ||
      a.label.localeCompare(b.label, 'pt-BR')
    )
    .map(([id, bucket]) => {
      const validQuestions = bucket.questions.filter((q) => !q.anulada && !q.desatualizada);
      const answered = validQuestions.map((q) => answers[q.id]).filter(Boolean);
      const correctCount = answered.filter((answer) => answer.isCorrect).length;
      const userAccuracyPct = answered.length ? (correctCount / answered.length) * 100 : null;
      const rated = validQuestions.filter((q) => Number.isFinite(q.taxaAcertoGlobal));
      const communityAvgPct = rated.length
        ? rated.reduce((sum, q) => sum + q.taxaAcertoGlobal, 0) / rated.length
        : null;

      const years = [...bucket.years].sort((a, b) => a - b);
      const yearRange = years.length > 1 ? `${years[0]}–${years[years.length - 1]}` : years[0];
      const editionCount = bucket.editions.size;
      const editions = `${editionCount} ${editionCount === 1 ? 'edição' : 'edições'}`;
      return {
        id,
        label: bucket.label,
        subtitle: yearRange ? `${yearRange} • ${editions}` : editions,
        institutions: [...bucket.institutions],
        filter: { label: bucket.label, questionIds: new Set(bucket.questions.map((q) => q.id)) },
        badge: bucket.badge,
        isPrimary: bucket.priority < PRIMARY_BOARDS.length,
        editionCount,
        years,
        totalQuestions: bucket.questions.length,
        answeredCount: answered.length,
        correctCount,
        userAccuracyPct,
        communityAvgPct,
        deltaVsCommunity: userAccuracyPct === null || communityAvgPct === null
          ? null
          : userAccuracyPct - communityAvgPct,
      };
    });
}

export function computeArenaBankSummary(metrics: ArenaBoardMetric[]): ArenaBankSummary {
  const primaryBoardsCount = metrics.filter((board) => board.isPrimary).length;
  return {
    totalQuestions: metrics.reduce((sum, board) => sum + board.totalQuestions, 0),
    totalInstitutions: metrics.reduce((sum, board) => sum + board.institutions.length, 0),
    totalEditions: metrics.reduce((sum, board) => sum + board.editionCount, 0),
    totalBoards: metrics.length,
    primaryBoardsCount,
    dynamicBoardsCount: metrics.length - primaryBoardsCount,
  };
}

export function computeArenaPrioritySubtemas(
  questions: MedicalQuestion[],
  answers: Record<string, UserAnswerRecord>,
  limit = 3
): ArenaPrioritySubtema[] {
  const allBreakdown = computeTaxonomyBreakdown(questions, answers, {
    examScope: 'all',
  });
  const bankCountByKey = new Map<string, number>();
  for (const row of allBreakdown.subtemas) {
    bankCountByKey.set(`${row.grandeAreaId}::${row.subtema}`, row.count);
  }

  const picked: ArenaPrioritySubtema[] = [];
  const seenKeys = new Set<string>();

  for (const weak of allBreakdown.weakSubtemas) {
    if (picked.length >= limit) break;
    const key = `${weak.grandeAreaId}::${weak.subtema}`;
    seenKeys.add(key);
    const acc = weak.accuracyPct ?? 0;
    picked.push({
      subtema: weak.subtema,
      subtemaSlug: weak.subtemaSlug,
      tema: weak.tema,
      grandeAreaId: weak.grandeAreaId,
      grandeAreaName: weak.grandeAreaName,
      bankCount: weak.count,
      answered: weak.answered,
      correct: weak.correct,
      accuracyPct: acc,
      isAlert: acc < 60,
      source: 'user_weakness',
    });
  }

  if (picked.length < limit) {
    const uepaBreakdown = computeTaxonomyBreakdown(questions, answers, {
      examScope: 'group:UEPA',
    });
    const fallbackPool =
      uepaBreakdown.subtemas.length > 0
        ? uepaBreakdown.subtemas
        : allBreakdown.subtemas;

    for (const row of fallbackPool) {
      if (picked.length >= limit) break;
      const key = `${row.grandeAreaId}::${row.subtema}`;
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);
      picked.push({
        subtema: row.subtema,
        subtemaSlug: row.subtemaSlug,
        tema: row.tema,
        grandeAreaId: row.grandeAreaId,
        grandeAreaName: row.grandeAreaName,
        bankCount: bankCountByKey.get(key) ?? row.count,
        answered: 0,
        correct: 0,
        accuracyPct: null,
        isAlert: false,
        source: 'uepa_incidence',
      });
    }
  }

  return picked;
}

export function computeArenaPercentileThermometer(
  questions: MedicalQuestion[],
  answers: Record<string, UserAnswerRecord>,
  options: {
    targetSpecialty?: string;
    communityBenchmarks?: ArenaCommunityBenchmarks;
  } = {}
): ArenaPercentileSummary {
  const benchmarks = options.communityBenchmarks ?? DEFAULT_ARENA_COMMUNITY_BENCHMARKS;
  const targetSpecialty = resolveArenaTargetSpecialty(options.targetSpecialty);
  const specialtyDist =
    benchmarks.specialties[targetSpecialty] ??
    ARENA_SPECIALTY_DISTRIBUTIONS.Psiquiatria;

  const questionById = new Map(questions.map((q) => [q.id, q]));

  let globalAnswered = 0;
  let globalCorrect = 0;
  let uepaAnswered = 0;
  let uepaCorrect = 0;

  for (const ans of Object.values(answers)) {
    globalAnswered += 1;
    if (ans.isCorrect) globalCorrect += 1;

    const q = questionById.get(ans.questionId);
    if (q?.instituicao === 'UEPA') {
      uepaAnswered += 1;
      if (ans.isCorrect) uepaCorrect += 1;
    }
  }

  const globalAccuracyPct =
    globalAnswered > 0 ? (globalCorrect / globalAnswered) * 100 : null;
  const uepaAccuracyPct =
    uepaAnswered > 0 ? (uepaCorrect / uepaAnswered) * 100 : null;

  const geralStats =
    globalAccuracyPct !== null
      ? estimatePercentileFromDistribution(globalAccuracyPct, benchmarks.overall)
      : null;
  const specialtyStats =
    globalAccuracyPct !== null
      ? estimatePercentileFromDistribution(globalAccuracyPct, specialtyDist)
      : null;
  const uepaStats =
    uepaAccuracyPct !== null
      ? estimatePercentileFromDistribution(uepaAccuracyPct, benchmarks.uepa)
      : null;

  const bars: ArenaPercentileBar[] = [
    {
      id: 'geral',
      label: 'Percentil Geral MedR1',
      pillText: geralStats ? `Top ${geralStats.topPct}% Geral` : 'Sem respostas',
      percentile: geralStats?.percentile ?? null,
      topPct: geralStats?.topPct ?? null,
      sampleCount: globalAnswered,
      sampleAccuracyPct: globalAccuracyPct,
      barTone: 'blue',
    },
    {
      id: 'especialidade',
      label: `Especialidade Alvo (${targetSpecialty})`,
      pillText: specialtyStats
        ? `Top ${specialtyStats.topPct}% em ${targetSpecialty}`
        : `Sem respostas em ${targetSpecialty}`,
      percentile: specialtyStats?.percentile ?? null,
      topPct: specialtyStats?.topPct ?? null,
      sampleCount: globalAnswered,
      sampleAccuracyPct: globalAccuracyPct,
      barTone: 'emerald',
    },
    {
      id: 'uepa',
      label: 'Recorte Banca UEPA (2022–2026)',
      pillText: uepaStats ? `Top ${uepaStats.topPct}% na UEPA` : 'Sem respostas na UEPA',
      percentile: uepaStats?.percentile ?? null,
      topPct: uepaStats?.topPct ?? null,
      sampleCount: uepaAnswered,
      sampleAccuracyPct: uepaAccuracyPct,
      barTone: 'amber',
    },
  ];

  return {
    targetSpecialty,
    globalAnswered,
    globalCorrect,
    globalAccuracyPct,
    uepaAnswered,
    uepaCorrect,
    uepaAccuracyPct,
    bars,
  };
}
