import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import { afterEach, describe, expect, it } from 'vitest';
import { createApp } from './server.ts';

async function startTestServer(options?: Parameters<typeof createApp>[0]) {
  const app = createApp(options);
  const server = await new Promise<Server>((resolve) => {
    const srv = app.listen(0, '127.0.0.1', () => resolve(srv));
  });
  const port = (server.address() as AddressInfo).port;
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    close: () =>
      new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      }),
  };
}

describe('server.ts — segurança de payload, saúde local e ausência de rotas de IA', () => {
  const closers: Array<() => Promise<void>> = [];

  afterEach(async () => {
    while (closers.length > 0) {
      const close = closers.pop();
      if (close) await close();
    }
  });

  it('retorna 413 ao enviar payload acima de 1 MB em rota comum (/api/analytics/gap-radar)', async () => {
    const srv = await startTestServer();
    closers.push(srv.close);

    const res = await fetch(`${srv.baseUrl}/api/analytics/gap-radar`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ padding: 'x'.repeat(1_200_000) }),
    });

    expect(res.status).toBe(413);
  });

  it('retorna 404 nas antigas rotas da API Gemini removidas do servidor', async () => {
    const srv = await startTestServer();
    closers.push(srv.close);

    for (const path of [
      '/api/questions/comment',
      '/api/import/extract-exam',
      '/api/import/enrich-batch',
    ]) {
      const res = await fetch(`${srv.baseUrl}${path}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({}),
      });
      expect(res.status).toBe(404);
    }
  });

  it('retorna /api/health com fallback local seguro e sem campo model quando DATABASE_URL não está configurada', async () => {
    const prevDbUrl = process.env.DATABASE_URL;
    delete process.env.DATABASE_URL;
    try {
      const srv = await startTestServer();
      closers.push(srv.close);

      const res = await fetch(`${srv.baseUrl}/api/health`);
      expect(res.status).toBe(200);
      const json = (await res.json()) as {
        ok: boolean;
        model?: unknown;
        database: { configured: boolean; ok: boolean; mode: string };
      };
      expect(json.ok).toBe(true);
      expect(json.model).toBeUndefined();
      expect(json.database.configured).toBe(false);
      expect(json.database.ok).toBe(false);
      expect(json.database.mode).toBe('local-fallback');
    } finally {
      if (prevDbUrl !== undefined) process.env.DATABASE_URL = prevDbUrl;
    }
  });
});
