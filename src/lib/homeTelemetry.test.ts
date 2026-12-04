import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  markHomeMounted,
  markHomeReady,
  readHomeTelemetryEntries,
  recordFirstQuestionRendered,
  resetHomeTelemetryForTests,
} from './homeTelemetry';

function createMemoryStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
  };
}

describe('homeTelemetry — time-to-first-question ring buffer', () => {
  const hadWindow = typeof globalThis.window !== 'undefined';

  beforeEach(() => {
    resetHomeTelemetryForTests();
    const memoryStorage = createMemoryStorage();
    if (!hadWindow) {
      vi.stubGlobal('window', { localStorage: memoryStorage });
    } else if (globalThis.window.localStorage) {
      globalThis.window.localStorage.removeItem('medr1_home_telemetry_v1');
    }
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('records elapsed milliseconds from Home mount to first rendered question and consumes the anchor', () => {
    let fakeNow = 1000;
    const spy = vi.spyOn(performance, 'now').mockImplementation(() => fakeNow);

    markHomeMounted(true);
    fakeNow = 1250;
    markHomeReady();
    fakeNow = 4200;
    const recorded = recordFirstQuestionRendered('recommended_cta');

    expect(recorded).not.toBeNull();
    expect(recorded?.homeReadyMs).toBe(250);
    expect(recorded?.firstQuestionRenderedMs).toBe(3200);
    expect(recorded?.entrySource).toBe('recommended_cta');

    // Second call without re-mounting Home should not double-record
    expect(recordFirstQuestionRendered('recommended_cta')).toBeNull();

    const stored = readHomeTelemetryEntries();
    expect(stored).toHaveLength(1);
    expect(stored[0].firstQuestionRenderedMs).toBe(3200);

    spy.mockRestore();
  });
});
