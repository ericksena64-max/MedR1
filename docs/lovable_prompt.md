# Prompt único para o Lovable — MedR1

Cole o bloco abaixo no Lovable. Os dados das questões (JSONL) devem ser importados depois, de `data/provas/*.jsonl` no repositório (https://github.com/ericksena64-max/MedR1).

````text
Construa o MedR1, um banco de questões de Residência Médica em português (PT-BR), com React + TypeScript + Vite + Tailwind CSS + Supabase (Postgres + Auth). Não use Express: toda lógica de servidor deve ficar em Supabase (RLS, funções SQL/RPC e Edge Functions).

## 1. Conteúdo e dados
- Banco atual: 1.174 questões = 1.156 oficiais em 12 provas (UEPA 2022–2026 [500], USP-SP 2023 [120], USP-RP 2023 [100], UNIFESP 2023 [100], SUS-SP 2023 [100], ENARE 2024 [97], ENAMED 2025 [90], IEPPA 2026 [49 válidas]) + 18 curadas. 39 são anuladas (38 oficiais + 1 curada); 1.135 são válidas.
- Cada questão tem: id estável, enunciado, alternativas A–D/E, gabaritoOficial, anulada, banca, instituição, UF, região, ano, tipoProva, comentarioGeral, explicação por alternativa, perolaClinica, referencias, labTable opcional, imagem clínica opcional.
- Tabela `questions` com colunas: id TEXT PK, external_code, exam_board, institution, state_uf, region, exam_year, exam_type, grande_area_id, specialty, topic, subtopic, statement, options JSONB, correct_option, explanation, clinical_pearl, reference_source, clinical_image JSONB, lab_table JSONB, difficulty_level ('easy'|'medium'|'hard'|'annulled'), is_annulled, is_outdated, is_active, taxa_acerto_base, taxa_acerto_global, tentativas_unicas, acertos_primeira_tentativa, prior_weight (default 25), analise_banca JSONB, mapa_distratores JSONB, search_vector TSVECTOR (português, gerado).
- Demais tabelas: students, question_attempts (com error_category, error_diagnosis, tutor_feedback para fases futuras), mock_exams, student_bookmarks (soft delete), review_states + fsrs_review_logs (FSRS), live_study_presence, question_stats, question_student_first_attempts, study_plans. Todas com RLS: cada aluno só lê/escreve os próprios dados; `questions` é leitura pública.
- Listagem paginada por cursor (exam_year DESC, id ASC) com busca full-text em português e filtros: grande área, tema, banca, instituição, região, ano, com imagem, excluir anuladas/desatualizadas.

## 2. Regras invioláveis de integridade
- Nunca alterar id, enunciado, ordem oficial A–E das alternativas, gabaritoOficial, taxonomia, taxaAcertoBase, taxaAcertoGlobal e anulada de uma questão existente.
- Anuladas: anulada=true, taxaAcertoBase=0, taxaAcertoGlobal=0, dificuldade 'Anulada', sem analiseBanca nem mapaDistratores.
- Embaralhar alternativas é opcional, apenas visual (preferência desligada por padrão); a correção usa sempre a letra oficial.

## 3. Taxonomia canônica v1
- 5 grandes áreas: clinica_medica, cirurgia_geral, ginecologia_obstetricia, pediatria, medicina_preventiva; 44 temas; 262 subtemas. Fonte única: `src/data/taxonomy/medr1_taxonomy_v1.json` (importar do repositório).
- Toda questão tem grandeAreaId, grandeArea, tema, subtema, temaSlug, subtemaSlug, tags (kebab-case sem acento) e taxonomyVersion "medr1_taxonomy_v1". Nunca inventar subtemaSlug fora dos 262.
- Precedência clínica em conflito: Pediatria > Clínica Médica (paciente < 18 anos, inclui DM1/CAD infantil); Cirurgia Geral > Clínica Médica (transfusão, choque hemorrágico/trauma, perioperatório); Ginecologia e Obstetrícia > Clínica Médica (gestantes e puérperas). Em provas organizadas por blocos, a posição da questão desempata.

## 4. Dificuldade com suavização bayesiana
- Prior por questão: Fácil 76,5; Médio 58,4; Difícil 36,8 (nenhum valor válido pode ser 62,0 ou 64,0). Limiares: > 70 Fácil; 40–70 Médio; < 40 Difícil.
- Só a 1ª tentativa de cada (aluno, questão) atualiza os contadores globais. Fórmula: taxa = ((base × prior_weight) + (acertos × 100)) / (prior_weight + tentativas), arredondada a 1 casa. Implementar como RPC `register_first_attempt_stats` (idempotente, com tabela de primeiras tentativas) e como função pura equivalente no front. Revisões e caderno de erros só alteram o histórico do aluno.

## 5. Análise da Banca e Mapa de Distratores (pré-processados, latência zero)
- Campos opcionais em questões válidas: `analiseBanca` { conceitoCentral, raciocinioChave, armadilhaBanca? } e `mapaDistratores` { letraIncorreta → motivo objetivo }. O mapa nunca contém a letra do gabarito nem letras inexistentes.
- UI: ao errar, mostrar abaixo da alternativa marcada o aviso "Por que esta alternativa é um distrator: …" (fundo vermelho translúcido). Na aba de comentário, cartão "Análise da Banca" (Conceito Central, Raciocínio-Chave, Armadilha em destaque) e botão "Ver mapa de distratores (N)" com N = número de itens realmente listados, em ordem A–E.
- Conteúdo vem do arquivo `data/classification/examiner_v1.json` do repositório (1.135 entradas); não gerar com IA em tempo de execução.

## 6. Funcionalidades do aluno
Banco de questões com filtros e busca; modo estudo e simulado cronometrado; eliminar alternativas; comentário didático por alternativa; porcentagem da comunidade; favoritas e caderno de erros; revisão espaçada FSRS e flashcards; estatísticas por área/tema; ranking e presença ao vivo; plano semanal de estudos; autenticação por e-mail (Supabase Auth).

## 7. Design (Apple HIG, baixa carga cognitiva)
- Fundo #F5F5F7; cartões bg-white, borda border-black/5, sombra suave, rounded-xl/2xl; sidebar translúcida (bg-[#EBEBF0]/70 + backdrop-blur-xl).
- Botão primário #007AFF (hover #0066D6); alerta médico: bg-[#FF3B30]/10 e texto #D70015; texto principal #1D1D1F, secundário #86868B.
- Números (dosagens, peso, idade, CRM) com `tabular-nums`; labels de input text-xs font-medium; títulos de seção uppercase tracking-wider text-xs.
- Ícones Lucide com strokeWidth 1.5 (size 16 em botões, 18 na sidebar). Segmented controls no lugar de abas/select quando houver ≤ 4 opções. Muito espaço em branco; cor só para ação primária e alertas.

## 8. Importação futura de provas
- Edge Function de importação que preserva a ordem oficial A–E, classifica na taxonomia v1, e preenche comentário, referências, analiseBanca e mapaDistratores; validações idênticas às regras acima.
- Antes de concluir qualquer entrega, validar: 100% de paridade de ids, enunciados, alternativas, gabaritos, taxonomia e dificuldade; nenhum placeholder 62,0/64,0; contagens do catálogo de provas (questionCount, activeCount, areaCounts).
````
