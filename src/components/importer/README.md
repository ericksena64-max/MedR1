# `src/components/importer` — Importador de Provas em Lote

## Overview
Workspace de ingestão local de provas de residência médica do MedR1. Permite importar lotes estruturados JSONL/JSON/CSV já classificados e comentados no ato da inserção, revisar e editar taxonomia/comentários em fila pré-importação virtualizada e gerenciar ou exportar lotes já persistidos no banco local (IndexedDB), sem chamadas a APIs externas de IA.

## Interface
- **Importador de Provas (`QuestionImporterView.tsx`)**: `QuestionImporterView` — recebe `allQuestions`, `importedQuestions`, callbacks de persistência/remoção (`onSaveImportedQuestions`, `onDeleteBatch`, `onClearAllImported`) e navegação (`onOpenExamInBank`, `onGoToPerformance`); organiza o fluxo em 2 sub-abas (`lote_estruturado`, `gerenciar`).

## Invariants
- **Importação 100% local e sem API**: Todo o parsing (`parseStructuredImportFile`) e conversão (`convertRawToMedR1Question`) ocorrem localmente no navegador, preservando comentários, taxonomia canônica, `analiseBanca`, `mapaDistratores` e proteção de questões anuladas.
- **Sincronia taxonômica na revisão**: Alterar `grandeAreaId` na fila pré-importação atualiza automaticamente o nome correspondente de `grandeArea` a partir de `GRANDES_AREAS`.
- **Lista virtualizada**: A fila pré-importação utiliza `VirtualList` para manter renderização fluida mesmo em lotes extensos.

## Side Effects
- **Leitura local de arquivos**: Usa `FileReader` (`readAsText`) para ler arquivos estruturados (`.json`, `.jsonl`, `.ndjson`, `.csv`).
- **Download e armazenamento indireto**: Dispara downloads de templates e exportações `.jsonl` via `questionBankStore` (`downloadImportTemplate`, `exportQuestionsAsJsonl`) e delega escrita/exclusão no IndexedDB aos callbacks recebidos por props.

## Verification
- Run: `npm test`
