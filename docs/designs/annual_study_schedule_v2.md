# Cronograma Dinâmico Anual com Revisão Contínua (MedR1)

*   **Author:** Erick Sena
*   **Status:** Proposed (Resolved after EGM Review)
*   **Date:** 2026-11-28

--------------------------------------------------------------------------------

## Overview

O MedR1 passará a oferecer um cronograma anual dinâmico e persistido, ajustado às horas disponíveis em cada dia da semana e direcionado às provas-alvo selecionadas pelo aluno. O sistema substitui o gerador semanal sem estado atual por uma arquitetura em duas camadas: um **Macro-Plano Anual** (que acompanha os 44 temas de `examWeights.ts` para ponderação/poda e os 262 subtemas canônicos de `medr1_taxonomy_v1` como trilha sequencial de estudo) e um **Executor Semanal** (que materializa os blocos diários de estudo novo e revisão ativa em memória a partir de fatos persistidos).

O objetivo central é permitir que o aluno estude ao longo de todo o ciclo preparatório — seja de 11 meses ou de 5 meses — sem acumular dívida de tarefas atrasadas após plantões ou faltas e mantendo ciclos de revisão espaçada dos temas estudados ao longo do ano.

## The Problem

O gerador atual em `src/lib/weeklySchedule.ts` calcula apenas uma semana por vez, sem memória persistida de execução, e apresenta quatro limitações estruturais que comprometem o uso contínuo ao longo de um ano inteiro:

1.  **Ausência de estado anual e de replanejamento:** O sistema recalcula os blocos da semana em tempo de execução sem registrar a conclusão de teoria por subtema nem projetar a carga líquida restante até a prova. Quando o aluno falta 3 ou 4 dias por causa de um plantão de internato, o plano não rebalanceia a fila de revisões nem recalcula a cobertura do edital.
2.  **Acúmulo excessivo de revisões no segundo semestre:** Sem um teto rígido de revisão por dia nem critério de graduação para temas dominados, a fila de revisão acumulada ao longo de meses pode consumir todo o tempo diário de estudo e travar o avanço em conteúdo novo — fator recorrente de abandono em cronogramas de repetição espaçada.
3.  **Descompasso entre volume anual e tamanho do banco de questões:** O banco atual possui 1.174 questões oficiais/curadas (1.135 ativas não anuladas) distribuídas entre 44 temas e 262 subtemas (~4,3 questões ativas por subtema na média). Um plano baseado exclusivamente em grandes blocos diários de questões inéditas (ex: 40 questões/dia) esgota o banco em poucas semanas e não acomoda o estudo teórico externo (aulas, resumos e apostilas).
4.  **Rigidez da carga horária diária:** A configuração `medr1_weekly_schedule_v1` aceita apenas um escalar único (`hoursPerDay`) aplicado igualmente a todos os dias ativos, não refletindo a rotina assimétrica de estudantes de medicina (poucas horas em dias úteis de internato e carga maior nos fins de semana ou feriados).

A solução proposta resolve essas quatro falhas substituindo o motor semanal atual por um modelo **Local-First enxuto** baseado em apenas duas entidades de fatos autorados (`ScheduleConfigV2` e `TheoryCompletion`), derivando progresso, graduação por domínio (44 temas), compressão de cauda longa e fila de revisões determinística em memória a partir de `answers`, `flashcards` e `fsrs_revlogs` já existentes.

## Goals

*   **Substituição única sem divergência de estado:** Substituir o gerador stateless de `weeklySchedule.ts` por uma arquitetura em duas camadas (Macro-Plano Anual + Executor Semanal), com migração automática não destrutiva de `medr1_weekly_schedule_v1` para `v2` (mantendo `v1` intacto como backup somente leitura) e adaptadores `@deprecated` somente leitura nas assinaturas legadas durante a transição.
*   **Granularidade híbrida alinhada ao modelo de dados real:** Usar os **44 temas** de `examWeights.ts` e `Flashcard.tema` para ponderação por banca, cobertura Pareto 80%, compressão e poda por domínio, e os **262 subtemas** de `medr1_taxonomy_v1.json` como trilha sequencial de avanço teórico e prática inicial.
*   **Sustentabilidade de conteúdo no ano inteiro:** Combinar estudo teórico (com check manual e autoavaliação `Fácil`/`Médio`/`Difícil`) com prática de **4 a 8 questões inéditas por subtema** (com fallback determinístico para o tema pai e caderno de erros quando o subtema tiver poucas questões ativas) e revisão ativa baseada em flashcards FSRS-6 (`srs.ts`), caderno de erros e 5–8 questões mistas.
*   **Controle determinístico da fila de revisão e de atrasos:** Aplicar teto percentual diário de revisão por fase (`base`: 35%, `aprofundamento`: 45%, `reta_final`: 65%, `sem_data`: 40%, `semana_prova`: 85% com bloqueio total de conteúdo inédito), graduar temas dominados ($\ge 85\%$ de acerto em $\ge 10$ questões do tema e mediana `card.stability >= 21` dias entre flashcards com `card.reps >= 2`, ou fallback sem cards maduros) para revisão longa (45–60 dias), e projetar revisões vencidas em janelas de 7–10 dias ordenadas por `peso_banca × taxa_erro_ajustada` sem acumular blocos perdidos.
*   **Grade horária variável por dia da semana:** Permitir horas distintas por dia da semana (`hoursByWeekday`, Seg–Dom) e exceções pontuais por data (`0h` em plantões/viagens ou `+horas` em dias livres) em horizonte dinâmico da data de ativação até a última prova ativa.
*   **Critérios de validação pós-lançamento (60–90 dias de uso real):**
    *   Taxa de aderência semanal $\ge 75\%$ (blocos concluídos vs. planejados na semana).
    *   Índice de pressão de revisão $< 20\%$ (menos de 20% dos dias atingindo o teto diário de revisão).
    *   Recuperação pós-atraso em $\le 48\text{h}$ (após $\ge 2$ dias consecutivos sem estudo, o aluno conclui ao menos 1 bloco em até 48h após o retorno).
    *   Cobertura de Pareto $\ge 85\%$ dos **temas** que compõem os top 80% de incidência da banca em `examWeights.ts` antes da entrada na fase `reta_final`.

## Non-Goals

*   **Hospedagem ou produção de aulas teóricas dentro do MedR1:** O sistema agenda o subtema teórico e registra o check manual de conclusão com autoavaliação de dificuldade; o consumo da aula, apostila ou resumo permanece externo.
*   **Substituição ou mutação do algoritmo FSRS-6 (`src/lib/srs.ts`):** O motor `srs.ts` continua sendo o único responsável pelo agendamento (`dueAt`, `stability`, `desiredRetention`) de cada flashcard; o cronograma apenas consome a fila devida em modo somente leitura e aplica o `reviewCap` diário.
*   **Persistência de logs sintéticos de blocos (`block_logs` / `skipped`):** Blocos concluídos, pulados, atrasos e filas de revisão são derivados em memória a partir de fatos autorados (`answers`, `fsrs_revlogs`, `theoryCompletions`, `config`), evitando inflar o banco e eliminar conflitos LWW de projeções derivadas.
*   **Alteração da taxonomia canônica ou do banco de questões:** Nenhum `temaSlug` ou `subtemaSlug` será criado ou modificado fora de `src/data/taxonomy/medr1_taxonomy_v1.json`.
*   **Otimização por IA em tempo real (LLM) ou sincronização de calendários externos (Google/Apple/iCal):** Todo cálculo é determinístico e local; exportação iCal fica fora desta entrega.

## Open Questions

*   Nenhuma questão bloqueante aberta. Todos os achados Blockers e Majors da revisão EGM (Stages 5–9) foram resolvidos e incorporados abaixo.

## Critical User Journeys (CUJs)

### CUJ 1: Migração automática de usuário existente e configuração da grade semanal

*   **Given:** Um aluno já utiliza o MedR1 e possui `medr1_weekly_schedule_v1` salvo com `activeDays = [1, 2, 3, 4, 5, 6]`, `hoursPerDay = 3` e `targetExams = ['UEPA', 'ENARE']`, sem chave `v2` existente.
*   **When:** O aluno abre o app após a atualização e, em seguida, ajusta no `RoutineConfigModal` sua grade semanal para `Seg/Ter/Qui: 1.5h`, `Qua/Sex: 1h`, `Sáb: 5h`, `Dom: 3h`, marcando uma quarta-feira específica como `0h` (plantão).
*   **Then:**
    *   Após a hidratação do IndexedDB (`planHydrated === true`), `migrateScheduleV1ToV2` lê `medr1_weekly_schedule_v1` via `idbGet`/`idbSet` sem apagar a chave `v1`, converte `hoursPerDay` + `activeDays` em `hoursByWeekday`, grava o registro migrado com `clientUpdatedAt = '1970-01-01T00:00:00.000Z'` (epoch 0, para nunca sobrescrever uma config `v2` mais nova na nuvem) e enfileira `SCHEDULE_CONFIG_UPSERT` apenas porque havia dados reais em `v1`.
    *   Ao salvar a nova grade e a exceção de plantão via `useStudySchedule`, o Macro-Plano recalcula em memória o saldo líquido de horas até a última prova ativa em `examCalendar.ts` e o Executor Semanal exibe a quarta-feira com `0h` sem deslocar carga dobrada para quinta-feira.

### CUJ 2: Execução de um dia típico de estudo híbrido com revisão controlada

*   **Given:** O aluno está na fase `base` (`reviewCap = 35%`), tem `3h` disponíveis no dia e possui 45 flashcards FSRS vencidos além de 6 erros recentes no caderno de erros.
*   **When:** O Executor Semanal monta o plano do dia; o aluno conclui o bloco de revisão ativa, marca a teoria do subtema do dia como concluída com autoavaliação `Difícil` e resolve de 4 a 8 questões inéditas do subtema (ou, na falta de inéditas no subtema, o fallback automático do mesmo tema pai).
*   **Then:**
    *   O tempo alocado para revisão ativa não ultrapassa 35% das 3h (`63 min`), garantindo pelo menos 65% (`117 min`) para o bloco de estudo novo.
    *   A conclusão de teoria é gravada em `student_theory_completions` (local + `THEORY_COMPLETION_UPSERT` no outbox), a autoavaliação `Difícil` define o 1º intervalo de revisão do subtema em 2 dias, e as respostas registradas em `answers` atualizam automaticamente o progresso do bloco em memória.

### CUJ 3: Rebalanceamento automático pós-ausência após 4 dias de plantão

*   **Given:** O aluno fica 4 dias consecutivos sem registrar estudo, acumulando revisões vencidas superiores ao `reviewCap` de um único dia.
*   **When:** O aluno retorna no 5º dia e abre o cronograma na tela inicial (`ArenaHomeView`).
*   **Then:**
    *   Nenhum bloco perdido dos 4 dias anteriores é somado ao dia atual nem gravado como log sintético punitivo.
    *   O motor projeta a fila de revisões vencidas em memória ordenada por `peso_banca (tema) × taxa_erro_ajustada`, respeitando estritamente o `reviewCap` de cada dia pelos próximos 7 a 10 dias (sem mutar `card.dueAt` do FSRS).
    *   O Macro-Plano recalcula as horas líquidas restantes até a última prova ativa e comprime em memória os temas de menor peso em `examWeights.ts`, preservando a cobertura dos temas Pareto 80%.

### CUJ 4: Graduação de tema dominado e transição para a Semana da Prova (taper)

*   **Given:** O aluno alcança $\ge 85\%$ de acerto em $\ge 10$ questões de um dos 44 temas e mediana `card.stability >= 21` dias entre os flashcards maduros (`card.reps >= 2`) desse tema (ou $\ge 15$ questões em $\ge 2$ datas separadas por $\ge 7$ dias caso não haja cards maduros); meses depois, entra nos últimos 7 dias antes da prova (`semana_prova`).
*   **When:** O Executor Semanal projeta a semana após essas respostas e, posteriormente, ao cruzar o limite da fase `semana_prova`.
*   **Then:**
    *   O tema dominado é graduado em memória para ciclo longo de 45–60 dias (45d para Pareto 80%; 60d para cauda longa), saindo da fila diária de revisão e regredindo automaticamente se a acurácia cair abaixo de 80%.
    *   Ao entrar na fase `semana_prova`, o `reviewCap` sobe para 85% com bloqueio total (0%) de subtemas inéditos, aplicando redução progressiva de carga (`0.6` em D-7..D-3, `0.4` em D-2) e mantendo descanso integral (`0h`) na véspera (D-1) e no dia da prova (D-0).

## Technical Plan (Architecture)

### 1. Arquitetura em Duas Camadas (Fatos Autorados vs. Projeção em Memória)

O motor stateless atual em `src/lib/weeklySchedule.ts` será substituído por uma arquitetura em duas camadas onde **apenas fatos autorados pelo usuário são persistidos e sincronizados**, enquanto projeções de agenda, graduação, compressão e atrasos são recalculadas de forma pura e determinística em memória (`< 15 ms`):

```mermaid
flowchart TD
    APP["src/App.tsx -> ArenaHomeView + RoutineConfigModal"]
    CARD["WeeklyStudyScheduleCard"]
    HOOK["src/hooks/useStudySchedule.ts"]
    FACADE["ScheduleStorageFacade (IndexedDB + boot cache localStorage)"]
    MIG["migrateScheduleV1ToV2 (backup read-only v1, epoch 0)"]

    MACRO["Camada 1: Macro-Plano Anual (src/lib/annualStudyPlan.ts)"]
    EXEC["Camada 2: Executor Semanal (src/lib/weeklySchedule.ts)"]

    CAL["examCalendar.ts (5 fases + reviewCap + taper)"]
    WGT["examWeights.ts (44 temas + Pareto 80%)"]
    RDM["examRoadmap.ts (horizonte até 56 semanas)"]
    SRS["srs.ts (fila FSRS-6 somente leitura)"]
    ANS["answers + fsrs_revlogs (já sincronizados)"]

    OUTBOX["syncOutbox.ts + HybridPostgresSyncAdapter"]
    API["server/syncRoutes.ts (/api/sync/push, /pull, /bootstrap)"]
    SVC["server/syncService.ts (applySyncEvent + pullSyncDelta)"]
    DB["PostgreSQL (006_annual_study_schedule_v2.sql: 2 tabelas)"]

    APP --> CARD
    APP --> HOOK
    CARD --> HOOK
    MIG --> FACADE
    HOOK --> FACADE
    HOOK --> MACRO
    FACADE --> MACRO
    CAL --> MACRO
    WGT --> MACRO
    RDM --> MACRO
    ANS --> MACRO
    SRS --> MACRO
    SRS --> EXEC
    MACRO --> EXEC
    HOOK --> OUTBOX
    OUTBOX --> API
    API --> SVC
    SVC --> DB
```

*   **Camada 1 — Macro-Plano Anual (`src/lib/annualStudyPlan.ts`):** Consome os dois fatos persistidos (`ScheduleConfigV2` e `TheoryCompletion[]`) mais os fatos já existentes (`UserAnswerRecord[]`, `Flashcard[]`, `MedicalQuestion[]`) para calcular em memória: (a) saldo líquido de horas no horizonte dinâmico, (b) compressão reversível de temas de menor peso em `examWeights.ts`, (c) graduação por domínio no nível dos **44 temas**, e (d) fila priorizada de revisões vencidas e trilha dos **262 subtemas**.
*   **Camada 2 — Executor Semanal (`src/lib/weeklySchedule.ts`):** Materializa os 7 dias da semana solicitada (`WeeklyScheduleResult`) a partir do Macro-Plano, aplicando `resolveDayBudget(dateKey, config)`, `reviewCap`, `blockNewContent` na `semana_prova` e composição híbrida dos blocos. Mantém adaptadores `@deprecated` **somente leitura** nas assinaturas legadas para preservar testes unitários durante a transição.

---

### 2. Modelo de Dados Enxuto (`v2`) e Migração Não Destrutiva (`v1` → `v2`)

#### 2.1 Entidade 1: Configuração (`ScheduleConfigV2`)

```ts
export type WeekdayHoursMap = Record<WeekdayIndex, number>; // 0 (Dom) a 6 (Sáb), 0 a 12h (passo 0.5h)

export interface DateHoursOverride {
  dateKey: string;       // YYYY-MM-DD local
  hours: number;         // 0 = plantão/indisponível; >0 = dia livre/extra
  reason?: 'plantao' | 'folga' | 'viagem' | 'manual';
  deleted?: boolean;     // Tombstone para propagar remoção multi-dispositivo
  updatedAt: string;     // ISO timestamp para merge granular por dateKey
}

export interface ScheduleConfigV2 {
  schemaVersion: 2;
  activationDate: string;                       // YYYY-MM-DD local
  hoursByWeekday: WeekdayHoursMap;              // ex: { 0: 3, 1: 1.5, 2: 1.5, 3: 1, 4: 1.5, 5: 1, 6: 5 }
  dateOverrides: Record<string, DateHoursOverride>;
  paceMode: StudyPaceMode;                      // 'estudo' (3.0 min/q) | 'prova' (2.2 min/q)
  targetExams: TargetExamPreset[];
  examDates: ExamDateMap;
  simuladoWeekday: WeekdayIndex | null;
  clientUpdatedAt: string;                      // ISO timestamp (epoch 0 se migrado automaticamente de v1)
}
```

#### 2.2 Entidade 2: Conclusão Manual de Teoria (`TheoryCompletion`)

```ts
export type TheorySelfRating = 'facil' | 'medio' | 'dificil';

export interface TheoryCompletion {
  subtemaSlug: string;           // Chave canônica de medr1_taxonomy_v1.json
  temaSlug: string;              // Tema pai (44 temas)
  grandeAreaId: GrandeAreaId;
  completedAt: string;           // ISO timestamp
  rating: TheorySelfRating;      // Calibra 1º intervalo: facil=7d, medio=4d, dificil=2d
  clientUpdatedAt: string;       // ISO timestamp para LWW granular por subtemaSlug
}

export interface AnnualSchedulePersistedState {
  schemaVersion: 2;
  config: ScheduleConfigV2;
  theoryCompletions: Record<string, TheoryCompletion>; // indexado por subtemaSlug
}
```

#### 2.3 Fachada de Armazenamento e Migração Segura (`migrateScheduleV1ToV2`)

*   **Fonte única local (`ScheduleStorageFacade`):** O `IndexedDB` (`idbGet`/`idbSet` em `src/lib/indexedDbKv.ts`, chave `medr1_annual_schedule_v2`) é a fonte de verdade local. O `localStorage` (`medr1_weekly_schedule_v2`) atua apenas como cache de boot síncrono para `ScheduleConfigV2`, atualizado após cada commit no IndexedDB.
*   **Proibição explícita:** Nunca chamar `loadOrMigrateHeavyState` sobre `medr1_weekly_schedule_v1`, pois essa função remove a chave legada do `localStorage`.
*   **Gate de hidratação (`planHydrated`):** Nenhuma migração automática, mutação ou evento de sync é disparado antes de `idbGet('medr1_annual_schedule_v2')` concluir.
*   **Fluxo de `migrateScheduleV1ToV2` (quando `v2` não existe no IndexedDB e `medr1_weekly_schedule_v1` existe):**
    1.  Lê `medr1_weekly_schedule_v1` sem alterá-lo nem apagá-lo (preservado intacto como backup somente leitura).
    2.  Converte `v1.activeDays` + `v1.hoursPerDay` em `hoursByWeekday` (dias ativos recebem `hoursPerDay`; inativos recebem `0`).
    3.  Define `clientUpdatedAt = '1970-01-01T00:00:00.000Z'` (epoch 0) para garantir que, se o usuário já possuir uma configuração `v2` mais recente na nuvem, o sync remoto sempre vença o LWW sem perda de dados.
    4.  Grava em IndexedDB (`idbSet`) e no cache de boot `medr1_weekly_schedule_v2`, enfileirando `SCHEDULE_CONFIG_UPSERT` no `syncOutbox.ts` **somente quando houver dados reais migrados de `v1`** (novos usuários com defaults limpos só enfileiram ao salvar sua primeira configuração).

---

### 3. Mapeamento de Fases, `reviewCap` e Divisão do Orçamento Diário

#### 3.1 Fases em `src/lib/examCalendar.ts`

Mantidos os 5 estados nativos (`StudyPhaseId`), adicionando `reviewCap` e `blockNewContent` em `StudyPhaseMeta` e a função pura `resolveExamWeekTaperMultiplier(daysRemaining)`:

| Fase (`StudyPhaseId`) | Janela até a prova | `reviewCap` | `blockNewContent` | `loadMultiplier` | Regra operacional |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `base` | `> 84 dias` | `0.35` (35%) | `false` | `1.0` | Garante $\ge 65\%$ do dia para conteúdo novo. |
| `aprofundamento` | `29–84 dias` | `0.45` (45%) | `false` | `1.0` | Mapeia a fase de Consolidação. |
| `reta_final` | `8–28 dias` | `0.65` (65%) | `false` | `1.0` | Prioriza simulados e revisão de alta incidência. |
| `semana_prova` | `0–7 dias` | `0.85` (85%) | `true` | `0.6` (D-7..D-3), `0.4` (D-2), `0` (D-1 e D-0) | **Bloqueio total (0%) de subtemas inéditos**; 15% restantes são folga intencional; descanso total na véspera (D-1) e dia da prova (D-0), preservando invariante de `weeklySchedule.ts`. |
| `sem_data` | Sem data definida | `0.40` (40%) | `false` | `1.0` | Horizonte rolante de 365 dias sem compressão até informar uma prova. |

#### 3.2 Orçamento Diário Unificado (`resolveDayBudget`) e Composição dos Blocos

Um único helper puro `resolveDayBudget(dateKey, config, calendarSummary)` (compartilhado entre `examRoadmap.ts` e `weeklySchedule.ts`) calcula `effectiveHours = resolveDayHours(dateKey, config) * phaseMultiplier` e `dailyMinutes = Math.round(effectiveHours * 60)`:

*   **Dia de Simulado (`weekday === config.simuladoWeekday`, cadência da fase em `examCalendar.ts`, fora de `semana_prova` e com `dailyMinutes >= 60`):** Gera bloco único `simulado` consumindo até `dailyMinutes` (no ritmo `prova`: `2.2 min/q`, limitado a 20–100 questões), substituindo `estudo_novo` naquele dia; se houver flashcards FSRS vencidos, reserva até 15% do dia (máx. 20 min) para revisão rápida antes do simulado.
*   **Dia de `semana_prova` (`D-7..D-2`):** Gera apenas blocos `revisao_leve` limitados a `Math.floor(dailyMinutes * 0.85)` (flashcards críticos de temas Pareto + caderno de erros leve); `estudo_novo` = 0%; os 15% restantes são folga intencional.
*   **Dia de Estudo Regular (`base`, `aprofundamento`, `reta_final`, `sem_data`):**
    1.  **Bloco de Revisão Ativa (`reviewBudget = Math.floor(dailyMinutes * phase.reviewCap)`):**
        *   **Prioridade 1 — Flashcards FSRS-6 vencidos (`srs.ts`, somente leitura):** FSRS-6 (*Free Spaced Repetition Scheduler*, v6) controla o vencimento de cada card; o executor ordena cards vencidos pelo peso do `tema` pai (`peso_banca × (1 - temaAccuracyPct / 100 + 0.15)`), consumindo `0.5 min/card` (`FLASHCARD_DURATION_MINUTES`) e limitado a 60% de `reviewBudget` (reservando ao menos 40% para questões de revisão).
        *   **Prioridade 2 — Caderno de Erros de temas/subtemas com revisão vencida:** Re-resolução de questões previamente erradas (`answers` com `isCorrect === false` na última tentativa) ou favoritadas (`bookmarks`).
        *   **Prioridade 3 — Mini-bloco misto (5 a 8 questões):** Questões de temas já estudados e não graduados ponderadas por `examWeights.ts`.
    2.  **Bloco de Estudo Novo (`newBudget = dailyMinutes - allocatedReviewMinutes`):**
        *   **Orçamento de questões inéditas (4 a 8 questões por subtema):** Com `minsPerQ = PACE_MINUTES_PER_QUESTION[config.paceMode]` (`3.0` em `estudo`, `2.2` em `prova`), `targetQ` é calculado como:
            *   Se `newBudget < 20 min`: dia curto vira revisão pura (sem bloco de estudo novo).
            *   Se `20 <= newBudget < 45 min`: `targetQ = Math.min(8, Math.max(0, Math.floor((newBudget - 20) / minsPerQ)))` (garantindo mínimo de 20 min para teoria sem estourar `dailyMinutes`).
            *   Se `newBudget >= 45 min`: `targetQ = clamp(4, 8, Math.floor(newBudget * 0.45 / minsPerQ))` e o saldo restante vai para estudo teórico.
        *   **Demanda anual vs. banco:** Em 262 subtemas, 4–8 questões/subtema demandam 1.048–2.096 slots anuais. Como o banco atual tem 1.135 questões ativas (~4,3/subtema), subtemas com menos de `targetQ` questões inéditas acionam automaticamente a cadeia de **Fallback**:
            1.  Questões inéditas ou erradas do mesmo **`tema` pai** (priorizando questões já respondidas/erradas ou de subtemas já estudados para não esgotar inéditas de subtemas futuros da fila).
            2.  Questões erradas anteriormente de qualquer subtema da mesma `grandeAreaId`.
            3.  Flashcards do tema pai quando esgotarem as questões elegíveis.
        *   **Cadência pós-teoria (stateless):** A conclusão manual de teoria (`TheoryCompletion`) define o 1º intervalo (`facil`: 7d, `medio`: 4d, `dificil`: 2d). Revisões subsequentes do subtema/tema seguem uma tabela determinística simples `[inicial, 14d, 30d]` calculada a partir da data da última sessão (`lastTemaAttemptAt` / `completedAt`), sem manter um segundo motor SRS mutável.

---

### 4. Granularidade Híbrida: Poda por Domínio (44 Temas) e Rebalanceamento Sem Estado

#### 4.1 Graduação / Poda por Domínio (Nível de Tema — 44 Temas)

A função pura `evaluateTemaGraduation(temaSlug, answers, flashcards, questionsById, isPareto80, todayKey)` calcula em memória se um tema está graduado:
*   Agrega todas as respostas em `answers` cujas questões (`questionsById.get(a.questionId)`) pertencem a `temaSlug`, obtendo `answeredCount` e `accuracyPct` (default `50%` se `answeredCount === 0`).
*   Filtra os flashcards do tema (`normalizeTopicKey(card.tema) === normalizeTopicKey(temaLabel)`) com **`card.reps >= 2`** (campos planos em `Flashcard`, `src/types/medical.ts`).
*   **Critério principal (quando há $\ge 1$ card com `card.reps >= 2`):** `answeredCount >= 10` **E** `accuracyPct >= 85%` **E** mediana de `card.stability >= 21` dias (evitando deadlock quando existem apenas cards recém-criados com `reps < 2`).
*   **Fallback (quando não há cards maduros com `card.reps >= 2` no tema):** `answeredCount >= 15` **E** `accuracyPct >= 85%` **E** respostas distribuídas em $\ge 2$ datas civis distintas separadas por $\ge 7$ dias.
*   **Efeito e regressão:** Temas graduados entram em ciclo longo de **45 dias** (se `inPareto80 === true` em `examWeights.ts`) ou **60 dias** (cauda longa), liberando espaço no `reviewCap`. Se em qualquer avaliação posterior `accuracyPct < 80%`, o tema retorna automaticamente à fila ativa.

#### 4.2 Rebalanceamento Automático Pós-Ausência (Projeção Pura)

Como não existem logs sintéticos de dias perdidos, o rebalanceamento após ausências (ex: 4 dias de plantão) ocorre automaticamente em toda projeção a partir de `todayKey`:
1.  **Zero acúmulo de dívida:** Dias passados sem respostas não são somados ao dia atual.
2.  **Diluição de revisões em 7–10 dias:** Todos os temas/subtemas com revisão vencida e flashcards FSRS devidos são ranqueados por `score = peso_banca (examWeights) × (1 - accuracyPct / 100 + 0.15)` e drenados respeitando estritamente o `reviewCap` de cada dia (espalhando naturalmente o excedente ao longo dos próximos 7–10 dias ativos sem mutar `card.dueAt` do FSRS).
3.  **Compressão reversível por peso estatístico:** O motor soma `resolveDayBudget(d, config)` dia a dia de `todayKey` até a data da última prova ativa (avaliando `computeExamCalendarSummary(..., d).activePhase` a cada dia `d`, ou usando horizonte rolante de 365 dias sem compressão em `sem_data`), desconta o `reviewCap` de cada fase e estima o custo de cada subtema restante (`0.75h` padrão em modo `estudo`, `0.6h` em modo `prova`). Se o saldo líquido de horas for insuficiente, os temas de menor peso em `examWeights.ts` (fora do núcleo Pareto 80%) ficam marcados como comprimidos **apenas em memória** — voltando instantaneamente ao plano se o aluno aumentar horas ou adiar uma prova.

---

### 5. Persistência Local-First e Sincronização Remota (`syncOutbox.ts` + Postgres)

*   **Migração SQL (`db/migrations/006_annual_study_schedule_v2.sql`):** Cria exatamente **2 tabelas aditivas** (`CREATE TABLE IF NOT EXISTS`), ambas com `REFERENCES students(id) ON DELETE CASCADE`, `client_updated_at TIMESTAMPTZ NOT NULL`, `server_updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`, trigger `BEFORE UPDATE` chamando `set_server_updated_at()` e índice `(student_id, server_updated_at DESC)` — seguindo 100% a convenção de `001_unified_schema.sql`:
    1.  `student_schedule_configs` (`student_id UUID PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE`, `config_json JSONB NOT NULL`, `client_updated_at TIMESTAMPTZ NOT NULL`, `server_updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`).
    2.  `student_theory_completions` (`student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE`, `subtema_slug TEXT NOT NULL`, `tema_slug TEXT NOT NULL`, `grande_area_id TEXT NOT NULL`, `completed_at TIMESTAMPTZ NOT NULL`, `rating TEXT NOT NULL CHECK (rating IN ('facil', 'medio', 'dificil'))`, `client_updated_at TIMESTAMPTZ NOT NULL`, `server_updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`, `PRIMARY KEY (student_id, subtema_slug)`).
*   **Isolamento multi-tenant:** Aplicado na camada Express via `createSyncAuthMiddleware` + `resolveAuthorizedStudentId` em `server/syncRoutes.ts` (padrão verificado por `server/auth.test.ts`), sem PostgreSQL RLS dependente de `auth.uid()`.
*   **Contratos de Sync (`src/types/sync.ts` e `server/syncService.ts`):**
    *   Dois novos eventos em `SyncOutboxEvent`: `SCHEDULE_CONFIG_UPSERT` e `THEORY_COMPLETION_UPSERT`.
    *   `applySyncEvent` (`server/syncService.ts`) aplica upsert idempotente LWW (`WHERE EXCLUDED.client_updated_at >= <table>.client_updated_at`), fazendo merge granular por `dateKey` em `config_json -> 'dateOverrides'` usando `updatedAt` (com suporte a tombstone `deleted: true`).
    *   `pullSyncDelta` consulta ambas as tabelas com `WHERE student_id = $1 AND server_updated_at > $2`; `bootstrapSyncState` aceita campos opcionais `scheduleConfig` e `theoryCompletions` preservando retrocompatibilidade com clientes antigos.

## Alternatives Considered

### Alternative A: Manter um segundo gerador anual paralelo ao `weeklySchedule.ts` atual
*   **Pros:** Isola o código novo sem alterar assinaturas existentes no curto prazo.
*   **Cons:** Cria duas fontes de verdade para a rotina do aluno e duplica lógica de `examWeights.ts`.
*   **Reason for Rejection:** Rejected by author — `weeklySchedule.ts` deve evoluir para o motor único em duas camadas.

### Alternative B: Persistir 3 tabelas com `student_schedule_block_logs` e projeções derivadas (`compressedOut`, `graduatedUntil`, `skipped`)
*   **Pros:** Permite consultar snapshots históricos de blocos diretamente em SQL.
*   **Cons:** Introduz amplificação de escrita (até 262 linhas por edição de rotina), colisões de chave primária em blocos multi-subtema, necessidade de backfill sintético de dias perdidos e corrupção LWW quando um dispositivo offline antigo executa rebalanceamento antes do pull.
*   **Reason for Rejection:** Rejected by author (Stage 8 simplification) — adotadas apenas 2 tabelas de fatos autorados (`student_schedule_configs` e `student_theory_completions`), derivando projeções em memória.

### Alternative C: Ponderação e poda por domínio no nível dos 262 subtemas
*   **Pros:** Granularidade máxima de estatística.
*   **Cons:** `examWeights.ts` e `Flashcard` operam no nível dos 44 temas, e com ~4,3 questões ativas por subtema a estatística por subtema fica esparsa e gera deadlock de graduação.
*   **Reason for Rejection:** Rejected by author (Stage 8 simplification) — ponderação, Pareto 80% e poda operam nos 44 temas; os 262 subtemas formam a trilha sequencial de teoria e prática (4–8 questões).

### Alternative D: Blocos compostos apenas por questões inéditas (sem teoria externa) ou sem `reviewCap`
*   **Pros:** Menos estado manual e implementação inicial mais curta.
*   **Cons:** Esgota o banco atual (1.135 questões ativas) em poucas semanas e acumula revisões vencidas que travam o avanço em conteúdo novo.
*   **Reason for Rejection:** Rejected by author — adotado bloco híbrido (teoria manual + 4–8 questões inéditas + revisão ativa limitada por `reviewCap`).

### Alternative E: Controlador adaptativo de `desiredRetention` em `src/lib/srs.ts`
*   **Pros:** Poderia alongar intervalos FSRS automaticamente sob alta pressão de revisão.
*   **Cons:** Violar o Non-Goal de manter `srs.ts` desacoplado e introduzir um loop de controle com risco de oscilação de retenção.
*   **Reason for Rejection:** Rejected in Stage 8 review — `srs.ts` permanece somente leitura para o cronograma, drenado pelo `reviewCap`.

--------------------------------------------------------------------------------

## Non-Functional Requirements

*   **Segurança e Privacidade:** Isolamento estrito por `student_id` aplicado na camada Express via `createSyncAuthMiddleware` + `resolveAuthorizedStudentId` (`server/auth.ts` / `server/syncRoutes.ts`), coberto por testes anti-IDOR em `server/auth.test.ts` e `server/sync.test.ts`.
*   **Performance e Latência:** Projeção do Macro-Plano e do Executor Semanal sobre 44 temas, 262 subtemas, `answers` e `flashcards` executa em `< 15 ms` em memória usando `Map`/`Record`. Gravações no `IndexedDB` são assíncronas e o outbox transmite apenas a config ou a `TheoryCompletion` alterada.
*   **Rollout e Rollback:** Migração `migrateScheduleV1ToV2` não destrutiva usando `idbGet`/`idbSet` diretamente (preservando `medr1_weekly_schedule_v1` como backup somente leitura) com `clientUpdatedAt = epoch 0`. A migração SQL `006` é puramente aditiva (`CREATE TABLE IF NOT EXISTS`), permitindo rollback limpo sem impacto em tabelas existentes.

--------------------------------------------------------------------------------

## Detailed Implementation Plan

### Target Files to Create/Modify

#### 1. `db/migrations/006_annual_study_schedule_v2.sql` (Create)
*   **Type / Scope:** PostgreSQL Migration (2 Additive Tables + Triggers + Delta-Pull Indexes).
*   **Proposed Changes:** Criar `student_schedule_configs` e `student_theory_completions` com `REFERENCES students(id) ON DELETE CASCADE`, `client_updated_at TIMESTAMPTZ NOT NULL`, `server_updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`, trigger `BEFORE UPDATE` chamando `set_server_updated_at()` e índice `(student_id, server_updated_at DESC)` em ambas as tabelas (sem PostgreSQL RLS).
*   **Rationale:** Alinha 100% com a convenção de `001_unified_schema.sql` e com `pullSyncDelta` (`server_updated_at > $2`), armazenando apenas fatos autorados pelo usuário.

#### 2. `src/types/sync.ts` (Modify)
*   **Type / Scope:** Shared TypeScript Sync Contracts.
*   **Proposed Changes:** Adicionar `ScheduleConfigSyncPayload` e `TheoryCompletionSyncPayload`; estender `SyncOutboxEvent` com `SCHEDULE_CONFIG_UPSERT` e `THEORY_COMPLETION_UPSERT`; adicionar campos opcionais `scheduleConfig?: ScheduleConfigSyncPayload | null` e `theoryCompletions?: TheoryCompletionSyncPayload[]` em `SyncPullResponse` e `SyncBootstrapRequest`.
*   **Rationale:** Tipagem compartilhada entre front-end (`syncOutbox.ts`) e back-end (`server/syncService.ts`) com retrocompatibilidade.

#### 3. `server/syncService.ts` e `server/syncRoutes.ts` (Modify)
*   **Type / Scope:** Backend Sync Service & Express Routes.
*   **Proposed Changes:**
    *   Em `server/syncService.ts`: adicionar cases `SCHEDULE_CONFIG_UPSERT` (com merge granular por `dateKey` em `dateOverrides` via `updatedAt` + tombstone `deleted`) e `THEORY_COMPLETION_UPSERT` em **`applySyncEvent`** com guarda LWW (`WHERE EXCLUDED.client_updated_at >= <table>.client_updated_at`); adicionar consultas filtradas por `server_updated_at > $2` em `pullSyncDelta`; suportar `scheduleConfig` e `theoryCompletions` opcionais em `bootstrapSyncState`.
    *   Em `server/syncRoutes.ts`: repassar os novos campos opcionais em `POST /api/sync/bootstrap` preservando `resolveAuthorizedStudentId`.
*   **Rationale:** Convergência multi-dispositivo segura contra IDOR e sem sobrescrita de overrides concorrentes.

#### 4. `src/lib/examCalendar.ts` (Modify)
*   **Type / Scope:** Core Study Phase Engine.
*   **Proposed Changes:** Adicionar `reviewCap` (`base: 0.35`, `aprofundamento: 0.45`, `reta_final: 0.65`, `sem_data: 0.40`, `semana_prova: 0.85`) e `blockNewContent` (`true` apenas em `semana_prova`) em `StudyPhaseMeta`. Adicionar helper puro `resolveExamWeekTaperMultiplier(daysRemaining: number | null): number` (`0.6` em D-7..D-3, `0.4` em D-2, `0` em D-1 e D-0).
*   **Rationale:** Centraliza tetos de revisão, bloqueio de inéditos na semana da prova e taper mantendo descanso na véspera (`D-1 = 0h`).

#### 5. `src/lib/examRoadmap.ts` (Modify)
*   **Type / Scope:** Macro Horizon Projection.
*   **Proposed Changes:** Elevar o limite `maxWeeks` de `36` para `56` em `buildExamWeeksRoadmap`, aceitar campos opcionais `activationDate`, `hoursByWeekday` e `dateOverrides` em `ExamWeeksRoadmapInput` (expondo `weeklyGrossHours` e `weeklyNetHours` em `ExamRoadmapWeekItem` via `resolveDayBudget`), e atualizar `computeParetoFeasibility` para aceitar carga semanal variável (`0.5–12h/dia`).
*   **Rationale:** Suporta ciclos anuais completos (até 12 meses) com carga horária variável por dia da semana.

#### 6. `src/lib/annualStudyPlan.ts` (Create)
*   **Type / Scope:** Core Module — Camada 1 (Macro-Plano Anual + Fachada de Armazenamento).
*   **Proposed Changes:** Implementar:
    *   Constantes `WEEKLY_SCHEDULE_V2_STORAGE_KEY = 'medr1_weekly_schedule_v2'` e `ANNUAL_SCHEDULE_IDB_KEY = 'medr1_annual_schedule_v2'`.
    *   `ScheduleStorageFacade` usando `idbGet`/`idbSet` de `indexedDbKv.ts` diretamente (nunca `loadOrMigrateHeavyState`) + cache de boot em `localStorage`.
    *   `migrateScheduleV1ToV2(v1Raw, referenceDate)`: leitura não destrutiva de `medr1_weekly_schedule_v1`, conversão de `activeDays` + `hoursPerDay` em `hoursByWeekday`, `clientUpdatedAt = '1970-01-01T00:00:00.000Z'` (epoch 0), retornando `{ state, migratedFromV1: boolean }`.
    *   `resolveDayBudget(dateKey, config, calendarSummary)`: helper compartilhado de horas líquidas por dia.
    *   `evaluateTemaGraduation(temaSlug, answers, flashcards, questionsById, isPareto80, todayKey)`: poda nos **44 temas** ($\ge 85\%$ em $\ge 10$ questões do tema + mediana `card.stability >= 21`d com `card.reps >= 2`; fallback sem cards maduros: $\ge 15$ questões em $\ge 2$ datas separadas por $\ge 7$ dias; regressão se `< 80%`).
    *   `projectAnnualMacroPlan(config, theoryCompletions, answers, flashcards, questions, todayKey)`: projeção pura em memória de compressão reversível (preservando Pareto 80% dos 44 temas), fila de revisões priorizada por `peso_banca × (1 - accuracyPct / 100 + 0.15)` e trilha dos 262 subtemas.
*   **Rationale:** Elimina persistência de estado derivado, evita conflitos LWW de rebalanceamento offline e alinha ponderação/poda aos 44 temas reais do código.

#### 7. `src/lib/weeklySchedule.ts` (Modify)
*   **Type / Scope:** Core Module — Camada 2 (Executor Semanal).
*   **Proposed Changes:** Reescrever a materialização semanal para consumir `projectAnnualMacroPlan` + `resolveDayBudget`, gerando blocos `revisao_ativa` (limitados a `reviewCap`, FSRS-6 somente leitura até 60% da fatia + caderno de erros + 5–8 questões mistas), `estudo_novo` (teoria manual + 4–8 questões inéditas por subtema com clamp para dias curtos `0.5h–1h` e fallback no tema pai sem canibalizar subtemas futuros), `simulado` e `revisao_leve` (em `semana_prova` com 0% inéditos). Manter adaptadores `@deprecated` **somente leitura** para assinaturas legadas durante a transição.
*   **Rationale:** Substitui o motor stateless mantendo compatibilidade dos testes legados sem criar dois geradores concorrentes.

#### 8. `src/hooks/useStudySchedule.ts` (Create) e `src/hooks/useMedR1Store.ts` (Modify)
*   **Type / Scope:** React Schedule Hook & Sync Wiring.
*   **Proposed Changes:**
    *   Criar `src/hooks/useStudySchedule.ts` gerenciando `planHydrated`, carga/migração segura via `ScheduleStorageFacade`, ações `updateScheduleConfigV2`, `setScheduleDateOverride`, `removeScheduleDateOverride` (tombstone `deleted: true`) e `recordTheoryCompletion`, enfileirando `SCHEDULE_CONFIG_UPSERT` (apenas em edição real ou migração com dados de `v1`) e `THEORY_COMPLETION_UPSERT` no `syncOutbox.ts` e disparando `WEEKLY_SCHEDULE_UPDATED_EVENT`.
    *   Em `src/hooks/useMedR1Store.ts`: integrar `scheduleConfig` e `theoryCompletions` no payload de `SyncBootstrapRequest` em `syncWithCloud` e aplicar o merge LWW recebido no retorno de bootstrap/pull sem expandir o monolito com lógica de agenda.
*   **Rationale:** Evita inchar `useMedR1Store.ts` (2.452 linhas), garante gate `planHydrated` e assegura que toda mutação passe pelo `syncOutbox.ts`.

#### 9. `src/App.tsx` e `src/components/analytics/ArenaHomeView.tsx` (Modify)
*   **Type / Scope:** Root App & Active Home Route (`inicio`).
*   **Proposed Changes:** Em `src/App.tsx`, instanciar `useStudySchedule` e passar estado/callbacks (`configV2`, `theoryCompletions`, `updateScheduleConfigV2`, `setScheduleDateOverride`, `recordTheoryCompletion`) para `<RoutineConfigModal />` e `<ArenaHomeView />`. Em `src/components/analytics/ArenaHomeView.tsx`, montar/conectar o card semanal `WeeklyStudyScheduleCard` com o plano `v2` e as respostas/flashcards reais do aluno.
*   **Rationale:** Conecta o cronograma `v2` aos pontos reais de montagem da rota `inicio` e elimina escritas diretas no `localStorage` pelo modal.

#### 10. `src/components/analytics/RoutineConfigModal.tsx` (Modify)
*   **Type / Scope:** React UI Component (Apple HIG).
*   **Proposed Changes:** Substituir `hoursPerDay` + `activeDays` por grade `hoursByWeekday` (Seg–Dom, inputs `tabular-nums`, passo 0.5h), editor de `activationDate` (validado entre 1 ano atrás e a data da prova) e exceções pontuais por data (`0h` Plantão / `+horas` Dia Livre), invocando exclusivamente os callbacks de `useStudySchedule` (sem escrita direta em `localStorage`).
*   **Rationale:** Permite rotinas assimétricas de internato/plantões com sincronização garantida via outbox.

#### 11. `src/components/analytics/WeeklyStudyScheduleCard.tsx` (Modify)
*   **Type / Scope:** React UI Component (Apple HIG).
*   **Proposed Changes:** Elevar `maxWeeks` para `52`; exibir blocos híbridos (`estudo_novo` com check manual de teoria + Segmented Control `Fácil`/`Médio`/`Difícil` + atalho para 4–8 questões do subtema; `revisao_ativa` com FSRS + caderno de erros + mini-bloco misto), barra de uso do `reviewCap`, badge de tema graduado e aviso discreto de rebalanceamento pós-ausência.
*   **Rationale:** Expõe os controles de execução diária e o uso do `reviewCap` no padrão visual Apple HIG do MedR1 sem sobrecarga cognitiva.

#### 12. Suíte de Testes Unitários e de Integração
*   `src/lib/annualStudyPlan.test.ts` (**Create**): Testa `migrateScheduleV1ToV2` (epoch 0, preservação intacta de `v1`, sem enqueue quando `v1` ausente), poda nos 44 temas (cards maduros `reps >= 2`, ausência de deadlock com `reps < 2`, fallback sem cards maduros, regressão `< 80%`), projeção pós-ausência de 4 dias e compressão reversível preservando Pareto 80%.
*   `src/lib/examCalendar.test.ts` (**Modify**): Valida `reviewCap`, `blockNewContent` em `semana_prova` e taper (`D-7..D-3 = 0.6`, `D-2 = 0.4`, `D-1 = 0`, `D-0 = 0`).
*   `src/lib/examRoadmap.test.ts` (**Modify**): Valida horizonte de 52–56 semanas e horas líquidas via `hoursByWeekday` + `dateOverrides`.
*   `src/lib/weeklySchedule.test.ts` (**Modify**): Mantém testes legados nos adaptadores `@deprecated` read-only e adiciona testes do Executor Semanal `v2` (blocos híbridos 4–8q, clamp em dias `0.5h–1h`, fallback no tema pai, `reviewCap`, `dateOverrides` de plantão `0h`, `simulado` e `semana_prova` com 0% inéditos).
*   `server/sync.test.ts` e `server/syncConvergence.test.ts` (**Modify**): Atualiza mocks de `pullSyncDelta` para incluir as 2 novas tabelas e testa `SCHEDULE_CONFIG_UPSERT` (merge por `dateKey` + tombstone + epoch 0 não sobrescrevendo config mais nova), `THEORY_COMPLETION_UPSERT` e isolamento anti-IDOR.

#### 13. Documentação de Diretórios
*   `db/migrations/README.md`, `src/lib/README.md`, `src/types/README.md`, `src/hooks/README.md`, `src/components/analytics/README.md` e `server/README.md` (**Modify**): Atualizar inventário de migrações, módulos, contratos de sync, hooks e componentes.

---

### Verification Plan

*   **Compilation / Type Check:** `npx tsc --noEmit` (zero erros de tipagem).
*   **Unit & Sync Integration Tests:** `npm test` (Vitest com 100% de aprovação em `annualStudyPlan.test.ts`, `examCalendar.test.ts`, `examRoadmap.test.ts`, `weeklySchedule.test.ts`, `server/sync.test.ts`, `server/syncConvergence.test.ts` e regressão de `storageAdapter.test.ts`).
*   **Build Verification:** `npm run build` (exit code 0, sem erros de build).
*   **SQL Migration Verification:** `psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f db/migrations/006_annual_study_schedule_v2.sql` (quando `DATABASE_URL` estiver configurada).
*   **MedR1 Data Integrity Quality Gate (conforme `AGENTS.md`):**
    *   `python3 .agents/skills/auditor-integridade-medr1/scripts/audit_integrity.py`
    *   `python3 .agents/skills/medr1-batch-pipeline/scripts/merge_and_audit.py --audit-jsonl data/provas --dry-run`
    *   `npx tsx scripts/classify_bank.ts audit`
*   **Verificação Manual dos CUJs 1–4:** Validar no navegador migração `v1 → v2` com `medr1_weekly_schedule_v1` intacto, exceção de plantão `0h`, check manual de teoria com autoavaliação, simulação de 4 dias sem estudo e entrada na `semana_prova` com 0% de conteúdo inédito.

--------------------------------------------------------------------------------

<!-- Provenance: Indicates initial structural drafting via EGM, resolved after 5-stage review. -->

*Drafted & Resolved with EGM*
