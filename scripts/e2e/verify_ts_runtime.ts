import { existsSync, readFileSync } from 'node:fs';
import http from 'node:http';
import http2 from 'node:http2';
import https from 'node:https';
import module from 'node:module';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import type { ExamCatalogEntry } from '../../src/data/examCatalog.ts';
import type { TaxonomyEntry } from '../../src/lib/taxonomyClassifier.ts';
import type { DifficultyLevel, GrandeAreaId, MedicalQuestion } from '../../src/types/medical.ts';

const AREA_IDS: GrandeAreaId[] = [
  'clinica_medica',
  'cirurgia_geral',
  'ginecologia_obstetricia',
  'pediatria',
  'medicina_preventiva',
];

const AREA_SLUG_TO_ID: Record<string, GrandeAreaId> = {
  cm: 'clinica_medica',
  cg: 'cirurgia_geral',
  go: 'ginecologia_obstetricia',
  ped: 'pediatria',
  mp: 'medicina_preventiva',
};

interface RawSubtema {
  slug: string;
  label: string;
  aliases?: string[];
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

function normalizeTaxonomyText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function loadRootTaxonomyLookup(taxJsonPath: string): {
  resolve: (input: string | undefined | null) => TaxonomyEntry | undefined;
  subtemaCount: number;
} {
  const parsed = JSON.parse(readFileSync(taxJsonPath, 'utf-8')) as { grandeAreas?: RawArea[] };
  const areas = Array.isArray(parsed.grandeAreas) ? parsed.grandeAreas : [];
  const entries: TaxonomyEntry[] = areas.flatMap((area) =>
    (area.temas ?? []).flatMap((tema) =>
      (tema.subtemas ?? []).map((sub) => ({
        grandeAreaId: AREA_SLUG_TO_ID[area.slug],
        areaSlug: area.slug,
        temaSlug: tema.slug,
        tema: tema.label,
        subtemaSlug: sub.slug,
        subtema: sub.label,
        aliases: sub.aliases ?? [],
      }))
    )
  );
  const bySlug = new Map(entries.map((e) => [e.subtemaSlug, e]));
  const byNormLabel = new Map<string, TaxonomyEntry>();
  const byNormAlias = new Map<string, TaxonomyEntry>();
  for (const e of entries) {
    byNormLabel.set(normalizeTaxonomyText(e.subtema), e);
    for (const a of e.aliases) {
      const k = normalizeTaxonomyText(a);
      if (k && !byNormAlias.has(k)) byNormAlias.set(k, e);
    }
  }
  return {
    subtemaCount: entries.length,
    resolve: (input: string | undefined | null) => {
      if (!input) return undefined;
      const direct = bySlug.get(input.trim());
      if (direct) return direct;
      const norm = normalizeTaxonomyText(input);
      return byNormLabel.get(norm) ?? byNormAlias.get(norm);
    },
  };
}

function getArg(name: string, fallback: string): string {
  const idx = process.argv.indexOf(`--${name}`);
  if (idx >= 0 && process.argv[idx + 1]) {
    return process.argv[idx + 1];
  }
  return fallback;
}

function hasFlag(name: string): boolean {
  return process.argv.includes(`--${name}`);
}

function describeNodeHttpTarget(args: unknown[]): string {
  const first = args[0];
  if (typeof first === 'string' || first instanceof URL) {
    return String(first);
  }
  if (first && typeof first === 'object') {
    const opts = first as {
      protocol?: string;
      hostname?: string;
      host?: string;
      port?: string | number;
      path?: string;
    };
    const host = opts.hostname ?? opts.host ?? 'unknown';
    const port = opts.port ? `:${opts.port}` : '';
    const reqPath = opts.path ?? '';
    return `${opts.protocol ?? ''}//${host}${port}${reqPath}`;
  }
  return 'unknown';
}

async function main(): Promise<void> {
  const rootArg = getArg('root', '.');
  const rootDir = path.resolve(rootArg);
  const checkZeroApi = hasFlag('check-zero-api');

  // Blank API keys before importing any modules
  const apiKeyVars = ['GEMINI_API_KEY', 'GOOGLE_API_KEY', 'OPENAI_API_KEY', 'ANTHROPIC_API_KEY'];
  for (const key of apiKeyVars) {
    process.env[key] = '';
  }

  // Block any outbound or local network calls (fetch, node:http, node:https) during runtime probe
  const blockedFetchAttempts: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL): Promise<Response> => {
    const rawUrl =
      typeof input === 'string'
        ? input
        : input instanceof URL
          ? input.toString()
          : input.url;
    blockedFetchAttempts.push(`fetch:${rawUrl}`);
    throw new Error(`ZERO_API_GUARD: fetch blocked during runtime probe: ${rawUrl}`);
  }) as typeof globalThis.fetch;

  const blockNodeHttp = (label: string) => {
    return function (...args: unknown[]): never {
      const target = describeNodeHttpTarget(args);
      blockedFetchAttempts.push(`${label}:${target}`);
      throw new Error(`ZERO_API_GUARD: ${label} blocked during runtime probe: ${target}`);
    };
  };

  (http as unknown as Record<string, unknown>).request = blockNodeHttp('http.request');
  (http as unknown as Record<string, unknown>).get = blockNodeHttp('http.get');
  (https as unknown as Record<string, unknown>).request = blockNodeHttp('https.request');
  (https as unknown as Record<string, unknown>).get = blockNodeHttp('https.get');
  (http2 as unknown as Record<string, unknown>).connect = blockNodeHttp('http2.connect');
  if ('request' in http2) {
    (http2 as unknown as Record<string, unknown>).request = blockNodeHttp('http2.request');
  }
  module.syncBuiltinESMExports();

  const repoRoot = path.resolve(import.meta.dirname, '../..');
  const rootNodeModules = path.join(rootDir, 'node_modules');
  const repoNodeModules = path.join(repoRoot, 'node_modules');
  if (!existsSync(rootNodeModules) && existsSync(repoNodeModules)) {
    const modInternal = module as unknown as {
      _resolveFilename?: (
        request: string,
        parent: unknown,
        isMain: boolean,
        options?: { paths?: string[]; [key: string]: unknown }
      ) => string;
    };
    if (typeof modInternal._resolveFilename === 'function') {
      const origResolve = modInternal._resolveFilename;
      modInternal._resolveFilename = function (request, parent, isMain, options) {
        try {
          return origResolve.call(this, request, parent, isMain, options);
        } catch (err) {
          if (
            !request.startsWith('.') &&
            !request.startsWith('/') &&
            !request.startsWith('node:') &&
            !path.isAbsolute(request)
          ) {
            const nextOpts = {
              ...(options ?? {}),
              paths: [...(options?.paths ?? []), repoNodeModules],
            };
            return origResolve.call(this, request, parent, isMain, nextOpts);
          }
          throw err;
        }
      };
    }
  }

  const catalogPath = path.join(rootDir, 'src/data/examCatalog.ts');
  if (!existsSync(catalogPath)) {
    console.error(JSON.stringify({ status: 'FAIL', errors: [`Missing examCatalog.ts at ${catalogPath}`] }));
    process.exit(1);
  }

  const rootTaxJsonPath = path.join(rootDir, 'src/data/taxonomy/medr1_taxonomy_v1.json');
  if (!existsSync(rootTaxJsonPath)) {
    console.error(
      JSON.stringify({ status: 'FAIL', errors: [`Missing medr1_taxonomy_v1.json at ${rootTaxJsonPath}`] })
    );
    process.exit(1);
  }

  const rootTaxonomy = loadRootTaxonomyLookup(rootTaxJsonPath);

  const utilsPath = existsSync(path.join(rootDir, 'src/lib/utils.ts'))
    ? path.join(rootDir, 'src/lib/utils.ts')
    : path.join(repoRoot, 'src/lib/utils.ts');

  const rootTaxonomyClassifierPath = path.join(rootDir, 'src/lib/taxonomyClassifier.ts');
  const hasRootTaxonomyClassifier = existsSync(rootTaxonomyClassifierPath);

  const catalogMod = (await import(pathToFileURL(catalogPath).href)) as {
    OFFICIAL_EXAM_CATALOG: ExamCatalogEntry[];
  };
  const utilsMod = (await import(pathToFileURL(utilsPath).href)) as {
    computeDifficulty: (globalAccuracyPct: number, anulada?: boolean) => DifficultyLevel;
  };
  const taxMod = hasRootTaxonomyClassifier
    ? ((await import(pathToFileURL(rootTaxonomyClassifierPath).href)) as {
        resolveSubtema: (input: string | undefined | null) => TaxonomyEntry | undefined;
      })
    : null;

  const catalog = catalogMod.OFFICIAL_EXAM_CATALOG;
  const errors: string[] = [];
  if (rootTaxonomy.subtemaCount === 0) {
    errors.push(`EMPTY_ROOT_TAXONOMY: ${rootTaxJsonPath}`);
  }

  const examSummaries: Array<{
    id: string;
    questionCount: number;
    activeCount: number;
    areaCounts: Record<GrandeAreaId, number>;
  }> = [];

  let totalQuestions = 0;
  let totalActive = 0;

  for (const entry of catalog) {
    let loaded: MedicalQuestion[];
    try {
      loaded = await entry.loader();
    } catch (err) {
      errors.push(`LOADER_ERROR(${entry.id}): ${err instanceof Error ? err.message : String(err)}`);
      continue;
    }

    if (!Array.isArray(loaded)) {
      errors.push(`LOADER_NOT_ARRAY(${entry.id})`);
      continue;
    }

    totalQuestions += loaded.length;
    if (loaded.length !== entry.questionCount) {
      errors.push(
        `COUNT_MISMATCH(${entry.id}): catalog=${entry.questionCount} loaded=${loaded.length}`
      );
    }

    let actualActive = 0;
    const actualAreas: Record<GrandeAreaId, number> = {
      clinica_medica: 0,
      cirurgia_geral: 0,
      ginecologia_obstetricia: 0,
      pediatria: 0,
      medicina_preventiva: 0,
    };

    for (const q of loaded) {
      if (!q.id.startsWith(entry.idPrefix)) {
        errors.push(`ID_PREFIX_MISMATCH(${entry.id}): ${q.id} does not start with ${entry.idPrefix}`);
      }

      const isActive = !q.anulada && !q.desatualizada;
      if (isActive) {
        actualActive += 1;
        totalActive += 1;
      }

      if (q.grandeAreaId in actualAreas) {
        actualAreas[q.grandeAreaId] += 1;
      } else {
        errors.push(`INVALID_AREA_ID(${q.id}): ${String(q.grandeAreaId)}`);
      }

      const computedDiff = utilsMod.computeDifficulty(q.taxaAcertoGlobal, q.anulada);
      if (q.anulada) {
        if (computedDiff !== 'Anulada') {
          errors.push(`ANNULLED_DIFFICULTY_MISMATCH(${q.id}): got ${computedDiff}`);
        }
        if (q.taxaAcertoGlobal !== 0 || (q.taxaAcertoBase !== undefined && q.taxaAcertoBase !== 0)) {
          errors.push(
            `ANNULLED_ACCURACY_NONZERO(${q.id}): global=${q.taxaAcertoGlobal} base=${String(q.taxaAcertoBase)}`
          );
        }
      } else if (!['Fácil', 'Médio', 'Difícil'].includes(computedDiff)) {
        errors.push(`ACTIVE_DIFFICULTY_INVALID(${q.id}): ${computedDiff}`);
      }

      const rootResolved = rootTaxonomy.resolve(q.subtemaSlug ?? q.subtema);
      if (!rootResolved) {
        errors.push(`UNRESOLVED_SUBTEMA(${q.id}): subtemaSlug=${String(q.subtemaSlug)}`);
      } else {
        if (rootResolved.grandeAreaId !== q.grandeAreaId) {
          errors.push(
            `TAXONOMY_AREA_MISMATCH(${q.id}): question=${q.grandeAreaId} canonical=${rootResolved.grandeAreaId}`
          );
        }
        if (q.temaSlug && rootResolved.temaSlug !== q.temaSlug) {
          errors.push(
            `TAXONOMY_TEMA_SLUG_MISMATCH(${q.id}): question=${q.temaSlug} canonical=${rootResolved.temaSlug}`
          );
        }
        if (rootResolved.tema !== q.tema || rootResolved.subtema !== q.subtema) {
          errors.push(`TAXONOMY_LABEL_MISMATCH(${q.id}): ${q.tema} / ${q.subtema}`);
        }
      }

      if (taxMod) {
        const modResolved = taxMod.resolveSubtema(q.subtemaSlug ?? q.subtema);
        if (!modResolved) {
          errors.push(`CLASSIFIER_UNRESOLVED_SUBTEMA(${q.id}): subtemaSlug=${String(q.subtemaSlug)}`);
        } else if (rootResolved && modResolved.subtemaSlug !== rootResolved.subtemaSlug) {
          errors.push(
            `CLASSIFIER_ROOT_MISMATCH(${q.id}): classifier=${modResolved.subtemaSlug} rootJson=${rootResolved.subtemaSlug}`
          );
        }
      }
    }

    if (actualActive !== entry.activeCount) {
      errors.push(
        `ACTIVE_COUNT_MISMATCH(${entry.id}): catalog=${entry.activeCount} loaded=${actualActive}`
      );
    }

    for (const areaId of AREA_IDS) {
      if ((entry.areaCounts[areaId] ?? 0) !== actualAreas[areaId]) {
        errors.push(
          `AREA_COUNT_MISMATCH(${entry.id}.${areaId}): catalog=${entry.areaCounts[areaId]} loaded=${actualAreas[areaId]}`
        );
      }
    }

    examSummaries.push({
      id: entry.id,
      questionCount: loaded.length,
      activeCount: actualActive,
      areaCounts: actualAreas,
    });
  }

  if (checkZeroApi) {
    if (blockedFetchAttempts.length > 0) {
      errors.push(`BLOCKED_FETCH_ATTEMPTS: ${blockedFetchAttempts.join(', ')}`);
    }
    for (const key of apiKeyVars) {
      if ((process.env[key] ?? '') !== '') {
        errors.push(`API_KEY_NOT_BLANKED: ${key}`);
      }
    }
  }

  const report = {
    status: errors.length === 0 ? 'PASS' : 'FAIL',
    rootDir,
    totalCatalogEntries: catalog.length,
    totalQuestions,
    totalActive,
    zeroApiGuarded: true,
    blockedFetchAttempts,
    exams: examSummaries,
    errors,
  };

  console.log(JSON.stringify(report, null, 2));
  if (errors.length > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(
    JSON.stringify({
      status: 'FAIL',
      errors: [err instanceof Error ? err.stack ?? err.message : String(err)],
    })
  );
  process.exit(1);
});
