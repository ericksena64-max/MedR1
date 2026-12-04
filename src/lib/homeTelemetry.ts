export type HomeEntrySource =
  | 'recommended_cta'
  | 'schedule_block'
  | 'tema_card'
  | 'area_card'
  | 'bank_shortcut'
  | 'simulado_cta';

export interface HomeTelemetryEntry {
  timestamp: string;
  homeReadyMs: number | null;
  firstQuestionRenderedMs: number;
  entrySource: HomeEntrySource;
}

const HOME_TELEMETRY_STORAGE_KEY = 'medr1_home_telemetry_v1';
const MAX_TELEMETRY_ENTRIES = 60;
const IDLE_RESET_MS = 30 * 60 * 1000;

let activeSessionAnchorMs: number | null = null;
let activeHomeReadyMs: number | null = null;
let lastVisibilityCheckMs: number = 0;

function nowPerfMs(): number {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
    return performance.now();
  }
  return Date.now();
}

export function markHomeMounted(forceReset = false): void {
  const now = Date.now();
  if (
    forceReset ||
    activeSessionAnchorMs === null ||
    (lastVisibilityCheckMs > 0 && now - lastVisibilityCheckMs > IDLE_RESET_MS)
  ) {
    activeSessionAnchorMs = nowPerfMs();
    activeHomeReadyMs = null;
  }
  lastVisibilityCheckMs = now;
}

export function markHomeReady(): void {
  if (activeSessionAnchorMs === null) {
    activeSessionAnchorMs = nowPerfMs();
  }
  if (activeHomeReadyMs === null) {
    activeHomeReadyMs = Math.max(0, Math.round(nowPerfMs() - activeSessionAnchorMs));
  }
}

export function readHomeTelemetryEntries(): HomeTelemetryEntry[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(HOME_TELEMETRY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as HomeTelemetryEntry[]) : [];
  } catch {
    return [];
  }
}

export function recordFirstQuestionRendered(
  entrySource: HomeEntrySource
): HomeTelemetryEntry | null {
  if (activeSessionAnchorMs === null) {
    return null;
  }
  const elapsedMs = Math.max(0, Math.round(nowPerfMs() - activeSessionAnchorMs));
  const entry: HomeTelemetryEntry = {
    timestamp: new Date().toISOString(),
    homeReadyMs: activeHomeReadyMs,
    firstQuestionRenderedMs: elapsedMs,
    entrySource,
  };
  // Consume the anchor so subsequent question navigation in the same session isn't double-counted
  activeSessionAnchorMs = null;
  activeHomeReadyMs = null;

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const existing = readHomeTelemetryEntries();
      const next = [...existing, entry].slice(-MAX_TELEMETRY_ENTRIES);
      window.localStorage.setItem(HOME_TELEMETRY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return entry;
}

export function resetHomeTelemetryForTests(): void {
  activeSessionAnchorMs = null;
  activeHomeReadyMs = null;
  lastVisibilityCheckMs = 0;
}
