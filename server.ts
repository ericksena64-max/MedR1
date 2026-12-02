import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkDatabaseHealth, type DatabaseHealthStatus } from './server/db.ts';
import type { SyncServiceDeps } from './server/syncService.ts';
import type { RankingServiceDeps } from './server/rankingService.ts';
import type { QuestionsServiceDeps } from './server/questionsService.ts';
import { createSyncAuthMiddleware, safeCompareSecret } from './server/auth.ts';
import { registerAuthRoutes, type AuthServiceDeps } from './server/authRoutes.ts';
import { registerCoreRoutes } from './server/syncRoutes.ts';
import { registerQuestionsRoutes } from './server/questionsRoutes.ts';
import { registerAnalyticsRoutes } from './server/analyticsRoutes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const API_AUTH_TOKEN = (process.env.MEDR1_API_TOKEN || '').trim();
const JWT_SECRET = (process.env.MEDR1_JWT_SECRET || '').trim();

const VALID_GRANDE_AREA_IDS = new Set([
  'clinica_medica',
  'cirurgia_geral',
  'ginecologia_obstetricia',
  'pediatria',
  'medicina_preventiva',
]);

function createApiTokenMiddleware(expectedToken: string = API_AUTH_TOKEN) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!expectedToken) {
      next();
      return;
    }

    const authHeader = req.headers.authorization || '';
    const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const headerToken = typeof req.headers['x-api-token'] === 'string' ? req.headers['x-api-token'].trim() : '';

    if (
      (!bearer || !safeCompareSecret(bearer, expectedToken)) &&
      (!headerToken || !safeCompareSecret(headerToken, expectedToken))
    ) {
      res.status(401).json({ error: 'Token de autenticação da API ausente ou inválido.' });
      return;
    }

    next();
  };
}

export interface CreateAppOptions {
  apiAuthToken?: string;
  jwtSecret?: string;
  isProduction?: boolean;
  checkDbHealthOverride?: () => Promise<DatabaseHealthStatus>;
  syncDepsOverride?: SyncServiceDeps;
  rankingDepsOverride?: RankingServiceDeps;
  questionsDepsOverride?: QuestionsServiceDeps;
  authDepsOverride?: AuthServiceDeps;
  authRateLimitMax?: number;
}

export function createApp(options: CreateAppOptions = {}) {
  const app = express();
  const requireOptionalApiToken = createApiTokenMiddleware(options.apiAuthToken ?? API_AUTH_TOKEN);
  const requireSyncSession = createSyncAuthMiddleware({
    jwtSecret: options.jwtSecret ?? JWT_SECRET,
    isProduction: options.isProduction,
  });
  const resolveDbHealth = options.checkDbHealthOverride ?? checkDatabaseHealth;
  const syncDeps = options.syncDepsOverride ?? {};
  const rankingDeps = options.rankingDepsOverride ?? {};
  const questionsDeps = options.questionsDepsOverride ?? {};

  app.use(express.json({ limit: '1mb' }));

  registerAuthRoutes(app, {
    jwtSecret: options.jwtSecret ?? JWT_SECRET,
    isProduction: options.isProduction,
    rateLimitMax: options.authRateLimitMax,
    authDeps: options.authDepsOverride,
  });

  registerCoreRoutes(app, {
    requireOptionalApiToken,
    requireSyncSession,
    resolveDbHealth,
    syncDeps,
    rankingDeps,
  });

  registerQuestionsRoutes(app, questionsDeps);
  registerAnalyticsRoutes(app, VALID_GRANDE_AREA_IDS);

  return app;
}

async function startServer() {
  const app = createApp();

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MedR1 server listening on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VITEST) {
  startServer().catch((err) => {
    console.error('Failed to start MedR1 server:', err);
    process.exit(1);
  });
}
