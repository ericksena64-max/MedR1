import { beforeEach, describe, expect, it } from 'vitest';
import {
  areAllOfficialExamsLoaded,
  convertRawToMedR1Question,
  getAllBankQuestions,
  getLoadedOfficialExamIds,
  getMatchingOfficialExamIds,
  getOfficialCatalogCache,
  getOfficialExamCatalog,
  getOfficialExamIdsForQuestionIds,
  getUnloadedOfficialCatalogEntries,
  isOfficialExamLoaded,
  loadOfficialCatalogQuestions,
  loadOfficialExam,
  loadOfficialExamsMatchingFilters,
  parseStructuredImportFile,
  resetOfficialCatalogCacheForTests,
} from './questionBankStore';
import type { GrandeAreaId } from '../types/medical';

describe('questionBankStore — code-splitting e carregamento sob demanda de provas', () => {
  beforeEach(() => {
    resetOfficialCatalogCacheForTests();
  });

  it('inicia sem carregar chunks oficiais em memória, mas expõe o manifesto completo', () => {
    expect(getLoadedOfficialExamIds()).toEqual([]);
    expect(getOfficialCatalogCache()).toEqual([]);
    expect(areAllOfficialExamsLoaded()).toBe(false);

    const catalog = getOfficialExamCatalog();
    expect(catalog.map((e) => e.id)).toEqual([
      'uepa-2026',
      'uepa-2025',
      'uepa-2024',
      'uepa-2023',
      'uepa-2022',
      'usp-rp-2023',
      'usp-sp-2023',
      'sus-sp-2023',
      'unifesp-2023',
      'enamed-2025',
      'enare-2024',
      'ieppa-2026',
      'uepa-2021',
      'enare-2020-2021',
      'enare-2021-2022',
    ]);
    expect(catalog.reduce((acc, e) => acc + e.questionCount, 0)).toBe(1456);
    expect(getUnloadedOfficialCatalogEntries()).toHaveLength(15);
  });

  it('seleciona apenas as provas compatíveis com os filtros ativos', () => {
    expect(getMatchingOfficialExamIds({ ano: '2026' })).toEqual([
      'uepa-2026',
      'ieppa-2026',
    ]);
    expect(getMatchingOfficialExamIds({ examSearch: 'UEPA 2025' })).toEqual(['uepa-2025']);
    expect(getMatchingOfficialExamIds({ examSearch: 'Q-UEPA24-0010' })).toEqual(['uepa-2024']);
    expect(getMatchingOfficialExamIds({ examSearch: 'UEPA 2023' })).toEqual(['uepa-2023']);
    expect(getMatchingOfficialExamIds({ examSearch: 'UEPA 2022' })).toEqual(['uepa-2022']);
    expect(getMatchingOfficialExamIds({ examSearch: 'UEPA 2021' })).toEqual(['uepa-2021']);
    expect(getMatchingOfficialExamIds({ instituicao: 'USP-SP' })).toEqual(['usp-sp-2023']);
    expect(getMatchingOfficialExamIds({ instituicao: 'ENARE' })).toEqual(['enare-2024', 'enare-2020-2021', 'enare-2021-2022']);
    expect(getMatchingOfficialExamIds({ instituicao: 'IEPPA' })).toEqual(['ieppa-2026']);
    expect(getMatchingOfficialExamIds({ instituicao: 'AMRIGS' })).toEqual([]);
    expect(getMatchingOfficialExamIds({ regiao: 'Sudeste' })).toEqual([
      'usp-rp-2023',
      'usp-sp-2023',
      'sus-sp-2023',
      'unifesp-2023',
    ]);
    expect(getMatchingOfficialExamIds({ regiao: 'Norte' })).toEqual([
      'uepa-2026',
      'uepa-2025',
      'uepa-2024',
      'uepa-2023',
      'uepa-2022',
      'ieppa-2026',
      'uepa-2021',
    ]);
    expect(getMatchingOfficialExamIds({})).toEqual([
      'uepa-2026',
      'uepa-2025',
      'uepa-2024',
      'uepa-2023',
      'uepa-2022',
      'usp-rp-2023',
      'usp-sp-2023',
      'sus-sp-2023',
      'unifesp-2023',
      'enamed-2025',
      'enare-2024',
      'ieppa-2026',
      'uepa-2021',
      'enare-2020-2021',
      'enare-2021-2022',
    ]);
  });

  it('resolve apenas os chunks oficiais referenciados por IDs de questões salvas', () => {
    const ids = getOfficialExamIdsForQuestionIds([
      'q-uepa-2025-042',
      'q-uepa-2025-099',
      'q-usp-sp-2023-012',
      'q-usp-2025-cardio-01',
    ]);
    expect(ids).toEqual(['uepa-2025', 'usp-sp-2023']);
  });

  it('carrega sob demanda apenas a prova filtrada sem baixar as demais', async () => {
    const loaded = await loadOfficialExamsMatchingFilters({
      instituicao: 'UEPA',
      ano: '2026',
    });

    expect(loaded).toHaveLength(100);
    expect(isOfficialExamLoaded('uepa-2026')).toBe(true);
    expect(isOfficialExamLoaded('uepa-2025')).toBe(false);
    expect(isOfficialExamLoaded('uepa-2024')).toBe(false);
    expect(getLoadedOfficialExamIds()).toEqual(['uepa-2026']);
    expect(getUnloadedOfficialCatalogEntries().map((e) => e.id)).toEqual([
      'uepa-2025',
      'uepa-2024',
      'uepa-2023',
      'uepa-2022',
      'usp-rp-2023',
      'usp-sp-2023',
      'sus-sp-2023',
      'unifesp-2023',
      'enamed-2025',
      'enare-2024',
      'ieppa-2026',
      'uepa-2021',
      'enare-2020-2021',
      'enare-2021-2022',
    ]);
    expect(getAllBankQuestions().length).toBeGreaterThan(100);
  });

  it('não baixa nenhum chunk oficial quando o filtro aponta para outra banca', async () => {
    const loaded = await loadOfficialExamsMatchingFilters({
      instituicao: 'AMRIGS',
    });
    expect(loaded).toEqual([]);
    expect(getLoadedOfficialExamIds()).toEqual([]);
  });

  it('carrega o catálogo completo preservando a ordem e valida integridade do manifesto', async () => {
    // Carrega primeiro 2024 fora de ordem para garantir ordenação determinística no cache
    await loadOfficialExam('uepa-2024');
    expect(getLoadedOfficialExamIds()).toEqual(['uepa-2024']);

    const allCatalog = await loadOfficialCatalogQuestions();
    expect(allCatalog).toHaveLength(1456);
    expect(areAllOfficialExamsLoaded()).toBe(true);
    expect(getUnloadedOfficialCatalogEntries()).toEqual([]);

    // Ordem preservada: UEPA 2026..2022 + USP-RP 2023 + USP-SP 2023 + SUS-SP 2023 + UNIFESP 2023
    expect(allCatalog[0].ano).toBe(2026);
    expect(allCatalog[100].ano).toBe(2025);
    expect(allCatalog[200].ano).toBe(2024);
    expect(allCatalog[300].ano).toBe(2023);
    expect(allCatalog[400].ano).toBe(2022);
    expect(allCatalog[500].instituicao).toBe('USP-RP');
    expect(allCatalog[600].instituicao).toBe('USP-SP');
    expect(allCatalog[720].instituicao).toBe('SUS-SP');
    expect(allCatalog[820].instituicao).toBe('UNIFESP');

    // Garante que os metadados do manifesto batem exatamente com os arquivos das provas
    for (const entry of getOfficialExamCatalog()) {
      const questions = await loadOfficialExam(entry.id);
      expect(questions).toHaveLength(entry.questionCount);
      const active = questions.filter((q) => !q.anulada && !q.desatualizada).length;
      expect(active).toBe(entry.activeCount);

      const computedAreas: Record<GrandeAreaId, number> = {
        clinica_medica: 0,
        cirurgia_geral: 0,
        ginecologia_obstetricia: 0,
        pediatria: 0,
        medicina_preventiva: 0,
      };
      for (const q of questions) {
        computedAreas[q.grandeAreaId] += 1;
      }
      expect(computedAreas).toEqual(entry.areaCounts);
    }
  });

  it('importa lote JSON/JSONL já comentado preservando taxonomia, análise da banca e proteção de anuladas sem placeholders', () => {
    const jsonl = [
      JSON.stringify({
        id: 'q-custom-uepa-2026-001',
        numeroOriginal: 1,
        grandeAreaId: 'clinica_medica',
        tema: 'Cardiologia',
        subtema: 'Hipertensão Arterial Sistêmica',
        temaSlug: 'cm-cardio',
        subtemaSlug: 'cm-cardio-hipertensao-arterial-sistemica',
        tags: ['has', 'tratamento'],
        taxonomyVersion: 'medr1_taxonomy_v1',
        enunciado: 'Paciente de 62 anos com HAS e DRC estágio 3b albuminúrica. Qual a melhor classe inicial?',
        alternativas: [
          { letter: 'A', text: 'IECA ou BRA', explanation: 'Correta. Nefroproteção comprovada na DRC albuminúrica.' },
          { letter: 'B', text: 'Betabloqueador isolado', explanation: 'Incorreta. Não é primeira linha sem indicação específica.' },
        ],
        gabaritoOficial: 'A',
        anulada: false,
        comentarioGeral: 'IECA ou BRA reduzem pressão intraglomerular e proteinúria.',
        analiseBanca: {
          conceitoCentral: 'Nefroproteção na HAS com DRC',
          raciocinioChave: 'Albuminúria indica bloqueio do SRAA',
          armadilhaBanca: 'Evitar duplo bloqueio IECA + BRA',
        },
        mapaDistratores: {
          A: 'Não deveria entrar porque é o gabarito',
          B: 'Não reduz proteinúria nem progressão de DRC como IECA/BRA',
          Z: 'Letra inexistente',
        },
        referencias: ['SBC 2024'],
      }),
      JSON.stringify({
        numeroOriginal: 2,
        enunciado: 'Questão anulada no gabarito definitivo da banca.',
        alternativas: [
          { letter: 'A', text: 'Opção A' },
          { letter: 'B', text: 'Opção B' },
        ],
        gabaritoOficial: 'A',
        anulada: true,
      }),
    ].join('\n');

    const parsed = parseStructuredImportFile('lote.jsonl', jsonl);
    expect(parsed.errors).toEqual([]);
    expect(parsed.items).toHaveLength(2);
    expect(parsed.items[0].hasCompleteCommentary).toBe(true);
    expect(parsed.items[1].hasCompleteCommentary).toBe(false);

    const fallbackMeta = {
      instituicao: 'UEPA',
      banca: 'UEPA',
      estado: 'PA',
      regiao: 'Norte',
      ano: 2026,
      tipoProva: 'Acesso Direto' as const,
    };

    const q1 = convertRawToMedR1Question(parsed.items[0], fallbackMeta);
    expect(q1.id).toBe('q-custom-uepa-2026-001');
    expect(q1.subtemaSlug).toBe('cm-cardio-hipertensao-arterial-sistemica');
    expect(q1.taxaAcertoBase).toBe(58.4);
    expect(q1.taxaAcertoGlobal).toBe(58.4);
    expect(q1.analiseBanca?.conceitoCentral).toBe('Nefroproteção na HAS com DRC');
    expect(q1.mapaDistratores).toEqual({
      B: 'Não reduz proteinúria nem progressão de DRC como IECA/BRA',
    });

    const q2 = convertRawToMedR1Question(parsed.items[1], fallbackMeta);
    expect(q2.anulada).toBe(true);
    expect(q2.taxaAcertoBase).toBe(0);
    expect(q2.taxaAcertoGlobal).toBe(0);
    expect(q2.comentarioGeral).toBe('');
  });
});
