-- ============================================================================
-- MedR1 — Migration 006: Annual Study Schedule v2 (2 Authoritative Fact Tables)
-- ============================================================================
-- Persists ONLY user-authored schedule facts:
--   1. `student_schedule_configs`    — hoursByWeekday, dateOverrides, targetExams, examDates
--   2. `student_theory_completions`  — manual theory check-ins + self-rating per subtemaSlug
--
-- Derived projections (graduation, compression, review queue, skipped/missed days)
-- are computed deterministically in memory from `question_attempts`, `review_states`,
-- and these two tables.
--
-- Tenant isolation is enforced at the Express API layer via
-- `createSyncAuthMiddleware` + `resolveAuthorizedStudentId` (`server/auth.ts`).
-- ============================================================================

-- Ensure helper trigger function exists when running migration standalone
CREATE OR REPLACE FUNCTION set_server_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.server_updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. Student schedule configuration v2 (1 row per student)
CREATE TABLE IF NOT EXISTS student_schedule_configs (
    student_id UUID PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
    config_json JSONB NOT NULL DEFAULT '{}'::jsonb,
    client_updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    server_updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_student_schedule_configs_sync
    ON student_schedule_configs (student_id, server_updated_at DESC);

DROP TRIGGER IF EXISTS trg_student_schedule_configs_server_updated_at ON student_schedule_configs;
CREATE TRIGGER trg_student_schedule_configs_server_updated_at
    BEFORE UPDATE ON student_schedule_configs
    FOR EACH ROW EXECUTE FUNCTION set_server_updated_at();

-- 2. Manual theory completions per canonical subtemaSlug
CREATE TABLE IF NOT EXISTS student_theory_completions (
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    subtema_slug TEXT NOT NULL,
    tema_slug TEXT NOT NULL,
    grande_area_id TEXT NOT NULL CHECK (
        grande_area_id IN (
            'clinica_medica',
            'cirurgia_geral',
            'ginecologia_obstetricia',
            'pediatria',
            'medicina_preventiva'
        )
    ),
    completed_at TIMESTAMPTZ NOT NULL,
    rating TEXT NOT NULL CHECK (rating IN ('facil', 'medio', 'dificil')),
    client_updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    server_updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (student_id, subtema_slug)
);

CREATE INDEX IF NOT EXISTS idx_student_theory_completions_sync
    ON student_theory_completions (student_id, server_updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_student_theory_completions_tema
    ON student_theory_completions (student_id, tema_slug);

DROP TRIGGER IF EXISTS trg_student_theory_completions_server_updated_at ON student_theory_completions;
CREATE TRIGGER trg_student_theory_completions_server_updated_at
    BEFORE UPDATE ON student_theory_completions
    FOR EACH ROW EXECUTE FUNCTION set_server_updated_at();
