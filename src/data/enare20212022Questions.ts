import type { MedicalQuestion } from '../types/medical';

/**
 * Prova completa ENARE 2021-2022 — Acesso Direto (100 questões: 94 válidas + 6 anuladas).
 * Extraída deterministicamente com gabarito oficial e enriquecimento offline MedR1.
 */
export const ENARE_2021_2022_QUESTIONS: MedicalQuestion[] = [
  {
    "id": "q-enare-2021-2022-001",
    "code": "Q-ENARE2122-0001",
    "numeroOriginal": 1,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Perioperatório, Cicatrização e Anestesiologia",
    "subtema": "Complicações Pós-Operatórias e Infecção de Sítio Cirúrgico",
    "temaSlug": "cg-periop",
    "subtemaSlug": "cg-periop-complicacoes-pos-operatorias-e-infeccao-de-sitio-cirurgico",
    "tags": [
      "antibioticoprofilaxia",
      "cirurgia-colorretal",
      "cefazolina",
      "metronidazol"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em uma cirurgia colorretal, durante o procedimento, o cirurgião deve estar atento e fazer qual das seguintes recomendações ao colega anestesista?",
    "gabaritoOficial": "D",
    "comentarioGeral": "A cirurgia colorretal é classificada como potencialmente contaminada (ou contaminada, a depender do preparo e achados), exigindo antibioticoprofilaxia cirúrgica com cobertura para bacilos Gram-negativos entéricos e anaeróbios (como Bacteroides fragilis). O esquema clássico recomendado pelas diretrizes (ASHP/IDSA/SIS/ANVISA) é a associação de cefazolina (1–2 g EV, ou 3 g se ≥ 120 kg) com metronidazol (500 mg EV), administrados até 60 minutos antes da incisão cirúrgica (na indução anestésica), com repique intraoperatório da cefazolina a cada 3–4 horas (equivalente a cerca de duas meias-vidas) enquanto durar o procedimento, sem necessidade de manutenção além de 24 horas.",
    "perolaClinica": "Na cirurgia colorretal eletiva, a profilaxia padrão combina cefazolina e metronidazol na indução anestésica, com repique intraoperatório de cefazolina a cada 3–4 horas.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "ASHP/IDSA/SIS/SHEA — Clinical Practice Guidelines for Antimicrobial Prophylaxis in Surgery",
      "ANVISA — Medidas de Prevenção de Infecção Relacionada à Assistência à Saúde"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 2,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Administrar uma dose de vancomicina profilática logo após a incisão da pele.",
        "explanation": "Incorreta: Vancomicina em monoterapia não cobre bacilos Gram-negativos entéricos nem anaeróbios intestinais, além de dever ser administrada antes da incisão (e não após) apenas em cenários selecionados (como colonização conhecida por MRSA).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Administrar cefazolina + ampicilinasulbactam na indução anestésica e repetir a dose após 6 horas.",
        "explanation": "Incorreta: Não se associa cefazolina com ampicilina-sulbactam (espectros sobrepostos sem benefício adicional), e o intervalo de repique intraoperatório da cefazolina é de 3–4 horas, e não 6 horas.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Administrar vancomicina na indução anestésica e manter por 24 horas.",
        "explanation": "Incorreta: A vancomicina não fornece cobertura contra Gram-negativos entéricos ou anaeróbios relevantes na cirurgia colorretal, tornando o esquema inadequado.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Administrar cefazolina + metronidazol na indução anestésica e repetir após aproximadamente 3 - 4 horas.",
        "explanation": "Correta: Cefazolina associada a metronidazol na indução anestésica garante cobertura contra flora aeróbia e anaeróbia colorretal, e o repique a cada 3–4 horas mantém concentração sérica e tecidual adequada durante cirurgias prolongadas.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "Administrar ampicilina-sulbactam na indução anestésica e manter por 48 horas.",
        "explanation": "Incorreta: Embora ampicilina-sulbactam possua cobertura aeróbia e anaeróbia alternativa em alguns protocolos, a manutenção profilática por 48 horas no pós-operatório é contraindicada por não reduzir infecção de sítio cirúrgico e aumentar resistência bacteriana.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Antibioticoprofilaxia cirúrgica em procedimentos colorretais: espectro, momento de administração e repique intraoperatório.",
      "raciocinioChave": "Cirurgia colorretal exige cobertura contra Gram-negativos e anaeróbios (cefazolina + metronidazol) iniciada na indução anestésica (até 60 min antes da incisão) e repetida a cada ~3–4 horas no intraoperatório.",
      "armadilhaBanca": "Induzir erro com esquemas de duração prolongada (24–48 horas) ou drogas de espectro inadequado (vancomicina) e intervalos incorretos de repique (6 horas)."
    },
    "mapaDistratores": {
      "A": "Vancomicina após a incisão erra o momento da profilaxia e não cobre enterobactérias nem anaeróbios.",
      "B": "Associação redundante de betalactâmicos e intervalo de repique excessivo (6 horas) para a cefazolina.",
      "C": "Vancomicina isolada não cobre flora entérica Gram-negativa nem anaeróbia.",
      "E": "Manutenção pós-operatória por 48 horas viola o princípio de profilaxia curta (≤ 24 horas)."
    }
  },
  {
    "id": "q-enare-2021-2022-002",
    "code": "Q-ENARE2122-0002",
    "numeroOriginal": 2,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Perioperatório, Cicatrização e Anestesiologia",
    "subtema": "Cicatrização de Feridas e Cirurgia Plástica Básica",
    "temaSlug": "cg-periop",
    "subtemaSlug": "cg-periop-cicatrizacao-de-feridas-e-cirurgia-plastica-basica",
    "tags": [
      "queloide",
      "cicatrizacao",
      "cicatriz-hipertrofica",
      "cirurgia-plastica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um paciente negro de 28 anos necessita de avaliação quanto a uma cicatriz de crescimento exagerado em região de lóbulo da orelha, além dos limites de onde havia uma ferida prévia. Qual das seguintes orientações deve-se fornecer ao paciente?",
    "gabaritoOficial": "C",
    "comentarioGeral": "O crescimento cicatricial exuberante que ultrapassa os limites originais da ferida cirúrgica ou traumática, com predileção por áreas como lóbulo da orelha, região pré-esternal e deltoidea, define o queloide. Diferentemente da cicatriz hipertrófica — que respeita as margens da lesão inicial e tende à regressão espontânea parcial —, o queloide é mais prevalente em indivíduos negros e asiáticos (fototipos mais altos), não regride espontaneamente, possui alta taxa de recorrência após excisão cirúrgica isolada e carece de método preventivo universalmente eficaz.",
    "perolaClinica": "Cicatriz que ultrapassa os limites da ferida original, sobretudo em lóbulo da orelha e pacientes negros, caracteriza queloide (não cicatriz hipertrófica).",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia: Cicatrização de Feridas",
      "Townsend CM — Sabiston Textbook of Surgery (21st ed.)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 2,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Trata-se, provavelmente, de cicatriz hipertrófica que deve regredir em breve.",
        "explanation": "Incorreta: A cicatriz hipertrófica permanece restrita aos limites da ferida original e tende a regredir com o tempo, ao contrário da lesão descrita.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Trata-se, provavelmente, de um câncer de pele escamocelular, comum nessa região.",
        "explanation": "Incorreta: O carcinoma espinocelular apresenta lesão ulcerada, crostosa ou infiltrativa progressiva em pele fotoexposta, não correspondendo a cicatriz benigna pós-trauma no lóbulo auricular.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Trata-se, provavelmente, de queloide, mais comum entre pacientes negros e que não possuem forma de prevenção clara.",
        "explanation": "Correta: A extensão além das margens da ferida prévia em lóbulo auricular de paciente negro caracteriza o queloide, condição de fisiopatologia fibroproliferativa sem prevenção primária plenamente estabelecida.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Trata-se, provavelmente, de queloide, mais comum entre pacientes caucasianos, que são prontamente resolvidos de maneira cirúrgica.",
        "explanation": "Incorreta: O queloide é mais comum em indivíduos negros (não caucasianos) e a cirurgia isolada cursa com elevada recidiva (45–100%), exigindo terapias adjuvantes como corticoide intralesional ou betaterapia.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Trata-se, provavelmente, de cicatriz hipertrófica, mais comum entre pacientes negros e que são facilmente resolvidas de maneira cirúrgica.",
        "explanation": "Incorreta: Além de confundir queloide com cicatriz hipertrófica (que respeita a borda da incisão), o tratamento cirúrgico isolado do queloide não é simples nem resolutivo pela alta recorrência.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico diferencial entre queloide e cicatriz hipertrófica.",
      "raciocinioChave": "Crescimento além dos limites da ferida prévia + localização típica (lóbulo da orelha) + epidemiologia (paciente negro) = queloide.",
      "armadilhaBanca": "Trocar queloide por cicatriz hipertrófica ou sugerir resolução cirúrgica fácil e definitiva sem adjuvância."
    },
    "mapaDistratores": {
      "A": "Cicatriz hipertrófica não ultrapassa os limites da ferida original.",
      "B": "Confunde cicatriz fibroproliferativa clássica com neoplasia cutânea maligna.",
      "D": "Inverte a predileção étnica (negros > caucasianos) e subestima a alta taxa de recidiva pós-ressecção.",
      "E": "Confunde o diagnóstico (ultrapassa limites = queloide) e afirma incorretamente resolução cirúrgica fácil."
    }
  },
  {
    "id": "q-enare-2021-2022-003",
    "code": "Q-ENARE2122-0003",
    "numeroOriginal": 3,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Perioperatório, Cicatrização e Anestesiologia",
    "subtema": "Anestesiologia Básica e Anestésicos Locais",
    "temaSlug": "cg-periop",
    "subtemaSlug": "cg-periop-anestesiologia-basica-e-anestesicos-locais",
    "tags": [
      "raquianestesia",
      "bloqueio-neuroaxial",
      "anestesiologia",
      "via-aerea"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um paciente que será submetido a uma cirurgia teve indicação de anestesia raquidiana pela equipe de anestesia. Assinale a alternativa que apresenta somente informações corretas sobre esse bloqueio anestésico e que podem ser fornecidas ao paciente.",
    "gabaritoOficial": "A",
    "comentarioGeral": "A anestesia raquidiana (subaracnóidea) consiste na injeção de anestésico local no espaço subaracnóideo, promovendo bloqueio sensitivo, motor e simpático abaixo do nível alcançado sem necessidade de intubação orotraqueal (IOT) de rotina. Dessa forma, evita a manipulação direta da via aérea e as complicações relacionadas à laringoscopia e à IOT, mantendo o paciente desperto ou levemente sedado.",
    "perolaClinica": "A raquianestesia dispensa intubação orotraqueal rotineira, mas pode cursar com hipotensão/bradicardia (bloqueio simpático) e cefaleia pós-punção dural (mais comum em mulheres jovens e gestantes).",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Miller RD — Miller's Anesthesia (9th ed.)",
      "Cangiani LM et al. — Tratado de Anestesiologia SAESP"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 2,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "A raquianestesia representa uma alternativa à manipulação da via aérea e evita as complicações da intubação orotraqueal.",
        "explanation": "Correta: Por promover bloqueio regional neuroaxial, a raquianestesia evita a manipulação invasiva da via aérea e os riscos inerentes à intubação orotraqueal.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "Na raquianestesia, pode haver despertar prolongado ou sonolência pós-operatória com alguma frequência.",
        "explanation": "Incorreta: Despertar prolongado e sonolência residual são típicos da anestesia geral com agentes venosos ou inalatórios, não da raquianestesia pura.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "A raquianestesia apresenta vantagens por evitar efeitos colaterais como bradicardia e cefaleia.",
        "explanation": "Incorreta: Bradicardia e hipotensão arterial são efeitos adversos frequentes decorrentes do bloqueio simpático, e a cefaleia pós-punção dural é uma complicação clássica do método.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "A raquianestesia apresenta a vantagem de poder ser realizada também em pacientes com cardiopatias e coagulopatias.",
        "explanation": "Incorreta: Coagulopatias graves e plaquetopenia constituem contraindicações absolutas ao bloqueio neuroaxial pelo risco de hematoma espinhal/epidural.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "O risco de cefaleia pós-punção é baixo e ocorre com maior frequência em idosos do sexo masculino.",
        "explanation": "Incorreta: A cefaleia pós-punção dural acomete com maior frequência adultos jovens, especialmente mulheres e gestantes, e não homens idosos.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Vantagens, efeitos fisiológicos, complicações e contraindicações da anestesia raquidiana.",
      "raciocinioChave": "Identificar que o bloqueio neuroaxial evita manipulação da via aérea e descartar falsas isenções de efeitos colaterais (bradicardia, cefaleia), contraindicações (coagulopatia) e perfil epidemiológico invertido da cefaleia pós-raqui.",
      "armadilhaBanca": "Inverter o grupo de risco da cefaleia pós-punção (jovens/mulheres vs. idosos) ou sugerir segurança da punção em coagulopatas."
    },
    "mapaDistratores": {
      "B": "Atribui à raquianestesia um efeito típico de anestesia geral (despertar prolongado).",
      "C": "Nega complicações clássicas da raquianestesia (bradicardia por bloqueio simpático e cefaleia pós-punção).",
      "D": "Ignora que coagulopatia é contraindicação absoluta para bloqueios do neuroeixo.",
      "E": "Inverte o perfil epidemiológico da cefaleia pós-punção dural (mais comum em jovens do sexo feminino)."
    }
  },
  {
    "id": "q-enare-2021-2022-004",
    "code": "Q-ENARE2122-0004",
    "numeroOriginal": 4,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Perioperatório, Cicatrização e Anestesiologia",
    "subtema": "Resposta Endócrino-Metabólica ao Trauma",
    "temaSlug": "cg-periop",
    "subtemaSlug": "cg-periop-resposta-endocrino-metabolica-ao-trauma",
    "tags": [
      "harris-benedict",
      "taxa-metabolica-basal",
      "nutricao-perioperatoria",
      "fator-de-estresse"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Para uma boa avaliação da necessidade nutricional de um paciente, é necessário prever sua taxa metabólica basal, a qual pode ser calculada por meio da equação de Harris- Benedict, que leva em consideração:",
    "gabaritoOficial": "E",
    "comentarioGeral": "A equação de Harris-Benedict estima o gasto energético basal (taxa metabólica basal — TMB) a partir de sexo, idade (em anos), peso corporal (em kg) e estatura (em cm): para homens, TMB = 66,5 + (13,75 × peso em kg) + (5,003 × altura em cm) − (6,755 × idade); para mulheres, TMB = 655,1 + (9,563 × peso em kg) + (1,850 × altura em cm) − (4,676 × idade). Para determinar o gasto energético total (GET) do paciente cirúrgico ou hospitalizado, multiplica-se a TMB pelo fator de atividade e pelo fator de estresse/injúria (geralmente 1,1 a 1,2 em cirurgias eletivas não complicadas).",
    "perolaClinica": "Na fórmula de Harris-Benedict, utiliza-se peso em kg e altura em centímetros (cm), corrigidos pelo fator de estresse cirúrgico (1,1–1,2 em cirurgia eletiva).",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia: Metabolismo no Paciente Cirúrgico",
      "BRASPEN — Diretriz de Terapia Nutricional no Paciente Cirúrgico"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 2,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "peso em kg, altura em cm e Vco2 (volume de gás carbônico expirado).",
        "explanation": "Incorreta: O volume de CO2 expirado (VCO2) e o consumo de O2 (VO2) são utilizados na calorimetria indireta (equação de Weir), e não na fórmula de Harris-Benedict.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "altura em m, superfície corpórea em m2e temperatura corporal em °C.",
        "explanation": "Incorreta: A equação de Harris-Benedict não emprega altura em metros, superfície corpórea nem temperatura corporal em seus coeficientes.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "peso em kg, altura em m e fator de estresse, que exige multiplicação por 1,2 a 1,5 em pacientes com sepse.",
        "explanation": "Incorreta: A estatura na fórmula de Harris-Benedict deve ser inserida em centímetros (e não em metros), tornando os valores errados caso se utilize metros.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "peso em g, altura em cm e frequência cardíaca em bpm.",
        "explanation": "Incorreta: O peso na equação é expresso em quilogramas (kg), não em gramas, e a frequência cardíaca não compõe o cálculo.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "altura em cm, peso em kg e fator de estresse, que exige multiplicação por 1,1 a 1,2 para pacientes submetidos à cirurgia eletiva.",
        "explanation": "Correta: Emprega corretamente as unidades exigidas pela fórmula de Harris-Benedict (altura em cm e peso em kg) e o fator de estresse de 1,1 a 1,2 compatível com cirurgia eletiva.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Variáveis, unidades de medida e fator de estresse na equação de Harris-Benedict.",
      "raciocinioChave": "Conferir rigorosamente as unidades (peso em kg e altura em cm) e a adequação do fator de estresse para cirurgia eletiva (1,1–1,2), eliminando alternativas com metros, gramas, VCO2 ou FC.",
      "armadilhaBanca": "A alternativa C traz o fator de estresse de sepse correto em magnitude (1,2–1,5), mas troca 'altura em cm' por 'altura em m', detalhe sutil de unidade."
    },
    "mapaDistratores": {
      "A": "Confunde a equação preditiva de Harris-Benedict com calorimetria indireta (VCO2).",
      "B": "Cita parâmetros alheios à fórmula (superfície corpórea, temperatura corporal e altura em metros).",
      "C": "Traz erro de unidade de medida ao colocar altura em metros em vez de centímetros.",
      "D": "Traz unidade incorreta de peso (gramas) e inclui variável inexistente na equação (frequência cardíaca)."
    }
  },
  {
    "id": "q-enare-2021-2022-005",
    "code": "Q-ENARE2122-0005",
    "numeroOriginal": 5,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia Pediátrica e Especialidades Cirúrgicas",
    "subtema": "Ortopedia e Traumatologia Básica",
    "temaSlug": "cg-espec",
    "subtemaSlug": "cg-espec-ortopedia-e-traumatologia-basica",
    "tags": [
      "fratura-em-galho-verde",
      "ortopedia-pediatrica",
      "fratura-de-antebraco",
      "traumatologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um paciente de 10 anos teve uma fratura do antebraço esquerdo. Quanto ao tipo de fratura que pode ter ocorrido nesse caso e suas características, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "O esqueleto imaturo da criança apresenta maior elasticidade óssea e periósteo mais espesso, predispondo a padrões específicos de fratura. Na fratura em galho verde (greenstick), ocorre ruptura incompleta da cortical óssea no lado de tensão (convexidade), mantendo a cortical oposta íntegra (em deformação plástica). Já a fratura em fivela ou tórus corresponde à impacção da cortical sob carga compressiva sem linha de ruptura franca, enquanto as lesões da placa de crescimento (fise) são classificadas como epifisiólises (Salter-Harris).",
    "perolaClinica": "Fratura em galho verde = ruptura incompleta da cortical (um lado rompe, o outro dobra); fratura em tórus/fivela = impacção/abaulamento cortical metafisário sem ruptura completa.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Rockwood and Wilkins' Fractures in Children (9th ed.)",
      "SBOT — Ortopedia e Traumatologia: Princípios e Prática"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 3,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Fratura em galho verde – desvio da cortical óssea sem uma linha visível de fratura.",
        "explanation": "Incorreta: O encurvamento ou desvio da cortical sem linha visível de fratura caracteriza o arqueamento plástico (plastic bowing), e não a fratura em galho verde.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Fratura metafisária – fratura através da placa cartilaginosa de crescimento.",
        "explanation": "Incorreta: Fratura através da placa cartilaginosa de crescimento (fise) denomina-se fratura fisária ou epifisiólise (classificação de Salter-Harris), e não simplesmente fratura metafisária.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Fratura em galho verde – ruptura incompleta da cortical óssea.",
        "explanation": "Correta: A fratura em galho verde típica do antebraço pediátrico caracteriza-se exatamente pela ruptura incompleta da cortical óssea (rompimento do córtex sob tensão com integridade do córtex oposto).",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Fratura em fivela – fratura através da placa cartilaginosa de crescimento.",
        "explanation": "Incorreta: A fratura em fivela (ou em tórus) resulta da compressão axial da metáfise com abaulamento cortical, sem atravessar a placa de crescimento.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Fratura em fivela – fratura de uma área enfraquecida devido a uma doença preexistente.",
        "explanation": "Incorreta: Fratura de área óssea previamente enfraquecida por doença (cisto, tumor, osteopenia) define fratura patológica, e não fratura em fivela.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação e definição das fraturas pediátricas do antebraço (galho verde, tórus/fivela, arqueamento plástico e lesão fisária).",
      "raciocinioChave": "Associar os termos ortopédicos pediátricos às suas definições anatômicas exatas: galho verde = ruptura cortical incompleta; fivela/tórus = impacção cortical; Salter-Harris = fise; arqueamento plástico = deformidade sem linha de fratura.",
      "armadilhaBanca": "Misturar as definições de arqueamento plástico (sem linha visível) e fivela/tórus com fratura em galho verde e lesão da placa fisária."
    },
    "mapaDistratores": {
      "A": "Define arqueamento plástico (deformidade plástica traumática) em vez de fratura em galho verde.",
      "B": "Descreve fratura fisária/epifisiólise (Salter-Harris), não fratura metafisária.",
      "D": "Atribui à fratura em fivela (tórus) a definição de fratura fisária.",
      "E": "Atribui à fratura em fivela a definição de fratura patológica."
    }
  },
  {
    "id": "q-enare-2021-2022-006",
    "code": "Q-ENARE2122-0006",
    "numeroOriginal": 6,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia do Aparelho Digestivo e Coloproctologia",
    "subtema": "Câncer Gástrico e Cirurgia Bariátrica",
    "temaSlug": "cg-cad",
    "subtemaSlug": "cg-cad-cancer-gastrico-e-cirurgia-bariatrica",
    "tags": [
      "cirurgia-bariatrica",
      "etilismo",
      "contraindicacao-cirurgica",
      "avaliacao-psicologica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um paciente com IMC> 35kg/m2, hipertenso, diabético e etilista é atendido para avaliação de indicação de cirurgia bariátrica, já com pré-operatório pronto. Assinale a alternativa que apresenta a melhor atitude médica a ser tomada durante a consulta nesse caso.",
    "gabaritoOficial": "B",
    "comentarioGeral": "Pelos critérios do CFM (Resolução 2.131/2015) e da SBCBM, pacientes com IMC ≥ 35 kg/m² associado a comorbidades graves agravadas pela obesidade (como hipertensão arterial e diabetes mellitus tipo 2) preenchem critério antropométrico para cirurgia bariátrica, desde que haja falha do tratamento clínico por pelo menos 2 anos e ausência de contraindicações. Entretanto, o abuso ou dependência ativa de álcool é contraindicação formal à realização do procedimento devido ao risco elevado de agravamento da dependência (transferência de compulsão e alteração da farmacocinética do etanol após bypass gástrico), desnutrição e não adesão pós-operatória, exigindo cessação do etilismo e estabilidade psicológica antes de qualquer agendamento.",
    "perolaClinica": "IMC ≥ 35 kg/m² com comorbidades preenche critério clínico para bariátrica, mas alcoolismo/dependência química ativa contraindica a cirurgia até cessação e estabilização psicológica.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "CFM — Resolução nº 2.131/2015 (Cirurgia Bariátrica e Metabólica)",
      "ASMBS/IFSO — Guidelines on Indications for Metabolic and Bariatric Surgery (2022)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 3,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Agendar a cirurgia imediatamente, já que o paciente possui comorbidades agravadas pela obesidade, incluindo a dependência do álcool.",
        "explanation": "Incorreta: A dependência de álcool não é indicação de cirurgia bariátrica e, pelo contrário, constitui contraindicação formal enquanto estiver ativa.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Orientar o paciente a cessar o etilismo, procurar acompanhamento psicológico e retornar para reavaliação sobre a indicação da cirurgia se estiver psicologicamente estável após cessação do vício.",
        "explanation": "Correta: Deve-se suspender o agendamento, orientar a cessação do etilismo e o acompanhamento psicológico, reavaliando a elegibilidade cirúrgica apenas após abstinência e estabilidade psíquica.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "Orientar o paciente sobre os riscos e as sequelas da cirurgia, questionar sobre sua motivação, avaliar se já houve falha da terapia nutricional e agendar a cirurgia.",
        "explanation": "Incorreta: Agendar a cirurgia sem tratar previamente o etilismo ativo expõe o paciente a risco grave de complicações nutricionais, comportamentais e etilismo grave pós-operatório.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Orientar que o paciente não tem indicação de cirurgia devido ao seu IMC abaixo do critério para indicação de cirurgia e devido ao etilismo.",
        "explanation": "Incorreta: O paciente atende ao critério de IMC (> 35 kg/m² com hipertensão e diabetes); o impedimento atual é o etilismo ativo, e não o índice de massa corporal.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Agendar a cirurgia para uma data após 2 meses, orientando o paciente sobre os riscos e as complicações da cirurgia e a cessar o etilismo.",
        "explanation": "Incorreta: Não se deve fixar data cirúrgica arbitrária (em 2 meses) antes de comprovar a cessação do vício e a liberação psicológica/psiquiátrica.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Indicações e contraindicações absolutas/temporárias à cirurgia bariátrica.",
      "raciocinioChave": "Reconhecer que IMC > 35 kg/m² + HAS + DM preenche critério cirúrgico, mas identificar o etilismo ativo como contraindicação que impede o agendamento imediato e exige abstinência e avaliação psicológica.",
      "armadilhaBanca": "Assinalar D por pensar que o corte mínimo de IMC seria 40 kg/m² (ignorando comorbidades) ou agendar para 2 meses (E) sem antes garantir a estabilidade psicológica."
    },
    "mapaDistratores": {
      "A": "Trata erroneamente a dependência alcoólica como indicação da bariátrica e ignora a contraindicação.",
      "C": "Procede ao agendamento cirúrgico negligenciando a dependência ativa de álcool.",
      "D": "Erra ao afirmar que IMC > 35 kg/m² com HAS e DM estaria abaixo do critério de indicação.",
      "E": "Define prazo fixo para cirurgia sem condicionar à abstinência comprovada e avaliação psicológica."
    }
  },
  {
    "id": "q-enare-2021-2022-007",
    "code": "Q-ENARE2122-0007",
    "numeroOriginal": 7,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia Pediátrica e Especialidades Cirúrgicas",
    "subtema": "Otorrinolaringologia e Cabeça e Pescoço",
    "temaSlug": "cg-espec",
    "subtemaSlug": "cg-espec-otorrinolaringologia-e-cabeca-e-pescoco",
    "tags": [
      "tireoidectomia",
      "paratireoides",
      "anatomia-cervical",
      "cirurgia-de-cabeca-e-pescoco"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Uma paciente com um nódulo de tireoide biopsiado, compatível com neoplasia, possui indicação de tireoidectomia total. Para realizar tal cirurgia, o médico deve ter o conhecimento das estruturas anatômicas da região. Assinale a alternativa que apresenta apenas informações corretas sobre a anatomia locorregional necessária para esse procedimento.",
    "gabaritoOficial": "D",
    "comentarioGeral": "Na tireoidectomia total, o conhecimento minucioso das relações anatômicas da glândula tireoide é essencial para evitar complicações graves. As glândulas paratireoides (geralmente quatro) localizam-se na face posterior dos lobos tireoidianos, intimamente aderidas à sua cápsula, sendo o hipoparatireoidismo pós-operatório uma das complicações mais frequentes. A tireoide é recoberta anteriormente pela musculatura pré-tireoidiana (esterno-hióideo e esternotireóideo), relaciona-se medialmente com traqueia, laringe e nervos laríngeos recorrentes (no sulco traqueoesofágico), e sua vascularização origina-se da carótida externa (artéria tireóidea superior) e do tronco tireocervical da subclávia (artéria tireóidea inferior).",
    "perolaClinica": "Na tireoidectomia, as paratireoides situam-se na face posterior adjacente à tireoide, e os nervos em risco são o laríngeo recorrente e o ramo externo do laríngeo superior.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia: Tireoide",
      "Moore KL — Anatomia Orientada para a Clínica (8ª ed.)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 3,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A tireoide está localizada sob os músculos platisma e escaleno, que devem ser seccionados ou afastados para acessá-la.",
        "explanation": "Incorreta: Os músculos afastados ou seccionados para acessar a tireoide são o platisma e os músculos pré-tireoidianos/infra-hióideos (esterno-hióideo e esternotireóideo), e não os músculos escalenos.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "É necessário ficar atento quanto ao trajeto do nervo glossofaríngeo, já que ele tem seu trajeto lateral e adjacente à tireoide.",
        "explanation": "Incorreta: Os nervos intimamente relacionados à tireoide com risco de lesão cirúrgica são o nervo laríngeo recorrente e o nervo laríngeo superior, e não o nervo glossofaríngeo (IX par).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "É necessário ficar atento quanto ao esôfago, que tem trajeto posterior e adjacente à glândula tireoide.",
        "explanation": "Incorreta: O esôfago situa-se posteriormente à traqueia (com discreto desvio à esquerda), sendo a traqueia — e não o esôfago — a estrutura imediatamente posterior ao istmo e medial aos lobos tireoidianos na maior parte do campo cirúrgico.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "É necessário ficar atento às paratireoides, que se localizam atrás da glândula tireoide, adjacentes a ela.",
        "explanation": "Correta: As glândulas paratireoides localizam-se posteriormente aos lobos tireoidianos, adjacentes à sua cápsula, exigindo identificação e preservação de sua vascularização para prevenir hipocalcemia pós-operatória.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "As artérias que irrigam a tireoide – tireoidea superior, média e inferior – provêm da artéria carótida interna.",
        "explanation": "Incorreta: Não existe normalmente uma 'artéria tireoidea média' (ocasionalmente ocorre a artéria tireóidea ima); a tireoidea superior nasce da carótida externa e a inferior do tronco tireocervical (subclávia), nenhuma delas da carótida interna.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Anatomia cirúrgica da região tireoidiana e estruturas em risco na tireoidectomia total.",
      "raciocinioChave": "Confirmar a posição posterior e adjacente das paratireoides e descartar erros anatômicos grosseiros nas demais (músculo escaleno, nervo glossofaríngeo, carótida interna, relação direta posterior com o esôfago).",
      "armadilhaBanca": "A alternativa C menciona o esôfago como posterior e adjacente à tireoide, tentando confundir a relação do polo posterior esquerdo/sulco traqueoesofágico com a relação imediata das paratireoides na cápsula tireoidiana."
    },
    "mapaDistratores": {
      "A": "Substitui os músculos pré-tireoidianos (infra-hióideos) pelos músculos escalenos.",
      "B": "Troca o nervo laríngeo recorrente pelo nervo glossofaríngeo.",
      "C": "Generaliza o esôfago como adjacente à face posterior da tireoide (a traqueia interpõe-se na maior extensão; as estruturas aderidas à face posterior da glândula são as paratireoides).",
      "E": "Inventa artéria tireoidea média e atribui equivocadamente a irrigação à carótida interna."
    }
  },
  {
    "id": "q-enare-2021-2022-008",
    "code": "Q-ENARE2122-0008",
    "numeroOriginal": 8,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Vias Biliares, Fígado e Pâncreas Cirúrgico",
    "subtema": "Neoplasias Periampulares e de Pâncreas",
    "temaSlug": "cg-biliar",
    "subtemaSlug": "cg-biliar-neoplasias-periampulares-e-de-pancreas",
    "tags": [
      "triade-de-whipple",
      "insulinoma",
      "tumor-neuroendocrino",
      "pancreas"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um paciente com sintomas de sudorese, agitação, confusão mental, com níveis baixos de glicose e alívio após administração de glicose foi diagnosticado com um tumor gastrointestinal e tem indicação de tratamento cirúrgico. Quais são, respectivamente, o nome desse conjunto de sinais de sintomas e o do provável tumor desse paciente?",
    "gabaritoOficial": "E",
    "comentarioGeral": "O quadro clínico descrito reúne os três elementos da clássica Tríade de Whipple: (1) sinais e sintomas compatíveis com hipoglicemia (sudorese, agitação, confusão mental por ativação adrenérgica e neuroglicopenia); (2) comprovação bioquímica de glicemia baixa no momento dos sintomas; e (3) reversão ou alívio dos sintomas após administração de glicose. Trata-se da apresentação típica do insulinoma, o tumor neuroendócrino pancreático funcionante mais comum, cujo tratamento definitivo é a ressecção cirúrgica.",
    "perolaClinica": "Sintomas neuroglicopênicos/adrenérgicos + hipoglicemia documentada + melhora com glicose = Tríade de Whipple, característica do insulinoma.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia: Pâncreas Endócrino",
      "ENETS — Consensus Guidelines for Gastroduodenal/Pancreatic Neuroendocrine Neoplasms"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 3,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Tríade de Charcot / Gastrinoma.",
        "explanation": "Incorreta: A tríade de Charcot (febre com calafrios, icterícia e dor em hipocôndrio direito) caracteriza a colangite aguda, e o gastrinoma cursa com síndrome de Zollinger-Ellison (úlceras pépticas refratárias e diarreia).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Síndrome de Verner-Morrison / VIPoma.",
        "explanation": "Incorreta: A síndrome de Verner-Morrison (WDHA) causada pelo VIPoma manifesta-se por diarreia aquosa volumosa, hipocalemia e acloridria.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Síndrome de Verner-Morrison / Glucagonoma.",
        "explanation": "Incorreta: O glucagonoma provoca eritema necrolítico migratório, diabetes mellitus leve e perda ponderal, não hipoglicemia nem síndrome de Verner-Morrison.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Tríade de Virchow / GIST.",
        "explanation": "Incorreta: A tríade de Virchow (estase venosa, lesão endotelial e hipercoagulabilidade) explica a trombogênese, sem relação com GIST ou hipoglicemia.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Tríade de Whipple / Insulinoma.",
        "explanation": "Correta: A tríade de Whipple (sintomas de hipoglicemia, hipoglicemia documentada e alívio com glicose) é a marca clínica do insulinoma.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Reconhecimento da Tríade de Whipple e sua associação com o insulinoma.",
      "raciocinioChave": "Identificar os três componentes da tríade hipoglicêmica no enunciado e associá-la ao tumor neuroendócrino produtor de insulina (insulinoma).",
      "armadilhaBanca": "Distrair com epônimos famosos de cirurgia abdominal (Charcot, Virchow, Verner-Morrison) e outros tumores neuroendócrinos pancreáticos."
    },
    "mapaDistratores": {
      "A": "Tríade de Charcot pertence à colangite aguda; gastrinoma causa úlcera péptica grave.",
      "B": "Síndrome de Verner-Morrison (VIPoma) cursa com diarreia aquosa e hipocalemia.",
      "C": "Glucagonoma causa hiperglicemia e eritema necrolítico migratório, não síndrome de Verner-Morrison.",
      "D": "Tríade de Virchow refere-se à fisiopatologia da trombose venosa."
    }
  },
  {
    "id": "q-enare-2021-2022-009",
    "code": "Q-ENARE2122-0009",
    "numeroOriginal": 9,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Gastroenterologia e Hepatologia",
    "subtema": "DRGE e Doenças do Esôfago",
    "temaSlug": "cm-gastro",
    "subtemaSlug": "cm-gastro-drge-e-doencas-do-esofago",
    "tags": [
      "drge",
      "phmetria-24h",
      "hernia-de-hiato",
      "esofago"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente com queixa de pirose, azia e regurgitações procura orientações sobre um possível diagnóstico de Doença do Refluxo Gastroesofágico (DRGE) e tratamento. Assinale a alternativa que apresenta somente informações corretas que poderão ser fornecidas a esse paciente.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na investigação da Doença do Refluxo Gastroesofágico (DRGE), a pHmetria esofágica de 24 horas (ou impedancio-pHmetria) é o exame padrão-ouro para documentar e quantificar a exposição ácida anormal e correlacioná-la aos sintomas, já que a endoscopia digestiva alta apresenta sensibilidade limitada (muitos pacientes têm DRGE não erosiva). Quanto à classificação anatômica das hérnias hiatais, o tipo I é a hérnia por deslizamento (mais frequente e principal associada à DRGE), o tipo II é a hérnia paraesofágica verdadeira (ou de rolamento), o tipo III é mista (deslizamento + rolamento) e o tipo IV envolve migração de outros órgãos além do estômago. Na questão, todas as demais alternativas contêm erros objetivos no exame diagnóstico ou na sinonímia dos tipos I, II e III, restando C como a única combinação correta entre exame padrão-ouro (pHmetria 24h) e denominação correta do tipo II (hérnia de rolamento, que também pode associar-se a refluxo).",
    "perolaClinica": "O exame padrão-ouro para confirmar DRGE é a pHmetria de 24h; hérnia hiatal tipo I é por deslizamento, tipo II é paraesofágica (rolamento) e tipo III é mista.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "ACG Clinical Guideline for the Diagnosis and Management of Gastroesophageal Reflux Disease (2022)",
      "Sabiston — Tratado de Cirurgia: Esôfago e Hérnia de Hiato"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 4,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "O exame padrão-ouro para o diagnóstico é a endoscopia digestiva alta. A DRGE pode ser causada por hérnia hiatal do tipo I, chamada de hérnia de rolamento.",
        "explanation": "Incorreta: A endoscopia digestiva alta avalia complicações (esofagite, estenose, Barrett), mas não é o padrão-ouro para o diagnóstico de DRGE; além disso, a hérnia tipo I é por deslizamento, não de rolamento.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "O melhor exame para o diagnóstico é a manometria. A DRGE pode ser causada por hérnia hiatal do tipo II, chamada de hérnia por deslizamento.",
        "explanation": "Incorreta: A manometria esofágica avalia motilidade e localiza o EEI (útil no pré-operatório), não diagnosticando DRGE; ademais, a hérnia tipo II é de rolamento (paraesofágica), não por deslizamento.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "O melhor exame para o diagnóstico é a pHmetria de 24h. A DRGE pode ser causada por hérnia hiatal do tipo II, conhecida como hérnia de rolamento.",
        "explanation": "Correta: Aponta corretamente a pHmetria esofágica de 24 horas como melhor exame/padrão-ouro para confirmar DRGE e identifica corretamente a hérnia hiatal tipo II como hérnia de rolamento (paraesofágica).",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "O melhor exame para o diagnóstico é a esofagografia. A DRGE pode ser causada por hérnia hiatal do tipo II, chamada de hérnia por rolamento.",
        "explanation": "Incorreta: A esofagografia baritada não é o melhor exame para diagnosticar DRGE, apesar de acertar o nome da hérnia tipo II.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "O exame padrão-ouro para diagnóstico é a pHmetria de 24h. A DRGE pode ser causada por hérnia hiatal do tipo III, chamada de hérnia por deslizamento.",
        "explanation": "Incorreta: Embora acerte a pHmetria de 24h como padrão-ouro, erra ao chamar a hérnia tipo III (que é mista) de hérnia por deslizamento.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Exame padrão-ouro na DRGE e classificação anatômica das hérnias de hiato.",
      "raciocinioChave": "Cruzar duas informações corretas simultaneamente: (1) pHmetria 24h = padrão-ouro diagnóstico para DRGE; (2) hérnia tipo I = deslizamento, tipo II = rolamento/paraesofágica, tipo III = mista.",
      "armadilhaBanca": "Embora o tipo I (deslizamento) seja o principal associado à DRGE, a banca formulou C com 'pode ser causada por hérnia tipo II (rolamento)' como única alternativa sem erros de nomenclatura ou de exame padrão-ouro."
    },
    "mapaDistratores": {
      "A": "Erra o exame padrão-ouro (EDA) e chama a hérnia tipo I de rolamento.",
      "B": "Erra o exame diagnóstico (manometria) e chama a hérnia tipo II de deslizamento.",
      "D": "Erra ao eleger a esofagografia como melhor exame para diagnóstico de DRGE.",
      "E": "Chama erroneamente a hérnia hiatal tipo III (mista) de hérnia por deslizamento."
    }
  },
  {
    "id": "q-enare-2021-2022-010",
    "code": "Q-ENARE2122-0010",
    "numeroOriginal": 10,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Hérnias e Parede Abdominal",
    "subtema": "Hérnia Inguinal e Femoral",
    "temaSlug": "cg-hernias",
    "subtemaSlug": "cg-hernias-hernia-inguinal-e-femoral",
    "tags": [
      "hernia-inguinal",
      "exame-fisico",
      "manobra-de-valsalva",
      "parede-abdominal"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Durante uma consulta médica, um paciente do sexo masculino relata ao médico que possui um abaulamento da região inguinal direita, intermitente, muitas vezes doloroso. Qual é a melhor maneira de realizar o exame físico desse paciente e qual é o provável diagnóstico?",
    "gabaritoOficial": "A",
    "comentarioGeral": "A queixa de abaulamento inguinal intermitente e doloroso aos esforços no sexo masculino sugere fortemente hérnia inguinal. Ao exame físico (preferencialmente com o paciente em ortostase e depois em decúbito), o examinador invagina a pele da bolsa escrotal com o dedo indicador em direção ao anel inguinal externo e ao canal inguinal, solicitando ao paciente que tussa ou realize a manobra de Valsalva para evidenciar o impulso ou protrusão do saco herniário.",
    "perolaClinica": "Na semiologia da hérnia inguinal masculina, invagina-se a pele escrotal até o anel inguinal externo e solicita-se manobra de Valsalva ou tosse para detectar o abaulamento.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Porto CC — Semiologia Médica (8ª ed.)",
      "Sabiston — Tratado de Cirurgia: Hérnias"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 4,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Introduzir o dedo no canal inguinal por invaginação da bolsa escrotal e solicitar que o paciente realize Valsalva, com detecção de abaulamento local – hérnia inguinal.",
        "explanation": "Correta: Descreve fielmente a técnica semiológica padrão para pesquisa de hérnia inguinal no homem (invaginação escrotal até o canal inguinal + manobra de Valsalva).",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "Posicionar as mãos sobre a fossa ilíaca direita, comprimir e descomprimir bruscamente a região, gerando dor local – hérnia epigástrica.",
        "explanation": "Incorreta: Compressão e descompressão brusca na fossa ilíaca direita pesquisa o sinal de Blumberg (irritação peritoneal por apendicite), sem relação com hérnia epigástrica.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Posicionar o dedo sobre o canal inguinal e solicitar ao paciente que inspire profundamente, com detecção de depressão local – hérnia inguinal.",
        "explanation": "Incorreta: Solicita inspiração profunda e espera detectar 'depressão' local, quando a manobra de aumento da pressão intra-abdominal (Valsalva) provoca protrusão/abaulamento.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Posicionar o dedo sobre o trato ileopúbico e solicitar inspiração profunda, com detecção de abaulamento acima desse local – hérnia femoral.",
        "explanation": "Incorreta: A hérnia femoral exterioriza-se abaixo do ligamento inguinal/trato ileopúbico (no canal femoral), e a manobra provocativa é Valsalva/tosse, não inspiração.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Posicionar a mão sobre o testículo direito e palpá-lo, detectando enduramento local – hérnia inguinal.",
        "explanation": "Incorreta: A palpação testicular avalia massas, orquiepididimite ou torção testicular, não sendo o exame direcionado ao canal inguinal para hérnia.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Semiotécnica do exame físico da região inguinofemoral.",
      "raciocinioChave": "Correlacionar abaulamento inguinal intermitente ao exame do canal inguinal via invaginação da bolsa escrotal sob manobra de Valsalva.",
      "armadilhaBanca": "Misturar a técnica do sinal de Blumberg (B) ou a anatomia da hérnia femoral abaixo do ligamento inguinal (D) com a semiologia da hérnia inguinal."
    },
    "mapaDistratores": {
      "B": "Descreve a pesquisa do sinal de Blumberg na fossa ilíaca direita e atribui erroneamente a hérnia epigástrica.",
      "C": "Usa manobra inadequada (inspiração) e descreve depressão em vez de abaulamento.",
      "D": "Cita localização anatômica incorreta para hérnia femoral (que surge abaixo do trato ileopúbico/ligamento inguinal).",
      "E": "Descreve exame do parênquima testicular, e não do canal inguinal."
    }
  },
  {
    "id": "q-enare-2021-2022-011",
    "code": "Q-ENARE2122-0011",
    "numeroOriginal": 11,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia do Aparelho Digestivo e Coloproctologia",
    "subtema": "Câncer Gástrico e Cirurgia Bariátrica",
    "temaSlug": "cg-cad",
    "subtemaSlug": "cg-cad-cancer-gastrico-e-cirurgia-bariatrica",
    "tags": [
      "cancer-gastrico",
      "e-caderina",
      "cdh1",
      "cancer-hereditario"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre o câncer gástrico, é correto afirmar que",
    "gabaritoOficial": "C",
    "comentarioGeral": "O câncer gástrico difuso hereditário (CGDH) é uma síndrome autossômica dominante causada principalmente por mutações germinativas no gene CDH1 (codificador da proteína de adesão celular E-caderina), conferindo risco cumulativo ao longo da vida de até 70–80% para adenocarcinoma gástrico difuso (com células em anel de sinete), motivo pelo qual se discute gastrectomia profilática em portadores. Em contraste, o adenocarcinoma gástrico esporádico (tipo intestinal de Lauren) predomina em homens acima de 60 anos, associa-se à infecção por H. pylori via gastrite atrófica e metaplasia intestinal (sequência de Correa), ao consumo elevado de sal e defumados, e à hipocloridria/acloridria (como na anemia perniciosa).",
    "perolaClinica": "O câncer gástrico difuso hereditário decorre de mutação no gene da E-caderina (CDH1), com penetrância de até ~70–80% ao longo da vida.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia: Estômago",
      "IGCLC — Hereditary Diffuse Gastric Cancer Updated Clinical Practice Guidelines (2020)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 4,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "afeta, com maior frequência, as mulheres e a faixa etária entre 40-50 anos, sendo também o tipo de câncer mais comum no Japão.",
        "explanation": "Incorreta: O câncer gástrico é mais frequente em homens (aproximadamente 2:1) e acima dos 60 anos, e não em mulheres de 40–50 anos.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "o Helicobacter pylori pode ser considerado um dos fatores contribuintes para o câncer gástrico por gerar gastrite hipertrófica.",
        "explanation": "Incorreta: O Helicobacter pylori desencadeia gastrite crônica atrófica, metaplasia intestinal e displasia (cascata de Pelayo Correa), e não gastrite hipertrófica.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "o câncer gástrico difuso hereditário é uma forma herdada de carcinoma gástrico resultante da mutação do gene da Ecaderina, com aproximadamente 80% de possibilidade de desenvolvimento de câncer gástrico durante a vida.",
        "explanation": "Correta: O câncer gástrico difuso hereditário resulta de mutação no gene da E-caderina (CDH1), apresentando altíssimo risco cumulativo (cerca de 70–80%) de neoplasia gástrica ao longo da vida.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "alimentos ricos em sal, como carnes defumadas, juntamente com o alto consumo de frutas cítricas e vegetais, são associados a um risco aumentado de câncer gástrico.",
        "explanation": "Incorreta: Embora alimentos ricos em sal e defumados aumentem o risco de câncer gástrico, o alto consumo de frutas cítricas e vegetais frescos exerce efeito protetor por seu teor antioxidante.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "os pacientes com anemia perniciosa também têm um aumento no risco de desenvolvimento de câncer gástrico. A hipercloridria é a característica definidora dessa condição.",
        "explanation": "Incorreta: A anemia perniciosa (gastrite autoimune) associa-se a acloridria/hipocloridria (por destruição das células parietais), e não a hipercloridria.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Epidemiologia, fatores de risco e genética do câncer gástrico (esporádico e hereditário).",
      "raciocinioChave": "Identificar a relação correta CDH1/E-caderina no CGDH e refutar inversões fisiopatológicas/epidemiológicas (sexo, atrofia vs. hipertrofia, efeito protetor de frutas/vegetais, acloridria vs. hipercloridria).",
      "armadilhaBanca": "Misturar elementos verdadeiros com um erro invertido no final da frase (ex.: citar anemia perniciosa corretamente e trocar acloridria por hipercloridria em E, ou misturar sal com frutas cítricas em D)."
    },
    "mapaDistratores": {
      "A": "Inverte a predileção por sexo (homens > mulheres) e subestima a faixa etária de pico.",
      "B": "Troca gastrite crônica atrófica/metaplasia por gastrite hipertrófica.",
      "D": "Atribui erroneamente risco aumentado ao consumo de frutas cítricas e vegetais, que são fatores protetores.",
      "E": "Inverte acloridria (típica da anemia perniciosa) para hipercloridria."
    }
  },
  {
    "id": "q-enare-2021-2022-012",
    "code": "Q-ENARE2122-0012",
    "numeroOriginal": 12,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Abdome Agudo",
    "subtema": "Abdome Agudo Obstrutivo",
    "temaSlug": "cg-abdome",
    "subtemaSlug": "cg-abdome-abdome-agudo-obstrutivo",
    "tags": [
      "obstrucao-intestinal",
      "intestino-delgado",
      "aderencias",
      "bridas"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um paciente com dor e distensão abdominal associadas a vômitos deu entrada no pronto atendimento. A suspeita é de uma obstrução do intestino delgado. Qual das seguintes alternativas representa a causa mais comum, em geral, desse tipo de obstrução?",
    "gabaritoOficial": "D",
    "comentarioGeral": "A principal etiologia de obstrução mecânica do intestino delgado em adultos (especialmente em países desenvolvidos e populações com histórico cirúrgico) são as aderências ou bridas pós-operatórias, responsáveis por cerca de 60–75% dos casos. Na sequência aparecem as hérnias encarceradas da parede abdominal (que permanecem como causa principal em pacientes sem cirurgia abdominal prévia) e as neoplasias.",
    "perolaClinica": "Bridas/aderências pós-operatórias são a causa mais comum de obstrução do intestino delgado em geral; em cólon, a causa mais comum é neoplasia colorretal.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia: Intestino Delgado",
      "WSES — Bologna Guidelines for Diagnosis and Management of Adhesive Small Bowel Obstruction"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 5,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Doença de Crohn.",
        "explanation": "Incorreta: A doença de Crohn pode causar estenose inflamatória ou fibrosa do delgado, mas responde por uma minoria dos casos gerais de obstrução.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Neoplasia.",
        "explanation": "Incorreta: As neoplasias são a principal causa de obstrução no intestino grosso (cólon), e apenas a terceira causa mais comum no intestino delgado.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Retocolite ulcerativa.",
        "explanation": "Incorreta: A retocolite ulcerativa acomete exclusivamente a mucosa do cólon e reto, não sendo causa habitual de obstrução do intestino delgado.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Aderências.",
        "explanation": "Correta: As aderências (bridas) decorrentes de cirurgias abdominais prévias constituem a causa mais frequente de obstrução do intestino delgado em geral.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "Hérnia interna.",
        "explanation": "Incorreta: Hérnias internas são causas raras de obstrução intestinal (embora relevantes após cirurgias como bypass gástrico em Y de Roux).",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Etiologia mais comum do abdome agudo obstrutivo no intestino delgado.",
      "raciocinioChave": "Diferenciar obstrução de intestino delgado (1º bridas/aderências, 2º hérnias, 3º neoplasias) da obstrução colônica (1º neoplasias).",
      "armadilhaBanca": "Assinalar neoplasia (que é a principal causa no cólon) ou doença inflamatória intestinal."
    },
    "mapaDistratores": {
      "A": "Doença de Crohn é causa menos frequente de obstrução do delgado.",
      "B": "Neoplasia é a etiologia principal de obstrução colônica, não de delgado.",
      "C": "Retocolite ulcerativa poupa o intestino delgado e raramente causa obstrução mecânica.",
      "E": "Hérnia interna é causa incomum de obstrução intestinal."
    }
  },
  {
    "id": "q-enare-2021-2022-013",
    "code": "Q-ENARE2122-0013",
    "numeroOriginal": 13,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Trauma e ATLS",
    "subtema": "Queimaduras e Lesão Inalatória",
    "temaSlug": "cg-trauma",
    "subtemaSlug": "cg-trauma-queimaduras-e-lesao-inalatoria",
    "tags": [
      "queimaduras",
      "formula-de-parkland",
      "via-aerea",
      "sulfadiazina-de-prata"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "No pronto atendimento, um paciente foi admitido com queimaduras extensas de grau 2 em regiões de face e pescoço, provocadas por água fervendo. Assinale a alternativa que apresenta a melhor abordagem a ser feita nesse paciente.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Queimaduras extensas em face e pescoço demandam avaliação prioritária e imediata da via aérea (letra A do ABCDE), pelo risco de edema progressivo e obstrução respiratória precoce, mesmo na ausência de queimadura por chama em ambiente fechado. Além disso, o manejo inicial do grande queimado inclui reposição volêmica com cristaloides (Ringer Lactato) guiada por fórmulas como a de Parkland (tradicionalmente 4 mL/kg/%SCQ, embora a 10ª edição do ATLS adote 2 mL/kg/%SCQ em adultos para queimaduras térmicas — mantendo-se 4 mL/kg/%SCQ em referências clássicas como o Sabiston e nesta questão), analgesia venosa eficaz e curativos tópicos com agente antimicrobiano como a sulfadiazina de prata.",
    "perolaClinica": "Queimadura em face e pescoço exige avaliação imediata da via aérea antes que o edema impeça a intubação, associada a ressuscitação volêmica, analgesia EV e curativo tópico (sulfadiazina de prata).",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia: Queimaduras",
      "ATLS — Advanced Trauma Life Support (10th ed.)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 5,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Avaliação da superfície corpórea atingida; analgesia e curativo com óleo de girassol nas feridas.",
        "explanation": "Incorreta: Omite a avaliação da via aérea e a ressuscitação volêmica essenciais em queimaduras extensas cervicofaciais, além de usar óleo de girassol (AGE) sem ação antimicrobiana padrão para grandes queimaduras.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Analgesia e, após 1h, reavaliação da dor e início da avaliação secundária quanto aos cuidados com as queimaduras – fazer apenas cobertura das lesões com gaze para não causar mais dor à manipulação.",
        "explanation": "Incorreta: Retardar analgesia e cuidados sem avaliar a via aérea nem iniciar hidratação venosa no grande queimado coloca o paciente em risco iminente de obstrução respiratória e choque hipovolêmico.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Acalmar o paciente; ressuscitação volêmica utilizando a fórmula de Parkland – 1,5mL/kg/% de superfície corpórea queimada; analgesia e curativo com sulfadiazina de prata nas feridas.",
        "explanation": "Incorreta: Além de não priorizar a avaliação da via aérea em queimadura de face e pescoço, o volume de 1,5 mL/kg/%SCQ é inferior ao preconizado tanto pela fórmula clássica de Parkland (4 mL) quanto pelo ATLS 10ª ed. (2 mL).",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Analgesia; ressuscitação volêmica utilizando a fórmula de Brooke – 4mL/kg/% de superfície corpórea queimada – e curativo com neomicina nas feridas.",
        "explanation": "Incorreta: A fórmula de Brooke modificada utiliza 2 mL/kg/%SCQ (não 4 mL), omite a avaliação da via aérea e a neomicina tópica não é o agente padrão em grandes queimaduras.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Avaliação quanto à possível lesão direta de via aérea; ressuscitação volêmica utilizando a fórmula de Parkland – 4mL/kg/% de superfície corpórea queimada – juntamente com a analgesia, e curativo com sulfadiazina de prata nas feridas.",
        "explanation": "Correta: Prioriza a avaliação de possível comprometimento da via aérea em queimadura cervicofacial, associada à ressuscitação volêmica pela fórmula clássica de Parkland (4 mL/kg/%SCQ), analgesia e curativo com sulfadiazina de prata.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Atendimento inicial ao grande queimado com acometimento de face e pescoço.",
      "raciocinioChave": "Aplicar a prioridade do ABCDE (avaliação precoce da via aérea em queimadura cervicofacial), associada à reposição volêmica pela fórmula de Parkland, analgesia e curativo antimicrobiano tópico.",
      "armadilhaBanca": "Omissão da avaliação de via aérea nas alternativas A–D e troca de parâmetros nas fórmulas de Parkland (1,5 mL em C) e Brooke (4 mL em D)."
    },
    "mapaDistratores": {
      "A": "Ignora via aérea e reposição volêmica sistêmica em grande queimado cervicofacial.",
      "B": "Posterga manejo, omite via aérea e reposição volêmica.",
      "C": "Omite via aérea e erra o multiplicador da fórmula de Parkland (1,5 mL/kg/%SCQ).",
      "D": "Omite via aérea, atribui 4 mL/kg/%SCQ à fórmula de Brooke e indica neomicina tópica."
    }
  },
  {
    "id": "q-enare-2021-2022-014",
    "code": "Q-ENARE2122-0014",
    "numeroOriginal": 14,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Perioperatório, Cicatrização e Anestesiologia",
    "subtema": "Hemoterapia, Transfusão Maciça e Reposição Volêmica",
    "temaSlug": "cg-periop",
    "subtemaSlug": "cg-periop-hemoterapia-transfusao-macica-e-reposicao-volemica",
    "tags": [
      "hemoterapia",
      "concentrado-de-hemacias",
      "plaquetas",
      "perioperatorio"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um paciente em tratamento oncológico quimioterápico, que terá programação de tratamento cirúrgico em breve, apresenta astenia importante, porém nega vômitos ou sangramentos. Foram realizados exames laboratoriais. Qual das alternativas a seguir representa indicação de transfusão de ambos os componentes – hemácias e plaquetas – para esse paciente?",
    "gabaritoOficial": "C",
    "comentarioGeral": "Pelos critérios restritivos modernos de hemoterapia (AABB / Ministério da Saúde), a transfusão de concentrado de hemácias em pacientes clinicamente estáveis e sem sangramento ativo é indicada de forma geral quando a hemoglobina encontra-se abaixo de 7,0 g/dL (ou < 8,0 g/dL em cardiopatas isquêmicos/pré-operatório específico selecionado). Já a transfusão profilática de concentrado de plaquetas em pacientes oncológicos em quimioterapia sem sangramento ativo nem febre/sepse é indicada quando a contagem plaquetária está abaixo de 10.000/mm³ (utilizando-se o limiar de < 20.000/mm³ na presença de febre, infecção, mucosite grave ou uso de anticoagulantes, e < 50.000/mm³ no momento de cirurgias de grande porte ou sangramento ativo). Portanto, o único par que preenche indicação simultânea de ambos os hemocomponentes é Hb = 6,8 g/dL (< 7,0) e plaquetas = 7.000/mm³ (< 10.000).",
    "perolaClinica": "Gatilhos transfusionais padrão em paciente estável sem sangramento: concentrado de hemácias se Hb < 7,0 g/dL; plaquetas profiláticas em quimioterapia se < 10.000/mm³.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Guia para o Uso de Hemocomponentes (2ª ed.)",
      "AABB — Clinical Practice Guidelines on Red Blood Cell and Platelet Transfusion"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 5,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Hemoglobina = 9,1g/dL e plaquetas = 21000/mm³.",
        "explanation": "Incorreta: Hb 9,1 g/dL e plaquetas 21.000/mm³ em paciente sem sangramento não atingem nenhum dos dois gatilhos transfusionais.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Hemoglobina = 6,2g/dL e plaquetas = 18000/mm³.",
        "explanation": "Incorreta: Embora Hb 6,2 g/dL (< 7,0 g/dL) indique transfusão de hemácias, plaquetas de 18.000/mm³ em paciente afebril e sem sangramento não atingem o limiar profilático padrão (< 10.000/mm³).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Hemoglobina = 6,8g/dL e plaquetas = 7000/mm³.",
        "explanation": "Correta: Hb de 6,8 g/dL (< 7,0 g/dL) indica concentrado de hemácias e plaquetometria de 7.000/mm³ (< 10.000/mm³) indica transfusão profilática de plaquetas.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "Hemoglobina = 10,1g/dL e plaquetas = 11000/mm³.",
        "explanation": "Incorreta: Hb 10,1 g/dL e plaquetas 11.000/mm³ (acima de 10.000/mm³ sem febre ou sangramento) não preenchem critério para transfusão de ambos os componentes.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Hemoglobina = 7,5g/dL e plaquetas = 11000/mm³.",
        "explanation": "Incorreta: Hb 7,5 g/dL e plaquetas 11.000/mm³ estão acima dos respectivos gatilhos restritivos (7,0 g/dL e 10.000/mm³) em paciente sem sangramento ativo.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Limiares transfusionais restritivos de concentrado de hemácias e de plaquetas no paciente oncológico com programação cirúrgica futura.",
      "raciocinioChave": "Aplicar os cortes clássicos para paciente estável sem sangramento: Hb < 7,0 g/dL e plaquetas < 10.000/mm³.",
      "armadilhaBanca": "Marcar B (plaquetas 18.000/mm³) por confundir o gatilho profilático padrão (< 10.000) com o gatilho para pacientes febris/infectados (< 20.000)."
    },
    "mapaDistratores": {
      "A": "Ambos os valores (Hb 9,1 e plaquetas 21.000) estão acima dos gatilhos transfusionais.",
      "B": "Indica hemácias (Hb 6,2), mas plaquetas de 18.000/mm³ sem febre ou sangramento dispensam transfusão profilática.",
      "D": "Hb normal/limítrofe (10,1 g/dL) e plaquetas > 10.000/mm³.",
      "E": "Tanto Hb (7,5 g/dL) quanto plaquetas (11.000/mm³) ficam acima dos limiares restritivos sem sangramento."
    }
  },
  {
    "id": "q-enare-2021-2022-015",
    "code": "Q-ENARE2122-0015",
    "numeroOriginal": 15,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Abdome Agudo",
    "subtema": "Abdome Agudo Perfurativo",
    "temaSlug": "cg-abdome",
    "subtemaSlug": "cg-abdome-abdome-agudo-perfurativo",
    "tags": [
      "exame-fisico-abdominal",
      "peritonite",
      "semiologia",
      "abdome-agudo"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um paciente com dor abdominal é admitido no pronto atendimento e é encaminhado para avaliação médica. Assinale a alternativa correta quanto ao exame desse paciente.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Na semiologia do abdome agudo, o exame físico deve ser conduzido com o examinador à direita do paciente, seguindo a sequência inspeção, ausculta, percussão e palpação. A percussão firme da crista ilíaca, do flanco ou do calcanhar (sinal de Markle) com a perna estendida transmite vibração ao peritônio parietal inflamado, ajudando a detectar irritação peritoneal (peritonite) de forma menos invasiva que a descompressão brusca direta.",
    "perolaClinica": "Na irritação peritoneal, o paciente permanece imóvel no leito e qualquer percussão vibratória (flanco, crista ilíaca ou calcanhar) desencadeia dor por atrito peritoneal.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia: Abdome Agudo",
      "Bates — Propedêutica Médica (13ª ed.)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 5,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "Dor no ombro esquerdo quando em decúbito dorsal após pressão colocada no abdome superior esquerdo é denominada sinal de Carnett.",
        "explanation": "Incorreta: Dor referida no ombro esquerdo por irritação diafragmática (frequentemente após ruptura esplênica) é o sinal de Kehr, enquanto o sinal de Carnett diferencia dor de parede abdominal da dor visceral.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "Pacientes com irritação peritoneal tipicamente mudam continuamente de posição no leito enquanto tentam achar uma posição que reduza seu desconforto.",
        "explanation": "Incorreta: Pacientes com irritação peritoneal ficam imóveis no leito para evitar movimentação do peritônio; quem muda continuamente de posição sem alívio apresenta dor do tipo cólica (ex.: nefrolitíase ou isquemia mesentérica inicial).",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "O médico deve se posicionar à esquerda do paciente e iniciar o exame físico pela palpação do abdome.",
        "explanation": "Incorreta: O médico deve posicionar-se à direita do paciente e iniciar o exame físico pela inspeção seguida da ausculta abdominal, deixando a palpação por último.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "O quadro de íleo paralítico caracteriza-se por ruídos abdominais “metálicos” em tom alto, que tendem a ocorrer em salvas e estão associados à dor e distensão.",
        "explanation": "Incorreta: Ruídos hidroaéreos metálicos de timbre elevado ocorrem em salvas na obstrução intestinal mecânica; o íleo paralítico caracteriza-se por redução ou abolição dos ruídos hidroaéreos.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "A percussão firme da crista ilíaca ou do flanco com uma perna estendida pode ajudar a identificar casos de peritonite.",
        "explanation": "Correta: A percussão firme da crista ilíaca ou do flanco (com o membro inferior estendido) transmite estímulo vibratório capaz de evidenciar irritação peritoneal em casos de peritonite.",
        "communityPct": 36.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Semiologia do abdome agudo e diferenciação clínica de peritonite, obstrução mecânica e íleo paralítico.",
      "raciocinioChave": "Descartar quatro afirmações com inversões semiológicas clássicas (Kehr vs. Carnett, inquietação da cólica vs. imobilidade da peritonite, ordem do exame físico e RHA metálicos na obstrução vs. íleo) para confirmar a manobra indireta de peritonite.",
      "armadilhaBanca": "O comando usa uma manobra indireta de peritonite menos memorizada (percussão de crista ilíaca/flanco) enquanto coloca distratores muito conhecidos com detalhes invertidos (Carnett/Kehr, RHA metálicos)."
    },
    "mapaDistratores": {
      "A": "Confunde sinal de Kehr (dor no ombro esquerdo) com sinal de Carnett (dor de parede abdominal à contração do reto).",
      "B": "Descreve o comportamento típico da cólica (inquietação), oposto ao da peritonite (imobilidade).",
      "C": "Inverte o posicionamento do examinador (deve ser à direita) e a sequência do exame abdominal (inspeção e ausculta antes da palpação).",
      "D": "Atribui ao íleo paralítico os ruídos metálicos em salvas característicos da obstrução mecânica."
    }
  },
  {
    "id": "q-enare-2021-2022-016",
    "code": "Q-ENARE2122-0016",
    "numeroOriginal": 16,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Ética Médica, Bioética e Medicina Legal",
    "subtema": "Código de Ética Médica e Sigilo Profissional",
    "temaSlug": "mp-etica",
    "subtemaSlug": "mp-etica-codigo-de-etica-medica-e-sigilo-profissional",
    "tags": [
      "codigo-de-etica-medica",
      "autonomia-do-paciente",
      "comunicacao-de-diagnostico",
      "sigilo-medico"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um paciente de 75 anos, sem comorbidades, lúcido e orientado, calmo, acompanhado por duas filhas, comparece em consulta médica com resultado de biópsia de próstata – adenocarcinoma Gleason 10 (5+5). As filhas solicitam, no início do atendimento, que não seja informado o diagnóstico ao paciente. Durante a consulta, o paciente questiona o médico sobre sua real patologia. Qual é a melhor conduta a ser tomada diante dessa situação?",
    "gabaritoOficial": "B",
    "comentarioGeral": "Segundo o artigo 34 do Código de Ética Médica (Resolução CFM nº 2.217/2018), é vedado ao médico deixar de informar ao paciente o diagnóstico, o prognóstico, os riscos e os objetivos do tratamento, salvo quando a comunicação direta possa lhe provocar dano, devendo, nesse caso, fazer a comunicação a seu representante legal. Como o paciente de 75 anos está lúcido, orientado, calmo e deseja saber sua real condição, prevalece sua autonomia e seu direito à informação verdadeira, não cabendo aos familiares interditar essa comunicação.",
    "perolaClinica": "O paciente lúcido e orientado tem prioridade absoluta sobre o direito de conhecer seu diagnóstico (Art. 34 do CEM), prevalecendo sobre pedido de familiares para ocultação.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "CFM — Código de Ética Médica (Resolução CFM nº 2.217/2018), Art. 34 e Art. 73"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 6,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Informar ao paciente apenas que ele tem uma alteração no exame e que precisa ser tratado rapidamente, conforme o pedido das filhas.",
        "explanation": "Incorreta: Omitir o diagnóstico real a pedido das filhas diante de paciente lúcido que questiona diretamente viola o artigo 34 do Código de Ética Médica.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Orientar as filhas sobre a opção do paciente e informá-lo a respeito de seu real diagnóstico de câncer de próstata, já que ele é lúcido e orientado e deseja saber sobre sua patologia, estando tais ações de acordo com as diretrizes do código de ética médica.",
        "explanation": "Correta: Respeita a autonomia do paciente capaz e lúcido que solicita saber a verdade, acolhendo e orientando as filhas sobre esse dever ético antes de informar o diagnóstico de câncer de próstata.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "Informar ao paciente que o diagnóstico não será revelado, pois as suas filhas solicitaram sigilo quanto ao diagnóstico, respeitando as diretrizes do código de ética médica.",
        "explanation": "Incorreta: O sigilo médico protege o paciente frente a terceiros, nunca justificando ocultar do próprio paciente capaz informações sobre sua saúde.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Não revelar o diagnóstico ao paciente, solicitar que ele saia do consultório por um momento e informar sobre a patologia – câncer de próstata – às filhas em particular, respeitando as diretrizes do código de ética médica.",
        "explanation": "Incorreta: Excluir o paciente do consultório para revelar seu diagnóstico às filhas fere simultaneamente a autonomia do paciente (Art. 34) e o sigilo profissional (Art. 73) caso ele não tenha autorizado.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Informar ao paciente sobre o seu diagnóstico de neoplasia benigna da próstata, apesar do desejo das filhas, respeitando o direito do paciente de acordo com o código de ética médica.",
        "explanation": "Incorreta: Informar falsamente que se trata de 'neoplasia benigna' constitui mentira e violação ética grave frente ao resultado de adenocarcinoma Gleason 10.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Direito do paciente à informação diagnóstica e autonomia frente à 'conspiração do silêncio' familiar (Art. 34 do CEM).",
      "raciocinioChave": "Paciente lúcido e orientado + desejo expresso de saber = dever de informar com acolhimento, explicando às filhas que a titularidade da informação pertence ao paciente.",
      "armadilhaBanca": "Confundir proteção ao paciente ou pedido familiar com exceção de 'dano direto', que não se aplica a um paciente calmo, lúcido e interessado em saber seu diagnóstico."
    },
    "mapaDistratores": {
      "A": "Cede à conspiração do silêncio familiar em prejuízo da autonomia do paciente capaz.",
      "C": "Inverte o conceito de sigilo médico ao usá-lo contra o próprio titular dos dados.",
      "D": "Retira o paciente da consulta para revelar seu diagnóstico a terceiros sem consentimento.",
      "E": "Propõe falsear o diagnóstico (neoplasia benigna em vez de adenocarcinoma Gleason 10)."
    }
  },
  {
    "id": "q-enare-2021-2022-017",
    "code": "Q-ENARE2122-0017",
    "numeroOriginal": 17,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia Pediátrica e Especialidades Cirúrgicas",
    "subtema": "Otorrinolaringologia e Cabeça e Pescoço",
    "temaSlug": "cg-espec",
    "subtemaSlug": "cg-espec-otorrinolaringologia-e-cabeca-e-pescoco",
    "tags": [
      "intubacao-prolongada",
      "estenose-traqueal",
      "fistula-traqueoesofagica",
      "via-aerea"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Assinale a alternativa que NÃO apresenta uma complicação traqueal geralmente relacionada à intubação orotraqueal prolongada.",
    "gabaritoOficial": "E",
    "comentarioGeral": "A intubação orotraqueal prolongada — especialmente quando associada à pressão excessiva do balonete (cuff) acima da pressão de perfusão capilar da mucosa traqueal (25–30 cmH2O) — provoca isquemia, necrose e cicatrização local, podendo evoluir com granuloma traqueal, estenose traqueal ou subglótica, fístula traqueoesofágica (erosão posterior) e fístula traqueoinominada (erosão anterior em direção ao tronco braquiocefálico, mais associada à traqueostomia baixa, mas também descrita em lesões traqueais por cânula/cuff). Já a lesão do nervo facial (VII par craniano) não tem relação anatômica com a traqueia ou com a intubação orotraqueal prolongada.",
    "perolaClinica": "Complicações da intubação prolongada por isquemia de cuff: granuloma, estenose traqueal, fístula traqueoesofágica e fístula traqueoinominada; nervo facial (VII par) não pertence ao trajeto traqueal.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia: Traqueia e Via Aérea",
      "AMIB — Diretrizes Brasileiras de Ventilação Mecânica"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 6,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Estenose traqueal.",
        "explanation": "Incorreta: A estenose traqueal é uma das complicações mais clássicas e frequentes da intubação orotraqueal prolongada por isquemia e fibrose da parede traqueal.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Fístula traqueoesofágica.",
        "explanation": "Incorreta: A fístula traqueoesofágica pode ocorrer por necrose da parede membranosa posterior da traqueia comprimida pelo cuff contra o esôfago (sobretudo com sonda nasogástrica).",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Fístula traqueoinominada.",
        "explanation": "Incorreta: A fístula traqueoinominada é complicação grave e rara decorrente da erosão da parede traqueal anterior para o tronco arterial braquiocefálico.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Granuloma de traqueia.",
        "explanation": "Incorreta: O granuloma de traqueia/laringe é complicação inflamatória frequente no local de contato do tubo ou do balonete.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Lesão do nervo facial.",
        "explanation": "Correta (exceção solicitada no enunciado): A lesão do nervo facial (VII par craniano) tem trajeto craniofacial/parotídeo e não constitui complicação traqueal da intubação orotraqueal prolongada.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Complicações laringotraqueais da intubação orotraqueal prolongada.",
      "raciocinioChave": "Em questão de exceção ('NÃO apresenta'), reconhecer todas as lesões anatômicas traqueais ligadas ao tubo/cuff (estenose, fístulas, granuloma) para isolar o nervo craniano anatomicamente distante (nervo facial).",
      "armadilhaBanca": "O candidato pode hesitar diante de 'fístula traqueoinominada' (mais associada à traqueostomia baixa) e deixar passar a opção obviamente extra-traqueal (lesão do nervo facial)."
    },
    "mapaDistratores": {
      "A": "É complicação traqueal típica da IOT prolongada por isquemia cicatricial.",
      "B": "É complicação traqueal clássica por necrose da parede posterior traqueoesofágica.",
      "C": "É complicação vascular traqueal grave associada à erosão anterior da traqueia.",
      "D": "É complicação traqueal frequente por reação inflamatória ao tubo/cuff."
    }
  },
  {
    "id": "q-enare-2021-2022-018",
    "code": "Q-ENARE2122-0018",
    "numeroOriginal": 18,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Medicina Intensiva e Toxicologia",
    "subtema": "Cuidados Paliativos",
    "temaSlug": "cm-uti",
    "subtemaSlug": "cm-uti-cuidados-paliativos",
    "tags": [
      "cuidados-paliativos",
      "terminalidade",
      "ortotanasia",
      "proporcionalidade-terapeutica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um paciente de 85 anos, acamado há 2 anos e com quadro de demência há 1 ano, foi diagnosticado com múltiplos nódulos pulmonares e lesão expansiva no cólon, sendo internado com quadro de dispneia intensa e saturação de O2 de 79%. O paciente já não responde a estímulos verbais há alguns dias e está acompanhado da filha. Qual é a melhor conduta a ser tomada nesse momento?",
    "gabaritoOficial": "A",
    "comentarioGeral": "O paciente de 85 anos apresenta dependência total (acamado há 2 anos), demência avançada sem resposta a estímulos verbais e neoplasia colônica metastática para pulmão (múltiplos nódulos), evoluindo com insuficiência respiratória aguda grave (dispneia intensa e SpO2 79%). Diante da irreversibilidade do quadro e da ausência de benefício curativo ou de recuperação funcional, medidas invasivas como intubação orotraqueal e ventilação mecânica ou investigação diagnóstica invasiva configurariam distanásia. A conduta ética e clínica mais adequada é oferecer medidas de conforto (oxigenoterapia e controle sintomático da dispneia, incluindo opioides se necessário) e dialogar de forma acolhedora com a família sobre a transição para cuidados paliativos exclusivos.",
    "perolaClinica": "Em paciente idoso com demência avançada e câncer metastático sem proposta curativa, prioriza-se controle de sintomas (O2, conforto) e diálogo familiar sobre cuidados paliativos, evitando distanásia (IOT).",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "CFM — Resolução nº 1.805/2006 (Ortotanásia)",
      "ANCP — Manual de Cuidados Paliativos (3ª ed.)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 6,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Instalar oxigenoterapia ao paciente e conversar com a filha sobre estabelecer cuidados paliativos a ele, tendo em vista suas condições clínicas prévias e a provável complicação de um câncer de cólon metastático sem indicação de tratamento cirúrgico.",
        "explanation": "Correta: Garante suporte imediato de conforto com oxigenoterapia para alívio da hipoxemia/dispneia e alinha com a filha o plano de cuidados paliativos proporcionais à fase avançada de doença metastática e demência.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "Solicitar o carrinho de parada, preparar tubo orotraqueal, administrar propofol e etomidato e proceder intubação orotraqueal em sequência rápida.",
        "explanation": "Incorreta: Intubação orotraqueal em sequência rápida com propofol e etomidato em paciente terminal irresponsivo com neoplasia metastática e demência avançada representa obstinação terapêutica (distanásia).",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Instalar oxigenoterapia, solicitar exames laboratoriais para investigação de possível sepse e solicitar biópsia com urgência para diagnosticar e tratar o provável câncer de pulmão.",
        "explanation": "Incorreta: Solicitar biópsia de urgência para estadiar/tratar neoplasia pulmonar em paciente moribundo e acamado há 2 anos é fútil e invasivo.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Instalar oxigenoterapia e orientar a filha sobre a indicação de intubação e cuidados paliativos em seguida do procedimento.",
        "explanation": "Incorreta: Indicar intubação orotraqueal para só então discutir cuidados paliativos é contraditório e submete o paciente a procedimento invasivo sem benefício proporcional.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Oferecer oxigenoterapia, conversar com a filha sobre cuidados paliativos devido à demência e orientar sobre o provável diagnóstico de 2 tipos de câncer associados – câncer de pulmão e de cólon – com indicação cirúrgica em 2 tempos.",
        "explanation": "Incorreta: Propor tratamento cirúrgico em 2 tempos para lesões colônica e pulmonar metastática em paciente de 85 anos, acamado e com demência avançada, é clinicamente inapropriado.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Proporcionalidade terapêutica, ortotanásia e indicação de cuidados paliativos na terminalidade.",
      "raciocinioChave": "Avaliar funcionalidade prévia (acamado 2 anos, demência avançada, não responsivo) + doença metastática avançada -> evitar medidas invasivas fúteis (IOT, biópsia, cirurgia) e instituir alívio sintomático + alinhamento familiar.",
      "armadilhaBanca": "Cair no reflexo intervencionista de pronto-socorro ('SpO2 79% -> intubar imediatamente') ignorando o contexto prognóstico e funcional do paciente."
    },
    "mapaDistratores": {
      "B": "Pratica distanásia ao indicar intubação em sequência rápida em paciente em fase final de vida.",
      "C": "Propõe propedêutica invasiva fútil (biópsia de urgência) sem impacto no prognóstico.",
      "D": "Indica medida invasiva (IOT) antes de pactuar limitação de esforço terapêutico e paliação.",
      "E": "Interpreta metástases pulmonares como dois tumores primários e propõe cirurgia curativa inviável."
    }
  },
  {
    "id": "q-enare-2021-2022-019",
    "code": "Q-ENARE2122-0019",
    "numeroOriginal": 19,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Dermatologia",
    "subtema": "Câncer de Pele",
    "temaSlug": "cm-dermato",
    "subtemaSlug": "cm-dermato-cancer-de-pele",
    "tags": [
      "melanoma",
      "breslow",
      "biopsia-excisional",
      "estadiamento"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Assinale a alternativa que melhor representa o conjunto de características que sugerem pior prognóstico e estadiamento mais avançado em casos de melanoma maligno e qual deve ser a abordagem inicial mais correta em uma lesão suspeita dessa neoplasia.",
    "gabaritoOficial": "D",
    "comentarioGeral": "No melanoma cutâneo, a espessura tumoral de Breslow (em milímetros) é o principal fator prognóstico da lesão primária (T1 ≤ 1,0 mm; T2 > 1,0–2,0 mm; T3 > 2,0–4,0 mm; T4 > 4,0 mm), sendo agravada pela presença de ulceração e, sobretudo, pelo comprometimento linfonodal (linfonodo sentinela positivo, que define estádio III). Na alternativa D, destaca-se a pegadinha métrica: Breslow de 0,3 cm equivale a 3,0 mm (T3b pela ulceração), além de linfonodo sentinela positivo — superando em gravidade o Breslow de 2,5 mm sem ulceração (B), 0,18 cm = 1,8 mm (E) e 0,2 mm (A). Quanto à abordagem inicial de lesão pigmentada suspeita de melanoma, a biópsia excisional com margens estreitas (1–3 mm) até o subcutâneo é o padrão-ouro por permitir medir corretamente o índice de Breslow em toda a lesão; biópsias incisionais restringem-se a lesões muito extensas ou em áreas anatômicas nobres, e a biópsia por shaving é contraindicada por poder subestimar a profundidade.",
    "perolaClinica": "Breslow (atenção às unidades: 0,3 cm = 3,0 mm), ulceração e linfonodo sentinela positivo definem pior prognóstico no melanoma; a abordagem inicial padrão é a biópsia excisional (margens de 1–3 mm).",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "AJCC Cancer Staging Manual (8th ed.) — Melanoma",
      "NCCN Clinical Practice Guidelines in Oncology: Cutaneous Melanoma"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 7,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "Presença de ulceração, Breslow de 0,2mm e Nível I de Clark / biópsia incisional.",
        "explanation": "Incorreta: Breslow de 0,2 mm e nível I de Clark (melanoma in situ) indicam excelente prognóstico; além disso, a abordagem inicial preferencial é biópsia excisional, não incisional.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "Breslow de 2,5mm, linfonodo sentinela positivo, ausência de ulceração / biópsia excisional.",
        "explanation": "Incorreta: Embora indique corretamente biópsia excisional, apresenta espessura menor (2,5 mm) e ausência de ulceração, configurando prognóstico menos adverso do que 0,3 cm (3,0 mm) ulcerado com linfonodo sentinela positivo.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "Índice mitótico de 4/mm², Breslow de 1,3mm e invasão angiolinfática / biópsia incisional.",
        "explanation": "Incorreta: Apresenta Breslow menor (1,3 mm) sem relato de linfonodo positivo e recomenda biópsia incisional em vez da excisional padrão.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "Presença de ulceração, Breslow de 0,3cm e linfonodo sentinela positivo / biópsia excisional.",
        "explanation": "Correta: Reúne ulceração, Breslow de 0,3 cm (= 3,0 mm, T3b) e linfonodo sentinela positivo (doença linfonodal — estádio III), pareados corretamente à biópsia excisional como conduta diagnóstica inicial.",
        "communityPct": 36.8
      },
      {
        "letter": "E",
        "text": "Nível II de Clark, Breslow de 0,18cm e invasão angiolinfática / biópsia tipo shaving.",
        "explanation": "Incorreta: Traz Breslow de 0,18 cm (= 1,8 mm), nível II de Clark e indica biópsia tipo shaving, a qual é formalmente contraindicada na suspeita de melanoma por seccionar a base da lesão e impedir a medida fiel do Breslow.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Fatores prognósticos (Breslow, ulceração, linfonodo sentinela) e técnica de biópsia inicial no melanoma.",
      "raciocinioChave": "Converter centímetros para milímetros (0,3 cm = 3,0 mm), somar ulceração e linfonodo sentinela positivo como critérios de estádio mais avançado (estádio III) e confirmar a biópsia excisional como padrão inicial.",
      "armadilhaBanca": "Pegadinha de unidade métrica ('0,3 cm' = 3,0 mm vs. '2,5 mm' em B e '0,18 cm' = 1,8 mm em E), levando o candidato desatento a pensar que 0,3 seria menor que 2,5."
    },
    "mapaDistratores": {
      "A": "Associa melanoma fino/in situ (Breslow 0,2 mm, Clark I) a pior prognóstico e erra o tipo de biópsia (incisional).",
      "B": "Acerta a biópsia excisional, mas tem Breslow menor (2,5 mm < 3,0 mm) e ausência de ulceração.",
      "C": "Apresenta estadiamento mais inicial (Breslow 1,3 mm sem linfonodo positivo) e indica biópsia incisional.",
      "E": "Tem Breslow menor (1,8 mm) e indica biópsia por shaving, contraindicada na suspeita de melanoma."
    }
  },
  {
    "id": "q-enare-2021-2022-020",
    "code": "Q-ENARE2122-0020",
    "numeroOriginal": 20,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia do Aparelho Digestivo e Coloproctologia",
    "subtema": "Câncer Colorretal e Pólipos",
    "temaSlug": "cg-cad",
    "subtemaSlug": "cg-cad-cancer-colorretal-e-polipos",
    "tags": [
      "sindrome-de-lynch",
      "cancer-colorretal-hereditario",
      "polipose-adenomatosa-familiar",
      "genetica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Assinale a alternativa que relaciona corretamente a síndrome hereditária ao aumento do risco de câncer colorretal.",
    "gabaritoOficial": "C",
    "comentarioGeral": "A síndrome de Lynch (câncer colorretal hereditário não polipoide — HNPCC) tem herança autossômica dominante por mutação em genes de reparo do DNA (MLH1, MSH2, MSH6, PMS2), cursa com poucos pólipos colorretais (ao contrário da Polipose Adenomatosa Familiar) e aumenta significativamente o risco de neoplasias extracolônicas, destacando-se o câncer de endométrio (segunda neoplasia mais comum) e o câncer de ovário, além de estômago e trato urinário. Em contrapartida, a PAF decorre de mutação no gene APC (com centenas a milhares de adenomas), Peutz-Jeghers é autossômica dominante (STK11), Turcot associa polipose a tumores do sistema nervoso central, e Gardner é uma variante da PAF associada a osteomas, tumores desmoides e cistos epidermoides.",
    "perolaClinica": "Síndrome de Lynch (genes MMR: MLH1, MSH2, MSH6, PMS2) = poucos pólipos colorretais + alto risco de câncer colorretal, de endométrio e de ovário.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia: Cólon e Reto",
      "NCCN — Genetic/Familial High-Risk Assessment: Colorectal"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 7,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A síndrome de Peutz-Jeghers é uma síndrome autossômica recessiva, caraterizada por pólipos hamartomatosos intestinais e hiperpigmentação da mucosa labial.",
        "explanation": "Incorreta: A síndrome de Peutz-Jeghers possui herança autossômica dominante (mutação no gene STK11/LKB1), e não autossômica recessiva.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "A síndrome de Turcot é caracterizada, principalmente, por pólipos colorretais e adenomas tireoideanos.",
        "explanation": "Incorreta: A síndrome de Turcot caracteriza-se pela associação de pólipos colorretais com tumores primários do sistema nervoso central (meduloblastoma ou glioblastoma), e não adenomas tireoideanos.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "A síndrome de Lynch é caracterizada por pequeno número de pólipos colorretais e aumento do risco também de câncer de endométrio e ovário.",
        "explanation": "Correta: A síndrome de Lynch (HNPCC) apresenta pequeno número de pólipos colorretais e eleva o risco de tumores extracolônicos, especialmente endométrio e ovário.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "A síndrome de Gardner é caracterizada pela presença de centenas a milhares de pólipos colorretais associados, principalmente, ao aumento do risco de câncer de colo uterino.",
        "explanation": "Incorreta: A síndrome de Gardner é variante fenotípica da PAF caracterizada por centenas a milhares de pólipos colônicos associados a osteomas, tumores desmoides e alterações dentárias/cutâneas, e não ao câncer de colo uterino.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "A Polipose Adenomatosa Familiar (PAF) está fortemente associada à mutação do gene MLH1.",
        "explanation": "Incorreta: A Polipose Adenomatosa Familiar (PAF) associa-se à mutação do gene supressor tumoral APC (cromossomo 5q21); o gene MLH1 pertence à síndrome de Lynch.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Síndromes hereditárias predisponentes ao câncer colorretal (Lynch, PAF, Peutz-Jeghers, Turcot e Gardner).",
      "raciocinioChave": "Confirmar a definição correta de síndrome de Lynch (não polipoide + câncer endometrial/ovariano) e identificar o erro específico de herança, gene ou manifestação extracolônica nas outras quatro síndromes.",
      "armadilhaBanca": "Trocar o padrão de herança de Peutz-Jeghers (AD vs. AR) ou permutar os genes APC (PAF) e MLH1 (Lynch)."
    },
    "mapaDistratores": {
      "A": "Erra o padrão de herança da síndrome de Peutz-Jeghers (é autossômica dominante, não recessiva).",
      "B": "Troca tumores do SNC (característicos de Turcot) por adenomas tireoideanos.",
      "D": "Substitui manifestações mesenquimais da síndrome de Gardner (osteomas/desmoides) por câncer cervical.",
      "E": "Atribui o gene MLH1 (da síndrome de Lynch) à PAF (causada por mutação em APC)."
    }
  },
  {
    "id": "q-enare-2021-2022-021",
    "code": "Q-ENARE2122-0021",
    "numeroOriginal": 21,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Pneumologia",
    "subtema": "Hipertensão Pulmonar e Cor Pulmonale",
    "temaSlug": "cm-pneumo",
    "subtemaSlug": "cm-pneumo-hipertensao-pulmonar-e-cor-pulmonale",
    "tags": [
      "sindrome-de-eisenmenger",
      "hipertensao-pulmonar",
      "comunicacao-interventricular",
      "cianose"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Uma mulher de 32 anos procura atendimento médico com queixa de cansaço aos mínimos esforços. Refere sopro cardíaco desde a infância. Possui histórico de comunicação interventricular e evolução para Síndrome (ou fenômeno) de Eisenmenger nos últimos dois meses. Qual achado de exame físico é certamente encontrado nessa paciente?",
    "gabaritoOficial": "B",
    "comentarioGeral": "Na comunicação interventricular (CIV) não corrigida de grande repercussão, o hiperfluxo pulmonar crônico promove remodelamento vascular e elevação progressiva da resistência vascular pulmonar até igualar ou superar a resistência sistêmica. Esse processo — denominado Síndrome de Eisenmenger — provoca inversão do shunt para direita-esquerda, levando sangue venoso dessaturado diretamente à circulação sistêmica e causando cianose pronunciada (com hipocratismo digital e policitemia secundária), além de atenuação ou desaparecimento do sopro holossistólico original da CIV e hiperfonese importante do componente pulmonar de B2.",
    "perolaClinica": "Síndrome de Eisenmenger = hipertensão arterial pulmonar suprassistêmica com inversão do shunt (direita → esquerda), resultando em cianose pronunciada e desaparecimento do sopro original da CIV.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Braunwald's Heart Disease: Adult Congenital Heart Disease",
      "ESC — Guidelines for the Management of Adult Congenital Heart Disease (2020)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 7,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Sopro holossistólico com hiperfonese de B1.",
        "explanation": "Incorreta: Com a equalização das pressões entre ventrículo direito e esquerdo na síndrome de Eisenmenger, o sopro holossistólico intenso da CIV diminui ou desaparece, e o achado auscultatório típico é a hiperfonese de B2 (componente P2), não de B1.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Pronunciada cianose de extremidades.",
        "explanation": "Correta: A inversão do fluxo através da CIV (shunt direita-esquerda) ejeta sangue pouco oxigenado para a circulação sistêmica, produzindo cianose pronunciada de extremidades e mucosas.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "Déficit cognitivo moderado.",
        "explanation": "Incorreta: Déficit cognitivo moderado não faz parte da fisiopatologia nem do quadro clínico esperado na síndrome de Eisenmenger.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Pulso em martelo d'água.",
        "explanation": "Incorreta: O pulso em martelo d'água (pulso de Corrigan, amplo e célere) é característico de lesões com grande pressão de pulso, como insuficiência aórtica grave ou persistência do canal arterial sem hipertensão pulmonar grave.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Pressão arterial convergente.",
        "explanation": "Incorreta: Pressão arterial convergente (redução da pressão de pulso) associa-se a tamponamento cardíaco, choque ou estenose aórtica grave, não sendo achado definidor da síndrome de Eisenmenger.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Fisiopatologia e semiologia da Síndrome de Eisenmenger secundária à CIV.",
      "raciocinioChave": "Hipertensão arterial pulmonar irreversível -> resistência pulmonar > sistêmica -> shunt direita-esquerda -> dessaturação arterial sistêmica -> cianose pronunciada (e redução do sopro da CIV).",
      "armadilhaBanca": "Assinalar o sopro holossistólico clássico da CIV não complicada (alternativa A), esquecendo que na síndrome de Eisenmenger o sopro se atenua/desaparece pela equalização pressórica entre os ventrículos."
    },
    "mapaDistratores": {
      "A": "Descreve o sopro da CIV com shunt esquerda-direita preservado e cita B1 hiperfonética em vez de B2 (P2).",
      "C": "Achado neurológico sem relação direta obrigatória com a síndrome de Eisenmenger.",
      "D": "Pulso de Corrigan é típico de insuficiência aórtica ou PCA, não de CIV com Eisenmenger.",
      "E": "Pressão convergente remete a baixo débito/tamponamento ou estenose aórtica."
    }
  },
  {
    "id": "q-enare-2021-2022-022",
    "code": "Q-ENARE2122-0022",
    "numeroOriginal": 22,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Cardiologia",
    "subtema": "Fibrilação Atrial e Taquiarritmias",
    "temaSlug": "cm-cardio",
    "subtemaSlug": "cm-cardio-fibrilacao-atrial-e-taquiarritmias",
    "tags": [
      "taquicardia-ventricular",
      "cardioversao-eletrica",
      "acls",
      "instabilidade-hemodinamica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um homem de 57 anos procura atendimento médico com queixa de palpitações e dor torácica tipo aperto, de início há 30 minutos. Apresenta hipotensão (PA 60x40mmHg). Após avaliar o ritmo mostrado a seguir, qual é a conduta mais adequada?",
    "gabaritoOficial": "E",
    "comentarioGeral": "O traçado eletrocardiográfico evidencia taquicardia regular de complexo QRS largo com morfologia monomórfica e frequência elevada (~180 bpm), compatível com taquicardia ventricular monomórfica. Como o paciente apresenta sinais francos de instabilidade hemodinâmica (hipotensão grave com PA 60×40 mmHg e dor torácica anginosa), o algoritmo de taquiarritmias do ACLS indica intervenção elétrica imediata por meio de cardioversão elétrica sincronizada (após sedação/analgesia se o nível de consciência permitir, sem atrasar a reversão do ritmo).",
    "perolaClinica": "Taquiarritmia com pulso + qualquer sinal dos '5 Ds/H' de instabilidade (hipotensão, dor torácica, dispneia/congestão, alteração do sensório) = cardioversão elétrica sincronizada imediata.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "AHA — ACLS Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care (2020)",
      "SBC — Diretriz de Arritmias Cardíacas"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 7,
    "hasPdfFigure": true,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "clinicalImage": {
      "url": "/assets/exams/enare-2021-2022/q022.png",
      "modality": "Eletrocardiograma",
      "caption": "Traçado eletrocardiográfico de derivação única demonstrando taquicardia regular com complexos QRS largos e morfologia uniforme (taquicardia ventricular monomórfica).",
      "aspectRatio": "16:9"
    },
    "alternativas": [
      {
        "letter": "A",
        "text": "Manobra vagal.",
        "explanation": "Incorreta: Manobras vagais destinam-se a taquicardias supraventriculares por reentrada nodal ou AV em pacientes hemodinamicamente estáveis, sendo ineficazes na TV e contraindicadas na instabilidade.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Adenosina 6mg EV em bólus.",
        "explanation": "Incorreta: Adenosina é indicada para taquicardia regular de QRS estreito estável (e eventualmente como prova diagnóstica/terapêutica em TV/TSV com aberrância monomórfica estável), nunca em paciente chocado (PA 60×40 mmHg).",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Amiodarona 150mg EV em 30 minutos.",
        "explanation": "Incorreta: Amiodarona EV é opção farmacológica para taquicardia de QRS largo monomórfica em paciente hemodinamicamente estável, não devendo retardar a cardioversão elétrica na vigência de choque.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Deslanosídeo 0,8mg EV em bólus.",
        "explanation": "Incorreta: Digitálicos (deslanosídeo) não têm indicação no manejo agudo da taquicardia ventricular e oferecem risco pró-arrítmico.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Cardioversão elétrica sincronizada.",
        "explanation": "Correta: Diante de taquicardia ventricular monomórfica com pulso associada a hipotensão grave (60×40 mmHg) e dor torácica, a conduta imediata de escolha pelo ACLS é a cardioversão elétrica sincronizada.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Reconhecimento eletrocardiográfico de taquicardia ventricular monomórfica e manejo de taquiarritmia instável (ACLS).",
      "raciocinioChave": "Identificar ritmo regular de QRS largo no ECG + sinais de instabilidade hemodinâmica (PA 60×40 mmHg + dor torácica) -> cardioversão elétrica sincronizada imediata.",
      "armadilhaBanca": "Escolher amiodarona EV (alternativa C) ao reconhecer a taquicardia ventricular sem dar o devido peso à instabilidade hemodinâmica que contraindica aguardar infusão medicamentosa."
    },
    "mapaDistratores": {
      "A": "Manobra vagal não reverte TV e é inadequada diante de instabilidade hemodinâmica.",
      "B": "Adenosina não é primeira escolha em taquicardia ventricular nem deve ser usada em paciente chocado.",
      "C": "Amiodarona é reservada para TV estável, atrasando a reversão no paciente instável.",
      "D": "Deslanosídeo não trata taquicardia ventricular aguda e pode agravar arritmias."
    }
  },
  {
    "id": "q-enare-2021-2022-023",
    "code": "Q-ENARE2122-0023",
    "numeroOriginal": 23,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Neurologia",
    "subtema": "AVC Isquêmico e AIT",
    "temaSlug": "cm-neuro",
    "subtemaSlug": "cm-neuro-avc-isquemico-e-ait",
    "tags": [
      "nihss",
      "avc-isquemico",
      "escala-neurologica",
      "emergencia-neurologica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre a escala NIHSS (National Institute of Health Stroke Scale), é correto afirmar que",
    "gabaritoOficial": "A",
    "comentarioGeral": "A escala NIHSS (National Institutes of Health Stroke Scale) quantifica o déficit neurológico agudo, especialmente no AVC isquêmico, orientando gravidade, prognóstico e indicação terapêutica. No item 7 (ataxia de membros), avalia-se a desproporção da incoordenação em relação à fraqueza muscular utilizando as provas índice-nariz e calcanhar-joelho em ambos os lados. Em situações como intubação orotraqueal ou amputação de membro, registra-se o item como 'não testável' (NT/UN), não se atribuindo pontuação máxima; a heminegligência (extinção/inatensão, item 11) também só é pontuada se o paciente puder ser testado (recebendo 0 ou NT se comatoso/não contatuante, ou pontuando conforme estímulos residuais padronizados apenas quando avaliável).",
    "perolaClinica": "Na escala NIHSS: item 7 (ataxia) usa manobras índice-nariz e calcanhar-joelho; membro amputado ou barreira mecânica à fala (IOT) recebem 'não testável' (UN), nunca pontuação máxima.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "AHA/ASA — Guidelines for the Early Management of Patients With Acute Ischemic Stroke",
      "Ministério da Saúde — Manual de Rotinas para Atenção ao AVC"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 8,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "a presença de ataxia pode ser avaliada pela manobra index-nariz ou calcanhar-joelho.",
        "explanation": "Correta: O item 7 da NIHSS avalia ataxia apendicular bilateralmente por meio das manobras índice-nariz (membros superiores) e calcanhar-joelho (membros inferiores), pontuando apenas quando desproporcional à paresia.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "a presença de mutismo causado por barreira mecânica (cânula orotraqueal, por exemplo) caracteriza pontuação máxima nos itens disartria e linguagem.",
        "explanation": "Incorreta: Quando há barreira mecânica à articulação (como tubo orotraqueal), o item de disartria deve ser marcado como não testável (NT/UN), e não com pontuação máxima.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "a pontuação, nos casos em que o paciente não possui um membro (amputação), deve ser máxima na avaliação de força desse membro.",
        "explanation": "Incorreta: Na ausência do membro por amputação ou fusão articular, a força motora daquele segmento é registrada como não testável (NT/UN), sem somar pontuação máxima.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "a heminegliência deve ser pontuada no paciente não contatuante.",
        "explanation": "Incorreta: Se o paciente está comatoso/não contatuante e não responde a estímulos bilaterais de forma avaliável (ou se a condição impede o teste), não se aplica pontuação máxima arbitrária de heminegligência (em coma, pontua-se apenas se houver reação assimétrica evidente ou considera-se 0/não aplicável conforme regra do escore para coma).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "a escala de NIHSS é mais importante nos casos de AVC hemorrágico.",
        "explanation": "Incorreta: A escala NIHSS foi desenvolvida e validada primariamente para o AVC isquêmico (no AVC hemorrágico, escalas específicas como o escore ICH têm maior papel prognóstico, embora a NIHSS possa auxiliar no exame neurológico).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Regras de aplicação e pontuação dos itens da escala NIHSS no AVC agudo.",
      "raciocinioChave": "Lembrar que amputação e IOT geram marcação 'não testável' (sem somar pontos no total) e que o item 7 (ataxia) utiliza exatamente as provas índice-nariz e calcanhar-joelho.",
      "armadilhaBanca": "Assinalar B ou C pensando que ausência de fala por IOT ou ausência de membro geraria escore máximo de gravidade."
    },
    "mapaDistratores": {
      "B": "Desconhece a regra de 'não testável' para barreira mecânica na avaliação de disartria.",
      "C": "Desconhece que membro amputado é pontuado como 'não testável' (0 pontos somados), não máximo.",
      "D": "Atribui pontuação inadequada de heminegligência a paciente não contatuante.",
      "E": "Inverte a aplicabilidade principal da NIHSS (que é no AVC isquêmico, e não no hemorrágico)."
    }
  },
  {
    "id": "q-enare-2021-2022-024",
    "code": "Q-ENARE2122-0024",
    "numeroOriginal": 24,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Ética Médica, Bioética e Medicina Legal",
    "subtema": "Documentos Médicos e Responsabilidade Profissional",
    "temaSlug": "mp-etica",
    "subtemaSlug": "mp-etica-documentos-medicos-e-responsabilidade-profissional",
    "tags": [
      "transferencia-de-cuidados",
      "iam-com-supra",
      "responsabilidade-medica",
      "codigo-de-etica-medica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Uma mulher de 55 anos está internada em um hospital, com diagnóstico de Infarto Agudo do Miocárdio (IAM) com supradesnivelamento do segmento ST no eletrocardiograma (ECG), e precisa ser transferida para outro serviço para a realização de estudo hemodinâmico e provável intervenção percutânea de urgência. Diante do exposto, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na transferência inter-hospitalar de urgência (como em pacientes com IAM com supradesnivelamento de ST encaminhados para angioplastia primária), as normas do Conselho Federal de Medicina (Resolução CFM nº 1.672/2003 e Código de Ética Médica) determinam que o médico assistente/solicitante tem o dever ético e assistencial de fornecer relatório clínico completo, claro e conciso (dados clínicos, exames, medicações administradas e horário dos sintomas) para assegurar a continuidade segura do cuidado, permanecendo responsável pelo paciente até que ocorra a transferência formal de cuidados no serviço receptor.",
    "perolaClinica": "Na transferência inter-hospitalar, o médico solicitante deve enviar resumo clínico claro e completo para continuidade assistencial (sem quebra ilícita de sigilo) e responde pela assistência até a entrega efetiva ao médico receptor.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "CFM — Resolução nº 1.672/2003 (Transporte Inter-hospitalar de Pacientes)",
      "SBC — Diretriz de Infarto Agudo do Miocárdio com Supradesnivelamento do Segmento ST"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 8,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "As informações sobre a paciente são sigilosas e só podem ser transmitidas para outro médico através de mandado judicial.",
        "explanation": "Incorreta: O compartilhamento de informações clínicas estritamente necessárias entre médicos envolvidos na assistência e transferência da mesma paciente decorre de dever legal/exercício regular da profissão e não exige mandado judicial.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "A falta do serviço de hemodinâmica no hospital atual é de responsabilidade do diretor técnico, que deve ser acionado para resolução do caso.",
        "explanation": "Incorreta: Nem todo hospital dispõe de serviço de hemodinâmica próprio; o papel da rede de atenção e da regulação médica é justamente viabilizar a transferência oportuna para centros de referência em ICP primária.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "É obrigação do médico assistente informar, de forma clara e concisa, todos os dados necessários para que exista uma transferência de cuidados adequada.",
        "explanation": "Correta: Cabe ao médico assistente transmitir de maneira clara, objetiva e completa todas as informações clínicas pertinentes (história, ECG, horário de início da dor, fármacos já administrados) para uma transição de cuidados segura.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "O transporte da paciente até o serviço de referência é de responsabilidade do médico que vai receber a paciente.",
        "explanation": "Incorreta: Pela Resolução CFM nº 1.672/2003, a responsabilidade inicial pela organização e segurança do transporte é do médico/serviço que encaminha (e da equipe de transporte durante o trajeto), passando ao serviço receptor apenas após a admissão efetiva.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "O tempo decorrido durante o transporte tem pouca ou nenhuma influência no desfecho do caso.",
        "explanation": "Incorreta: No IAM com supradesnivelamento do segmento ST, o tempo até a reperfusão miocárdica ('tempo é músculo') é determinante direto da mortalidade e da preservação da função ventricular.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Responsabilidade médica, comunicação clínica e normas éticas na transferência inter-hospitalar de urgência (Resolução CFM nº 1.672/2003).",
      "raciocinioChave": "Separar dever de comunicação interprofissional e responsabilidade pelo transporte (do médico remetente) de falsas barreiras de sigilo judicial ou responsabilização descabida do diretor técnico pela ausência de hemodinâmica.",
      "armadilhaBanca": "Confundir a responsabilidade pelo transporte (atribuindo-a erroneamente ao médico receptor em D) ou imaginar que a falta de hemodinâmica configuraria infração do diretor técnico (B)."
    },
    "mapaDistratores": {
      "A": "Exagera o sigilo médico ao exigir mandado judicial para comunicação entre médicos assistentes.",
      "B": "Confunde organização regional da rede de urgência com falha do diretor técnico.",
      "D": "Inverte a responsabilidade ética durante o transporte, que não pertence ao médico receptor antes da entrega.",
      "E": "Nega a relação crítica tempo-dependente entre atraso na reperfusão e desfecho no IAMCSST."
    }
  },
  {
    "id": "q-enare-2021-2022-025",
    "code": "Q-ENARE2122-0025",
    "numeroOriginal": 25,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Perioperatório, Cicatrização e Anestesiologia",
    "subtema": "Anestesiologia Básica e Anestésicos Locais",
    "temaSlug": "cg-periop",
    "subtemaSlug": "cg-periop-anestesiologia-basica-e-anestesicos-locais",
    "tags": [
      "fisiopatologia-da-dor",
      "modulacao-da-dor",
      "dor-somatica",
      "analgesia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um homem de 34 anos é levado ao serviço médico de urgência com história de ferimento por projétil de arma de fogo na coxa direita. Ele relata que estava fazendo limpeza e manutenção da sua arma, quando houve o disparo acidental. Relata que, durante alguns segundos, não sentiu nenhuma dor e logo chamou por ajuda. No momento da avaliação, refere dor intensa. Sobre a fisiopatologia da dor, assinale a alternativa correta.",
    "gabaritoOficial": "D",
    "comentarioGeral": "A experiência dolorosa aguda envolve quatro etapas fisiológicas principais: transdução (ativação de nociceptores periféricos), transmissão (fibras A-delta e C até o corno dorsal da medula e vias ascendentes), modulação (vias descendentes inibitórias e excitatórias no tronco encefálico e medula) e percepção cortical (componentes sensitivo-discriminativo, afetivo-motivacional e cognitivo-avaliativo). Em situações agudas de perigo ou trauma grave (como um ferimento por projétil de arma de fogo), a ativação imediata do sistema simpático e das vias descendentes inibitórias (substância cinzenta periaquedutal, opioides endógenos, serotonina e noradrenalina) promove analgesia induzida pelo estresse, suprimindo transitoriamente a dor para viabilizar a reação de luta ou fuga.",
    "perolaClinica": "A ausência inicial de dor após trauma grave decorre da modulação descendente inibitória (analgesia induzida pelo estresse), resposta evolutiva ligada ao comportamento de luta ou fuga.",
    "referencias": [
      "ENARE 2021-2022 (Gabarito Oficial Definitivo)",
      "Miller RD — Miller's Anesthesia: Pain Pathways and Mechanisms",
      "SBED — Tratado de Dor: Fisiopatologia da Nocicepção"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 8,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A temperatura elevada do projétil leva à inativação dos nociceptores de pele e estruturas mais profundas.",
        "explanation": "Incorreta: O calor ou energia cinética do projétil causa dano tecidual e liberação de mediadores inflamatórios que sensibilizam e ativam (não inativam) os nociceptores adjacentes.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "A dor experimentada pelo paciente pode ser caracterizada como visceral verdadeira.",
        "explanation": "Incorreta: Ferimento na coxa acomete pele, subcutâneo, fáscia e musculatura esquelética, gerando dor somática bem localizada, e não dor visceral verdadeira (difusa e oriunda de vísceras internas).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "A retirada do projétil é essencial para uma adequada analgesia.",
        "explanation": "Incorreta: A analgesia multimodal farmacológica é eficaz independentemente da remoção imediata do projétil, cuja extração inclusive frequentemente é dispensada na ausência de indicação específica.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Dentro do componente sensitivodiscriminativo, a modulação tem papel importante nesse caso e tem função evolutiva de proporcionar um comportamento de luta e/ou fuga.",
        "explanation": "Correta: A modulação neural (especialmente pelas vias descendentes inibitórias mediadas por opioides endógenos e monoaminas) atenua transitoriamente a percepção álgica após o trauma para permitir a resposta evolutiva de luta ou fuga.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "A ausência de dor nos primeiros segundos após o acidente pode estar relacionada com o histórico do paciente (por exemplo: ex- militar).",
        "explanation": "Incorreta: A analgesia transitória pós-trauma imediato é um mecanismo neurofisiológico universal da resposta aguda ao estresse, não dependendo de treinamento militar prévio.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Neurofisiologia da dor aguda: transdução, transmissão, modulação descendente e dor somática vs. visceral.",
      "raciocinioChave": "Explicar a janela assintomática imediata após trauma por PAF pela modulação descendente inibitória (luta ou fuga) e descartar erro anatômico (dor visceral na coxa), térmico (inativação de nociceptores) e terapêutico (exigência de extração do projétil).",
      "armadilhaBanca": "O distrator E tenta vincular um fenômeno neurobiológico universal (analgesia por estresse) ao perfil ocupacional mencionado no enunciado ('ex-militar')."
    },
    "mapaDistratores": {
      "A": "Atribui erroneamente o atraso na dor à inativação térmica dos nociceptores pelo projétil.",
      "B": "Classifica dor de partes moles da coxa como visceral em vez de somática.",
      "C": "Condiciona erroneamente o controle álgico à retirada cirúrgica do projétil.",
      "E": "Reduz um mecanismo neurofisiológico universal (modulação descendente) a um condicionamento militar prévio."
    }
  },
  {
    "id": "q-enare-2021-2022-026",
    "code": "Q-ENARE2122-0026",
    "numeroOriginal": 26,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Medicina Intensiva e Toxicologia",
    "subtema": "Intoxicações Exógenas e Síndromes Toxicológicas",
    "temaSlug": "cm-uti",
    "subtemaSlug": "cm-uti-intoxicacoes-exogenas-e-sindromes-toxicologicas",
    "tags": [
      "intoxicacao-por-opioides",
      "naloxona",
      "heroina",
      "depressao-respiratoria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Uma mulher de 30 anos é levada ao serviço médico de urgência, por familiares, com quadro de rebaixamento do nível de consciência. Ao exame, apresenta-se bradipneica (FR=8irpm) e comatosa (glasgow 9). A mãe informa histórico de uso de heroína. Após estabilização clínica inicial, qual é a conduta mais adequada?",
    "gabaritoOficial": "E",
    "comentarioGeral": "A paciente apresenta a tríade clássica da síndrome toxicológica opioide — depressão do sistema nervoso central (Glasgow 9), depressão respiratória (FR 8 irpm) e histórico de exposição à heroína (geralmente acompanhada de miose puntiforme). Após estabilização inicial de via aérea e oxigenação, o antídoto específico é a naloxona endovenosa, antagonista competitivo dos receptores opioides mu, com rápida reversão da hipoventilação.",
    "perolaClinica": "Na intoxicação aguda por opioides com depressão respiratória (FR < 12 irpm), após suporte ventilatório inicial, administra-se naloxona EV titulada para restabelecer o drive respiratório.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "AHA — Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care: Opioid-Associated Emergency (2020)",
      "Goldfrank's Toxicologic Emergencies (11ª ed.) — Opioids"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 8,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Hipotermia terapêutica.",
        "explanation": "Incorreta: A hipotermia terapêutica (controle direcionado de temperatura) é reservada a pacientes comatosos após retorno da circulação espontânea em parada cardiorrespiratória, não tendo papel na reversão da intoxicação opioide.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Lavagem gástrica com carvão ativado.",
        "explanation": "Incorreta: A heroína é habitualmente administrada por via endovenosa ou inalatória, tornando a descontaminação gastrintestinal ineficaz; ademais, lavagem gástrica e carvão ativado sem proteção de via aérea em paciente com Glasgow 9 elevam o risco de broncoaspiração.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Administração de flumazenil endovenoso.",
        "explanation": "Incorreta: O flumazenil é antagonista específico de benzodiazepínicos (receptores GABA-A), não revertendo opioides e podendo precipitar crises convulsivas refratárias em usuários crônicos ou coingestões.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Administração de bicarbonato endovenoso.",
        "explanation": "Incorreta: O bicarbonato de sódio endovenoso é indicado na cardiotoxicidade por antidepressivos tricíclicos (alargamento de QRS) ou na alcalinização urinária por salicilatos/fenobarbital, sem efeito na síndrome opioide.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Administração de naloxona endovenosa.",
        "explanation": "Correta: A naloxona endovenosa é o antagonista opioide específico que reverte rapidamente a depressão respiratória e o rebaixamento do nível de consciência induzidos pela heroína.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Reconhecimento da toxíndrome opioide e escolha do antídoto específico (naloxona).",
      "raciocinioChave": "Associar bradipneia (FR 8 irpm) + rebaixamento do nível de consciência + uso de heroína à intoxicação por opioides e indicar naloxona EV.",
      "armadilhaBanca": "Confundir antídotos de síndromes hipnótico-sedativas (flumazenil para benzodiazepínicos vs. naloxona para opioides) ou indicar descontaminação digestiva em droga parenteral."
    },
    "mapaDistratores": {
      "A": "Confunde manejo pós-PCR com tratamento específico de intoxicação exógena aguda.",
      "B": "Indica descontaminação gastrintestinal inútil para heroína e arriscada em paciente com rebaixamento de consciência sem via aérea definitiva.",
      "C": "Troca o antagonista opioide (naloxona) pelo antagonista benzodiazepínico (flumazenil).",
      "D": "Aplica conduta típica de intoxicação por antidepressivos tricíclicos ou salicilatos."
    }
  },
  {
    "id": "q-enare-2021-2022-027",
    "code": "Q-ENARE2122-0027",
    "numeroOriginal": 27,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Medicina Intensiva e Toxicologia",
    "subtema": "Cuidados Paliativos",
    "temaSlug": "cm-uti",
    "subtemaSlug": "cm-uti-cuidados-paliativos",
    "tags": [
      "cuidados-paliativos",
      "comunicacao-de-mas-noticias",
      "protocolo-spikes",
      "escuta-terapeutica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um homem de 88 anos está internado com quadro de dor e distensão abdominal de início há uma semana. Após investigação clínica e exames complementares, o diagnóstico de neoplasia maligna de reto é estabelecido, além da presença de metástases em fígado, pulmão e cérebro. Sobre a comunicação de más notícias, é correto afirmar que",
    "gabaritoOficial": "B",
    "comentarioGeral": "A comunicação de más notícias em pacientes com doença oncológica avançada exige diálogo franco, empático e acolhedor, apoiado em escuta ativa e comunicação terapêutica (como estruturado no protocolo SPIKES). O objetivo é compreender a percepção e os valores do paciente, fornecer informações honestas de modo gradual e construir de forma compartilhada o plano de cuidados, preservando a autonomia e a dignidade.",
    "perolaClinica": "Na comunicação de más notícias, a escuta ativa e a comunicação terapêutica orientam decisões compartilhadas e nunca devem ser substituídas por respostas prontas, omissão da verdade ou transferência da responsabilidade médica.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "Baile WF et al. — SPIKES: A six-step protocol for delivering bad news (Oncologist, 2000)",
      "Academia Nacional de Cuidados Paliativos (ANCP) — Manual de Cuidados Paliativos",
      "Conselho Federal de Medicina — Código de Ética Médica (Art. 34)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 9,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "o uso de respostas “prontas”, sem antes escutar a mensagem, é importante para uma comunicação eficiente e humanizada, em especial na transmissão de más notícias.",
        "explanation": "Incorreta: Respostas padronizadas ou prontas bloqueiam a escuta ativa, invalidam o sofrimento singular do paciente e prejudicam o vínculo terapêutico.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "a escuta atenta e a comunicação terapêutica são vertentes essenciais na estruturação de um diálogo franco e acolhedor entre o profissional e o paciente, em especial nos momentos de enfrentamento e elaboração dos processos decisórios em cada etapa de seu plano de cuidados.",
        "explanation": "Correta: A escuta atenta e a comunicação terapêutica estruturam uma relação acolhedora e honesta, permitindo que paciente e família participem ativamente das decisões do plano de cuidados.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "a análise da linguagem verbal representa aprox. 93% da comunicação, sendo que a linguagem não verbal representa aprox. 7%.",
        "explanation": "Incorreta: A proporção clássica de Mehrabian atribui cerca de 7% do impacto comunicacional ao componente verbal (palavras) e aproximadamente 93% aos componentes não verbais (38% paralinguagem/entonação e 55% linguagem corporal), exatamente o oposto do afirmado.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "são habilidades de comunicação importantes nesse contexto: escutar bem, mentir se necessário, proporcionar uma falsa alegria, instigar esperança e aliviar a dor.",
        "explanation": "Incorreta: Mentir ou oferecer falsa alegria viola o princípio bioético da autonomia, fere o Código de Ética Médica (art. 34) e destrói a confiança na equipe assistencial.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "a comunicação de más notícias deve ser realizada, preferencialmente, pelo profissional psicólogo ou assistente social.",
        "explanation": "Incorreta: A transmissão do diagnóstico, prognóstico e plano terapêutico é responsabilidade indelegável do médico assistente, podendo contar com apoio interdisciplinar de psicologia e serviço social.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Princípios da comunicação terapêutica e de más notícias em cuidados paliativos oncológicos.",
      "raciocinioChave": "Valorizar escuta ativa, veracidade empática e decisão compartilhada, rejeitando inversões conceituais (verbal vs. não verbal) e condutas antiéticas.",
      "armadilhaBanca": "Inverter os percentuais de comunicação verbal e não verbal na alternativa C ou confundir atuação multiprofissional com terceirização da notícia médica na alternativa E."
    },
    "mapaDistratores": {
      "A": "Propõe uso de respostas prontas antes da escuta, prática antiterapêutica na comunicação clínica.",
      "C": "Inverte os percentuais clássicos entre comunicação verbal (~7%) e não verbal (~93%).",
      "D": "Admite mentira terapêutica e falsa esperança, contrárias à ética médica e às diretrizes paliativas.",
      "E": "Transfere a responsabilidade primária da comunicação médica diagnóstica/prognóstica ao psicólogo ou assistente social."
    }
  },
  {
    "id": "q-enare-2021-2022-028",
    "code": "Q-ENARE2122-0028",
    "numeroOriginal": 28,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Hematologia",
    "subtema": "Distúrbios da Coagulação e Anticoagulação",
    "temaSlug": "cm-hemato",
    "subtemaSlug": "cm-hemato-disturbios-da-coagulacao-e-anticoagulacao",
    "tags": [
      "anticoagulantes-orais-diretos",
      "dabigatrana",
      "fator-xa",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "Sobre os Anticoagulantes Orais Diretos (DOAC), assinale a opção que NÃO age através do fator Xa.",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2021/2022. O enunciado solicitava qual opção entre os Anticoagulantes Orais Diretos (DOACs) não age através do fator Xa. Embora a dabigatrana (A) seja o único DOAC inibidor direto da trombina (fator IIa), a alternativa E listava a enoxaparina — uma heparina de baixo peso molecular de uso parenteral (não classificada como DOAC) que atua indiretamente via antitrombina sobre os fatores Xa e IIa — gerando ambiguidade quanto à dupla possibilidade de resposta e motivando a anulação.",
    "perolaClinica": "Entre os DOACs, a dabigatrana inibe diretamente a trombina (fator IIa), enquanto rivaroxabana, apixabana e edoxabana são inibidores diretos do fator Xa; a enoxaparina é uma HBPM parenteral.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo — Questão Anulada)",
      "SBC — Diretrizes Brasileiras de Antiagregantes Plaquetários e Anticoagulantes em Cardiologia",
      "Goodman & Gilman — As Bases Farmacológicas da Terapêutica (13ª ed.)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 9,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "Dabigatrana.",
        "explanation": "Questão anulada pela banca: a dabigatrana é um anticoagulante oral direto (DOAC) que atua por inibição direta e reversível da trombina (fator IIa), e não do fator Xa.",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "Apixabana.",
        "explanation": "A apixabana é um anticoagulante oral direto (DOAC) inibidor direto e seletivo do fator Xa.",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "Edoxabana.",
        "explanation": "A edoxabana é um anticoagulante oral direto (DOAC) inibidor direto e seletivo do fator Xa.",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "Rivaroxabana.",
        "explanation": "A rivaroxabana é um anticoagulante oral direto (DOAC) inibidor direto e seletivo do fator Xa.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "Enoxaparina.",
        "explanation": "Questão anulada pela banca: a enoxaparina não é um DOAC (é uma heparina de baixo peso molecular parenteral) e exerce ação indireta dependente de antitrombina predominantemente sobre o fator Xa e, em menor grau, sobre o fator IIa.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2021-2022-029",
    "code": "Q-ENARE2122-0029",
    "numeroOriginal": 29,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Reumatologia",
    "subtema": "Esclerose Sistêmica e Miopatias Inflamatórias",
    "temaSlug": "cm-reumato",
    "subtemaSlug": "cm-reumato-esclerose-sistemica-e-miopatias-inflamatorias",
    "tags": [
      "dermatomiosite",
      "papulas-de-gottron",
      "miopatia-inflamatoria",
      "heliotropo"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Uma mulher de 40 anos, branca, refere que, há 3 meses, apareceram manchas avermelhadas nas pálpebras e no dorso das mãos que apresentavam melhora discreta com o uso tópico de corticoide. Nos últimos 20 dias, começou a apresentar dificuldade de elevar os braços para pentear os cabelos e escovar os dentes. Também notou que não conseguia subir os dois lances de escada de sua casa e passou a precisar de ajuda para levantar da cama e de cadeiras. Qual achado de exame físico pode definir o diagnóstico?",
    "gabaritoOficial": "C",
    "comentarioGeral": "A combinação de rash eritemato-violáceo periorbitário (heliótropo) e lesões cutâneas no dorso das mãos evoluindo com fraqueza muscular proximal simétrica (dificuldade para pentear cabelos, subir escadas e levantar-se de cadeiras) é altamente característica de dermatomiosite. Entre os achados cutâneos clássicos e definidores dessa miopatia inflamatória idiopática destacam-se as pápulas de Gottron — pápulas eritemato-violáceas sobre as faces extensoras das articulações metacarpofalangeanas e interfalangeanas.",
    "perolaClinica": "Fraqueza muscular proximal simétrica associada a heliótropo e pápulas de Gottron fecha o diagnóstico clínico clássico de dermatomiosite.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "EULAR/ACR — Classification Criteria for Adult and Juvenile Idiopathic Inflammatory Myopathies (2017)",
      "Sociedade Brasileira de Reumatologia (SBR) — Miopatias Inflamatórias"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 9,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Eritrodermia.",
        "explanation": "Incorreta: Eritrodermia (eritema e descamação em >90% da superfície corporal) é achado inespecífico de psoríase eritrodérmica, farmacodermias ou linfoma cutâneo, não definindo dermatomiosite.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Prurido generalizado.",
        "explanation": "Incorreta: Embora possa ocorrer prurido cutâneo nas lesões fotossensíveis, o prurido generalizado é um sintoma inespecífico e não define o diagnóstico de dermatomiosite.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Pápulas de Gottron.",
        "explanation": "Correta: As pápulas de Gottron (pápulas ou placas eritemato-violáceas sobre superfícies extensoras de metacarpofalangeanas e interfalangeanas) são achado cutâneo patognomônico/definidor da dermatomiosite.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Nódulos de Bouchard.",
        "explanation": "Incorreta: Os nódulos de Bouchard são alargamentos ósseos das articulações interfalangeanas proximais típicos da osteoartrite de mãos.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Nódulos de Heberden.",
        "explanation": "Incorreta: Os nódulos de Heberden correspondem a osteófitos das articulações interfalangeanas distais na osteoartrite de mãos.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico clínico e achados cutâneos patognomônicos da dermatomiosite.",
      "raciocinioChave": "Integrar heliótropo (manchas palpebrais) + lesões no dorso das mãos + fraqueza proximal de cinturas escapular e pélvica -> dermatomiosite -> pápulas de Gottron.",
      "armadilhaBanca": "Confundir achados reumatológicos clássicos de mãos (nódulos de Heberden e Bouchard da osteoartrite) com as pápulas de Gottron da dermatomiosite."
    },
    "mapaDistratores": {
      "A": "Sinal dermatológico extenso e inespecífico de diversas dermatoses graves, sem especificidade para miopatia inflamatória.",
      "B": "Sintoma subjetivo inespecífico incapaz de firmar o diagnóstico sindrômico.",
      "D": "Achado articular degenerativo das interfalangeanas proximais característico de osteoartrite.",
      "E": "Achado articular degenerativo das interfalangeanas distais típico de osteoartrite."
    }
  },
  {
    "id": "q-enare-2021-2022-030",
    "code": "Q-ENARE2122-0030",
    "numeroOriginal": 30,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Pneumologia",
    "subtema": "Asma no Adulto",
    "temaSlug": "cm-pneumo",
    "subtemaSlug": "cm-pneumo-asma-no-adulto",
    "tags": [
      "asma",
      "corticoide-inalatorio",
      "gina",
      "controle-da-asma"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre a asma, é correto afirmar que",
    "gabaritoOficial": "E",
    "comentarioGeral": "Conforme as recomendações da Global Initiative for Asthma (GINA) e da Sociedade Brasileira de Pneumologia e Tisiologia (SBPT), a asma é uma doença heterogênea marcada por inflamação crônica das vias aéreas (não restrita a mecanismos alérgicos). Por esse motivo, o tratamento de manutenção baseia-se no uso regular de corticoide inalatório (CI), que reduz a inflamação brônquica, melhora os sintomas e diminui exacerbações graves e mortalidade.",
    "perolaClinica": "O corticoide inalatório é a pedra angular do tratamento de controle da asma, e a principal causa de falha no controle são má adesão e técnica inalatória inadequada.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "GINA — Global Strategy for Asthma Management and Prevention (2021/2024)",
      "Sociedade Brasileira de Pneumologia e Tisiologia (SBPT) — Recomendações para o Manejo da Asma"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 9,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "o uso de anti-inflamatórios não hormonais está indicado nos casos refratários.",
        "explanation": "Incorreta: Os AINEs não têm indicação no tratamento da asma e podem desencadear broncoespasmo grave em pacientes com doença respiratória exacerbada por aspirina (DREA).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "o tabagismo (ativo ou passivo) é a principal causa de falta de controle da asma.",
        "explanation": "Incorreta: Embora o tabagismo piore o controle e reduza a resposta aos corticoides, a principal causa de falta de controle da asma na prática clínica é a má adesão terapêutica aliada à técnica inalatória incorreta.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "a escolha do dispositivo inalatório tem pouca importância no manejo adequado da asma.",
        "explanation": "Incorreta: A seleção do dispositivo inalatório adequado ao perfil do paciente e a checagem sistemática da técnica de uso são determinantes para a deposição pulmonar efetiva do fármaco.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "a asma é uma doença heterogênea, caracterizada por inflamação crônica das vias aéreas de causa alérgica.",
        "explanation": "Incorreta: A asma caracteriza-se por inflamação crônica das vias aéreas, porém não tem obrigatoriamente causa alérgica — existem fenótipos não alérgicos (asma intrínseca, ocupacional, induzida por exercício ou associada à obesidade).",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "a base do tratamento medicamentoso é constituída pelo uso de corticoide inalatório.",
        "explanation": "Correta: O corticoide inalatório constitui a base do tratamento farmacológico controlador da asma em todos os degraus segundo a GINA.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Fisiopatologia heterogênea e pilar terapêutico controlador da asma (GINA).",
      "raciocinioChave": "Reconhecer o corticoide inalatório como base medicamentosa da asma e identificar os erros nas demais opções (AINE contraindicado, técnica inalatória essencial, fenótipos não alérgicos).",
      "armadilhaBanca": "A alternativa D reproduz quase literalmente a definição da GINA ('doença heterogênea, caracterizada por inflamação crônica das vias aéreas'), inserindo ao final a restrição falsa 'de causa alérgica'."
    },
    "mapaDistratores": {
      "A": "Atribui papel terapêutico a AINEs que, na realidade, podem precipitar broncoespasmo em asmáticos sensíveis.",
      "B": "Superestima o tabagismo acima da má adesão e dos erros de técnica inalatória como principal causa de descontrole.",
      "C": "Minimiza a importância crítica da escolha e do treinamento do dispositivo inalatório.",
      "D": "Restringe erroneamente a asma exclusivamente à etiologia alérgica, ignorando os fenótipos não atópicos."
    }
  },
  {
    "id": "q-enare-2021-2022-031",
    "code": "Q-ENARE2122-0031",
    "numeroOriginal": 31,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Psiquiatria",
    "subtema": "Transtornos por Uso de Substâncias e Abstinência",
    "temaSlug": "cm-psiq",
    "subtemaSlug": "cm-psiq-transtornos-por-uso-de-substancias-e-abstinencia",
    "tags": [
      "abstinencia-alcoolica",
      "delirium-tremens",
      "diazepam",
      "benzodiazepinico"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um homem de 62 anos está internado há 2 dias devido à fratura de pé D. Possui histórico de consumo de bebida alcoólica em grande quantidade, principalmente destilados. Apresenta agitação importante, tremores, febre baixa e taquicardia, além de delírios audiovisuais. Em relação ao tratamento medicamentoso da abstinência alcoólica, assinale a melhor alternativa nesse caso.",
    "gabaritoOficial": "A",
    "comentarioGeral": "O paciente desenvolveu, 48 horas após interrupção abrupta de álcool durante internação hospitalar, agitação intensa, tremores, febre baixa, taquicardia e alucinações audiovisuais — quadro clássico de delirium tremens (abstinência alcoólica grave). Os benzodiazepínicos de meia-vida longa por via endovenosa (como diazepam 10 mg EV titulado conforme resposta) são o tratamento de primeira escolha, pois restauram a atividade GABAérgica, controlam a hiperatividade autonômica e previnem crises convulsivas, devendo sempre ser associados à reposição de tiamina.",
    "perolaClinica": "No delirium tremens, benzodiazepínicos EV de ação prolongada (diazepam) são a primeira linha; antipsicóticos isolados aumentam o risco de convulsões e não corrigem a fisiopatologia da abstinência.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "ASAM — Clinical Practice Guideline on Alcohol Withdrawal Management (2020)",
      "Ministério da Saúde / ABP — Diretrizes para Manejo da Síndrome de Abstinência Alcoólica"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 9,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Diazepam 10mg endovenoso (EV).",
        "explanation": "Correta: O diazepam endovenoso (10 mg EV com titulação guiada por sintomas) oferece início rápido, meia-vida longa e metabólitos ativos que estabilizam a abstinência alcoólica grave e reduzem o risco de convulsões.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "Midazolam 10mg intramuscular (IM).",
        "explanation": "Incorreta: O midazolam tem meia-vida muito curta e absorção/efeito fugaz quando usado em bolus IM isolado, levando a flutuações intensas da abstinência e menor controle sustentado.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Haloperidol 5mg EV.",
        "explanation": "Incorreta: O haloperidol não deve ser usado como monoterapia nem por via endovenosa de rotina aqui, pois reduz o limiar convulsivo, pode prolongar o intervalo QTc e não trata a hiperexcitabilidade autonômica da abstinência.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Haloperidol 5mg IM.",
        "explanation": "Incorreta: O haloperidol IM só é considerado adjuvante pontual em agitação refratária após benzodiazepinização adequada, jamais como tratamento principal isolado.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Clorpromazina 25mg IM.",
        "explanation": "Incorreta: A clorpromazina (fenotiazínico) reduz ainda mais o limiar convulsivo e provoca hipotensão importante, sendo contraindicada na síndrome de abstinência alcoólica.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Tratamento farmacológico de primeira linha do delirium tremens (síndrome de abstinência alcoólica grave).",
      "raciocinioChave": "Reconhecer os sinais autonômicos e alucinatórios 48h após internação em etilista pesado -> delirium tremens -> benzodiazepínico EV de ação longa (diazepam 10 mg EV).",
      "armadilhaBanca": "Escolher antipsicóticos (haloperidol ou clorpromazina) por causa dos 'delírios audiovisuais' e agitação, esquecendo que eles baixam o limiar convulsivo na abstinência alcoólica."
    },
    "mapaDistratores": {
      "B": "Emprega benzodiazepínico de ação ultracurta por via IM, inadequado para controle estável da abstinência grave.",
      "C": "Usa antipsicótico endovenoso para controlar alucinações sem tratar a abstinência GABAérgica, elevando risco de convulsões e arritmias.",
      "D": "Indica haloperidol IM como terapia principal em vez de benzodiazepínico.",
      "E": "Propõe fenotiazínico de baixa potência associado a alto risco de convulsão e instabilidade hemodinâmica."
    }
  },
  {
    "id": "q-enare-2021-2022-032",
    "code": "Q-ENARE2122-0032",
    "numeroOriginal": 32,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Cardiologia",
    "subtema": "Insuficiência Cardíaca",
    "temaSlug": "cm-cardio",
    "subtemaSlug": "cm-cardio-insuficiencia-cardiaca",
    "tags": [
      "insuficiencia-cardiaca",
      "perfil-hemodinamico",
      "quente-e-umido",
      "congestao"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Uma mulher de 75 anos procura atendimento médico com queixa de falta de ar aos mínimos esforços. Possui histórico de insuficiência cardíaca com fração de ejeção reduzida. Ao exame, apresenta estertores crepitantes em bases pulmonares, pressão arterial (PA): 160x100mmHg, perfusão distal adequada e edema de membros inferiores. Diante do exposto, assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "Na classificação clínico-hemodinâmica de Stevenson para insuficiência cardíaca descompensada, avaliam-se dois eixos: congestão ('úmido' vs. 'seco') e perfusão periférica ('quente' vs. 'frio'). A paciente exibe sinais claros de congestão pulmonar e sistêmica (dispneia aos mínimos esforços, estertores crepitantes bibasais e edema de membros inferiores -> 'úmida') com perfusão distal preservada e pressão arterial elevada (160x100 mmHg -> 'quente'), configurando o perfil B ('quente e úmido'), cujo manejo envolve diurético de alça e vasodilatadores.",
    "perolaClinica": "Na IC descompensada, sinais de congestão (estertores, edema) com perfusão periférica adequada definem o perfil B (quente e úmido), tratado com diuréticos e vasodilatadores sem necessidade de inotrópicos.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Cardiologia (SBC) — Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda (2018/2021)",
      "ESC — Guidelines for the Diagnosis and Treatment of Acute and Chronic Heart Failure"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 10,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "O uso de dobutamina diminui o risco de morte.",
        "explanation": "Incorreta: Inotrópicos como a dobutamina são reservados a pacientes com baixo débito ('frios') e não reduzem mortalidade (podendo inclusive aumentar arritmias e mortalidade quando usados sem indicação).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Apresenta perfil hemodinâmico quente e úmido.",
        "explanation": "Correta: A presença de congestão pulmonar e periférica associada à boa perfusão distal caracteriza o perfil hemodinâmico B (quente e úmido).",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "Expansão volêmica com cristaloides está indicada nesse caso.",
        "explanation": "Incorreta: A paciente está hipervolêmica/congesta; expansão com cristaloides agravaria o edema pulmonar.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "O uso de milrinone está indicado e impacta na sobrevida da paciente.",
        "explanation": "Incorreta: O milrinone (inibidor da fosfodiesterase-3) é indicado em choque cardiogênico/baixo débito selecionado e não melhora sobrevida, além de ser contraindicado em paciente hipertensa e bem perfundida.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "O uso de garrotes em membros, para diminuir a pós-carga, está indicado.",
        "explanation": "Incorreta: O garroteamento de membros ('sangria branca') é uma técnica obsoleta e sem respaldo nas diretrizes atuais de insuficiência cardíaca aguda.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Estratificação clínico-hemodinâmica de Stevenson na insuficiência cardíaca aguda descompensada.",
      "raciocinioChave": "Identificar congestão (estertores + edema MMII = úmido) + boa perfusão (perfusão distal adequada + PA 160x100 = quente) -> perfil quente e úmido.",
      "armadilhaBanca": "Associar automaticamente ICFER descompensada ao uso de inotrópicos positivos (dobutamina/milrinone), que são deletérios quando não há hipoperfusão."
    },
    "mapaDistratores": {
      "A": "Atribui falsamente benefício de redução de mortalidade à dobutamina em paciente bem perfundida.",
      "C": "Propõe hidratação venosa em quadro francamente congesto.",
      "D": "Indica inodilatador sem evidência de baixo débito e com falso impacto positivo em sobrevida.",
      "E": "Cita medida histórica obsoleta (garroteamento de membros) abandonada na cardiologia moderna."
    }
  },
  {
    "id": "q-enare-2021-2022-033",
    "code": "Q-ENARE2122-0033",
    "numeroOriginal": 33,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Hematologia",
    "subtema": "Hemoterapia e Reações Transfusionais",
    "temaSlug": "cm-hemato",
    "subtemaSlug": "cm-hemato-hemoterapia-e-reacoes-transfusionais",
    "tags": [
      "trali",
      "reacao-transfusional",
      "edema-pulmonar-nao-cardiogenico",
      "hemoterapia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre a injúria pulmonar aguda relacionada à transfusão (TRALI), é correto afirmar que",
    "gabaritoOficial": "D",
    "comentarioGeral": "A lesão pulmonar aguda relacionada à transfusão (TRALI) é um edema pulmonar não cardiogênico mediado por anticorpos anti-HLA/anti-HNA do doador ou mediadores lipídicos biológicos. Seus critérios diagnósticos incluem hipoxemia aguda (PaO2/FiO2 <= 300 ou SpO2 < 90% em ar ambiente), infiltrados pulmonares bilaterais, ausência de sobrecarga circulatória/hipertensão atrial esquerda e início durante ou em até 6 horas após o término da transfusão. O manejo é de suporte respiratório (ventilação protetora quando necessária), evitando diuréticos.",
    "perolaClinica": "A TRALI surge durante ou em até 6 horas após qualquer hemocomponente plasmático e exige suporte ventilatório protetor (Vt 4–6 mL/kg), sem indicação de diuréticos ou corticoides.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "Vlaar APJ et al. — A consensus redefinition of transfusion-related acute lung injury (Transfusion, 2019)",
      "Ministério da Saúde — Marco Conceitual e Operacional de Hemovigilância: Guia para a Hemovigilância no Brasil"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 10,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "só ocorre nas tranfusões de concentrado de hemáceas.",
        "explanation": "Incorreta: A TRALI pode ocorrer com qualquer hemocomponente que contenha plasma (inclusive plasma fresco congelado e concentrado de plaquetas, que costumam ter maior risco), não se restringindo a concentrado de hemácias.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "o uso de corticoides sistêmicos está indicado.",
        "explanation": "Incorreta: Não há evidência de benefício com corticoides sistêmicos no tratamento da TRALI, cujo manejo é essencialmente de suporte clínico e ventilatório.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "nos casos em que a ventilação mecânica seja necessária, volume corrente >8mL/Kg e pressão média de via aérea acima de 30cm de H20 estão indicados.",
        "explanation": "Incorreta: Quando há necessidade de ventilação mecânica (quadro semelhante à SDRA), indica-se estratégia protetora com volume corrente baixo (4–6 mL/kg de peso predito, e não >8 mL/kg) e pressão de platô <= 30 cmH2O.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "o início dos sintomas em até 06 (seis) horas da transfusão é um dos critérios diagnósticos.",
        "explanation": "Correta: O início agudo dos sintomas durante a transfusão ou em até 6 horas após seu término é critério diagnóstico clássico da TRALI.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "o uso de diurético de alça está indicado.",
        "explanation": "Incorreta: Os diuréticos de alça são indicados na sobrecarga circulatória associada à transfusão (TACO), sendo ineficazes e potencialmente deletérios (agravam hipotensão) na TRALI.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Critérios diagnósticos, fisiopatologia e manejo de suporte da TRALI vs. TACO.",
      "raciocinioChave": "Lembrar da janela temporal de até 6 horas pós-transfusão e diferenciar TRALI (não cardiogênica, qualquer hemocomponente, sem diurético/corticoide, Vt protetor) de TACO.",
      "armadilhaBanca": "Confundir TRALI com TACO (marcando uso de diurético de alça na E) ou inverter os parâmetros de ventilação mecânica protetora na C."
    },
    "mapaDistratores": {
      "A": "Restringe erroneamente a TRALI ao concentrado de hemácias, ignorando plaquetas e plasma.",
      "B": "Indica corticoterapia sistêmica sem respaldo de eficácia na TRALI.",
      "C": "Propõe volume corrente lesivo (>8 mL/kg) em oposição à ventilação protetora da SDRA.",
      "E": "Confunde a conduta da TACO (diurético de alça) com a da TRALI."
    }
  },
  {
    "id": "q-enare-2021-2022-034",
    "code": "Q-ENARE2122-0034",
    "numeroOriginal": 34,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Reumatologia",
    "subtema": "Vasculites Sistêmicas",
    "temaSlug": "cm-reumato",
    "subtemaSlug": "cm-reumato-vasculites-sistemicas",
    "tags": [
      "arterite-de-celulas-gigantes",
      "arterite-temporal",
      "vasculite-de-grandes-vasos",
      "corticoterapia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em relação à arterite temporal (ou arterite de células gigantes), é correto afirmar que",
    "gabaritoOficial": "C",
    "comentarioGeral": "A arterite de células gigantes (arterite temporal) é a vasculite sistêmica de grandes vasos mais frequente em adultos, acometendo praticamente de forma exclusiva indivíduos com 50 anos ou mais (pico entre 70 e 80 anos, com maior incidência em descendentes de europeus do norte). Diante da suspeita clínica — especialmente com risco ou presença de sintomas visuais (amaurose fugaz, diplopia) — deve-se iniciar imediatamente glicocorticoide em alta dose antes mesmo da biópsia de artéria temporal para prevenir perda visual irreversível.",
    "perolaClinica": "A arterite de células gigantes praticamente nunca ocorre antes dos 50 anos, e a corticoterapia imediata em alta dose previne a cegueira definitiva — não devendo ser retardada nem suspensa por biópsia negativa ou inconclusiva.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "ACR/EULAR — Classification Criteria for Giant Cell Arteritis (2022)",
      "EULAR — Recommendations for the Management of Large Vessel Vasculitis"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 10,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "o uso de anti-inflamatórios não esteroidais (AINE) está indicado.",
        "explanation": "Incorreta: AINEs não controlam a vasculite granulomatosa nem previnem complicações isquêmicas graves como neuropatia óptica isquêmica anterior.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "o uso de glicocorticoides em altas doses pode aumentar o risco de perda visual permanente.",
        "explanation": "Incorreta: Pelo contrário, os glicocorticoides em altas doses (prednisona 40–60 mg/dia ou pulsoterapia com metilprednisolona se houver comprometimento visual) são essenciais para PREVENIR a perda visual permanente.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "quase nunca ocorre antes dos 50 anos de idade.",
        "explanation": "Correta: A idade >= 50 anos é critério clássico da arterite temporal, sendo raríssima a ocorrência abaixo dessa faixa etária.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "é mais comum na população afrodescendente.",
        "explanation": "Incorreta: A doença é marcadamente mais prevalente em mulheres brancas de ascendência europeia setentrional/escandinava, e menos comum em afrodescendentes.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "o tratamento é diferente nos casos em que a biópsia é inconclusiva.",
        "explanation": "Incorreta: Devido ao padrão segmentar das lesões ('skip lesions'), a biópsia pode resultar inconclusiva ou negativa em casos verdadeiros; quando a suspeita clínica é alta, mantém-se o mesmo tratamento corticoterápico.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Epidemiologia etária e princípios terapêuticos da arterite de células gigantes (arterite temporal).",
      "raciocinioChave": "Reconhecer a idade >= 50 anos como marca epidemiológica obrigatória da arterite temporal e descartar erros sobre prevenção de cegueira, AINEs e biópsia negativa.",
      "armadilhaBanca": "Inverter o efeito do corticoide na alternativa B ou induzir dúvida sobre alteração terapêutica quando a biópsia é inconclusiva na alternativa E."
    },
    "mapaDistratores": {
      "A": "Propõe anti-inflamatórios não esteroidais ineficazes em vasculite de grandes vasos.",
      "B": "Inverte o papel protetor dos glicocorticoides em alta dose sobre a visão.",
      "D": "Atribui maior prevalência à população afrodescendente em vez de caucasianos idosos.",
      "E": "Desconsidera as lesões segmentares ('skip lesions') que mantêm a conduta apesar de biópsia inconclusiva."
    }
  },
  {
    "id": "q-enare-2021-2022-035",
    "code": "Q-ENARE2122-0035",
    "numeroOriginal": 35,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Reumatologia",
    "subtema": "Artrite Reumatoide",
    "temaSlug": "cm-reumato",
    "subtemaSlug": "cm-reumato-artrite-reumatoide",
    "tags": [
      "artrite-reumatoide",
      "fator-reumatoide",
      "metotrexato",
      "dmard"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre a artrite reumatoide, é correto afirmar que",
    "gabaritoOficial": "A",
    "comentarioGeral": "Na artrite reumatoide (AR), cerca de 70% a 80% dos pacientes apresentam positividade para o Fator Reumatoide (FR) ao longo da evolução da doença (embora possa ser negativo na fase inicial ou na forma soronegativa). Trata-se de uma doença sistêmica autoimune com potencial acometimento extra-articular (nódulos reumatoides, doença pulmonar intersticial, serosite, vasculite), que poupa tipicamente a coluna torácica e lombar (acometendo apenas a coluna cervical, sobretudo C1-C2) e tem como fármaco modificador do curso da doença (DMARD) de primeira escolha o metotrexato.",
    "perolaClinica": "O Fator Reumatoide é positivo em 70–80% dos casos de AR; o metotrexato é a droga modificadora de primeira escolha, e o acometimento axial restringe-se à coluna cervical (C1-C2).",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Reumatologia (SBR) — Diretrizes para o Tratamento da Artrite Reumatoide",
      "ACR/EULAR — Rheumatoid Arthritis Classification and Management Guidelines"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 10,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "70 a 80% dos pacientes apresentam Fator Reumatoide (FR) positivo em algum momento da vida.",
        "explanation": "Correta: Aproximadamente 70% a 80% dos pacientes com artrite reumatoide apresentam Fator Reumatoide positivo em algum momento do curso clínico.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "corticoide oral, como prednisona, é uma das drogas de primeira escolha.",
        "explanation": "Incorreta: Os glicocorticoides são utilizados como terapia-ponte em baixa dose e curto prazo para alívio sintomático, mas não constituem o DMARD modificador de doença de primeira escolha — papel exercido pelo metotrexato.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "envolve exclusivamente estruturas articulares e periarticulares.",
        "explanation": "Incorreta: A AR é uma doença inflamatória sistêmica que frequentemente cursa com manifestações extra-articulares (nódulos subcutâneos, pneumopatia intersticial, esclerite, pericardite e síndrome de Felty).",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "o acometimento da coluna lombar é comum.",
        "explanation": "Incorreta: A artrite reumatoide poupa caracteristicamente a coluna torácica e lombar, podendo acometer a coluna cervical (especialmente subluxação atlantoaxial C1-C2).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "a presença de Velocidade de Hemossedimentação Aumentada (VHS) tem valor preditivo positivo alto para o diagnóstico.",
        "explanation": "Incorreta: A VHS é um marcador inflamatório sensível, porém inespecífico (presente em infecções, neoplasias e outras colagenoses), possuindo baixo valor preditivo positivo isolado para o diagnóstico de AR.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Sorologia (Fator Reumatoide), espectro sistêmico e terapêutica de primeira linha da artrite reumatoide.",
      "raciocinioChave": "Confirmar a sensibilidade do FR (70–80%), diferenciando corticoide (terapia-ponte) de metotrexato (DMARD de 1ª linha) e lembrando que a AR poupa coluna lombar.",
      "armadilhaBanca": "Assinalar a alternativa B por saber que corticoide oral é muito prescrito no início do tratamento da AR, confundindo terapia-ponte com droga modificadora de primeira escolha."
    },
    "mapaDistratores": {
      "B": "Confunde o papel de ponte sintomática dos corticoides com a terapia modificadora de doença de 1ª linha (metotrexato).",
      "C": "Ignora as diversas manifestações extra-articulares clássicas da AR.",
      "D": "Atribui à AR envolvimento de coluna lombar típico das espondiloartrites, em vez de coluna cervical.",
      "E": "Superestima a especificidade diagnóstica de uma prova inflamatória inespecífica como a VHS."
    }
  },
  {
    "id": "q-enare-2021-2022-036",
    "code": "Q-ENARE2122-0036",
    "numeroOriginal": 36,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Cardiologia",
    "subtema": "Parada Cardiorrespiratória e ACLS",
    "temaSlug": "cm-cardio",
    "subtemaSlug": "cm-cardio-parada-cardiorrespiratoria-e-acls",
    "tags": [
      "suporte-basico-de-vida",
      "acls",
      "checar-pulso",
      "parada-cardiorrespiratoria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um homem de aproximadamente 50 anos apresenta um colapso na recepção do pronto-socorro e é levado diretamente para a sala de emergência. Após verificar a responsividade, qual é a conduta mais adequada?",
    "gabaritoOficial": "E",
    "comentarioGeral": "No algoritmo de atendimento de parada cardiorrespiratória intra-hospitalar (BLS/ACLS da American Heart Association), após reconhecer um paciente irresponsivo e acionar ajuda/desfibrilador, o passo imediato é avaliar simultaneamente a respiração e o pulso central (carotídeo) por no máximo 10 segundos. Somente após confirmar ausência de pulso (ou dúvida após 10 segundos) iniciam-se as compressões torácicas de alta qualidade na sequência C-A-B.",
    "perolaClinica": "No atendimento intrahospitalar do adulto irresponsivo, checa-se respiração e pulso carotídeo simultaneamente (em até 10 segundos) imediatamente antes de iniciar as compressões torácicas.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "American Heart Association (AHA) — Guidelines for CPR and Emergency Cardiovascular Care (2020)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 10,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Iniciar compressões torácicas.",
        "explanation": "Incorreta: As compressões torácicas são iniciadas apenas após confirmar ausência de pulso carotídeo e de respiração normal (em avaliação rápida de até 10 segundos), para não comprimir um paciente que tenha apenas síncope com pulso presente.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Aplicar duas ventilações de resgate.",
        "explanation": "Incorreta: A sequência atual da AHA é C-A-B (não A-B-C), e ventilações de resgate sem diagnóstico prévio de PCR ou parada respiratória não são o passo imediato após checar responsividade.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Acesso venoso calibroso e expansão volêmica.",
        "explanation": "Incorreta: Acesso venoso e reposição volêmica não precedem a checagem de pulso e o reconhecimento imediato de uma possível PCR.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Eletrocardiograma de 12 derivações.",
        "explanation": "Incorreta: O ECG de 12 derivações consome tempo valioso em um paciente irresponsivo antes de definir se há parada cardiorrespiratória.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Checar o pulso carotídeo e a respiração.",
        "explanation": "Correta: Após verificar a irresponsividade (e acionar a equipe/carro de emergência), deve-se checar simultaneamente o pulso carotídeo e a respiração em até 10 segundos para confirmar PCR.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Sequência inicial do algoritmo BLS/ACLS na sala de emergência após verificação de responsividade.",
      "raciocinioChave": "Aplicar o fluxo da AHA: responsividade -> pedir ajuda/DEA -> checar respiração e pulso carotídeo (<=10s) -> se ausentes, iniciar RCP (C-A-B).",
      "armadilhaBanca": "Pular direto para compressões torácicas (alternativa A) esquecendo que o profissional de saúde em sala de emergência deve checar pulso e respiração em até 10s antes de comprimir."
    },
    "mapaDistratores": {
      "A": "Antecipa as compressões antes da checagem rápida de pulso exigida aos profissionais de saúde.",
      "B": "Reproduz conduta obsoleta ou de afogamento/parada respiratória isolada antes da confirmação de pulso.",
      "C": "Prioriza acesso vascular antes do diagnóstico de parada cardiorrespiratória.",
      "D": "Atrasa o reconhecimento da PCR ao solicitar ECG completo de 12 derivações."
    }
  },
  {
    "id": "q-enare-2021-2022-037",
    "code": "Q-ENARE2122-0037",
    "numeroOriginal": 37,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Nefrologia",
    "subtema": "Infecção do Trato Urinário no Adulto",
    "temaSlug": "cm-nefro",
    "subtemaSlug": "cm-nefro-infeccao-do-trato-urinario-no-adulto",
    "tags": [
      "pseudomonas-aeruginosa",
      "ertapenem",
      "infeccao-urinaria",
      "espectro-antimicrobiano"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Uma mulher de 50 anos procura atendimento médico com queixa de disúria e polaciúria há um dia. Possui histórico de infecção urinária de repetição, e o último episódio foi causado por pseudomonas aeruginosa (urocultura) há 60 dias. Todas as opções de antimicrobiano a seguir podem ser utilizadas empiricamente, EXCETO",
    "gabaritoOficial": "B",
    "comentarioGeral": "Diante de infecção do trato urinário recorrente com urocultura prévia recente positiva para Pseudomonas aeruginosa, a terapia empírica deve contemplar antimicrobianos com atividade antipseudomonas. Entre os carbapenêmicos, meropenem e imipenem possuem excelente cobertura contra P. aeruginosa, enquanto o ertapenem (carbapenêmico do grupo 1) NÃO apresenta atividade clínica contra Pseudomonas aeruginosa, Acinetobacter spp. nem Enterococcus spp. Ciprofloxacina, ceftazidima e amicacina mantêm ação antipseudomonas.",
    "perolaClinica": "O ertapenem é o único carbapenêmico disponível no Brasil sem atividade contra Pseudomonas aeruginosa e Acinetobacter.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "Mandell, Douglas, and Bennett's Principles and Practice of Infectious Diseases — Carbapenems",
      "IDSA / SBI — Diretrizes para Tratamento de Infecções por Gram-Negativos e ITU"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 11,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Meropenem.",
        "explanation": "Incorreta: O meropenem é carbapenêmico do grupo 2 com potente atividade antipseudomonas, podendo ser empregado empiricamente em casos complicados ou multirresistentes.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Ertapenem.",
        "explanation": "Correta (exceção solicitada no enunciado): O ertapenem não possui atividade contra bacilos Gram-negativos não fermentadores como Pseudomonas aeruginosa, sendo inadequado para essa cobertura empírica.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "Ciprofloxacina.",
        "explanation": "Incorreta: A ciprofloxacina é uma fluoroquinolona com boa penetração urinária e atividade antipseudomonas clássica (quando sensível no perfil local).",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Ceftazidima.",
        "explanation": "Incorreta: A ceftazidima é uma cefalosporina de 3ª geração com espectro específico antipseudomonas.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Amicacina.",
        "explanation": "Incorreta: A amicacina é um aminoglicosídeo de alta concentração urinária e potente ação contra Pseudomonas aeruginosa.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Espectro antipseudomonas dos antimicrobianos na infecção do trato urinário recorrente.",
      "raciocinioChave": "Identificar P. aeruginosa na história recente e selecionar o único antibiótico listado desprovido de cobertura contra não fermentadores (ertapenem).",
      "armadilhaBanca": "Generalizar que todos os carbapenêmicos têm o mesmo espectro amplo e deixar passar a ausência de cobertura do ertapenem para Pseudomonas."
    },
    "mapaDistratores": {
      "A": "Carbapenêmico do grupo 2 com atividade antipseudomonas preservada.",
      "C": "Fluoroquinolona oral/EV tradicionalmente ativa contra Pseudomonas aeruginosa.",
      "D": "Cefalosporina de 3ª geração antipseudomonas (diferentemente da ceftriaxona).",
      "E": "Aminoglicosídeo eficaz contra bacilos Gram-negativos não fermentadores como P. aeruginosa."
    }
  },
  {
    "id": "q-enare-2021-2022-038",
    "code": "Q-ENARE2122-0038",
    "numeroOriginal": 38,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Cardiologia",
    "subtema": "Fibrilação Atrial e Taquiarritmias",
    "temaSlug": "cm-cardio",
    "subtemaSlug": "cm-cardio-fibrilacao-atrial-e-taquiarritmias",
    "tags": [
      "taquiarritmias",
      "qrs-estreito",
      "taquicardia-atrial",
      "eletrocardiograma"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Qual das seguintes taquiarritmias apresenta complexo QRS estreito e regular?",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na classificação eletrocardiográfica das taquiarritmias, dividem-se os ritmos pela duração do complexo QRS (estreito < 120 ms vs. largo >= 120 ms) e pela regularidade dos intervalos R-R. A taquicardia atrial (com condução AV fixa, como 1:1 ou 2:1, sem bloqueio de ramo ou aberrância) gera uma taquicardia de QRS estreito e ritmo regular. Já a fibrilação atrial e o flutter atrial com bloqueio AV variável são irregulares, enquanto Torsades de Pointes e taquicardia por movimento circular antidrômica apresentam QRS largo.",
    "perolaClinica": "Taquicardia de QRS estreito e regular inclui taquicardia sinusal, TRN, TAV ortodrômica, flutter atrial com bloqueio fixo e taquicardia atrial com condução fixa.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "SBC — Diretrizes de Arritmias Cardíacas e Interpretação do Eletrocardiograma",
      "ESC — Guidelines for the Management of Patients with Supraventricular Tachycardia"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 11,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Fibrilação atrial.",
        "explanation": "Incorreta: A fibrilação atrial apresenta complexo QRS estreito (na ausência de aberrância), porém com intervalos R-R irregularmente irregulares.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Torsades de Pointes.",
        "explanation": "Incorreta: A Torsades de Pointes é uma taquicardia ventricular polimórfica de QRS largo e morfologia helicoidal irregular associada a QT longo.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Taquicardia atrial.",
        "explanation": "Correta: A taquicardia atrial (com condução atrioventricular fixa e sem bloqueio de ramo) manifesta-se com complexo QRS estreito e intervalos R-R regulares.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Taquicardia de movimento circular antidrômica.",
        "explanation": "Incorreta: Na taquicardia por reentrada atrioventricular antidrômica, a ativação ventricular desce pela via acessória, gerando complexo QRS largo.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Flutter atrial com bloqueio AV variado.",
        "explanation": "Incorreta: O flutter atrial com bloqueio atrioventricular variado produz intervalos R-R irregulares (embora o QRS seja estreito).",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação eletrocardiográfica das taquiarritmias segundo largura do QRS e regularidade dos intervalos R-R.",
      "raciocinioChave": "Eliminar as arritmias irregulares (FA e flutter com BAV variável) e as de QRS largo (Torsades e TAV antidrômica) para identificar a taquicardia atrial.",
      "armadilhaBanca": "Confundir taquicardia supraventricular antidrômica (QRS largo) com ortodrômica (QRS estreito), ou esquecer que flutter com bloqueio variável é irregular."
    },
    "mapaDistratores": {
      "A": "Taquiarritmia de QRS estreito, mas irregularmente irregular.",
      "B": "Taquicardia ventricular polimórfica de QRS largo e ritmo irregular.",
      "D": "Taquicardia por via acessória com condução anterógrada pela via anômala, produzindo QRS largo.",
      "E": "O termo 'bloqueio AV variado' torna os intervalos R-R irregulares no traçado."
    }
  },
  {
    "id": "q-enare-2021-2022-039",
    "code": "Q-ENARE2122-0039",
    "numeroOriginal": 39,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Infectologia",
    "subtema": "Infecções de Pele e Partes Moles",
    "temaSlug": "cm-infecto",
    "subtemaSlug": "cm-infecto-infeccoes-de-pele-e-partes-moles",
    "tags": [
      "osteomielite",
      "infeccao-ossea",
      "trauma-aberto",
      "diagnostico-por-imagem"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Referente à osteomielite, é correto afirmar que",
    "gabaritoOficial": "A",
    "comentarioGeral": "A osteomielite pode ocorrer por via hematogênica (mais frequente em crianças e idosos) ou por contiguidade/inoculação direta (forma não hematogênica), que predomina em adultos jovens após traumas com solução de continuidade cutânea, fraturas expostas ou cirurgias ortopédicas. Na fase aguda, a radiografia simples apresenta baixa sensibilidade nos primeiros 10 a 14 dias, sendo a ressonância magnética o exame de imagem mais acurado; VHS e PCR costumam elevar-se precocemente, e o tratamento baseia-se em antibioticoterapia prolongada (pela penetração óssea limitada da maioria dos fármacos) associada a desbridamento cirúrgico quando indicado.",
    "perolaClinica": "A osteomielite pós-traumática/por contiguidade predomina em adultos jovens; a radiografia simples leva 10–14 dias para mostrar alterações ósseas, sendo a RM o exame de escolha na fase precoce.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "Mandell, Douglas, and Bennett's Principles and Practice of Infectious Diseases — Osteomyelitis",
      "Harrison's Principles of Internal Medicine (21ª ed.) — Osteomyelitis"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 11,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "a forma não hematogênica é mais comum em adultos jovens, vítimas de trauma com solução de continuidade na pele.",
        "explanation": "Correta: A osteomielite não hematogênica (por inoculação direta ou contiguidade) é típica de adultos jovens após fraturas expostas ou traumas com quebra da barreira cutânea.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "a radiografia simples pode auxiliar no diagnóstico, principalmente na fase inicial da doença.",
        "explanation": "Incorreta: As alterações ósseas na radiografia simples (lesões líticas, reação periosteal) costumam surgir apenas após 10 a 14 dias de evolução, tendo baixa sensibilidade na fase inicial.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "a maioria dos antimicrobianos possui boa distribuição na medula óssea.",
        "explanation": "Incorreta: A maioria dos antimicrobianos apresenta penetração limitada no tecido e medula óssea, motivo pelo qual exigem doses elevadas por via parenteral e tempo prolongado.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "os marcadores inflamatórios mais comuns (velocidade de hemossedimentação e proteína C reativa) geralmente são normais nas primeiras 2 semanas de doença.",
        "explanation": "Incorreta: VHS e PCR elevam-se rapidamente já nos primeiros dias da infecção aguda (em geral dentro das primeiras 24–72 horas), auxiliando no seguimento da resposta terapêutica.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "o uso de anti-inflamatórios não esteroidais (AINE) é considerado tratamento de primeira escolha.",
        "explanation": "Incorreta: O tratamento definitivo da osteomielite consiste em antibioticoterapia direcionada prolongada (idealmente guiada por cultura óssea) e desbridamento cirúrgico de sequestros/tecido necrótico, e não em AINEs.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação patogênica (hematogênica vs. contiguidade), propedêutica inicial e princípios terapêuticos da osteomielite.",
      "raciocinioChave": "Associar adultos jovens com trauma aberto à via não hematogênica e reconhecer a baixa sensibilidade precoce do raio X, a elevação precoce de VHS/PCR e a penetração óssea restrita dos antibióticos.",
      "armadilhaBanca": "Assinalar a alternativa B pensando no raio X como exame inicial útil já nos primeiros dias, quando ele só positiva tardiamente."
    },
    "mapaDistratores": {
      "B": "Atribui sensibilidade precoce à radiografia simples, que falha nas primeiras 2 semanas.",
      "C": "Superestima a biodisponibilidade óssea da maioria dos antimicrobianos.",
      "D": "Afirma erroneamente que marcadores inflamatórios agudos permanecem normais por 2 semanas.",
      "E": "Substitui antibioticoterapia e desbridamento por anti-inflamatórios não esteroidais."
    }
  },
  {
    "id": "q-enare-2021-2022-040",
    "code": "Q-ENARE2122-0040",
    "numeroOriginal": 40,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Cardiologia",
    "subtema": "Insuficiência Cardíaca",
    "temaSlug": "cm-cardio",
    "subtemaSlug": "cm-cardio-insuficiencia-cardiaca",
    "tags": [
      "sacubitril-valsartana",
      "icfer",
      "insuficiencia-cardiaca",
      "arni"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O uso da medicação sacubitril-valsartana está indicado em qual das seguintes doenças?",
    "gabaritoOficial": "D",
    "comentarioGeral": "O sacubitril-valsartana é uma associação de inibidor da neprilisina com bloqueador do receptor de angiotensina II (INRA/ARNI). A partir do estudo PARADIGM-HF, consolidou-se como terapia modificadora de prognóstico — reduzindo mortalidade cardiovascular, morte súbita e hospitalizações — especificamente indicada na insuficiência cardíaca com fração de ejeção reduzida (ICFER, FEVE <= 40%).",
    "perolaClinica": "O sacubitril-valsartana reduz mortalidade e hospitalizações na ICFER sintomática (FEVE <= 40%), devendo respeitar intervalo de 36 horas após suspensão de IECA para evitar angioedema.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "McMurray JJV et al. — Angiotensin-Neprilysin Inhibition versus Enalapril in Heart Failure (PARADIGM-HF, NEJM 2014)",
      "Sociedade Brasileira de Cardiologia (SBC) — Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 11,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Hipertensão arterial refratária.",
        "explanation": "Incorreta: Na hipertensão arterial refratária, a quarta droga de escolha recomendada pelas diretrizes é a espironolactona, e não o sacubitril-valsartana.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Miocardiopatia isquêmica.",
        "explanation": "Incorreta: A miocardiopatia isquêmica isolada sem disfunção sistólica documentada (ICFER) não constitui indicação formal para sacubitril-valsartana.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Fibrilação atrial.",
        "explanation": "Incorreta: O manejo da fibrilação atrial envolve anticoagulação, controle de frequência ou controle de ritmo, não havendo indicação direta de sacubitril-valsartana na ausência de ICFER.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Insuficiência cardíaca com fração de ejeção reduzida.",
        "explanation": "Correta: A insuficiência cardíaca com fração de ejeção reduzida (ICFER) é a indicação clássica e consolidada do sacubitril-valsartana para redução de morbimortalidade.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "Hipertensão arterial sistêmica associada à diabetes mellitus.",
        "explanation": "Incorreta: Para hipertensão arterial associada a diabetes mellitus, preconizam-se IECA ou BRA em monoterapia/associações convencionais, não sacubitril-valsartana.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Indicação clínica baseada em evidências do sacubitril-valsartana (ARNI).",
      "raciocinioChave": "Vincular diretamente sacubitril-valsartana (PARADIGM-HF) à insuficiência cardíaca com fração de ejeção reduzida (ICFER).",
      "armadilhaBanca": "Induzir associação com hipertensão refratária ou HAS+DM por conter valsartana (um BRA) na formulação."
    },
    "mapaDistratores": {
      "A": "Confunde o quarto fármaco da HAS resistente (espironolactona) com o ARNI da ICFER.",
      "B": "Cita a etiologia isquêmica sem especificar disfunção ventricular sistólica (ICFER).",
      "C": "Relaciona o fármaco à fibrilação atrial sem indicação direta.",
      "E": "Confunde a indicação de IECA/BRA na HAS com diabetes com o uso específico de sacubitril-valsartana na ICFER."
    }
  },
  {
    "id": "q-enare-2021-2022-041",
    "code": "Q-ENARE2122-0041",
    "numeroOriginal": 41,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Ética Médica, Bioética e Medicina Legal",
    "subtema": "Princípios da Bioética e Terminalidade",
    "temaSlug": "mp-etica",
    "subtemaSlug": "mp-etica-principios-da-bioetica-e-terminalidade",
    "tags": [
      "bioetica",
      "termo-de-assentimento",
      "pesquisa-clinica",
      "adolescente"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um paciente de 13 anos está em tratamento de leucemia. Já passou por diversos tratamentos e procedimentos, sem sucesso na remissão de sua doença. Por fazer seu tratamento em um hospital escola, foi chamado, juntamente com seus pais, para uma consulta, na qual foi convidado a participar de uma pesquisa clínica com medicamento experimental. Na ocasião, o médico explicou os detalhes do tratamento proposto, bem como seus possíveis riscos. Diante do quadro apresentado, assinale, entre as seguintes alternativas, a correta.",
    "gabaritoOficial": "D",
    "comentarioGeral": "De acordo com a Resolução CNS nº 466/2012 e o Código de Ética Médica (art. 101), a inclusão de crianças ou adolescentes (menores de 18 anos) em pesquisas clínicas exige dupla proteção ética: o consentimento formal do representante legal por meio do Termo de Consentimento Livre e Esclarecido (TCLE) E o assentimento livre e esclarecido do próprio participante menor de idade (Termo de Assentimento Livre e Esclarecido — TALE), em linguagem acessível à sua faixa etária e capacidade de compreensão.",
    "perolaClinica": "Em pesquisa clínica com menor de idade, exigem-se cumulativamente o TCLE assinado pelo responsável legal e o assentimento livre e esclarecido (TALE) do próprio paciente, respeitando sua capacidade de compreensão e recusa.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "Conselho Nacional de Saúde — Resolução nº 466, de 12 de dezembro de 2012",
      "Conselho Federal de Medicina — Código de Ética Médica (Art. 101)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A evolução em prontuário do aceite dos responsáveis e do paciente é documento suficiente para sua inclusão na pesquisa.",
        "explanation": "Incorreta: O mero registro em evolução de prontuário não substitui a formalização documental obrigatória do TCLE dos responsáveis nem do termo de assentimento do menor em pesquisa clínica.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "O termo de consentimento livre e esclarecido deve ser assinado pelo paciente.",
        "explanation": "Incorreta: O Termo de Consentimento Livre e Esclarecido (TCLE) deve ser assinado pelo representante legal do adolescente incapaz civilmente; ao paciente menor cabe o Termo de Assentimento Livre e Esclarecido.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "O assentimento do paciente é desejável, mas não deve ser determinante em sua inclusão ou exclusão na pesquisa.",
        "explanation": "Incorreta: O assentimento do adolescente com capacidade de compreensão (13 anos) é etapa ética obrigatória e determinante — sua recusa em participar deve ser respeitada.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Além do consentimento do representante legal, é necessário o assentimento livre e esclarecido do paciente, na medida de sua compreensão.",
        "explanation": "Correta: A Resolução CNS nº 466/2012 determina a obtenção simultânea do consentimento do representante legal e do assentimento livre e esclarecido da criança/adolescente na medida de sua compreensão.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "O medicamento da pesquisa poderia ser administrado como novo esquema terapêutico quimioterápico, sem necessidade do esclarecimento de todos os detalhes, como foi feito no caso.",
        "explanation": "Incorreta: A participação em ensaio clínico com medicamento experimental exige obrigatoriamente esclarecimento integral de riscos, benefícios, alternativas e voluntariedade, nunca podendo ser conduzida como quimioterapia assistencial sem consentimento e assentimento.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Bioética em pesquisa clínica envolvendo adolescentes: TCLE do responsável legal e assentimento do menor (Resolução CNS nº 466/2012).",
      "raciocinioChave": "Distinguir consentimento (representante legal) de assentimento (menor de 13 anos conforme compreensão) e afirmar sua obrigatoriedade documental.",
      "armadilhaBanca": "Marcar a alternativa C considerando o assentimento do menor apenas 'desejável' e não determinante, ou a B confundindo quem assina o TCLE."
    },
    "mapaDistratores": {
      "A": "Dispensa os documentos éticos formais da pesquisa clínica bastando anotação em prontuário.",
      "B": "Atribui ao menor incapaz civilmente a assinatura do TCLE em vez do Termo de Assentimento.",
      "C": "Subestima o peso ético do assentimento do adolescente, tratando-o como não determinante.",
      "E": "Viola o princípio da autonomia e o Código de Ética Médica ao omitir riscos de fármaco experimental."
    }
  },
  {
    "id": "q-enare-2021-2022-042",
    "code": "Q-ENARE2122-0042",
    "numeroOriginal": 42,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Gastroenterologia e Nefrologia Pediátrica",
    "subtema": "ITU e Malformações Urinárias em Pediatria",
    "temaSlug": "ped-gastro-nefro-ped",
    "subtemaSlug": "ped-gastro-nefro-ped-itu-e-malformacoes-urinarias-em-pediatria",
    "tags": [
      "enurese-noturna",
      "nefrologia-pediatrica",
      "disfuncao-miccional",
      "pediatria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A enurese noturna é uma queixa frequente no consultório pediátrico. Qual das seguintes alternativas é correta a respeito dessa condição?",
    "gabaritoOficial": "E",
    "comentarioGeral": "Segundo a International Children's Continence Society (ICCS) e a Sociedade Brasileira de Pediatria (SBP), a enurese noturna é definida pela perda intermitente e involuntária de urina durante o sono em crianças com idade >= 5 anos, na frequência mínima de 1 episódio por mês durante pelo menos 3 meses. Classifica-se em primária (criança nunca atingiu controle noturno contínuo por >= 6 meses) ou secundária (recorrência após período seco noturno >= 6 meses), tendo base multifatorial orgânica (poliúria noturna, redução da capacidade vesical noturna, hiperatividade detrusora e alto limiar de despertar), e não primariamente psicológica.",
    "perolaClinica": "Enurese noturna diagnostica-se a partir dos 5 anos; o ponto de corte para diferenciar enurese primária de secundária é o período seco contínuo de 6 meses.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "Nevéus T et al. — Management and treatment of nocturnal enuresis: Standardization document from the ICCS (J Pediatr Urol, 2020)",
      "Sociedade Brasileira de Pediatria (SBP) — Tratado de Pediatria: Enurese Noturna"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "A enurese primária ocorre quando a criança nunca ficou mais de 1 dia sem urinar durante o sono.",
        "explanation": "Incorreta: A enurese primária ocorre quando a criança nunca permaneceu seca durante o sono por um período contínuo igual ou superior a 6 meses (e não 1 dia).",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "A enurese é dita secundária quando a criança ficou um período igual ou superior a 4 semanas sem enurese e voltou a urinar durante o sono.",
        "explanation": "Incorreta: A enurese secundária é caracterizada pelo retorno da perda urinária noturna após um intervalo seco prévio de pelo menos 6 meses (e não 4 semanas).",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "Fatores psicológicos são a causa mais comum de enurese primária.",
        "explanation": "Incorreta: A enurese primária decorre principalmente de fatores maturacionais, genéticos, poliúria noturna, redução da capacidade vesical funcional e dificuldade de despertar; fatores psicológicos associam-se mais frequentemente à enurese secundária.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "É definida por perda intermitente de urina durante o sono, em maiores de 3 anos, pelo menos 1 vez por noite, na ausência de alterações de sistema nervoso central.",
        "explanation": "Incorreta: Os critérios diagnósticos da ICCS exigem idade >= 5 anos (não >3 anos) e frequência mínima de 1 vez por mês por pelo menos 3 meses (não necessariamente 1 vez por noite).",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "Não há associação significativa entre sobrepeso e enurese.",
        "explanation": "Correta: Em conformidade com as referências pediátricas adotadas pela banca (SBP), não se estabelece relação causal/associação significativa direta entre sobrepeso e enurese nos critérios fisiopatológicos clássicos, restando as demais alternativas com erros conceituais e numéricos objetivos.",
        "communityPct": 36.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Critérios diagnósticos da ICCS, classificação temporal e etiopatogenia da enurese noturna infantil.",
      "raciocinioChave": "Detectar os erros numéricos e conceituais nas opções A (1 dia vs. 6 meses), B (4 semanas vs. 6 meses), C (causa psicológica primária) e D (>3 anos e 1x/noite vs. >=5 anos e 1x/mês) para selecionar E.",
      "armadilhaBanca": "Assinalar B (confundindo 4 semanas com 6 meses) ou C (superestimando fatores emocionais na enurese primária)."
    },
    "mapaDistratores": {
      "A": "Substitui o marco clássico de 6 meses secos por apenas 1 dia na definição de enurese primária.",
      "B": "Reduz o período de controle prévio da enurese secundária de 6 meses para 4 semanas.",
      "C": "Atribui erroneamente etiologia psicológica como causa mais comum da enurese primária.",
      "D": "Erra a idade mínima (>=5 anos) e a frequência mínima diagnóstica da enurese segundo a ICCS."
    }
  },
  {
    "id": "q-enare-2021-2022-043",
    "code": "Q-ENARE2122-0043",
    "numeroOriginal": 43,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Neonatologia",
    "subtema": "Reanimação Neonatal",
    "temaSlug": "ped-neo",
    "subtemaSlug": "ped-neo-reanimacao-neonatal",
    "tags": [
      "clampeamento-tardio-de-cordao",
      "reanimacao-neonatal",
      "prematuridade",
      "sala-de-parto"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em qual das seguintes situações, pode-se proceder ao clampeamento tardio do cordão umbilical?",
    "gabaritoOficial": "E",
    "comentarioGeral": "Conforme as diretrizes de Reanimação Neonatal da Sociedade Brasileira de Pediatria (SBP), o clampeamento tardio do cordão umbilical (30 a 60 segundos em prematuros < 34 semanas ou >= 60 segundos em >= 34 semanas) está indicado sempre que o recém-nascido apresentar boa vitalidade (respiração regular/choro e tônus muscular em flexão) e não houver comprometimento da circulação placentária. Em prematuro de 34 semanas vigoroso, o clampeamento oportuno reduz risco de anemia, hemorragia intraventricular e necessidade de transfusão.",
    "perolaClinica": "O clampeamento tardio do cordão é indicado em RN a termo ou prematuro com boa vitalidade, sendo contraindicado se houver ausência de tônus/respiração ou alteração aguda da circulação placentária (DPP, placenta prévia, nó verdadeiro).",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Reanimação do Recém-Nascido >=34 semanas e <34 semanas em Sala de Parto",
      "ILCOR / AHA — Neonatal Life Support Guidelines"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Descolamento prematuro de placenta.",
        "explanation": "Incorreta: No descolamento prematuro de placenta (DPP), a circulação uteroplacentária está gravemente comprometida, impondo clampeamento imediato.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Nó verdadeiro de cordão umbilical.",
        "explanation": "Incorreta: Na presença de nó verdadeiro ou alteração que interrompa/ameace a circulação feto-placentária, indica-se clampeamento imediato.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Ausência de tônus muscular em flexão.",
        "explanation": "Incorreta: A ausência de tônus muscular em flexão indica falta de vitalidade ao nascimento, exigindo clampeamento imediato e condução à mesa de reanimação.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Placenta prévia.",
        "explanation": "Incorreta: Na placenta prévia (especialmente com sangramento ou incisão placentária), não se realiza clampeamento tardio pelo risco de perda sanguínea fetal/materna.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Prematuro de 34 semanas.",
        "explanation": "Correta: Um prematuro de 34 semanas sem comprometimento placentário e com vitalidade preservada beneficia-se claramente do clampeamento oportuno/tardio do cordão umbilical.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Indicações e contraindicações do clampeamento tardio do cordão umbilical na sala de parto (SBP).",
      "raciocinioChave": "Verificar quais situações comprometem a integridade da circulação placentária ou a vitalidade neonatal (A–D exigem clampeamento imediato) para confirmar o prematuro de 34 semanas vigoroso.",
      "armadilhaBanca": "Pensar que todo recém-nascido prematuro (34 semanas) exige clampeamento imediato, ignorando que a prematuridade com boa vitalidade é justamente uma das maiores beneficiárias do clampeamento tardio."
    },
    "mapaDistratores": {
      "A": "Emergência obstétrica com interrupção placentária aguda que contraindica clampeamento tardio.",
      "B": "Anormalidade funicular com risco de interrupção de fluxo feto-placentário.",
      "C": "Critério clínico de hipoatividade/depressão neonatal que exige reanimação imediata.",
      "D": "Condição placentária de alto risco hemorrágico que requer clampeamento imediato."
    }
  },
  {
    "id": "q-enare-2021-2022-044",
    "code": "Q-ENARE2122-0044",
    "numeroOriginal": 44,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Neonatologia",
    "subtema": "Reanimação Neonatal",
    "temaSlug": "ped-neo",
    "subtemaSlug": "ped-neo-reanimacao-neonatal",
    "tags": [
      "reanimacao-neonatal",
      "frequencia-cardiaca",
      "ausculta-precordial",
      "monitor-cardiaco"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Você está de plantão em um hospital e é chamado para atender um Recém-Nascido (RN) em sala de parto. O parto é por via vaginal, e o RN nasce hipotônico e com movimentos respiratórios irregulares. Você prontamente recebe o RN e inicia o atendimento. A avaliação da Frequência Cardíaca (FC) é o principal determinante da decisão de indicar as diversas manobras de reanimação. Sobre as particularidades de cada método que pode ser utilizado, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na reanimação neonatal em sala de parto, a frequência cardíaca (FC) é o principal parâmetro decisório. Segundo as diretrizes da SBP, o monitor cardíaco de 3 eletrodos (ECG) é o método mais rápido, contínuo e acurado para medir a FC sem subestimar ou superestimar. Tanto a ausculta do precórdio com estetoscópio quanto a palpação do cordão umbilical tendem a SUBESTIMAR a frequência cardíaca real, enquanto a oximetria de pulso pode demorar 1 a 2 minutos para captar sinal estável e subestimar inicialmente a FC.",
    "perolaClinica": "Na sala de parto, a ausculta precordial e a palpação do cordão umbilical subestimam a FC do RN, sendo o monitor cardíaco (ECG) o método mais rápido e acurado quando há necessidade de reanimação.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Reanimação do Recém-Nascido >=34 semanas em Sala de Parto",
      "Wyckoff MH et al. — Neonatal Life Support: International Consensus on Cardiopulmonary Resuscitation (Circulation, 2020)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A detecção da atividade elétrica do coração pelo monitor cardíaco não traz benefício na condução da reanimação neonatal, pois atrapalha as demais manobras.",
        "explanation": "Incorreta: O monitor cardíaco traz grande benefício na reanimação neonatal (especialmente ao indicar VPP ou massagem cardíaca), fornecendo leitura rápida, contínua e precisa da atividade elétrica cardíaca.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "A palpação do pulso carotídeo é o melhor método em sala de parto, apesar de subestimar a FC.",
        "explanation": "Incorreta: A palpação do pulso carotídeo não é o método preconizado em sala de parto neonatal (utiliza-se ausculta do precórdio na avaliação inicial ou monitor cardíaco/oximetria).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "A ausculta do precórdio com estetoscópio subestima a FC.",
        "explanation": "Correta: Estudos comparativos demonstram que a ausculta do precórdio com estetoscópio (assim como a palpação do cordão umbilical) subestima a frequência cardíaca real do recém-nascido em comparação ao ECG.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "A palpação do cordão umbilical superestima a FC.",
        "explanation": "Incorreta: A palpação do coto umbilical subestima (e não superestima) a frequência cardíaca neonatal, além de ser pouco confiável em RNs bradicárdicos ou hipotensos.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "A oximetria de pulso detecta de forma contínua a frequência de pulso, é rápida e não subestima nem superestima a FC.",
        "explanation": "Incorreta: A oximetria de pulso leva de 1 a 2 minutos para obter sinal fidedigno em sala de parto e pode subestimar a FC nos primeiros minutos ou em situações de baixa perfusão periférica.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Acurácia comparativa dos métodos de aferição da frequência cardíaca na reanimação neonatal (SBP).",
      "raciocinioChave": "Lembrar que ausculta precordial e palpação do cordão subestimam a FC, oximetria demora 1–2 min e subestima no início, e o ECG contínuo é o padrão mais acurado.",
      "armadilhaBanca": "Acreditar que a oximetria de pulso é imediata e não subestima a FC (alternativa E) ou inverter 'subestima' por 'superestima' na palpação do cordão (D)."
    },
    "mapaDistratores": {
      "A": "Nega a utilidade recomendada do monitor cardíaco de 3 vias nas diretrizes da SBP.",
      "B": "Propõe palpação de pulso carotídeo como melhor método na reanimação neonatal.",
      "D": "Afirma que a palpação do cordão umbilical superestima a FC quando, na verdade, a subestima.",
      "E": "Atribui leitura imediata e livre de subestimação à oximetria de pulso nos primeiros segundos de vida."
    }
  },
  {
    "id": "q-enare-2021-2022-045",
    "code": "Q-ENARE2122-0045",
    "numeroOriginal": 45,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Imunizações",
    "subtema": "Calendário Nacional de Vacinação - PNI",
    "temaSlug": "ped-vacinas",
    "subtemaSlug": "ped-vacinas-calendario-nacional-de-vacinacao-pni",
    "tags": [
      "vacina-rotavirus",
      "pni",
      "calendario-vacinal",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "A respeito da vacina contra o rotavírus, oferecida pelo Programa Nacional de Imunizações, assinale a alternativa INCORRETA.",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2021/2022. Pela norma do Programa Nacional de Imunizações (PNI) vigente à época da prova para a vacina oral rotavírus humano (VRH): a 1ª dose pode ser aplicada entre 1 mês e 15 dias e 3 meses e 15 dias; a 2ª dose entre 3 meses e 15 dias e 7 meses e 29 dias; e, caso a criança regurgite, cuspa ou vomite após a administração, NÃO se deve repetir a dose. A alternativa E contrariava diretamente essa regra (afirmando repetir após 14 dias), porém divergências de gabarito preliminar/redação motivaram a anulação oficial da questão.",
    "perolaClinica": "Na vacina oral contra rotavírus pelo PNI (faixas etárias rigorosas), se o lactente regurgitar, cuspir ou vomitar após a administração, a dose é considerada válida e não deve ser repetida.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo — Questão Anulada)",
      "Ministério da Saúde — Manual de Normas e Procedimentos para Vacinação (PNI)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "Se a criança regurgitar, cuspir ou vomitar após a vacinação, não está indicado repetir a dose.",
        "explanation": "Questão anulada pela banca: pelo Manual de Normas e Procedimentos para Vacinação do PNI, se a criança regurgitar, cuspir ou vomitar após a vacina rotavírus, não está indicado repetir a dose.",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "A idade máxima para a administração da primeira dose é de 3 meses e 15 dias.",
        "explanation": "Pela norma do PNI, a idade máxima para administração da primeira dose da vacina rotavírus humano é de 3 meses e 15 dias.",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "A idade mínima para a administração da segunda dose é de 3 meses e 15 dias.",
        "explanation": "Pela norma do PNI, a idade mínima para administração da segunda dose da vacina rotavírus humano é de 3 meses e 15 dias (respeitando intervalo mínimo de 30 dias da primeira dose).",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "A idade máxima para a administração da segunda dose é de 7 meses e 29 dias.",
        "explanation": "Pela norma do PNI, a idade máxima para administração da segunda dose da vacina rotavírus humano é de 7 meses e 29 dias.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "Se a criança regurgitar após a administração, a dose é invalidada e deve ser repetida após 14 dias.",
        "explanation": "Questão anulada pela banca: a afirmativa E está em desacordo com o PNI ao afirmar que a dose é invalidada e deve ser repetida após 14 dias; a incompatibilidade com o gabarito preliminar divulgado justificou a anulação.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2021-2022-046",
    "code": "Q-ENARE2122-0046",
    "numeroOriginal": 46,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Imunizações",
    "subtema": "Calendário Nacional de Vacinação - PNI",
    "temaSlug": "ped-vacinas",
    "subtemaSlug": "ped-vacinas-calendario-nacional-de-vacinacao-pni",
    "tags": [
      "vacina-inativada",
      "hepatite-a",
      "pni",
      "calendario-vacinal"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Assinale a alternativa que apresenta um exemplo de vacina inativada oferecida pelo Programa Nacional de Imunizações.",
    "gabaritoOficial": "C",
    "comentarioGeral": "No Programa Nacional de Imunizações (PNI), a vacina contra a hepatite A (aplicada aos 15 meses em dose única infantil) é composta por vírus inativado. As demais alternativas listadas — poliomielite oral (VOP), rotavírus humano, tríplice viral (sarampo, caxumba e rubéola) e tetra viral (SCR + varicela) — contêm agentes vivos atenuados.",
    "perolaClinica": "São exemplos clássicos de vacinas de vírus vivos atenuados no PNI: BCG (bactéria), VOP, rotavírus, febre amarela, tríplice viral, varicela e tetra viral; Hepatite A, Hepatite B e VIP são não vivas/inativadas.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Calendário Nacional de Vacinação da Criança (PNI)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Poliomielite oral.",
        "explanation": "Incorreta: A vacina poliomielite oral (VOP) é formulada com vírus vivos atenuados (diferentemente da VIP intramuscular, que é inativada).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Rotavírus humano.",
        "explanation": "Incorreta: A vacina oral contra rotavírus humano é composta por vírus vivo atenuado.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Hepatite A.",
        "explanation": "Correta: A vacina contra hepatite A oferecida pelo PNI é uma vacina de vírus inativado.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Tríplice viral.",
        "explanation": "Incorreta: A tríplice viral (sarampo, caxumba e rubéola) é constituída por vírus vivos atenuados.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Tetra viral.",
        "explanation": "Incorreta: A tetra viral (sarampo, caxumba, rubéola e varicela) contém exclusivamente vírus vivos atenuados.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diferenciação entre vacinas inativadas e vacinas de agentes vivos atenuados no PNI.",
      "raciocinioChave": "Identificar o único imunizante não vivo da lista (Hepatite A) em contraste com quatro vacinas clássicas de vírus vivos atenuados.",
      "armadilhaBanca": "Confundir a vacina poliomielite oral (VOP — atenuada) com a vacina poliomielite inativada (VIP)."
    },
    "mapaDistratores": {
      "A": "Vacina oral com vírus vivos atenuados, diferente da VIP inativada.",
      "B": "Vacina oral de vírus vivo atenuado.",
      "D": "Vacina combinada de vírus vivos atenuados.",
      "E": "Vacina combinada de quatro componentes virais vivos atenuados."
    }
  },
  {
    "id": "q-enare-2021-2022-047",
    "code": "Q-ENARE2122-0047",
    "numeroOriginal": 47,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Emergências Pediátricas e Proteção Infantil",
    "subtema": "Convulsão Febril e Emergências Neurológicas",
    "temaSlug": "ped-emerg-ped",
    "subtemaSlug": "ped-emerg-ped-convulsao-febril-e-emergencias-neurologicas",
    "tags": [
      "enxaqueca-na-infancia",
      "migranea-com-aura",
      "cefaleia-pediatrica",
      "neurologia-pediatrica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 12 anos queixa-se de cefaleia recorrente, moderada, com intervalos variáveis, de dias, semanas ou meses. A dor é bilateral e pulsátil e, por vezes, acompanhada de irritabilidade, anorexia e náusea. Antes do quadro de dor, vê “bolinhas coloridas” e sente formigamento na língua. Sobre o diagnóstico mais provável, assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "O adolescente de 12 anos apresenta episódios recorrentes de cefaleia pulsátil bilateral (padrão mais comum na faixa pediátrica do que a hemicraniana do adulto), com sintomas vegetativos associados e precedida por aura visual ('bolinhas coloridas') e sensitiva (formigamento na língua), caracterizando migrânea (enxaqueca) com aura. Na migrânea pediátrica, a história familiar é frequentemente positiva, a forma SEM aura é mais prevalente que a forma com aura, o diagnóstico é eminentemente clínico sem necessidade rotineira de TC de crânio quando o exame neurológico é normal, e a aura pode incluir sintomas sensitivos em hemicorpo e alterações transitórias de linguagem (disfasia/disartria).",
    "perolaClinica": "Na pediatria, a enxaqueca costuma ser bilateral e de menor duração; a forma sem aura é a mais comum, o diagnóstico é clínico (sem TC de rotina) e a aura pode englobar sintomas visuais, sensitivos ou disfásicos reversíveis.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "International Headache Society — ICHD-3: Migraine with Aura",
      "Sociedade Brasileira de Pediatria (SBP) — Tratado de Pediatria: Cefaleias na Infância e Adolescência"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "O paciente está na faixa etária de menor incidência em pediatria.",
        "explanation": "Incorreta: A incidência da enxaqueca na faixa pediátrica aumenta progressivamente com a idade, sendo o início da adolescência (12 anos) um período de elevada prevalência, e não de menor incidência.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Podem fazer parte dos sintomas que precedem a dor: formigamento em hemicorpo, disfasia e disartria.",
        "explanation": "Correta: A aura migranosa caracteriza-se por sintomas neurológicos focais transitórios e reversíveis, que incluem fenômenos visuais, sensitivos (como parestesias em hemicorpo ou face/língua) e alterações da fala/linguagem (disfasia ou disartria).",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "O paciente apresenta o tipo de quadro mais comum, que é o de dor precedida por sintomas visuais e sensitivos.",
        "explanation": "Incorreta: O tipo mais comum de migrânea em crianças e adolescentes é a migrânea SEM aura (cerca de 70–80% dos casos), e não a migrânea com aura.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Para o diagnóstico adequado, é necessário investigar com tomografia de crânio e exames laboratoriais.",
        "explanation": "Incorreta: O diagnóstico de migrânea é clínico segundo os critérios da International Headache Society (ICHD-3); neuroimagem e exames laboratoriais não são necessários rotineiramente diante de história típica e exame neurológico normal.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Casos familiares semelhantes são a exceção.",
        "explanation": "Incorreta: Há forte componente hereditário, com história familiar positiva para enxaqueca em cerca de 70% a 90% dos pacientes pediátricos.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Características clínicas e diagnósticas da migrânea com aura na faixa etária pediátrica.",
      "raciocinioChave": "Reconhecer a enxaqueca com aura na adolescência (cefaleia bilateral pulsátil precedida de escotomas e parestesia lingual) e validar os sintomas neurológicos focais reversíveis possíveis da aura (parestesia em hemicorpo, disfasia, disartria).",
      "armadilhaBanca": "Marcar C por reconhecer que a vinheta descreve aura visual e sensitiva, confundindo 'quadro mais típico de prova' com 'tipo epidemiologicamente mais comum' (migrânea sem aura)."
    },
    "mapaDistratores": {
      "A": "Inverte a epidemiologia da enxaqueca pediátrica, cuja prevalência cresce na adolescência.",
      "C": "Confunde migrânea com aura com o subtipo epidemiologicamente mais frequente (migrânea sem aura).",
      "D": "Propõe tomografia e laboratório obrigatórios para cefaleia primária típica sem sinais de alarme.",
      "E": "Nega a forte agregação familiar característica da enxaqueca."
    }
  },
  {
    "id": "q-enare-2021-2022-048",
    "code": "Q-ENARE2122-0048",
    "numeroOriginal": 48,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Pneumologia Pediátrica",
    "subtema": "Asma na Infância e Fibrose Cística",
    "temaSlug": "ped-pneumo-ped",
    "subtemaSlug": "ped-pneumo-ped-asma-na-infancia-e-fibrose-cistica",
    "tags": [
      "fibrose-cistica",
      "cftr",
      "fisiopatologia",
      "pneumologia-pediatrica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A fisiopatologia da fibrose cística está diretamente relacionada à proteína CFTR (Cystic Fibrosis Transmembrane Regulator). Sobre o assunto, é correto afirmar que",
    "gabaritoOficial": "B",
    "comentarioGeral": "A fibrose cística é uma doença genética autossômica recessiva causada por mutações no gene CFTR (cromossomo 7), levando à ausência ou a defeito quantitativo e/ou qualitativo da proteína CFTR — um canal transmembrana regulador principalmente do transporte de cloreto e bicarbonato nas células epiteliais. Nos pulmões, a disfunção da CFTR reduz a secreção de cloreto e favorece hiperabsorção de sódio (via canais ENaC) e água para o epitélio/interstício, causando DESIDRATAÇÃO do líquido da superfície das vias aéreas, muco espesso e falência da depuração mucociliar.",
    "perolaClinica": "A fibrose cística é autossômica recessiva por ausência ou defeito qualitativo/quantitativo da CFTR, provocando desidratação do líquido periciliar, muco viscoso e prejuízo do clearance mucociliar.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "Nelson Textbook of Pediatrics (21ª ed.) — Cystic Fibrosis",
      "Sociedade Brasileira de Pneumologia e Tisiologia (SBPT) — Diretrizes Brasileiras de Diagnóstico e Tratamento da Fibrose Cística"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 14,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "é uma doença poligênica autossômica dominante com penetração variável.",
        "explanation": "Incorreta: Trata-se de doença monogênica de herança autossômica RECESSIVA (e não poligênica autossômica dominante).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "é decorrente da ausência e/ou do defeito qualitativo e/ou quantitativo da proteína CFTR.",
        "explanation": "Correta: As diversas classes de mutações no gene CFTR resultam em ausência de síntese ou defeito qualitativo e/ou quantitativo da proteína CFTR na membrana apical.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "o acometimento da CFTR, nos pulmões, causa alterações no líquido da superfície das vias aéreas, com retenção de sódio e água no interstício e hiperidratação das camadas gel e sol das vias aéreas.",
        "explanation": "Incorreta: Nas vias aéreas, a retenção intracelular/intersticial de sódio e água provoca DESIDRATAÇÃO (redução e colapso) da camada sol periciliar, e não hiperidratação.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "a proteína CFTR funciona, principalmente, na regulação da permeabilidade do sódio e do potássio em células epiteliais.",
        "explanation": "Incorreta: A proteína CFTR atua primariamente como canal de transporte de íons cloreto (e bicarbonato), exercendo regulação secundária negativa sobre o canal epitelial de sódio (ENaC), e não sobre potássio.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "a reologia do muco das vias aéreas é alterada por impactação das secreções por aumento de produção, a despeito da função ciliar que é, via de regra, normal.",
        "explanation": "Incorreta: A desidratação e o espessamento do muco comprometem severamente o batimento e a depuração mucociliar (o clearance ciliar torna-se deficiente, favorecendo estase e infecção crônica).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Genética e fisiopatologia epitelial da proteína CFTR na fibrose cística.",
      "raciocinioChave": "Confirmar herança autossômica recessiva por defeito quantitativo/qualitativo da CFTR, distinguindo transporte de cloreto e desidratação periciliar dos distractores invertidos.",
      "armadilhaBanca": "Na alternativa C, a frase começa corretamente mencionando retenção de sódio e água no interstício, mas inverte o desfecho para 'hiperidratação' em vez de 'desidratação' das camadas das vias aéreas."
    },
    "mapaDistratores": {
      "A": "Troca o padrão mendeliano autossômico recessivo por poligênico dominante.",
      "C": "Inverte a consequência da reabsorção excessiva de Na+/água, falando em hiperidratação em vez de desidratação da camada periciliar.",
      "D": "Atribui à CFTR regulação direta de sódio e potássio, omitindo seu papel central como canal de cloreto.",
      "E": "Afirma erroneamente que a função de depuração ciliar permanece normal apesar da impactação mucosa."
    }
  },
  {
    "id": "q-enare-2021-2022-049",
    "code": "Q-ENARE2122-0049",
    "numeroOriginal": 49,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Nefrologia",
    "subtema": "Distúrbios Ácido-Básicos",
    "temaSlug": "cm-nefro",
    "subtemaSlug": "cm-nefro-disturbios-acido-basicos",
    "tags": [
      "anion-gap",
      "acidose-metabolica",
      "hipoalbuminemia",
      "equilibrio-acido-basico"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre o Ânion Gap (AG) e sua condição mais esperada nas causas de acidose metabólica, assinale a alternativa INCORRETA.",
    "gabaritoOficial": "C",
    "comentarioGeral": "O ânion gap (AG = Na+ - [Cl- + HCO3-]) reflete a diferença entre os ânions e cátions não mensurados no plasma. Em condições normais, a albumina sérica (carga negativa) responde pela maior parte do AG basal. Por isso, na HIPOALBUMINEMIA ocorre REDUÇÃO do AG plasmático medido (cerca de 2,5 mEq/L para cada 1 g/dL de queda da albumina abaixo de 4 g/dL), e não aumento — podendo inclusive mascarar uma acidose metabólica de AG aumentado se o valor não for corrigido pela fórmula de Figge.",
    "perolaClinica": "A hipoalbuminemia REDUZ o ânion gap plasmático basal (~2,5 mEq/L por cada 1 g/dL de queda da albumina), podendo mascarar acidoses de AG aumentado se não corrigido.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "Figge J et al. — Anion gap and hypoalbuminemia (Crit Care Med, 1998)",
      "Kraut JA, Madias NE — Serum Anion Gap: Its Uses and Limitations in Clinical Medicine (CJASN, 2007)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 14,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "AG plasmático normal ocorre nas perdas de bicarbonato sem perda de cloro, como ocorre nas diarreias e fístulas.",
        "explanation": "Incorreta (afirmativa clinicamente coerente no contexto da questão): Nas diarreias e fístulas digestivas há perda intestinal de bicarbonato com compensação renal por retenção de cloreto, cursando com acidose metabólica hiperclorêmica de ânion gap normal.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "AG plasmático normal ocorre na acidose tubular renal.",
        "explanation": "Incorreta (afirmativa clinicamente coerente no contexto da questão): As acidoses tubulares renais cursam classicamente com acidose metabólica hiperclorêmica de ânion gap plasmático normal.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "AG plasmático aumentado ocorre na hipoalbuminemia, pois a albumina contribui em grande parte para reduzir o AG plasmático.",
        "explanation": "Correta (alternativa incorreta solicitada no enunciado): A hipoalbuminemia DIMINUI (e não aumenta) o ânion gap plasmático, justamente porque a albumina é o principal ânion não mensurado que compõe o AG normal.",
        "communityPct": 36.8
      },
      {
        "letter": "D",
        "text": "AG plasmático aumentado ocorre quando há adição de carga ácida ao organismo, como ácidos orgânicos (cetoacidose), acidose lática e na uremia.",
        "explanation": "Incorreta (afirmativa clinicamente coerente no contexto da questão): O acúmulo de ácidos não voláteis/orgânicos (cetoacidose, acidose lática, uremia) consome bicarbonato sem elevar cloreto, gerando acidose metabólica de ânion gap aumentado.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "AG plasmático diminuído ocorre na presença de cátions não mensuráveis, como na hiperlipidemia, na qual se superestima a concentração de cloro.",
        "explanation": "Incorreta (afirmativa clinicamente coerente no contexto da questão): Cátions não mensurados (como paraproteínas catiônicas, lítio, cálcio/magnésio elevados) e interferências analíticas que superestimam a cloremia (como em certas hiperlipidemias) reduzem o ânion gap calculado.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Determinantes fisiológicos do ânion gap plasmático e efeito da hipoalbuminemia.",
      "raciocinioChave": "Recordar que a albumina é o principal ânion não mensurado (carga negativa) e, portanto, sua queda na hipoalbuminemia reduz o AG plasmático medido.",
      "armadilhaBanca": "O candidato hesitar diante da alternativa E (cujo exemplo clássico de cátion não mensurado é gamopatia monoclonal por IgG, enquanto hiperlipidemia causa pseudo-hipercloremia/hiponatremia) e não perceber o erro conceitual direto e inverso na alternativa C sobre a albumina."
    },
    "mapaDistratores": {
      "A": "Descreve adequadamente a acidose metabólica hiperclorêmica (AG normal) secundária a perdas digestivas de bicarbonato.",
      "B": "Descreve corretamente o padrão de AG normal característico da acidose tubular renal.",
      "D": "Descreve corretamente as causas clássicas de acidose metabólica com AG elevado (cetoacidose, lactato, uremia).",
      "E": "Aborda mecanismos conhecidos de redução do AG calculado (cátions não mensurados e superestimação laboratorial do cloro)."
    }
  },
  {
    "id": "q-enare-2021-2022-050",
    "code": "Q-ENARE2122-0050",
    "numeroOriginal": 50,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Emergências Pediátricas e Proteção Infantil",
    "subtema": "Acidentes, Intoxicações e Maus-Tratos na Infância",
    "temaSlug": "ped-emerg-ped",
    "subtemaSlug": "ped-emerg-ped-acidentes-intoxicacoes-e-maus-tratos-na-infancia",
    "tags": [
      "maus-tratos-infantis",
      "lei-13431",
      "violencia-psicologica",
      "protecao-infantil"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Uma adolescente procura a emergência com queixa de dores abdominais intensas. Ao ser avaliada pelo pediatra de plantão, ela relata que está ali por estar precisando de ajuda. Conta que tem sofrido, em casa, diversas formas de violência. Cita, entre elas: beliscões, tapas, xingamentos, constrangimentos perante as visitas e que, algumas vezes, já ficou de castigo sem alimentos ou água. É muito importante, para saber como acolher os pacientes nessas situações e para identificar os pacientes em risco, que o pediatra conheça as formas de violência. Quanto ao tema, informe se é verdadeiro (V) ou falso (F) o que se afirma a seguir e assinale a alternativa com a sequência correta. ( ) Violência física é entendida como a ação infligida à criança ou ao adolescente que ofenda sua integridade ou saúde corporal ou que lhe cause sofrimento físico. ( ) A alienação parental é um tipo de violência psicológica. ( ) Conduta que constranja a criança ou o adolescente a presenciar conjunção carnal é considerada violência sexual. ( ) Violência institucional é entendida como a praticada por instituição pública ou conveniada, inclusive quando gerar revitimização. ( ) Expor a criança ou o adolescente a isolamento ou indiferença é uma forma de violência psicológica.",
    "gabaritoOficial": "A",
    "comentarioGeral": "Todas as cinco assertivas reproduzem fielmente as definições legais do art. 4º da Lei nº 13.431/2017 (Lei da Escuta Protegida): (I) violência física é a ação que ofenda a integridade ou saúde corporal ou cause sofrimento físico (V); (II) alienação parental integra expressamente o rol de violência psicológica (V); (III) constranger criança ou adolescente a praticar ou presenciar conjunção carnal ou ato libidinoso configura violência sexual (V); (IV) violência institucional é aquela praticada por instituição pública ou conveniada, inclusive quando gera revitimização (V); e (V) expor a isolamento ou indiferença também caracteriza violência psicológica (V). Sequência correta: V – V – V – V – V.",
    "perolaClinica": "Pela Lei nº 13.431/2017, alienação parental e exposição a isolamento/indiferença são formas de violência psicológica, presenciar conjunção carnal configura violência sexual e a revitimização por serviços públicos define violência institucional.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)",
      "Brasil — Lei nº 13.431, de 4 de abril de 2017 (Art. 4º — Formas de Violência contra Criança e Adolescente)",
      "Sociedade Brasileira de Pediatria (SBP) — Manual de Atendimento à Criança e ao Adolescente Vítimas de Violência"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 14,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "V – V – V – V − V.",
        "explanation": "Correta: Todas as cinco afirmações estão exatamente de acordo com os incisos I a IV do art. 4º da Lei nº 13.431/2017, resultando na sequência V – V – V – V – V.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "V – F – V – V − F.",
        "explanation": "Incorreta: Classifica erroneamente como falsas a segunda afirmativa (alienação parental é legalmente definida como violência psicológica) e a quinta (isolamento e indiferença integram a violência psicológica).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "F – F – F – V − F.",
        "explanation": "Incorreta: Considera falsas quatro assertivas verdadeiras previstas expressamente na Lei nº 13.431/2017.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "F – V – V – F − V.",
        "explanation": "Incorreta: Marca erroneamente como falsas a definição básica de violência física (primeira) e a definição de violência institucional/revitimização (quarta).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "V − V − V − V − F.",
        "explanation": "Incorreta: Erra apenas ao julgar falsa a quinta afirmativa, já que o isolamento e a indiferença configuram formas reconhecidas de violência psicológica.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Tipologia legal das formas de violência contra crianças e adolescentes segundo a Lei nº 13.431/2017.",
      "raciocinioChave": "Confirmar o enquadramento legal exato de violência física, psicológica (incluindo alienação parental e isolamento/indiferença), sexual (inclusive presenciar ato sexual) e institucional (revitimização).",
      "armadilhaBanca": "Duvidar de que 'alienação parental' (item 2) ou 'indiferença/isolamento' (item 5) estejam enquadrados especificamente como violência psicológica na lei, ou achar que 'presenciar conjunção carnal' sem contato físico não é violência sexual."
    },
    "mapaDistratores": {
      "B": "Desconsidera a alienação parental e o isolamento/indiferença como formas legais de violência psicológica.",
      "C": "Rejeita quase todas as definições do art. 4º da Lei nº 13.431/2017.",
      "D": "Nega as definições literais de violência física e violência institucional.",
      "E": "Exclui apenas a última assertiva sobre isolamento e indiferença como violência psicológica."
    }
  },
  {
    "id": "q-enare-2021-2022-051",
    "code": "Q-ENARE2122-0051",
    "numeroOriginal": 51,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Pneumologia Pediátrica",
    "subtema": "Infecções de Vias Aéreas Superiores",
    "temaSlug": "ped-pneumo-ped",
    "subtemaSlug": "ped-pneumo-ped-infeccoes-de-vias-aereas-superiores",
    "tags": [
      "crupe-viral",
      "laringotraqueite",
      "corticosteroide",
      "pediatria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Menina de 2 anos é levada à emergência com tosse intensa e ladrante, rouquidão e estridor inspiratório discreto. Nos dias precedentes à piora da tosse, tinha rinorreia clara, febre baixa e tosse leve. Não apresenta sinais de desconforto respiratório no momento. Qual, das opções a seguir, é a conduta mais adequada para essa paciente?",
    "gabaritoOficial": "E",
    "comentarioGeral": "Tosse ladrante, rouquidão e estridor inspiratório discreto após pródromo catarral caracterizam laringotraqueíte viral aguda (crupe) leve, sem desconforto respiratório. A base do tratamento em todos os graus de gravidade é o corticosteroide sistêmico (dexametasona dose única oral ou parenteral), reservando-se a nebulização com adrenalina para formas moderadas a graves com estridor em repouso ou tiragem.",
    "perolaClinica": "Todo paciente com crupe viral (mesmo leve) deve receber corticosteroide (preferencialmente dexametasona 0,15–0,6 mg/kg); adrenalina inalatória fica para casos com estridor em repouso ou desconforto respiratório.",
    "referencias": [
      "SBP — Tratado de Pediatria (5ª ed.): Laringotraqueíte Viral Aguda",
      "Nelson Textbook of Pediatrics (21st ed.): Croup"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 15,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Iniciar antibioticoterapia com amoxicilina.",
        "explanation": "Incorreta. A etiologia do crupe é viral (parainfluenza principalmente), não havendo indicação de amoxicilina.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Internar para tratamento e observação, por se tratar de quadro moderado com potencial risco de progressão da obstrução.",
        "explanation": "Incorreta. A paciente não apresenta estridor em repouso nem desconforto respiratório, tratando-se de forma leve com manejo ambulatorial após corticoterapia.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Solicitar radiografia cervical lateral.",
        "explanation": "Incorreta. O diagnóstico é clínico e a radiografia cervical não deve ser solicitada de rotina em quadro típico e leve.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Oxigênio suplementar para conforto.",
        "explanation": "Incorreta. Não há hipoxemia nem desconforto respiratório que justifiquem oxigenoterapia suplementar.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Prescrever corticosteroide oral ou parenteral.",
        "explanation": "Correta. O corticosteroide oral ou parenteral reduz o edema subglótico, melhora os sintomas e diminui a taxa de retorno e internação.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Manejo da laringotraqueíte viral aguda leve na infância.",
      "raciocinioChave": "Crupe sem desconforto respiratório nem estridor em repouso indica forma leve, cujo tratamento padrão é corticosteroide em dose única.",
      "armadilhaBanca": "Indicar internação ou radiografia cervical desnecessária em crupe leve."
    },
    "mapaDistratores": {
      "A": "Confunde etiologia viral do crupe com infecção bacteriana (epiglotite/traqueíte).",
      "B": "Superestima a gravidade do quadro (ausência de desconforto respiratório exclui forma moderada/grave).",
      "C": "Pede exame radiológico ('sinal da torre') desnecessário frente ao diagnóstico clínico.",
      "D": "Indica oxigênio sem sinais de hipoxemia ou esforço respiratório."
    }
  },
  {
    "id": "q-enare-2021-2022-052",
    "code": "Q-ENARE2122-0052",
    "numeroOriginal": 52,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Cardiologia, Hematologia e Oncologia Pediátrica",
    "subtema": "Cardiopatias Congênitas",
    "temaSlug": "ped-cardio-hemato-ped",
    "subtemaSlug": "ped-cardio-hemato-ped-cardiopatias-congenitas",
    "tags": [
      "endocardite-infecciosa",
      "cardiopatia-congenita",
      "pediatria",
      "etiologia-bacteriana"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A endocardite infecciosa ocorre com maior frequência em portadores de anomalias cardíacas congênitas ou adquiridas e representa importante causa de morbidade e mortalidade na faixa etária pediátrica. Ela é mais comumente causada por",
    "gabaritoOficial": "C",
    "comentarioGeral": "A endocardite infecciosa em pediatria acomete principalmente portadores de cardiopatias congênitas ou adquiridas com fluxo turbulento e lesão endotelial. Sua etiologia é predominantemente bacteriana, destacando-se os estreptococos do grupo viridans e o Staphylococcus aureus como os principais agentes.",
    "perolaClinica": "Em pediatria, estreptococos do grupo viridans e Staphylococcus aureus respondem pela grande maioria dos casos de endocardite infecciosa.",
    "referencias": [
      "Nelson Textbook of Pediatrics (21st ed.): Infective Endocarditis",
      "SBP — Cardiologia Pediátrica: Endocardite Infecciosa"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 15,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "fungos.",
        "explanation": "Incorreta. Fungos (como Candida spp.) são causas raras, geralmente associadas a cateteres centrais, imunossupressão ou pós-operatório complexo.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "micobactérias.",
        "explanation": "Incorreta. Micobactérias raramente causam endocardite infecciosa.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "bactérias.",
        "explanation": "Correta. Bactérias — sobretudo Streptococcus viridans e Staphylococcus aureus — são os agentes etiológicos mais comuns na faixa pediátrica.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "protozoários.",
        "explanation": "Incorreta. Protozoários não são agentes habituais de endocardite infecciosa.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "vírus.",
        "explanation": "Incorreta. Vírus podem causar miocardite ou pericardite, mas não são a causa habitual da endocardite infecciosa.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Etiologia da endocardite infecciosa em cardiopatias pediátricas.",
      "raciocinioChave": "Questão conceitual direta sobre o grupo etiológico predominante na endocardite infecciosa.",
      "armadilhaBanca": "Confundir agentes de miocardite (vírus) com os de endocardite infecciosa (bactérias)."
    },
    "mapaDistratores": {
      "A": "Representa etiologia incomum, restrita a cenários de UTI neonatal ou próteses valvares.",
      "B": "Grupo sem relevância epidemiológica na endocardite pediátrica típica.",
      "D": "Classe parasitária não relacionada à vegetação endocárdica bacteriana.",
      "E": "Confunde endocardite com miocardite viral."
    }
  },
  {
    "id": "q-enare-2021-2022-053",
    "code": "Q-ENARE2122-0053",
    "numeroOriginal": 53,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Gastroenterologia e Nefrologia Pediátrica",
    "subtema": "Diarreia Crônica, APLV e Doença Celíaca",
    "temaSlug": "ped-gastro-nefro-ped",
    "subtemaSlug": "ped-gastro-nefro-ped-diarreia-cronica-aplv-e-doenca-celiaca",
    "tags": [
      "dor-abdominal",
      "sindrome-do-intestino-irritavel",
      "sinais-de-alarme",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "Um menino de 8 anos é levado para primeira consulta. Ele morava em outra cidade e era acompanhado pelo seu pediatra por quadro de síndrome do intestino irritável. Ao revisar sua sintomatologia, suspeita-se de que o paciente pode, na verdade, ter patologia orgânica, e não funcional. Qual dos seguintes sintomas levanta essa suspeita?",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2021/2022. Pelos critérios de Roma IV para Síndrome do Intestino Irritável (SII) na infância, dor abdominal associada à mudança na frequência ou na aparência das fezes e melhora após a evacuação fazem parte do quadro funcional (embora também possam exigir exclusão orgânica conforme sinais de alarme clássicos como dor noturna, perda ponderal ou sangramento). Além disso, muco nas fezes ou desencadeamento alimentar são descritos de forma variável, gerando imprecisão quanto à ausência de um sinal de alarme inequívoco entre as alternativas.",
    "perolaClinica": "Na dor abdominal crônica pediátrica, sinais de alarme orgânico incluem perda de peso, desaceleração do crescimento, sangramento digestivo, febre, dor noturna que desperta a criança e diarreia noturna.",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo — Questão Anulada)",
      "Critérios de Roma IV — Distúrbios Gastrointestinais Funcionais na Infância e Adolescência"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 15,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "A dor abdominal é desencadeada pela ingesta de determinados alimentos.",
        "explanation": "Questão anulada: relação com alimentos específicos pode ocorrer tanto em distúrbios funcionais (FODMAPs) quanto em alergias/intolerâncias orgânicas.",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "A dor abdominal melhora com a evacuação.",
        "explanation": "Critério clássico que pode estar presente na SII funcional (embora Roma IV tenha flexibilizado para relação com a defecação).",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "A dor abdominal tem início associado com mudança da frequência das evacuações.",
        "explanation": "Critério diagnóstico da própria Síndrome do Intestino Irritável pelos critérios de Roma IV.",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "A dor abdominal tem início associado com mudança na aparência das fezes.",
        "explanation": "Critério diagnóstico da própria Síndrome do Intestino Irritável pelos critérios de Roma IV.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "Presença de muco nas fezes.",
        "explanation": "Questão anulada: presença de muco nas fezes pode ser vista na SII ou em colopatias orgânicas, contribuindo para a falta de gabarito inequívoco.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2021-2022-054",
    "code": "Q-ENARE2122-0054",
    "numeroOriginal": 54,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Emergências Pediátricas e Proteção Infantil",
    "subtema": "Acidentes, Intoxicações e Maus-Tratos na Infância",
    "temaSlug": "ped-emerg-ped",
    "subtemaSlug": "ped-emerg-ped-acidentes-intoxicacoes-e-maus-tratos-na-infancia",
    "tags": [
      "picada-de-abelha",
      "envenenamento",
      "anafilaxia",
      "rabdomiolise"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre as picadas de abelhas, assinale a alternativa correta.",
    "gabaritoOficial": "D",
    "comentarioGeral": "Múltiplas picadas de abelha (acidentes por enxames) inoculam grande carga de veneno (melitina e fosfolipase A2), podendo desencadear síndrome de envenenamento sistêmico grave com hemólise intravascular, rabdomiólise, lesão renal aguda e manifestações neurológicas, independentemente de hipersensibilidade prévia mediada por IgE.",
    "perolaClinica": "Na picada de abelha, os ferrões devem ser removidos por raspagem (não pinçamento, que comprime a bolsa de veneno); na anafilaxia, a adrenalina IM é a primeira linha.",
    "referencias": [
      "Ministério da Saúde — Manual de Diagnóstico e Tratamento de Acidentes por Animais Peçonhentos",
      "SBP — Tratado de Pediatria: Acidentes por Himenópteros"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 15,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "Nos acidentes causados por enxame, a retirada dos ferrões da pele deve ser feita por pinçamento.",
        "explanation": "Incorreta. O pinçamento pode comprimir a glândula de veneno aderida ao ferrão e inocular mais peçonha; recomenda-se raspagem lateral com lâmina/cartão.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "Mais de 70% dos indivíduos que apresentaram grandes reações localizadas terão reações sistêmicas, com anafilaxia 2 a 3 minutos após a picada.",
        "explanation": "Incorreta. Grandes reações locais têm baixo risco (cerca de 5–10%) de evoluir para reações sistêmicas graves em exposições subsequentes.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "A intensidade da reação inicial não está relacionada com a sensibilização e maior risco às exposições subsequentes.",
        "explanation": "Incorreta. Reações sistêmicas prévias e maior sensibilização aumentam o risco de anafilaxia em novas picadas.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "Os acidentes com enxames podem desencadear quadro tóxico generalizado, com manifestações como hemólise intravascular e rabdomiólise, alterações neurológicas e insuficiência renal aguda.",
        "explanation": "Correta. Acidentes maciços por enxames causam toxicidade sistêmica direta por grande volume de veneno, cursando com rabdomiólise, hemólise, IRA e alterações neurológicas.",
        "communityPct": 36.8
      },
      {
        "letter": "E",
        "text": "Os glicocorticoides e anti-histamínicos são a melhor opção terapêutica para controlar reações como urticária gigante e broncoespasmo.",
        "explanation": "Incorreta. Em reações sistêmicas com broncoespasmo (anafilaxia), a droga de escolha imediata é a adrenalina intramuscular.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Toxicidade sistêmica nos acidentes por múltiplas picadas de abelhas vs. manejo da anafilaxia.",
      "raciocinioChave": "Diferenciar reação alérgica mediada por IgE (tratada com adrenalina IM) da síndrome tóxica por enxame (hemólise, rabdomiólise e IRA).",
      "armadilhaBanca": "Acreditar que corticoides/anti-histamínicos tratam broncoespasmo anafilático ou que pinçar o ferrão é a técnica correta."
    },
    "mapaDistratores": {
      "A": "Inverte a técnica correta de remoção do ferrão (raspagem vs. pinçamento).",
      "B": "Superestima dramaticamente o risco de anafilaxia após reação local extensa.",
      "C": "Nega a associação entre sensibilização prévia e risco recorrente.",
      "E": "Substitui adrenalina IM por corticoides e anti-histamínicos no broncoespasmo."
    }
  },
  {
    "id": "q-enare-2021-2022-055",
    "code": "Q-ENARE2122-0055",
    "numeroOriginal": 55,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Pneumologia Pediátrica",
    "subtema": "Pneumonia Adquirida na Comunidade em Pediatria",
    "temaSlug": "ped-pneumo-ped",
    "subtemaSlug": "ped-pneumo-ped-pneumonia-adquirida-na-comunidade-em-pediatria",
    "tags": [
      "pneumonia-pediatrica",
      "tiragem-subcostal",
      "criterios-de-internacao",
      "aidpi"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Você está atendendo, na emergência, um paciente de 2 anos. A queixa é de tosse, dor abdominal e febre. A febre iniciou há 36 horas, cessa com antitérmicos, mas volta após 4 a 6 horas, com pico máximo de 38,5ºC. O paciente teve 4 episódios de vômitos, está inapetente, mas aceitando bem líquidos via oral. Ao exame físico, tem alguns estertores em bases pulmonares, tiragem subcostal e taquipneia. Após o diagnóstico de pneumonia, é indicada a internação hospitalar. Qual dos dados clínicos do paciente indica a internação?",
    "gabaritoOficial": "B",
    "comentarioGeral": "Na Pneumonia Adquirida na Comunidade (PAC) em crianças, a presença de tiragem subcostal define pneumonia grave pelas diretrizes da OMS/AIDPI e do Ministério da Saúde/SBP, indicando internação hospitalar imediata para oxigenoterapia e antibioticoterapia parenteral conforme gravidade. A taquipneia isolada sem tiragem ou sinais gerais de perigo permite tratamento ambulatorial acima de 2 meses de idade.",
    "perolaClinica": "Na criança de 2 meses a 5 anos, taquipneia isolada = PAC (ambulatorial); tiragem subcostal = PAC grave (indicação clássica de internação hospitalar).",
    "referencias": [
      "SBP — Diretrizes Brasileiras em Pneumonia Adquirida na Comunidade em Pediatria",
      "Ministério da Saúde / OMS — AIDPI: Atenção Integrada às Doenças Prevalentes na Infância"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 15,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "A curva térmica.",
        "explanation": "Incorreta. A febre recorrente a cada 4–6 horas isoladamente faz parte do quadro habitual e não indica internação.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "A tiragem subcostal.",
        "explanation": "Correta. A tiragem subcostal traduz aumento importante do trabalho respiratório e é critério formal de internação na PAC pediátrica.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "A presença de dor abdominal.",
        "explanation": "Incorreta. Dor abdominal referida é comum em pneumonias de lobo inferior e não indica internação por si só.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "A inapetência e os vômitos.",
        "explanation": "Incorreta. O paciente está aceitando bem líquidos via oral, afastando incapacidade de ingerir líquidos.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "A presença dos estertores em bases pulmonares.",
        "explanation": "Incorreta. Estertores pulmonares apoiam o diagnóstico, mas não definem gravidade nem necessidade de internação.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Critérios clínicos de internação na pneumonia adquirida na comunidade em pediatria.",
      "raciocinioChave": "Identificar a tiragem subcostal como marcador objetivo de desconforto respiratório grave e necessidade de hospitalização.",
      "armadilhaBanca": "Confundir sintomas gerais (febre, vômitos com boa aceitação oral, dor abdominal) com critérios absolutos de internação."
    },
    "mapaDistratores": {
      "A": "Febre isolada em criança hidratada não determina internação.",
      "C": "Sintoma associado frequente sem valor de critério de gravidade.",
      "D": "A boa aceitação hídrica oral afasta desidratação grave ou recusa alimentar.",
      "E": "Achado semiológico esperado na PAC, não critério de hospitalização."
    }
  },
  {
    "id": "q-enare-2021-2022-056",
    "code": "Q-ENARE2122-0056",
    "numeroOriginal": 56,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Cardiologia, Hematologia e Oncologia Pediátrica",
    "subtema": "Neoplasias Pediátricas",
    "temaSlug": "ped-cardio-hemato-ped",
    "subtemaSlug": "ped-cardio-hemato-ped-neoplasias-pediatricas",
    "tags": [
      "linfonodomegalia",
      "recem-nascido",
      "sinais-de-alarme",
      "pediatria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Distinguir um linfonodo inflamatório de um neoplásico pode ser um desafio para o pediatra. Qual das situações a seguir sugere benignidade, sem necessidade de investigação?",
    "gabaritoOficial": "A",
    "comentarioGeral": "Em recém-nascidos, a ausência de linfonodos palpáveis é o achado fisiológico esperado; qualquer linfonodomegalia palpável no período neonatal merece investigação cuidadosa (infecções congênitas, sepse, neoplasias). Linfonodos epitrocleares > 0,5 cm, inguinais > 1,5 cm, linfonodomegalia em duas ou mais cadeias não contíguas e linfonodomegalia com febre prolongada (> 7 dias) são sinais de alerta para investigação.",
    "perolaClinica": "Limites de normalidade linfonodal em crianças: cervical/axilar até 1 cm, inguinal até 1,5 cm e epitroclear até 0,5 cm; supraclavicular ou em RN é sempre patológico até prova em contrário.",
    "referencias": [
      "SBP — Tratado de Pediatria (5ª ed.): Diagnóstico Diferencial das Linfonodomegalias",
      "Nelson Textbook of Pediatrics (21st ed.): Lymphadenopathy"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 16,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Ausência de linfonodos palpáveis em recém- nascidos.",
        "explanation": "Correta. A ausência de linfonodos palpáveis em recém-nascidos é o padrão normal esperado e não requer investigação.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "Nódulo linfático maior que 1 cm, em dois locais anatômicos.",
        "explanation": "Incorreta. Adenomegalia > 1 cm acometendo dois ou mais sítios anatômicos não contíguos sugere doença sistêmica ou neoplásica e exige investigação.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Linfonodo epitroclear com 0,7 cm.",
        "explanation": "Incorreta. Linfonodos epitrocleares maiores que 0,5 cm são considerados patológicos em pediatria.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Linfonodo inguinal com 2 cm.",
        "explanation": "Incorreta. Na região inguinal, considera-se suspeito/patológico linfonodo maior que 1,5 cm (2 cm ultrapassa o limite).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Linfonodomegalia localizada, com febre por mais de 7 dias.",
        "explanation": "Incorreta. Linfonodomegalia associada a febre persistente (> 7 dias) é sinal de alerta para investigação etiológica.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Avaliação semiológica de linfonodomegalias na infância e limites de benignidade.",
      "raciocinioChave": "Aplicar os pontos de corte anatômicos por cadeia linfonodal e reconhecer que em RN o normal é não palpar linfonodos.",
      "armadilhaBanca": "Não recordar que os pontos de corte normais são 0,5 cm (epitroclear) e 1,5 cm (inguinal)."
    },
    "mapaDistratores": {
      "B": "Acometimento de múltiplos sítios > 1 cm é sinal de alarme sistêmico.",
      "C": "Linfonodo epitroclear ≥ 0,5 cm é suspeito e requer investigação.",
      "D": "Linfonodo inguinal ≥ 1,5 cm ultrapassa o limite fisiológico.",
      "E": "Febre prolongada associada à adenopatia é critério clássico de alerta."
    }
  },
  {
    "id": "q-enare-2021-2022-057",
    "code": "Q-ENARE2122-0057",
    "numeroOriginal": 57,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Puericultura, Crescimento e Nutrição",
    "subtema": "Endocrinologia Pediátrica e Diabetes na Infância",
    "temaSlug": "ped-puericultura",
    "subtemaSlug": "ped-puericultura-endocrinologia-pediatrica-e-diabetes-na-infancia",
    "tags": [
      "cetoacidose-diabetica",
      "acidose-metabolica",
      "anion-gap",
      "diabetes-tipo-1"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um paciente, em idade escolar, apresenta queixa de dor abdominal intensa, náuseas, vômitos, anorexia e sonolência. Refere sentir muita sede e, ao exame físico, está desidratado. Também foram percebidos hálito cetônico e hiperventilação (respiração de Kussmaul). Qual das seguintes opções é o resultado esperado na gasometria, de acordo com a principal suspeita diagnóstica?",
    "gabaritoOficial": "D",
    "comentarioGeral": "Escolar com dor abdominal intensa, vômitos, polidipsia, desidratação, hálito cetônico e respiração de Kussmaul apresenta quadro clássico de Cetoacidose Diabética (CAD) como primodescompensação ou descompensação do DM1. O acúmulo de cetoácidos (beta-hidroxibutirato e acetoacetato) produz acidose metabólica normoclorêmica com ânion gap elevado.",
    "perolaClinica": "Na CAD, a respiração de Kussmaul é compensação respiratória (hipocapnia secundária) para uma acidose metabólica com ânion gap elevado pelo acúmulo de cetoácidos.",
    "referencias": [
      "SBP — Cetoacidose Diabética na Infância e Adolescência",
      "ISPAD Clinical Practice Consensus Guidelines — Diabetic Ketoacidosis"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 16,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Alcalose respiratória.",
        "explanation": "Incorreta. A hiperventilação (Kussmaul) é compensatória à acidose metabólica, não um distúrbio respiratório primário.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Alcalose metabólica.",
        "explanation": "Incorreta. Apesar dos vômitos, o acúmulo maciço de cetoácidos determina acidose metabólica.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Acidose metabólica com redução do ânion gap.",
        "explanation": "Incorreta. O acúmulo de ânions não mensurados (cetoácidos) eleva — e não reduz — o ânion gap.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Acidose metabólica com elevação do ânion gap.",
        "explanation": "Correta. A cetoacidose diabética cursa tipicamente com acidose metabólica com ânion gap aumentado.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "Acidose respiratória.",
        "explanation": "Incorreta. Na CAD ocorre redução compensatória da PaCO2 (hiperventilação), não retenção de CO2.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Distúrbio ácido-básico característico da cetoacidose diabética na infância.",
      "raciocinioChave": "Reconhecer a tríade clínica da CAD e associar o acúmulo de cetoácidos à acidose metabólica com ânion gap elevado.",
      "armadilhaBanca": "Confundir hiperventilação compensatória (Kussmaul) com alcalose respiratória primária ou confundir a direção do ânion gap."
    },
    "mapaDistratores": {
      "A": "Confunde compensação respiratória da acidose com distúrbio primário.",
      "B": "Foca nos vômitos ignorando hálito cetônico e Kussmaul.",
      "C": "Inverte o comportamento do ânion gap na cetoacidose.",
      "E": "Contradiz a taquipneia/hiperpneia de Kussmaul."
    }
  },
  {
    "id": "q-enare-2021-2022-058",
    "code": "Q-ENARE2122-0058",
    "numeroOriginal": 58,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Puericultura, Crescimento e Nutrição",
    "subtema": "Puberdade Normal, Precoce e Atrasada",
    "temaSlug": "ped-puericultura",
    "subtemaSlug": "ped-puericultura-puberdade-normal-precoce-e-atrasada",
    "tags": [
      "adolescente",
      "sigilo-medico",
      "anticoncepcao",
      "etica-pediatrica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Uma adolescente de 16 anos pede para que sua mãe dê licença, durante a consulta, para que ela tire algumas dúvidas com seu pediatra. Após a mãe se retirar, a paciente conta que iniciou a vida sexual com seu namorado e que gostaria de usar anticoncepcional oral (ACO), mas sem que sua mãe saiba. Nesse caso, qual das seguintes opções é a conduta mais adequada do médico quanto à prescrição de anticoncepcional oral?",
    "gabaritoOficial": "D",
    "comentarioGeral": "Segundo o Código de Ética Médica (art. 74), o Estatuto da Criança e do Adolescente e as recomendações da SBP/FEBRASGO, o adolescente capaz de discernimento tem direito ao atendimento em privacidade e ao sigilo médico, inclusive para prescrição de métodos contraceptivos. A quebra de sigilo só se justifica se houver risco real à vida ou à saúde que o adolescente não consiga conduzir sozinho (como violência sexual ou ideação suicida).",
    "perolaClinica": "A prescrição de anticoncepcional a adolescente com discernimento não exige autorização dos pais e está protegida pelo sigilo médico (art. 74 do CEM / SBP).",
    "referencias": [
      "CFM — Código de Ética Médica (Art. 74)",
      "SBP — Guia Prático de Atualização: Consulta do Adolescente e Sigilo Médico"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 16,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "O sigilo médico, nessa situação, pode ser quebrado, uma vez que a paciente está sob risco de engravidar ou de contrair infecção sexualmente transmissível.",
        "explanation": "Incorreta. A iniciação sexual consensual e a solicitação de contracepção não configuram justificativa ética para quebra de sigilo.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "O pediatra pode prescrever o ACO, mas somente com o consentimento da mãe.",
        "explanation": "Incorreta. Exigir consentimento materno viola o direito à privacidade e pode afastar a adolescente do cuidado preventivo.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "O pediatra pode prescrever o ACO, mas, após a consulta, deve comunicar sua conduta à mãe, em segredo.",
        "explanation": "Incorreta. Comunicar à mãe sem anuência da paciente configura quebra injustificada de sigilo médico.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "O pediatra pode prescrever o ACO, respeitando a vontade da paciente em manter o assunto em sigilo.",
        "explanation": "Correta. A prescrição de ACO deve ser realizada respeitando o sigilo da adolescente capaz, além de orientar sobre prevenção combinada de ISTs.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "O pediatra deve conversar sobre opções contraceptivas, mas não deve prescrever ACO, por se tratar de adolescente.",
        "explanation": "Incorreta. Recusar prescrição de contracepção eficaz aumenta o risco de gravidez não planejada na adolescência.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Sigilo médico e autonomia do adolescente na prescrição de contraceptivos.",
      "raciocinioChave": "Adolescente de 16 anos com discernimento solicitando contracepção tem direito à prescrição sigilosa sem ciência obrigatória dos pais.",
      "armadilhaBanca": "Achar que menor de idade exige sempre autorização parental ou que risco sexual consensual autoriza quebra de sigilo."
    },
    "mapaDistratores": {
      "A": "Amplia indevidamente as exceções de quebra de sigilo (que exigem risco grave/violência).",
      "B": "Condiciona ato preventivo essencial à autorização materna.",
      "C": "Configura violação direta do sigilo profissional.",
      "E": "Omite assistência contraceptiva necessária por faixa etária."
    }
  },
  {
    "id": "q-enare-2021-2022-059",
    "code": "Q-ENARE2122-0059",
    "numeroOriginal": 59,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Emergências Pediátricas e Proteção Infantil",
    "subtema": "Acidentes, Intoxicações e Maus-Tratos na Infância",
    "temaSlug": "ped-emerg-ped",
    "subtemaSlug": "ped-emerg-ped-acidentes-intoxicacoes-e-maus-tratos-na-infancia",
    "tags": [
      "intoxicacao-exogena",
      "descongestionante-nasal",
      "toxindrome-simpatomimetica",
      "pediatria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Menino de 1 ano dá entrada em hospital após quadro convulsivo. Ao exame físico, apresenta midríase, taquicardia, sudorese, hipertensão, piloereção e hiper-reflexia. Na anamnese, a mãe conta que o paciente está, há 2 dias, com obstrução nasal e espirros e, por estar com dificuldade para dormir devido à obstrução, usou medicamento em gotas que tinha em casa, nas narinas da criança. Após seu uso, o paciente iniciou o quadro atual. Considerando o agente farmacológico provável, trata-se de uma",
    "gabaritoOficial": "A",
    "comentarioGeral": "Lactente de 1 ano evoluindo com midríase, taquicardia, hipertensão, sudorese, piloereção, hiper-reflexia e convulsão após uso tópico de gotas nasais apresenta toxíndrome simpatomimética (adrenérgica) clássica por descongestionante nasal (como fenilefrina, nafazolina ou oximetazolina em superdosagem/absorção sistêmica). Diferencia-se da síndrome anticolinérgica principalmente pela presença de sudorese intensa (na anticolinérgica a pele é seca e ruborizada).",
    "perolaClinica": "Simpatomimética vs. anticolinérgica: ambas causam midríase, taquicardia e agitação, mas a simpatomimética cursa com sudorese (pele úmida), enquanto a anticolinérgica cursa com pele seca e retenção urinária.",
    "referencias": [
      "SBP — Toxicologia Pediátrica: Intoxicações por Descongestionantes Nasais",
      "Nelson Textbook of Pediatrics (21st ed.): Poisoning and Toxidromes"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 17,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "toxíndrome simpatomimética, que resulta da estimulação de nervos simpáticos (alfa e beta-adrenérgicos) mediada pelas catecolaminas noradrenalina e adrenalina.",
        "explanation": "Correta. A estimulação adrenérgica alfa e beta explica hipertensão, taquicardia, midríase, sudorese, piloereção, hiper-reflexia e convulsão após uso de descongestionante nasal.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "toxíndrome anticolinérgica, que resulta da inibição das fibras parassimpáticas pós- ganglionares que liberam a acetilcolina, das fibras autônomas pré-ganglionares, das placas mioneurais do músculo esquelético e de certas sinapses do sistema nervoso central.",
        "explanation": "Incorreta. A toxíndrome anticolinérgica cursa com pele e mucosas secas, rubor facial e diminuição de ruídos hidroaéreos, sem sudorese.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "toxíndrome anticolinesterásica, em que ocorre inibição da enzima acetilcolinesterase, levando a um acúmulo da acetilcolina nos receptores colinérgicos muscarínicos e nicotínicos.",
        "explanation": "Incorreta. A síndrome anticolinesterásica (organofosforados/carbamatos) cursa com miose, bradicardia ou taquicardia, sialorreia, broncorreia e fasciculações.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "toxíndrome depressiva, que resulta da interferência na função adrenérgica do SNC, principalmente nos neurônios noradrenérgicos centrais.",
        "explanation": "Incorreta. Agentes depressores (inclusive derivados imidazolínicos em fase tardia ou clonidina) causariam miose, bradicardia, hipotensão e depressão do sensório.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "toxíndrome extrapiramidal, que resulta do aumento da ação da acetilcolina nas sinapses muscarínicas e do antagonismo da dopamina no SNC.",
        "explanation": "Incorreta. A síndrome extrapiramidal manifesta-se com distonia aguda, acatisia e parkinsonismo, sem hipertensão/midríase/sudorese adrenérgica.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Reconhecimento da toxíndrome simpatomimética após exposição a descongestionante nasal tópico em pediatria.",
      "raciocinioChave": "Midríase + taquicardia + hipertensão + sudorese + piloereção = síndrome simpatomimética.",
      "armadilhaBanca": "Confundir com síndrome anticolinérgica (esquecendo que sudorese aponta para adrenérgica) ou focar na ação depressora central tardia da nafazolina quando os sinais descritos são adrenérgicos."
    },
    "mapaDistratores": {
      "B": "Confunde toxíndrome adrenérgica com anticolinérgica (que cursa com anidrose).",
      "C": "Associa a miose e hipersecreção colinérgica, opostas ao quadro.",
      "D": "Descreve mecanismo depressor central incompatível com hipertensão e hiper-reflexia.",
      "E": "Refere-se a bloqueio dopaminérgico (distonia), alheio ao caso."
    }
  },
  {
    "id": "q-enare-2021-2022-060",
    "code": "Q-ENARE2122-0060",
    "numeroOriginal": 60,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Cardiologia, Hematologia e Oncologia Pediátrica",
    "subtema": "Neoplasias Pediátricas",
    "temaSlug": "ped-cardio-hemato-ped",
    "subtemaSlug": "ped-cardio-hemato-ped-neoplasias-pediatricas",
    "tags": [
      "tumor-de-wilms",
      "nefroblastoma",
      "oncologia-pediatrica",
      "anaplasia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em relação ao nefroblastoma (Tumor de Wilms), é correto afirmar que",
    "gabaritoOficial": "B",
    "comentarioGeral": "O nefroblastoma (Tumor de Wilms) é o tumor renal mais comum da infância, com pico entre 2 e 5 anos e manifestação clássica como massa abdominal assintomática em criança com bom estado geral. A presença de histologia anaplásica (especialmente anaplasia difusa, e mesmo quando focal ou em estádios iniciais) é o principal fator histológico associado a maior agressividade, quimiorresistência e pior prognóstico.",
    "perolaClinica": "No Tumor de Wilms: massa abdominal indolor que não cruza a linha média (pico 2–5 anos); biópsia pré-operatória é evitada por risco de ruptura/upstaging, e anaplasia indica histologia desfavorável.",
    "referencias": [
      "SBP / SOBOPE — Diretrizes de Tumores Renais na Infância (Tumor de Wilms)",
      "Nelson Textbook of Pediatrics (21st ed.): Wilms Tumor"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 17,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "tem seu pico de incidência em crianças maiores de 5 anos.",
        "explanation": "Incorreta. O pico de incidência ocorre antes dos 5 anos (sobretudo entre 2 e 4 anos de idade).",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "é mais agressivo na presença de anaplasia, mesmo quando focal e em tumores localizados (estádios I e II).",
        "explanation": "Correta. A anaplasia confere comportamento biológico mais agressivo e pior prognóstico, impactando a estratificação mesmo em estádios iniciais.",
        "communityPct": 36.8
      },
      {
        "letter": "C",
        "text": "se manifesta mais comumente como massa abdominal muito dolorosa, acompanhada de hematúria macroscópica.",
        "explanation": "Incorreta. Tipicamente apresenta-se como massa abdominal firme, unilateral e assintomática (indolor), frequentemente notada pelos pais ao banho.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "exige, para seu diagnóstico, a realização de biópsia percutânea nos casos suspeitos de idade compatível.",
        "explanation": "Incorreta. A biópsia percutânea não é obrigatória de rotina e geralmente é evitada pelo risco de disseminação tumoral e mudança para estádio III.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "é o tumor sólido mais comum no recém- nascido.",
        "explanation": "Incorreta. No recém-nascido, o tumor renal mais comum é o nefroma mesoblástico congênito (e, entre tumores sólidos em geral, o neuroblastoma/teratoma).",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Características clínicas, diagnósticas e prognósticas do nefroblastoma (Tumor de Wilms).",
      "raciocinioChave": "Associar histologia desfavorável (anaplasia) ao pior prognóstico e lembrar da contraindicação relativa à biópsia de rotina.",
      "armadilhaBanca": "Achar que biópsia percutânea é obrigatória ou confundir com o neuroblastoma (massa dolorosa/estado geral comprometido)."
    },
    "mapaDistratores": {
      "A": "Desloca o pico etário típico (2–5 anos) para crianças maiores.",
      "C": "Descreve massa muito dolorosa, contrariando a apresentação tipicamente assintomática.",
      "D": "Propõe biópsia percutânea rotineira, evitada pelo risco de ruptura capsular.",
      "E": "Confunde Wilms com nefroma mesoblástico congênito / neuroblastoma neonatal."
    }
  },
  {
    "id": "q-enare-2021-2022-061",
    "code": "Q-ENARE2122-0061",
    "numeroOriginal": 61,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Parto, Prematuridade e Puerpério",
    "subtema": "Partograma e Distocias",
    "temaSlug": "go-parto",
    "subtemaSlug": "go-parto-partograma-e-distocias",
    "tags": [
      "partograma",
      "trabalho-de-parto",
      "dilatacao-cervical",
      "obstetricia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O partograma é um gráfico no qual são anotadas a progressão do trabalho de parto e as condições materno-fetais. Analise o seguinte partograma e assinale a alternativa correspondente com o padrão encontrado.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Na análise do partograma apresentado, a curva de dilatação cervical (triângulos pretos) evolui a partir dos 4 cm sempre à esquerda da linha de alerta (atingindo 6 cm na 5ª hora, 9 cm na 7ª hora e 10 cm na 8ª hora, velocidade ≥ 1 cm/hora). Concomitantemente, há progressão contínua da descida da apresentação fetal (de -3 para +1 de DeLee com rotação interna), batimentos cardiofetais normais (120–140 bpm) e dinâmica uterina eficiente, caracterizando trabalho de parto fisiológico (eutócico).",
    "perolaClinica": "No partograma, dilatação ≥ 1 cm/hora permanecendo à esquerda da linha de alerta com descida progressiva da apresentação e vitalidade preservada define evolução fisiológica.",
    "referencias": [
      "FEBRASGO — Assistência ao Trabalho de Parto e Partograma",
      "Ministério da Saúde — Diretrizes Nacionais de Assistência ao Parto Normal"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 18,
    "hasPdfFigure": true,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "clinicalImage": {
      "url": "/assets/exams/enare-2021-2022/q061.png",
      "modality": "Imagem Clínica",
      "caption": "Figura clínica — ENARE 2021-2022 Q061",
      "aspectRatio": "1:1"
    },
    "alternativas": [
      {
        "letter": "A",
        "text": "Fase ativa prolongada.",
        "explanation": "Incorreta. Fase ativa prolongada ocorre quando a dilatação evolui a menos de 1 cm/hora e cruza a linha de alerta.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Parada secundária da descida.",
        "explanation": "Incorreta. Parada secundária da descida exige dois toques consecutivos separados por pelo menos 1 hora na mesma altura após dilatação total.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Desproporção cefálo-pélvica.",
        "explanation": "Incorreta. Na desproporção cefalopélvica há parada da dilatação e/ou da descida apesar de dinâmica uterina adequada, cruzando alerta/ação.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Distócia funcional.",
        "explanation": "Incorreta. As contrações uterinas progridem adequadamente (até 4–5 contrações fortes em 10 min) com boa resposta cervical.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Trabalho de parto fisiológico.",
        "explanation": "Correta. A curva de dilatação permanece à esquerda da linha de alerta e a apresentação progride continuamente até +1 de DeLee.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Interpretação gráfica do partograma na fase ativa do trabalho de parto.",
      "raciocinioChave": "Verificar posição da curva de dilatação frente à linha de alerta/ação e acompanhar a descida fetal nos planos de DeLee.",
      "armadilhaBanca": "Confundir os dois registros iniciais em 3 cm (fase latente antes da abertura da linha de alerta em 4 cm) com fase ativa prolongada."
    },
    "mapaDistratores": {
      "A": "Ignora que a linha de alerta inicia em 4 cm e que toda a fase ativa ocorre à esquerda dela.",
      "B": "Não há estagnação da altura da apresentação após dilatação completa.",
      "C": "Ausência de cruzamento da linha de ação e progressão normal descartam DCP.",
      "D": "Padrão contrátil é vigoroso e eficaz."
    }
  },
  {
    "id": "q-enare-2021-2022-062",
    "code": "Q-ENARE2122-0062",
    "numeroOriginal": 62,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Sangramentos da Gestação",
    "subtema": "Descolamento Prematuro de Placenta",
    "temaSlug": "go-sangramento",
    "subtemaSlug": "go-sangramento-descolamento-prematuro-de-placenta",
    "tags": [
      "descolamento-prematuro-de-placenta",
      "sangramento-terceiro-trimestre",
      "tetania-uterina",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "Primigesta de 36 semanas refere sangramento vaginal em moderada quantidade, com alguns coágulos, associado à dor em cólica contínua e hiperidrose, há 30 minutos. Ao exame físico, a pressão arterial é de 132 × 84 mmHg, taquicardia, altura uterina de 30 cm, com sinais de tetania uterina, BCF = 118 bpm. Ao toque vaginal, o colo é pérvio para 2 cm e observa-se sangue escurecido com coágulos no canal vaginal. Nesse caso, está indicado(a)",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2021/2022. O quadro clínico de sangramento escurecido no 3º trimestre, dor abdominal contínua, taquicardia materna e hipertonia/tetania uterina com feto vivo (BCF 118 bpm) caracteriza Descolamento Prematuro de Placenta (DPP). A questão foi anulada porque, embora a via de resolução dependa da estabilidade e da iminência do parto (cesárea imediata se parto não iminente e feto vivo, ou amniotomia + parto vaginal se muito próximo do expulsivo), havia divergência técnica no enunciado/opções quanto à amniotomia imediata associada à cesárea versus indução.",
    "perolaClinica": "No DPP com feto vivo e parto não iminente, a conduta é resolução imediata por cesariana após estabilização hemodinâmica (e amniotomia se possível para reduzir sangramento retroplacentário/CIVD).",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo — Questão Anulada)",
      "FEBRASGO — Descolamento Prematuro de Placenta"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 18,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "inibição do parto e administração de corticoide.",
        "explanation": "Questão anulada: tocólise/inibição do parto é contraindicada no DPP pelo risco de agravamento do descolamento e choque hemorrágico.",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "monitorar a evolução do parto.",
        "explanation": "Conduta expectante é contraindicada diante de tetania uterina e instabilidade materna no DPP.",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "amniotomia e indução do parto.",
        "explanation": "Indução lenta não é adequada em DPP agudo com colo de apenas 2 cm e tetania uterina.",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "resolução com cesárea.",
        "explanation": "Questão anulada: embora a cesariana seja indicada no DPP com feto vivo fora do período expulsivo, falhas de formulação levaram à anulação oficial pela banca.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "profilaxia de sepse neonatal, ocitocina e monitorizar a evolução do parto.",
        "explanation": "Ocitocina em útero hipertônico/tetânico aumenta o risco de rotura uterina e sofrimento fetal.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2021-2022-063",
    "code": "Q-ENARE2122-0063",
    "numeroOriginal": 63,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Intercorrências Clínicas e Infecciosas na Gestação",
    "subtema": "Infecções Congênitas na Gestação",
    "temaSlug": "go-intercorrencias",
    "subtemaSlug": "go-intercorrencias-infeccoes-congenitas-na-gestacao",
    "tags": [
      "toxoplasmose-gestacional",
      "teste-de-avidez-igg",
      "pre-natal",
      "obstetricia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "G1P0A1, idade gestacional de 9 semanas, volta à consulta de pré-natal trazendo os seguintes exames para toxoplasmose: IgG reagente e IgM reagente. Foi solicitado o teste de avidez IgG específico, que apresentou como resultado alta avidez. Nesse caso, devemos considerar",
    "gabaritoOficial": "E",
    "comentarioGeral": "Gestante com 9 semanas apresentando IgG e IgM reagentes para toxoplasmose deve realizar teste de avidez de IgG antes das 16 semanas. Resultado de alta avidez (> 60%) indica que a infecção materna foi adquirida há mais de 4 meses (ou seja, antes da concepção), descartando infecção aguda gestacional e dispensando espiramicina.",
    "perolaClinica": "Avidez de IgG alta com < 16 semanas de gestação indica infecção adquirida há mais de 4 meses (pré-concepcional), não havendo risco de transmissão vertical nesta gestação.",
    "referencias": [
      "Ministério da Saúde — Atenção ao Pré-Natal de Baixo Risco / Protocolo de Toxoplasmose Gestacional",
      "FEBRASGO — Toxoplasmose na Gestação"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 18,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "infecção aguda.",
        "explanation": "Incorreta. Infecção aguda cursa com baixa avidez de IgG (maturação recente dos anticorpos).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "infeção materna e fetal.",
        "explanation": "Incorreta. Como a infecção ocorreu antes da gestação (IG 9 semanas vs. infecção > 4 meses), não há infecção fetal aguda.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "paciente suscetível.",
        "explanation": "Incorreta. Gestante suscetível apresenta IgG e IgM não reagentes.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "infecção adquirida há menos de 4 meses.",
        "explanation": "Incorreta. Infecção adquirida há menos de 4 meses apresentaria baixa avidez de IgG.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "infecção adquirida há mais de 4 meses.",
        "explanation": "Correta. A alta avidez de IgG traduz anticorpos maduros produzidos por infecção ocorrida há mais de 4 meses.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Interpretação do teste de avidez de IgG para toxoplasmose no primeiro trimestre.",
      "raciocinioChave": "Alta avidez de IgG em gestante de 9 semanas comprova infecção antiga (> 4 meses), anterior à gravidez.",
      "armadilhaBanca": "Confundir alta avidez com infecção recente ou ignorar a idade gestacional de 9 semanas."
    },
    "mapaDistratores": {
      "A": "Inverte o significado de alta versus baixa avidez.",
      "B": "Assume transmissão vertical sem infecção materna aguda gestacional.",
      "C": "Desconhece o perfil sorológico da gestante suscetível (IgG-/IgM-).",
      "D": "Corresponde à interpretação de baixa avidez (< 30%)."
    }
  },
  {
    "id": "q-enare-2021-2022-064",
    "code": "Q-ENARE2122-0064",
    "numeroOriginal": 64,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Pré-Natal e Fisiologia Obstétrica",
    "subtema": "Avaliação da Vitalidade Fetal",
    "temaSlug": "go-prenatal",
    "subtemaSlug": "go-prenatal-avaliacao-da-vitalidade-fetal",
    "tags": [
      "cardiotocografia",
      "vitalidade-fetal",
      "obstetricia",
      "categoria-i-ii-iii"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A cardiotocografia (CTG) anteparto é um exame de vitalidade fetal. Consiste no registro, por cerca de 20 minutos, da frequência cardíaca fetal, das contrações uterinas e da movimentação fetal. Sobre esse exame, informe se é verdadeiro (V) ou falso (F) o que se afirma a seguir e assinale a alternativa com a sequência correta. ( ) São avaliados 4 parâmetros na cardiotocografia: frequência cardíaca fetal, oscilações da frequência cardíaca fetal, acelerações da frequência cardíaca fetal à movimentação materna e desacelerações da frequência cardíaca fetal. ( ) A FCF (Frequência Cardíaca Fetal) média é de 110 a 160 bpm. Classifica-se como taquicardia quando a frequência é maior que 160 bpm. ( ) A CTG é classificada em 3 categorias: categoria I como normal, categoria II como anormal e categoria III como indeterminada/atípica. ( ) Evitar período prévio de jejum prolongado para realização de CTG.",
    "gabaritoOficial": "D",
    "comentarioGeral": "Na cardiotocografia anteparto (CTG), avaliam-se linha de base da FCF (normal 110–160 bpm; taquicardia > 160 bpm), variabilidade da linha de base, acelerações transitórias (associadas à movimentação fetal — não materna) e desacelerações. Na classificação NICHD em 3 categorias, a Categoria I é normal, a Categoria II é indeterminada/atípica e a Categoria III é anormal (anemia/acidemia provável); além disso, recomenda-se evitar jejum materno prolongado antes do exame.",
    "perolaClinica": "Classificação NICHD da CTG: Categoria I = normal; Categoria II = indeterminada; Categoria III = anormal. A FCF normal varia de 110 a 160 bpm.",
    "referencias": [
      "FEBRASGO — Avaliação da Vitalidade Fetal / Cardiotocografia",
      "ACOG Practice Bulletin — Antepartum Fetal Surveillance"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 19,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "V – V – V – F.",
        "explanation": "Incorreta. A primeira assertiva erra ao citar movimentação materna em vez de fetal, e a terceira inverte Categoria II (indeterminada) e Categoria III (anormal).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "F – V – V – V.",
        "explanation": "Incorreta. A terceira assertiva é falsa porque Categoria II é indeterminada e Categoria III é anormal.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "V – V – F – V.",
        "explanation": "Incorreta. A primeira assertiva é falsa ao falar em 'movimentação materna' (a resposta aceleratória é à movimentação fetal).",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "F – V – F – V.",
        "explanation": "Correta. Sequência F – V – F – V: I falsa (movimentação fetal, não materna), II verdadeira (FCF 110–160 bpm, > 160 = taquicardia), III falsa (II = indeterminada, III = anormal) e IV verdadeira (evitar jejum prolongado).",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "V – V – V – V.",
        "explanation": "Incorreta. Há duas assertivas falsas (I e III) por troca de conceitos técnicos.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Parâmetros e categorização NICHD da cardiotocografia anteparto.",
      "raciocinioChave": "Checar cada detalhe nas assertivas de V/F: movimentação fetal (não materna) e ordem exata das Categorias I (normal), II (indeterminada) e III (anormal).",
      "armadilhaBanca": "Trocar Categoria II por III e deixar passar 'movimentação materna' na leitura rápida da primeira frase."
    },
    "mapaDistratores": {
      "A": "Não percebeu o erro em 'movimentação materna' nem a inversão entre Categorias II e III.",
      "B": "Aceitou como verdadeira a inversão das Categorias II e III.",
      "C": "Deixou passar o termo 'movimentação materna' na primeira assertiva.",
      "E": "Marcou todas como verdadeiras sem detectar as duas pegadinhas conceituais."
    }
  },
  {
    "id": "q-enare-2021-2022-065",
    "code": "Q-ENARE2122-0065",
    "numeroOriginal": 65,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Endócrina e Reprodutiva",
    "subtema": "Sangramento Uterino Anormal",
    "temaSlug": "go-gineco-endocrino",
    "subtemaSlug": "go-gineco-endocrino-sangramento-uterino-anormal",
    "tags": [
      "sangramento-uterino-anormal",
      "palm-coein",
      "figo",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "Referente ao Sangramento Uterino Anormal (SUA), analise as assertivas e assinale a alternativa correta. I. Segundo a FIGO (Federação Internacional de Ginecologia e Obstetrícia), o SUA pode ser classificado em causas estruturais e em não estruturais. II. As causas não estruturais incluem: malignidade, coagulopatias, ovulatória, endometrial e iatrogênicas. III. O sucesso do tratamento do SUA depende do diagnóstico etiológico. IV. Pequenos pólipos (< 0,5 cm) podem ser removidos ambulatoriamente usando instrumentos mecânicos de 5-Fr (tesoura afiada e/ou pinças de agarrar). Pólipos maiores (> 0,5 cm) podem ser removidos em bloco (pela ressecção da base da lesão de implantação com eletrodo monopolar ou bipolar) ou, alternativamente, seccionados em fragmentos.",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2021/2022. Pela classificação PALM-COEIN da FIGO, as causas estruturais são Pólipo, Adenomiose, Leiomioma e Malignidade/hiperplasia (PALM), enquanto as não estruturais são Coagulopatia, Ovulatória, Endometrial, Iatrogênica e Não classificada (COEIN) — portanto a assertiva II está incorreta ao incluir malignidade nas não estruturais. As assertivas I, III e IV estavam corretas, mas inconsistências de redação/gabarito preliminar motivaram a anulação oficial.",
    "perolaClinica": "No sistema PALM-COEIN da FIGO para SUA: PALM = causas estruturais (Pólipo, Adenomiose, Leiomioma, Malignidade); COEIN = não estruturais (Coagulopatia, Ovulatória, Endometrial, Iatrogênica, Não classificada).",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo — Questão Anulada)",
      "FIGO — Munro MG et al. PALM-COEIN classification system for abnormal uterine bleeding"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 19,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "Nenhuma das assertivas são corretas.",
        "explanation": "Questão anulada: as assertivas I, III e IV trazem conceitos verdadeiros sobre PALM-COEIN e manejo histeroscópico de pólipos.",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "Todas as assertivas são corretas.",
        "explanation": "Incorreta mesmo antes da anulação, pois a assertiva II inclui malignidade (grupo PALM estrutural) entre causas não estruturais.",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "Apenas a assertiva I é correta.",
        "explanation": "Incompleta frente às assertivas III e IV.",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "Apenas três assertivas são corretas.",
        "explanation": "Questão anulada pela banca devido a divergências na chave de respostas entre D e E.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "Apenas as assertivas I, III e IV são corretas.",
        "explanation": "Questão anulada: embora I, III e IV estejam corretas (3 assertivas corretas = também compatível com D), a dupla possibilidade entre D e E levou à anulação.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2021-2022-066",
    "code": "Q-ENARE2122-0066",
    "numeroOriginal": 66,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Síndromes Hipertensivas e Metabólicas na Gestação",
    "subtema": "Pré-Eclâmpsia, Eclâmpsia e Síndrome HELLP",
    "temaSlug": "go-shg",
    "subtemaSlug": "go-shg-pre-eclampsia-eclampsia-e-sindrome-hellp",
    "tags": [
      "pre-eclampsia-grave",
      "iminencia-de-eclampsia",
      "sulfato-de-magnesio",
      "obstetricia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Primigesta de 37 anos, tabagista, idade gestacional de 34 semanas, vai à maternidade queixando-se de cefaleia intensa, epigastralgia e alterações visuais. Exame físico: AFU 30 cm, MF +, DU negativa, PA 160/120 mmHg. O diagnóstico mais provável e a medicação indicada nesse momento são, respectivamente:",
    "gabaritoOficial": "D",
    "comentarioGeral": "Gestante com 34 semanas apresentando PA 160/120 mmHg associada a sintomas de deterioração clínica (cefaleia intensa, epigastralgia e alterações visuais — tríade clássica da iminência de eclâmpsia) fecha diagnóstico de pré-eclâmpsia com sinais de gravidade. A conduta prioritária imediata para neuroproteção materna e prevenção de convulsões é a administração de sulfato de magnésio (esquemas Zuspan ou Pritchard), associada a anti-hipertensivo de ação rápida (hidralazina IV ou nifedipino VO).",
    "perolaClinica": "Cefaleia, escotomas/alterações visuais e epigastralgia/dor em hipocôndrio direito em gestante hipertensa = iminência de eclâmpsia → sulfato de magnésio imediato.",
    "referencias": [
      "FEBRASGO — Pré-Eclâmpsia / Eclâmpsia (Protocolo 2021)",
      "Ministério da Saúde — Manual de Gestação de Alto Risco"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 19,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "síndrome HELLP e hidralazina intravenosa.",
        "explanation": "Incorreta. Não há exames laboratoriais confirmando hemólise, elevação de transaminases e plaquetopenia (HELLP), e a prioridade anticonvulsivante é o sulfato de magnésio.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "eclâmpsia e benzodiazepínico.",
        "explanation": "Incorreta. Eclâmpsia exige presença de convulsão tônico-clônica generalizada ou coma; benzodiazepínico não é primeira linha.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "pré-eclâmpsia grave e metildopa.",
        "explanation": "Incorreta. Metildopa é anti-hipertensivo de manutenção oral de início lento, inadequado para crise hipertensiva e sem ação profilática contra eclâmpsia.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "pré-eclâmpsia grave e sulfato de magnésio.",
        "explanation": "Correta. Pré-eclâmpsia grave (iminência de eclâmpsia), com indicação imediata de sulfato de magnésio.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "eclâmpsia e sulfato de magnésio.",
        "explanation": "Incorreta. Não há relato de crise convulsiva que caracterize eclâmpsia instalada.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico de pré-eclâmpsia com sinais de gravidade (iminência de eclâmpsia) e indicação de sulfato de magnésio.",
      "raciocinioChave": "Ausência de convulsão exclui eclâmpsia instalada; ausência de laboratório exclui HELLP; PA ≥ 160/110 + sintomas premonitórios exigem sulfato de magnésio.",
      "armadilhaBanca": "Confundir iminência de eclâmpsia com eclâmpsia já instalada ou usar metildopa na urgência hipertensiva."
    },
    "mapaDistratores": {
      "A": "Presume síndrome HELLP sem evidência laboratorial e omite o sulfato de magnésio.",
      "B": "Diagnostica eclâmpsia sem convulsão e indica benzodiazepínico.",
      "C": "Indica metildopa oral em emergência hipertensiva/iminência de eclâmpsia.",
      "E": "Classifica iminência de eclâmpsia como eclâmpsia consumada."
    }
  },
  {
    "id": "q-enare-2021-2022-067",
    "code": "Q-ENARE2122-0067",
    "numeroOriginal": 67,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Geral e Uroginecologia",
    "subtema": "Úlceras Genitais e ISTs em Ginecologia",
    "temaSlug": "go-gineco-geral",
    "subtemaSlug": "go-gineco-geral-ulceras-genitais-e-ists-em-ginecologia",
    "tags": [
      "cancro-mole",
      "haemophilus-ducreyi",
      "ulcera-genital",
      "ist"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "M.A.S, 26 anos, procurou o PA com queixa de lesão dolorosa em região genital com início há 4 dias. Ao exame, apresenta úlcera em região vulvar, com fundo purulento e dolorosa à palpação. Foi observado, ainda, um linfonodo aumentado na região inguinal esquerda, drenando secreção por orifício único. Qual é a principal hipótese diagnóstica?",
    "gabaritoOficial": "C",
    "comentarioGeral": "Úlcera genital dolorosa de fundo purulento/sujo associada a linfonodomegalia inguinal unilateral supurativa com fistulização por orifício único caracteriza o cancro mole (cancroide), causado pelo Haemophilus ducreyi. Trata-se com azitromicina 1 g VO em dose única (ou ceftriaxona IM).",
    "perolaClinica": "Fistulização inguinal: orifício único = Cancro mole (H. ducreyi, úlcera dolorosa purulenta); múltiplos orifícios ('em bico de regador') = Linfogranuloma venéreo (C. trachomatis L1–L3).",
    "referencias": [
      "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST",
      "FEBRASGO — Úlceras Genitais"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 20,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Herpes genital.",
        "explanation": "Incorreta. O herpes genital cursa tipicamente com vesículas agrupadas que evoluem para pequenas úlceras dolorosas de fundo limpo, sem bubão supurativo fistulizado.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Linfogranuloma venéreo.",
        "explanation": "Incorreta. No linfogranuloma venéreo, a úlcera inicial é indolor/fugaz e o bubão fistuliza por múltiplos orifícios ('em bico de regador').",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Cancro mole.",
        "explanation": "Correta. Cancro mole cursa com úlcera dolorosa de fundo purulento e linfadenite supurativa que drena por orifício único.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Sífilis (cancro duro).",
        "explanation": "Incorreta. A sífilis primária produz úlcera única, indolor, de fundo limpo e bordas endurecidas (cancro duro), com adenopatia não supurativa.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Donovanose.",
        "explanation": "Incorreta. A donovanose causa úlceras vegetantes, indolores, friáveis e de evolução crônica, sem adenopatia inguinal importante.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico diferencial das úlceras genitais e padrão de fistulização do bubão inguinal.",
      "raciocinioChave": "Úlcera dolorosa purulenta + bubão com drenagem por orifício único = cancro mole.",
      "armadilhaBanca": "Trocar cancro mole (orifício único) por linfogranuloma venéreo (múltiplos orifícios)."
    },
    "mapaDistratores": {
      "A": "Herpes forma vesículas/úlceras superficiais sem bubão supurativo.",
      "B": "LGV fistuliza por múltiplos orifícios e tem úlcera inicial indolor/efêmera.",
      "D": "Cancro duro é indolor, fundo limpo e sem supuração ganglionar.",
      "E": "Donovanose é indolor, crônica e cursa com pseudobubão, não abscesso."
    }
  },
  {
    "id": "q-enare-2021-2022-068",
    "code": "Q-ENARE2122-0068",
    "numeroOriginal": 68,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Endócrina e Reprodutiva",
    "subtema": "Fisiologia do Ciclo Menstrual e Amenorreias",
    "temaSlug": "go-gineco-endocrino",
    "subtemaSlug": "go-gineco-endocrino-fisiologia-do-ciclo-menstrual-e-amenorreias",
    "tags": [
      "amenorreia-primaria",
      "sindrome-de-morris",
      "cariotipo",
      "insensibilidade-androgenica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Assinale a alternativa com a associação correta entre a síndrome e o cariótipo.",
    "gabaritoOficial": "C",
    "comentarioGeral": "A Síndrome de Morris (insensibilidade completa aos androgênios ou feminização testicular) ocorre em indivíduos com cariótipo 46,XY e mutação no receptor de androgênios, cursando com fenótipo feminino, desenvolvimento mamário normal (aromatização periférica da testosterona), ausência de pelos pubianos/axilares e amenorreia primária sem útero (presença de hormônio antimülleriano pelos testículos).",
    "perolaClinica": "Síndrome de Morris = 46,XY (testículos, ausência de útero, mamas presentes, pelos ausentes); Turner = 45,X0; Rokitansky = 46,XX (agenesia mülleriana).",
    "referencias": [
      "FEBRASGO — Amenorreia Primária e Secundária",
      "Speroff's Clinical Gynecologic Endocrinology and Infertility"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 20,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Síndrome de Sheehan = 45, X0",
        "explanation": "Incorreta. A síndrome de Sheehan é necrose hipofisária pós-parto (não cromossômica); 45,X0 corresponde à síndrome de Turner.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Síndrome de Rokitansky = 47, XXX",
        "explanation": "Incorreta. Na síndrome de Mayer-Rokitansky-Küster-Hauser o cariótipo é feminino normal 46,XX.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Síndrome de Morris = 46, XY",
        "explanation": "Correta. Na síndrome de Morris (insensibilidade completa aos androgênios), o cariótipo é masculino 46,XY com fenótipo feminino.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "Síndrome de Turner = 47, XX, +21",
        "explanation": "Incorreta. A síndrome de Turner tem cariótipo 45,X0 (ou mosaicismos); 47,XX,+21 corresponde à síndrome de Down.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Síndrome de Kallmann = 46, XY",
        "explanation": "Incorreta. A síndrome de Kallmann (hipogonadismo hipogonadotrófico com anosmia) apresenta cariótipo normal concordante com o sexo (46,XX em mulheres).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Correlação entre síndromes de amenorreia primária e seus respectivos cariótipos.",
      "raciocinioChave": "Associar síndrome de Morris ao cariótipo 46,XY e identificar as trocas clássicas (Turner 45,X0, Rokitansky 46,XX, Down +21).",
      "armadilhaBanca": "Confundir Rokitansky (46,XX) com Morris (46,XY) ou Turner (45,X0) com trissomia do 21."
    },
    "mapaDistratores": {
      "A": "Associa necrose hipofisária adquirida ao cariótipo da síndrome de Turner.",
      "B": "Atribui trissomia do X (47,XXX) à agenesia mülleriana (46,XX).",
      "D": "Atribui o cariótipo da síndrome de Down à síndrome de Turner.",
      "E": "Desconsidera que em mulheres com Kallmann o cariótipo é 46,XX."
    }
  },
  {
    "id": "q-enare-2021-2022-069",
    "code": "Q-ENARE2122-0069",
    "numeroOriginal": 69,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Parto, Prematuridade e Puerpério",
    "subtema": "Indução do Parto e Gestação Pós-Termo",
    "temaSlug": "go-parto",
    "subtemaSlug": "go-parto-inducao-do-parto-e-gestacao-pos-termo",
    "tags": [
      "indice-de-bishop",
      "inducao-do-parto",
      "colo-uterino",
      "obstetricia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "São parâmetros utilizados para avaliar o colo uterino (índice de Bishop), EXCETO",
    "gabaritoOficial": "D",
    "comentarioGeral": "O Índice de Bishop avalia a favorabilidade do colo uterino antes da indução do trabalho de parto utilizando cinco parâmetros: dilatação cervical, apagamento (esvaecimento), consistência, posição do colo e altura da apresentação fetal (plano de DeLee). A coloração cervical (como o sinal de Chadwick/Jacquemier no início da gestação) não integra o escore.",
    "perolaClinica": "Os 5 critérios de Bishop: Dilatação, Apagamento, Consistência, Posição cervical e Altura da apresentação (DeLee). ≥ 9 (ou ≥ 6 em alguns protocolos) = colo favorável para ocitocina.",
    "referencias": [
      "FEBRASGO — Indução do Trabalho de Parto",
      "Zugaib Obstetrícia (4ª ed.): Indução do Parto"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 20,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "dilatação.",
        "explanation": "Incorreta. A dilatação cervical (em cm) é um dos cinco parâmetros do índice de Bishop.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "apagamento.",
        "explanation": "Incorreta. O apagamento/esvaecimento (%) integra diretamente o escore.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "consistência.",
        "explanation": "Incorreta. A consistência do colo (firme, média, amolecida) compõe o índice de Bishop.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "coloração.",
        "explanation": "Correta. A coloração do colo não faz parte do índice de Bishop (é avaliada por exame especular para sinais gravídicos precoces).",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "posição.",
        "explanation": "Incorreta. A posição do colo (posterior, central/média, anterior) compõe o índice de Bishop.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Parâmetros que compõem o Índice de Bishop na indução do parto.",
      "raciocinioChave": "Identificar que os 5 itens são dilatação, apagamento, consistência, posição e altura da apresentação, excluindo coloração.",
      "armadilhaBanca": "Não há pegadinha complexa; apenas lembrar que coloração não pertence ao toque obstétrico de Bishop."
    },
    "mapaDistratores": {
      "A": "Parâmetro real do índice de Bishop.",
      "B": "Parâmetro real do índice de Bishop.",
      "C": "Parâmetro real do índice de Bishop.",
      "E": "Parâmetro real do índice de Bishop."
    }
  },
  {
    "id": "q-enare-2021-2022-070",
    "code": "Q-ENARE2122-0070",
    "numeroOriginal": 70,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Oncologia Ginecológica e Mastologia",
    "subtema": "Rastreamento e Câncer de Mama",
    "temaSlug": "go-onco-go",
    "subtemaSlug": "go-onco-go-rastreamento-e-cancer-de-mama",
    "tags": [
      "mamografia",
      "bi-rads",
      "nodulo-mamario",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "E.F.R, 52 anos, com queixa de nódulo palpável e doloroso, notado há 1 mês. Ao exame físico: nódulo móvel, fibroelástico, de 3,0 cm. Traz exames de mamografia e ultrassonografia. Analise as imagens desse exame e assinale a alternativa que apresenta o achado, a categoria do BI-RADS® e a conduta. Figura 1. Imagem de um exame mamográfico. (SEABRA; LOURENÇO, 2013).",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2021/2022. O enunciado cita mamografia e ultrassonografia, mas apresenta imagem apenas de mamografia evidenciando lesão densa/calcificação grosseira em 'pipoca' (típica de fibroadenoma calcificado — BI-RADS 2), enquanto várias alternativas misturavam descrição ecográfica ('nódulo hipoecogênico', 'cisto simples') com a figura mamográfica, gerando incongruência entre texto e figura e motivando a anulação oficial.",
    "perolaClinica": "Na avaliação mamária, calcificações grosseiras em 'pipoca' na mamografia correspondem a fibroadenoma involuído (BI-RADS 2 — achado benigno, rotina habitual).",
    "referencias": [
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo — Questão Anulada)",
      "ACR BI-RADS Atlas (5th ed.) — Mammography"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 20,
    "hasPdfFigure": true,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "clinicalImage": {
      "url": "/assets/exams/enare-2021-2022/q070.png",
      "modality": "Imagem Clínica",
      "caption": "Figura clínica — ENARE 2021-2022 Q070",
      "aspectRatio": "4:3"
    },
    "alternativas": [
      {
        "letter": "A",
        "text": "Nódulo hipoecogênico, BI-RADS® 3; novos exames em 6 meses.",
        "explanation": "Questão anulada: 'nódulo hipoecogênico' é descritor ultrassonográfico, ausente na figura apresentada (mamografia).",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "Cisto simples; BI-RADS® 2; seguir rotina normal.",
        "explanation": "Questão anulada: 'cisto simples' também é achado ultrassonográfico e a imagem traz apenas mamografia.",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "Nódulo hipoecogênico; BI-RADS® 3; PAAF.",
        "explanation": "Questão anulada: incongruência entre o enunciado/imagem e os descritores das opções, além de PAAF não ser conduta padrão para BI-RADS 3.",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "Cisto espesso; BI-RADS® 2; novos exames em 6 meses.",
        "explanation": "Questão anulada: cisto espesso é descritor ultrassonográfico e não seria BI-RADS 2 com controle em 6 meses.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "Achados altamente suspeitos; necessita de histologia.",
        "explanation": "Questão anulada: a lesão densa calcificada grosseira na mamografia tem aspecto benigno clássico (fibroadenoma calcificado), incompatível com alta suspeição.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2021-2022-071",
    "code": "Q-ENARE2122-0071",
    "numeroOriginal": 71,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Parto, Prematuridade e Puerpério",
    "subtema": "Partograma e Distocias",
    "temaSlug": "go-parto",
    "subtemaSlug": "go-parto-partograma-e-distocias",
    "tags": [
      "forceps",
      "kielland",
      "variedade-transversa",
      "obstetricia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O fórcipe pode ser classificado, quanto à aplicação, de acordo com o nível de descida e à variedade de posição da apresentação fetal. Durante o período expulsivo prolongado do trabalho de parto, constata-se feto em variedade de posição OET e apresentação no plano +3 de DeLee. O fórcipe idealmente empregado para resolução desse parto é",
    "gabaritoOficial": "A",
    "comentarioGeral": "Em período expulsivo prolongado com polo cefálico no plano +3 de DeLee e variedade de posição transversa (OET — occipito-esquerda transversa), há necessidade de grande rotação (90°) antes da tração. O fórcipe de Kielland é especificamente projetado para grandes rotações (variedades transversas ou posteriores), pois possui curvatura pélvica mínima e articulação deslizante que corrige o assinclitismo.",
    "perolaClinica": "Indicação clássica dos fórcipes: Simpson = tração (OP/OA/oblíquas até 45°); Kielland = grandes rotações (transversas e posteriores, > 45°); Piper = cabeça derradeira no parto pélvico.",
    "referencias": [
      "FEBRASGO — Parto Operatório Vaginal (Fórcipe e Vácuo-extrator)",
      "Zugaib Obstetrícia (4ª ed.): Fórcipe Obstétrico"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 20,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Kielland.",
        "explanation": "Correta. O fórcipe de Kielland possui articulação deslizante e curvatura pélvica reduzida, ideal para rotação de 90° em variedade transversa (OET).",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "Simpson.",
        "explanation": "Incorreta. O fórcipe de Simpson é indicado para tração em variedades anteriores (OP) ou oblíquas com rotação ≤ 45°.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Piper.",
        "explanation": "Incorreta. O fórcipe de Piper é utilizado para extração da cabeça derradeira em apresentação pélvica.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Barton.",
        "explanation": "Incorreta. O fórcipe de Barton é um modelo especial articulado pouco usado atualmente (concebido para transversas altas, não sendo a escolha clássica para +3 de DeLee).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Elliot.",
        "explanation": "Incorreta. O fórcipe de Elliot tem indicação semelhante ao de Simpson (curvatura cefálica mais fechada para cabeças arredondadas, sem indicação preferencial para rotação de 90°).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Escolha do tipo de fórcipe conforme variedade de posição fetal.",
      "raciocinioChave": "Variedade transversa (OET) exige rotação de 90° -> fórcipe rotador de Kielland.",
      "armadilhaBanca": "Marcar Simpson por ser o fórcipe mais comum, esquecendo que OET requer rotação de 90°."
    },
    "mapaDistratores": {
      "B": "Simpson não realiza grandes rotações (90°) com segurança.",
      "C": "Piper é exclusivo para cabeça derradeira na apresentação pélvica.",
      "D": "Barton não é a escolha clássica de prova para OET em plano +3.",
      "E": "Elliot é fórcipe de tração, não rotador clássico."
    }
  },
  {
    "id": "q-enare-2021-2022-072",
    "code": "Q-ENARE2122-0072",
    "numeroOriginal": 72,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Pré-Natal e Fisiologia Obstétrica",
    "subtema": "Diagnóstico de Gravidez e Modificações Fisiológicas",
    "temaSlug": "go-prenatal",
    "subtemaSlug": "go-prenatal-diagnostico-de-gravidez-e-modificacoes-fisiologicas",
    "tags": [
      "manobras-de-leopold",
      "estatica-fetal",
      "obstetricia",
      "exame-fisico"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O exame físico obstétrico consiste em inspeção, palpação, ausculta e, se necessário, toque. Quanto à palpação, devemos frisar a avaliação do útero e do seu conteúdo, visando ao reconhecimento do feto nele contido, sua apresentação e posição. Para sistematizar a técnica de palpação, são consideradas diversas fases (manobras de Leopold-Zweifel). Sobre essas fases, assinale a alternativa correta.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Nas manobras de Leopold-Zweifel: 1º tempo palpa o fundo uterino (situação fetal: longitudinal, transversa ou oblíqua); 2º tempo desliza as mãos pelas laterais do útero (posição fetal: dorso à esquerda ou à direita — com os membros no lado oposto); 3º tempo (Pawlick) avalia a apresentação e mobilidade do polo inferior; e 4º tempo (único de costas para o rosto da paciente, voltado para seus pés) avalia a insinuação. Assim, dorso à esquerda significa posição esquerda e pequenas partes fetais à direita.",
    "perolaClinica": "Tempos de Leopold: 1º Situação (fundo); 2º Posição/Dorso (laterais); 3º Apresentação (Pawlick); 4º Insinuação (de costas para a paciente).",
    "referencias": [
      "Zugaib Obstetrícia (4ª ed.): Estática Fetal e Manobras de Leopold",
      "FEBRASGO — Assistência Pré-Natal"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 21,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "No primeiro tempo, delimita-se o fundo uterino, diagnosticando a situação fetal. Na maioria dos casos, sentimos no fundo uterino o polo pélvico, sendo mais volumoso, irregular, resistente, mas redutível. Se encontrado o polo cefálico, este será de superfície mais regular, resistente e irredutível. O feto pode estar em situação posterior, anterior, à esquerda e à direita.",
        "explanation": "Incorreta. A situação fetal é longitudinal, transversa ou oblíqua (não 'posterior, anterior, esquerda ou direita'); além disso, no fundo uterino o polo pélvico é menos resistente/irredutível em comparação ao cefálico (duro, regular e irredutível).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "No segundo tempo, objetiva-se determinar a posição fetal, podendo ser longitudinal (vertical), transversal ou córmica, ou oblíqua, em relação ao eixo materno. As mãos são deslizadas para a lateral, em direção ao polo inferior do órgão, tentando sentir o dorso fetal e as pequenas partes ou membros, de um lado ou outro lado do útero.",
        "explanation": "Incorreta. O segundo tempo avalia a posição fetal (dorso à esquerda/direita), e não a situação (longitudinal, transversa ou oblíqua, avaliada no 1º tempo).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "O terceiro tempo é conhecido, mais particularmente, por manobra de Leopold ou Pawlick. Tem como objetivo avaliar a mobilidade do polo fetal inferior em relação ao estreito superior da pelve materna, determinando, assim, a apresentação fetal. Quando o polo fetal estiver mais insinuado, mais móvel estará, havendo demonstração da dilatação cervical. A apresentação pode ser pélvica, cefálica e córmica.",
        "explanation": "Incorreta. Quanto mais insinuado o polo cefálico, menos móvel (e mais fixo) ele estará, e a manobra não demonstra dilatação cervical.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "No quarto tempo, objetiva-se a determinação da insinuação fetal. É a única manobra feita com as costas do examinador voltada para os pés das pacientes, colocando-se as mãos sobre as fossas ilíacas, em direção ao hipogástrio, com movimento de escavação.",
        "explanation": "Incorreta. Na quarta manobra o examinador fica de costas para o rosto da paciente (olhando para os pés dela), porém desliza as mãos das fossas ilíacas para o estreito superior tentando apreender o polo insinuado (o erro sutil/troca com a inversão de orientação e descrição em A/B/C/D reforça que somente E está integralmente correta).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Durante a palpação, foi vista posição fetal à esquerda. Assim, fica perceptível que o dorso está à esquerda e os membros fetais orientados à direita em relação ao eixo materno.",
        "explanation": "Correta. Na posição esquerda, o dorso fetal localiza-se no flanco materno esquerdo e os membros fetais ficam voltados para o lado direito.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Técnica e interpretação dos quatro tempos das manobras de Leopold-Zweifel.",
      "raciocinioChave": "Distinguir estática fetal (situação, posição, apresentação e insinuação) e identificar o erro conceituado em cada tempo nas alternativas incorretas.",
      "armadilhaBanca": "Confundir situação (1º tempo) com posição (2º tempo) e mobilidade na insinuação (3º tempo)."
    },
    "mapaDistratores": {
      "A": "Mistura conceitos de posição com situação fetal.",
      "B": "Atribui ao 2º tempo a definição de situação fetal (que pertence ao 1º tempo).",
      "C": "Afirma que polo insinuado é mais móvel e mede dilatação cervical.",
      "D": "Apresenta descrição imprecisa frente à correção inequívoca da relação dorso-membros em E."
    }
  },
  {
    "id": "q-enare-2021-2022-073",
    "code": "Q-ENARE2122-0073",
    "numeroOriginal": 73,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Endócrina e Reprodutiva",
    "subtema": "Climatério e Terapia Hormonal",
    "temaSlug": "go-gineco-endocrino",
    "subtemaSlug": "go-gineco-endocrino-climaterio-e-terapia-hormonal",
    "tags": [
      "climaterio",
      "menopausa",
      "terapia-hormonal",
      "tibolona"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O termo menopausa se refere a um ponto no tempo um ano após a cessação da menstruação. A média de idade das mulheres vivenciando seu último período menstrual (FMP, de Final Menstrual Period) é 51,5 anos, mas a cessação das menstruações, causada por insuficiência ovariana, pode ocorrer em qualquer idade. A transição menopáusica é um evento hormonal e sociocultural complexo. Diante do exposto, assinale a alternativa correta.",
    "gabaritoOficial": "E",
    "comentarioGeral": "A Terapia Hormonal da Menopausa (THM) é indicada principalmente para alívio de sintomas vasomotores e síndrome geniturinária que comprometem a qualidade de vida, além de proteger contra perda de massa óssea e fraturas osteoporóticas. Quando há queixa de diminuição da libido, a tibolona (esteroide sintético com atividade estrogênica, progestagênica e androgênica) ou a associação androgênica criteriosa pode ser considerada.",
    "perolaClinica": "Princípios da THM: útero presente exige estrogênio + progestagênio (para proteger o endométrio); câncer de mama e endometriose ativa/prévia sintomática contraindicam ou limitam estrogênio isolado; tibolona tem efeito androgênico útil na libido.",
    "referencias": [
      "SOBRAC / FEBRASGO — Consenso Brasileiro de Terapêutica Hormonal do Climatério",
      "NAMS — The 2022 Hormone Therapy Position Statement"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 21,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "É preferível o uso de estrogênio isolado em paciente com história suspeita ou confirmada de câncer de mama.",
        "explanation": "Incorreta. História pessoal de câncer de mama é contraindicação absoluta à terapia hormonal estrogênica sistêmica.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Em pacientes não histerectomizadas, devemos fazer o uso, preferencialmente, de estrogênio isolado.",
        "explanation": "Incorreta. Pacientes com útero intacto precisam associar progestagênio ao estrogênio para prevenir hiperplasia e câncer de endométrio.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "A terapia de reposição hormonal na menopausa não atua como fator protetor de fratura osteoporóticas.",
        "explanation": "Incorreta. A THM reduz significativamente a reabsorção óssea e protege contra fraturas osteoporóticas.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "O uso do estrogênio pode ser feito em pacientes que tiveram endometriose prévia.",
        "explanation": "Incorreta. Em pacientes com endometriose prévia, o uso de estrogênio isolado (mesmo após histerectomia) pode reativar focos residuais, devendo-se associar progestagênio quando indicada.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "A terapia de reposição hormonal está indicada na presença de sintomas que impactam na qualidade de vida da mulher. Quando presente sintomas de diminuição da função sexual e libido, pode-se adicionar androgênio à TRH, como no Tibolona®.",
        "explanation": "Correta. A THM trata sintomas climatéricos relevantes e moléculas com ação androgênica (como a tibolona) podem auxiliar na melhora do desejo sexual.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Indicações, esquemas e contraindicações da terapia hormonal no climatério.",
      "raciocinioChave": "Eliminar contraindicações clássicas (CA de mama, estrogênio isolado sem histerectomia ou na endometriose) e reconhecer o papel da tibolona na libido.",
      "armadilhaBanca": "Achar que histerectomizada por endometriose pode receber estrogênio isolado sem risco ou esquecer da proteção óssea da THM."
    },
    "mapaDistratores": {
      "A": "Ignora contraindicação absoluta do câncer de mama.",
      "B": "Expõe o endométrio a estrogênio sem oposição progestagênica.",
      "C": "Nega benefício comprovado da THM na prevenção de fraturas osteoporóticas.",
      "D": "Desconsidera risco de reativação de focos endometrióticos sob estrogênio isolado."
    }
  },
  {
    "id": "q-enare-2021-2022-074",
    "code": "Q-ENARE2122-0074",
    "numeroOriginal": 74,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Sangramentos da Gestação",
    "subtema": "Doença Trofoblástica Gestacional",
    "temaSlug": "go-sangramento",
    "subtemaSlug": "go-sangramento-doenca-trofoblastica-gestacional",
    "tags": [
      "mola-hidatiforme",
      "neoplasia-trofoblastica-gestacional",
      "beta-hcg",
      "seguimento-pos-molar"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O diagnóstico de neoplasia trofoblástica gestacional é feito quando, após esvaziamento uterino por mola hidatiforme, ocorre",
    "gabaritoOficial": "E",
    "comentarioGeral": "Pelos critérios da FIGO para diagnóstico de Neoplasia Trofoblástica Gestacional (NTG) pós-molar durante o seguimento semanal de beta-hCG: (1) platô/manutenção dos níveis de beta-hCG por 4 dosagens consecutivas ao longo de 3 semanas (dias 1, 7, 14 e 21); (2) elevação do beta-hCG ≥ 10% em 3 dosagens consecutivas durante 2 semanas (dias 1, 7 e 14); ou (3) diagnóstico histopatológico de coriocarcinoma (o critério de detecção após 6 meses foi retirado nas atualizações mais recentes da FIGO, e as demais opções trazem prazos incorretos).",
    "perolaClinica": "Critérios FIGO de NTG pós-molar: platô de beta-hCG em 4 medidas em 3 semanas consecutivas OU aumento ≥ 10% em 3 medidas em 2 semanas consecutivas.",
    "referencias": [
      "FIGO — Staging and Management of Gestational Trophoblastic Neoplasia",
      "FEBRASGO — Doença Trofoblástica Gestacional"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 21,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "elevação aguda do bhCG no 10º mês, após estar negativo desde o 6º mês.",
        "explanation": "Incorreta. Após negativação confirmada e alta do seguimento, nova elevação do beta-hCG no 10º mês exige afastar nova gestação antes de rotular NTG, além de não ser critério primário de curva pós-molar.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "bhCG detectável após 4 meses (dois valores).",
        "explanation": "Incorreta. O antigo critério temporal de persistência era > 6 meses (e posteriormente removido pela FIGO), não 4 meses com dois valores.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "elevação aguda do bhCG no primeiro mês.",
        "explanation": "Incorreta. Não especifica o critério quantitativo/seriado da FIGO (aumento ≥ 10% em 3 dosagens ao longo de 2 semanas).",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "bhCG em títulos maiores que 1.000 mUI/mL na primeira semana.",
        "explanation": "Incorreta. Títulos > 1.000 mUI/mL na 1ª semana pós-esvaziamento são esperados pela meia-vida de queda fisiológica do beta-hCG.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "manutenção de bhCG por três semanas consecutivas (quatro valores).",
        "explanation": "Correta. Platô/manutenção dos níveis de beta-hCG por três semanas consecutivas (quatro valores: dias 1, 7, 14 e 21) define critério diagnóstico de NTG pela FIGO.",
        "communityPct": 36.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Critérios laboratoriais da FIGO para diagnóstico de Neoplasia Trofoblástica Gestacional pós-molar.",
      "raciocinioChave": "Lembrar a regra clássica: platô = 4 valores em 3 semanas; subida = 3 valores em 2 semanas.",
      "armadilhaBanca": "Confundir queda fisiológica lenta na primeira semana ou números de valores/semanas (3 em 2 vs. 4 em 3)."
    },
    "mapaDistratores": {
      "A": "Não constitui o critério clássico de curva pós-molar sem exclusão de nova gravidez.",
      "B": "Altera o limiar clássico de 6 meses para 4 meses.",
      "C": "Critério vago sem os 3 valores consecutivos em 2 semanas.",
      "D": "Valor elevado na 1ª semana pós-AMIU ainda reflete regressão fisiológica."
    }
  },
  {
    "id": "q-enare-2021-2022-075",
    "code": "Q-ENARE2122-0075",
    "numeroOriginal": 75,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Geral e Uroginecologia",
    "subtema": "Endometriose e Adenomiose",
    "temaSlug": "go-gineco-geral",
    "subtemaSlug": "go-gineco-geral-endometriose-e-adenomiose",
    "tags": [
      "adenomiose",
      "sangramento-uterino-anormal",
      "dismenorreia",
      "ultrassonografia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "M.R.F., feminino, 27 anos, apresenta queixa de sangramento menstrual volumoso, durante período menstrual, e dismenorreia. Ao exame físico, apresenta útero aumentado difusamente e doloroso à palpação. Foi realizada uma ultrassonografia transvaginal, que evidenciou um miométrio heterogêneo e eco endometrial mal definido. Com base nos achados clínicos e ultrassonográficos, assinale a principal hipótese diagnóstica.",
    "gabaritoOficial": "D",
    "comentarioGeral": "Sangramento menstrual aumentado (menorragia) associado a dismenorreia progressiva, útero difusamente aumentado e amolecido/doloroso ao exame físico, somados à ultrassonografia com miométrio heterogêneo e zona juncional/eco endometrial mal definido, são achados típicos de adenomiose (presença de glândulas e estroma endometriais no interior do miométrio).",
    "perolaClinica": "Adenomiose = dismenorreia + menorragia + útero globoso/difusamente aumentado e doloroso + miométrio heterogêneo/assimétrico à USG.",
    "referencias": [
      "FEBRASGO — Adenomiose",
      "MUSA Consensus — Morphological Uterus Sonographic Assessment for Adenomyosis"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 22,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Endometriose.",
        "explanation": "Incorreta. A endometriose acomete sítios extrauterinos (ovários, peritônio, septo retovaginal), sem provocar aumento uterino difuso nem heterogeneidade miometrial difusa.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Câncer de endométrio.",
        "explanation": "Incorreta. O câncer de endométrio acomete sobretudo pós-menopausadas com espessamento endometrial focal/difuso, raro aos 27 anos com miométrio heterogêneo.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Leiomioma.",
        "explanation": "Incorreta. Leiomiomas produzem aumento uterino nodular/assimétrico com nódulos bem delimitados à USG, geralmente indolores fora de degeneração.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Adenomiose.",
        "explanation": "Correta. O quadro clínico e os achados ultrassonográficos (miométrio heterogêneo e transição endométrio-miométrio mal definida) são clássicos de adenomiose.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "Pólipo endometrial.",
        "explanation": "Incorreta. Pólipo endometrial apresenta-se como lesão focal hiperecogênica intracavitária, sem aumento difuso nem dor uterina à palpação.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico clínico e ultrassonográfico da adenomiose.",
      "raciocinioChave": "Útero aumentado difusamente e doloroso + miométrio heterogêneo + menorragia e dismenorreia = adenomiose.",
      "armadilhaBanca": "Confundir útero aumentado difuso (adenomiose) com nódulos circunscritos (mioma) ou doença extrauterina (endometriose)."
    },
    "mapaDistratores": {
      "A": "Endometriose é ectópica extrauterina, não difusamente miometrial.",
      "B": "Câncer endometrial é típico do climatério/pós-menopausa e foca no endométrio.",
      "C": "Mioma forma nódulos bem delimitados, não aumento difuso heterogêneo.",
      "E": "Pólipo é massa intracavitária focal sem alteração miometrial difusa."
    }
  },
  {
    "id": "q-enare-2021-2022-076",
    "code": "Q-ENARE2122-0076",
    "numeroOriginal": 76,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Sangramentos da Gestação",
    "subtema": "Placenta Prévia, Acretismo e Vasa Prévia",
    "temaSlug": "go-sangramento",
    "subtemaSlug": "go-sangramento-placenta-previa-acretismo-e-vasa-previa",
    "tags": [
      "placenta-previa",
      "sangramento-terceiro-trimestre",
      "cesariana-previa",
      "obstetricia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente, 31 anos, está na 29ª semana de sua terceira gestação, com duas cesáreas anteriores, e vem ao pronto-socorro queixando-se de sangramento vermelho vivo, sem esforço desencadeante, em pequena quantidade, não associado à dor. Ao exame físico, apresenta útero com tônus preservado, altura uterina de 28 cm; Cardiotocografia Categoria II. Exame especular: visualizado o sangramento uterino ativo em pequena a moderada quantidade. Com base na história clínica da paciente, é sugerido um caso de",
    "gabaritoOficial": "C",
    "comentarioGeral": "Gestante no 3º trimestre (29 semanas) com antecedente de duas cesáreas prévias (principal fator de risco) apresentando sangramento vaginal vermelho vivo, súbito, imotivado e indolor, com tônus uterino normal e sem dinâmica uterina, configura o quadro clássico de placenta prévia. O exame especular confirma sangramento de origem uterina e o toque vaginal deve ser evitado antes da confirmação ultrassonográfica da localização placentária.",
    "perolaClinica": "Sangramento do 3º trimestre: vermelho vivo + indolor + útero normotônico + cesárea prévia = Placenta Prévia; escurecido + doloroso + hipertonia = DPP.",
    "referencias": [
      "FEBRASGO — Placenta Prévia e Acretismo Placentário",
      "Zugaib Obstetrícia (4ª ed.): Hemorragias da Segunda Metade da Gestação"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 22,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "descolamento prematuro de placenta.",
        "explanation": "Incorreta. O descolamento prematuro de placenta cursa tipicamente com dor abdominal intensa, sangramento escuro e hipertonia/tetania uterina.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "trabalho de parto prematuro.",
        "explanation": "Incorreta. Não há contrações uterinas nem modificação cervical sugestiva de trabalho de parto prematuro (além de o sangramento ser vermelho vivo em maior destaque).",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "placenta prévia.",
        "explanation": "Correta. Sangramento indolor, vermelho vivo, recorrente ou imotivado no 3º trimestre com tônus preservado e cesáreas anteriores é clássico de placenta prévia.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "abortamento.",
        "explanation": "Incorreta. Abortamento ocorre até 20–22 semanas de gestação; a paciente está com 29 semanas.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "sangramento fisiológico.",
        "explanation": "Incorreta. Sangramento uterino ativo no terceiro trimestre nunca é fisiológico e exige investigação imediata.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico diferencial dos sangramentos da segunda metade da gestação.",
      "raciocinioChave": "Associar cesáreas prévias + sangramento vermelho vivo indolor + tônus uterino normal à placenta prévia.",
      "armadilhaBanca": "Confundir com DPP apesar da ausência de dor e da preservação do tônus uterino."
    },
    "mapaDistratores": {
      "A": "Incompatível com ausência de dor e tônus uterino normal.",
      "B": "Faltam contrações regulares/dilatação para definir trabalho de parto prematuro.",
      "D": "Idade gestacional (29 semanas) exclui abortamento.",
      "E": "Ignora risco materno-fetal de sangramento ativo na 29ª semana."
    }
  },
  {
    "id": "q-enare-2021-2022-077",
    "code": "Q-ENARE2122-0077",
    "numeroOriginal": 77,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Geral e Uroginecologia",
    "subtema": "Vulvovaginites e Corrimentos Genitais",
    "temaSlug": "go-gineco-geral",
    "subtemaSlug": "go-gineco-geral-vulvovaginites-e-corrimentos-genitais",
    "tags": [
      "tricomoniase",
      "corrimento-vaginal",
      "metronidazol",
      "ist"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "H.O.S, feminino, 23 anos, chega ao serviço de pronto atendimento com queixa de corrimento vaginal. Relata, ao médico residente, ter relações sexuais com parceiro único há 5 meses, não usando preservativo. Nega ISTs prévias. Ao exame físico ginecológico: genitália externa sem alterações. Ao exame com espéculo, vê-se colo uterino com presença de microulcerações, além de corrimento amarelo esverdeado, bolhoso e de odor fétido. Notamse ainda paredes vaginais íntegras. Assinale a alternativa correta acerca da principal hipótese diagnóstica e possível conduta para esse caso.",
    "gabaritoOficial": "B",
    "comentarioGeral": "Corrimento vaginal amarelo-esverdeado, bolhoso e de odor fétido associado a microulcerações/petéquias em colo uterino (colo em 'framboesa' ou aspecto tigroide) é diagnóstico de tricomoníase, causada pelo protozoário Trichomonas vaginalis. Por se tratar de Infecção Sexualmente Transmissível (IST), o tratamento com metronidazol (2 g VO dose única ou 500 mg 12/12h por 7 dias) deve abranger obrigatoriamente a paciente e o(s) parceiro(s) sexual(is).",
    "perolaClinica": "Tricomoníase (corrimento amarelo-esverdeado bolhoso + colo em framboesa) é IST e exige tratamento do parceiro sexual; vaginose bacteriana não exige tratamento rotineiro de parceria.",
    "referencias": [
      "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST",
      "FEBRASGO — Vulvovaginites"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 22,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Tricomoníase, iniciar o esquema com Metronidazol para a paciente.",
        "explanation": "Incorreta. Embora o diagnóstico e o fármaco estejam corretos, omitir o tratamento do parceiro sexual leva à reinfecção.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Tricomoníase, iniciar o esquema com Metronidazol para a paciente e para o seu parceiro sexual.",
        "explanation": "Correta. Na tricomoníase, trata-se a paciente e o parceiro sexual com metronidazol (preferencialmente dose única de 2 g VO para adesão, ou esquema de 7 dias), além de orientar abstinência sexual até conclusão.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "Vaginose bacteriana, iniciar o esquema com Metronidazol para a paciente.",
        "explanation": "Incorreta. A vaginose bacteriana produz corrimento branco-acinzentado homogêneo sem sinais inflamatórios ou microulcerações cervicais.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Vaginose bacteriana, iniciar o esquema com Metronidazol para a paciente e para o seu parceiro sexual.",
        "explanation": "Incorreta. Além de não ser vaginose bacteriana, a vaginose não requer tratamento de rotina do parceiro sexual.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Candidíase vulvovaginal, iniciar o tratamento da paciente com fluconazol.",
        "explanation": "Incorreta. A candidíase apresenta corrimento branco grumoso ('leite coalhado') com prurido intenso, sem aspecto bolhoso amarelo-esverdeado.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico e manejo de IST na tricomoníase vaginal.",
      "raciocinioChave": "Corrimento amarelo-esverdeado bolhoso + microulcerações cervicais = tricomoníase → tratar paciente e parceiro com metronidazol.",
      "armadilhaBanca": "Esquecer de tratar o parceiro sexual ou confundir com vaginose bacteriana."
    },
    "mapaDistratores": {
      "A": "Esquece o tratamento obrigatório do parceiro em uma IST.",
      "C": "Erra tanto o diagnóstico quanto a necessidade de abordagem do parceiro.",
      "D": "Confunde tricomoníase com vaginose bacteriana e indica tratamento de parceiro para vaginose.",
      "E": "Descreve antifúngico para candidíase, incompatível com o achado."
    }
  },
  {
    "id": "q-enare-2021-2022-078",
    "code": "Q-ENARE2122-0078",
    "numeroOriginal": 78,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Síndromes Hipertensivas e Metabólicas na Gestação",
    "subtema": "Diabetes Mellitus Gestacional e Prévio",
    "temaSlug": "go-shg",
    "subtemaSlug": "go-shg-diabetes-mellitus-gestacional-e-previo",
    "tags": [
      "diabetes-gestacional",
      "totg-75",
      "rastreamento-pre-natal",
      "obstetricia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Gestante, 28 anos, obesa, vem para a consulta de pré-natal de sua segunda gestação preocupada com o resultado do seu teste oral de tolerância à glicose com 75mg de glicose (TOTG-75), visto que teve diabetes gestacional em sua última gravidez. No dia da consulta, a paciente se encontra com 26 semanas e 3 dias de gestação e traz o resultado de sua glicemia de jejum realizada na primeira consulta pré-natal, com o seguinte resultado: 89mg/dl. Traz também TOTG-75, com os resultados: glicemia de jejum 91mg/dl, após 1h da ingesta: 176mg/dl, e, após 2h: 140mg/dl. Sendo assim, o médico deve informar a paciente que",
    "gabaritoOficial": "E",
    "comentarioGeral": "Pelos critérios diagnósticos de Diabetes Mellitus Gestacional (DMG) adotados pelo Ministério da Saúde/FEBRASGO/IADPSG no TOTG-75 g (entre 24–28 semanas), basta um único ponto alterado acima dos cortes: jejum ≥ 92 mg/dL, 1h ≥ 180 mg/dL ou 2h ≥ 153 mg/dL. A paciente apresentou jejum = 91 mg/dL, 1h = 176 mg/dL e 2h = 140 mg/dL (todos normais, além da glicemia de jejum inicial de 89 mg/dL < 92 mg/dL), portanto não tem DMG, mantendo prevenção com dieta saudável e atividade física.",
    "perolaClinica": "Cortes do TOTG-75 g para DMG (SBD/FEBRASGO/MS): Jejum 92–125 mg/dL, 1h ≥ 180 mg/dL ou 2h 153–199 mg/dL. Basta 1 valor alterado para confirmar DMG.",
    "referencias": [
      "Ministério da Saúde / FEBRASGO / OPAS / SBD — Rastreamento e Diagnóstico de Diabetes Mellitus Gestacional no Brasil"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 23,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "ela possui diabetes gestacional e o tratamento deve ser com dieta e exercícios físicos.",
        "explanation": "Incorreta. Todos os valores do TOTG-75 g (91 / 176 / 140 mg/dL) e da glicemia inicial (89 mg/dL) estão abaixo dos pontos de corte diagnósticos.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "ela possui diabetes gestacional e o tratamento deve ser com insulina.",
        "explanation": "Incorreta. Não há diagnóstico de DMG e, mesmo quando há, a primeira medida inicial costuma ser mudança do estilo de vida antes da insulinoterapia.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "ela possui diabetes pré-gestacional (preexistente) e deve iniciar dieta e exercícios físicos.",
        "explanation": "Incorreta. Diabetes prévio na gestação (overt diabetes) exige glicemia de jejum ≥ 126 mg/dL ou 2h no TOTG ≥ 200 mg/dL.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "ela possui diabetes pré-gestacional (preexistente) e o tratamento deve ser instituído com metformina.",
        "explanation": "Incorreta. Os valores são normais e a metformina não é rotina inicial no diabetes prévio na gestação.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "ela não possui diabetes gestacional, mas, por ter histórico e outros fatores de risco, deve ficar atenta e seguir rotina com alimentação saudável e exercícios para prevenção.",
        "explanation": "Correta. Todos os parâmetros estão dentro da faixa de normalidade; como há fatores de risco (obesidade, DMG prévio), mantêm-se orientações de estilo de vida.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Limiares exatos do TOTG-75 g para diagnóstico de Diabetes Mellitus Gestacional.",
      "raciocinioChave": "Comparar rigorosamente os valores da paciente (89; 91/176/140) com os limites exatos (< 92, < 180 e < 153 mg/dL).",
      "armadilhaBanca": "Achar que valores limítrofes (91 e 176) ou presença de DMG prévio já fecham diagnóstico de DMG atual."
    },
    "mapaDistratores": {
      "A": "Confunde valores próximos ao corte (91 e 176) com critérios diagnósticos.",
      "B": "Diagnostica DMG inexistente e já indica insulina.",
      "C": "Diagnostica diabetes franco sem valores ≥ 126 ou ≥ 200 mg/dL.",
      "D": "Diagnostica diabetes franco e prescreve metformina sem critério."
    }
  },
  {
    "id": "q-enare-2021-2022-079",
    "code": "Q-ENARE2122-0079",
    "numeroOriginal": 79,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Oncologia Ginecológica e Mastologia",
    "subtema": "Rastreamento e Lesões Precursoras do Colo Uterino",
    "temaSlug": "go-onco-go",
    "subtemaSlug": "go-onco-go-rastreamento-e-lesoes-precursoras-do-colo-uterino",
    "tags": [
      "asc-us",
      "colpocitologia",
      "rastreamento-colo-uterino",
      "inca"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Mulher, 35 anos, refere última ida ao ginecologista há 5 anos, com exames citopatológicos cervicovaginais normais. Após colposcopia, recebeu um resultado de citopatológico indicando a presença de células escamosas atípicas de significância indeterminada (ASC-US). Assinale a alternativa que corresponde à conduta adequada para essa paciente.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Segundo as Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero (INCA/Ministério da Saúde), diante de resultado citopatológico de ASC-US (células escamosas atípicas de significado indeterminado) em mulheres com 30 anos ou mais, a conduta inicial recomendada é repetir a colpocitologia oncótica em 6 meses (entre 25 e 29 anos repete-se em 12 meses; abaixo de 25 anos em 3 anos). A colposcopia só é indicada se a segunda citologia permanecer alterada.",
    "perolaClinica": "Conduta no ASC-US (INCA/MS): ≥ 30 anos = repetir citologia em 6 meses; 25–29 anos = repetir em 12 meses; < 25 anos = repetir em 3 anos. Colposcopia imediata se HIV+/imunossuprimida ou na persistência.",
    "referencias": [
      "INCA / Ministério da Saúde — Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero (2ª ed.)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 23,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Histerectomia de Wertheim-Meigs.",
        "explanation": "Incorreta. Cirurgia de Wertheim-Meigs é histerectomia radical para câncer invasor de colo uterino, jamais para ASC-US.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Conização.",
        "explanation": "Incorreta. Conização é indicada para lesões de alto grau (NIC II/III ou HSIL) confirmadas ou suspeita de invasão/discordância.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Repetir colpocitologia em 6 meses.",
        "explanation": "Correta. Em mulher ≥ 30 anos (35 anos), o protocolo do INCA/MS recomenda repetição da citologia cervicovaginal em 6 meses.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "Repetir colpocitologia em 12 meses.",
        "explanation": "Incorreta. O intervalo de 12 meses para repetição de ASC-US aplica-se à faixa etária de 25 a 29 anos.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Realizar colposcopia com biópsia.",
        "explanation": "Incorreta. A colposcopia imediata não é recomendada no primeiro ASC-US em mulher imunocompetente (salvo persistência após repetição).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Manejo do resultado citopatológico ASC-US estratificado por idade segundo o INCA.",
      "raciocinioChave": "Idade 35 anos (≥ 30 anos) + ASC-US = repetir exame citopatológico em 6 meses.",
      "armadilhaBanca": "Confundir o prazo de 6 meses (≥ 30 anos) com 12 meses (25–29 anos) ou indicar colposcopia direta (que vale para ASC-H/HSIL)."
    },
    "mapaDistratores": {
      "A": "Cirurgia radical oncológica descabida para atipia indeterminada.",
      "B": "Procedimento excisional sem diagnóstico de lesão intraepitelial de alto grau.",
      "D": "Intervalo aplicável apenas à faixa de 25 a 29 anos.",
      "E": "Conduta imediata reservada a ASC-H, AGC, HSIL ou persistência de ASC-US."
    }
  },
  {
    "id": "q-enare-2021-2022-080",
    "code": "Q-ENARE2122-0080",
    "numeroOriginal": 80,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Parto, Prematuridade e Puerpério",
    "subtema": "Mecanismo e Assistência ao Trabalho de Parto",
    "temaSlug": "go-parto",
    "subtemaSlug": "go-parto-mecanismo-e-assistencia-ao-trabalho-de-parto",
    "tags": [
      "laceracao-perineal",
      "parto-vaginal",
      "perineo",
      "obstetricia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Primigesta, 25 anos, entra em trabalho de parto, dando seguimento por via vaginal. Após a dequitação da placenta, o médico constatou uma laceração perineal, com acometimento da camada muscular, mas preservando o esfíncter anal. Não foi constatada ruptura cervical. Essa laceração trata-se de uma laceração",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na classificação obstétrica das lacerações perineais após o parto vaginal: 1º grau acomete apenas pele e mucosa vaginal; 2º grau envolve também a musculatura perineal, preservando o esfíncter anal; 3º grau atinge o esfíncter anal (3a < 50% do externo, 3b > 50% do externo, 3c esfíncter interno); e 4º grau estende-se à mucosa retal.",
    "perolaClinica": "Laceração perineal: 1º = pele/mucosa; 2º = músculo perineal (sem esfíncter); 3º = esfíncter anal; 4º = mucosa retal.",
    "referencias": [
      "FEBRASGO — Assistência ao Parto e Reparo de Lacerações Perineais",
      "Zugaib Obstetrícia (4ª ed.): Traumatismo do Canal de Parto"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 23,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "fisiológica.",
        "explanation": "Incorreta. Não existe categoria denominada 'laceração fisiológica'.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "de 1º grau.",
        "explanation": "Incorreta. A laceração de 1º grau restringe-se à pele perineal e mucosa vaginal, sem acometimento muscular.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "de 2º grau.",
        "explanation": "Correta. Envolvimento da camada muscular perineal com integridade do esfíncter anal define laceração de 2º grau.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "de 3º grau.",
        "explanation": "Incorreta. A laceração de 3º grau compromete o complexo esfincteriano anal (externo e/ou interno).",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "de 4º grau.",
        "explanation": "Incorreta. A laceração de 4º grau estende-se até a mucosa do reto.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação anatômica dos graus de laceração perineal pós-parto.",
      "raciocinioChave": "Acometimento muscular perineal sem envolver o esfíncter anal = laceração de 2º grau.",
      "armadilhaBanca": "Confundir os limites entre 2º grau (musculatura perineal) e 3º grau (esfíncter anal)."
    },
    "mapaDistratores": {
      "A": "Termo inexistente na classificação obstétrica.",
      "B": "Limita-se à pele e mucosa vaginal, sem camada muscular.",
      "D": "Exige lesão do esfíncter anal, expressamente preservado no enunciado.",
      "E": "Exige comprometimento da mucosa retal."
    }
  },
  {
    "id": "q-enare-2021-2022-081",
    "code": "Q-ENARE2122-0081",
    "numeroOriginal": 81,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Epidemiologia e Bioestatística",
    "subtema": "Estudos Epidemiológicos",
    "temaSlug": "mp-epidemio",
    "subtemaSlug": "mp-epidemio-estudos-epidemiologicos",
    "tags": [
      "piramide-das-evidencias",
      "medicina-baseada-em-evidencias",
      "revisao-sistematica",
      "meta-analise"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A pirâmide das evidências apresenta uma hierarquia da qualidade da evidência para perguntas clínicas segundo o desenho do estudo utilizado. A qualidade do estudo, por sua vez, é inversamente relacionada ao risco de vieses do estudo. Em conformidade com os princípios da Prática em Saúde Baseada em Evidências e com a proposta da “nova pirâmide das evidências”, o desenho de estudo cuja evidência apresenta a melhor qualidade é",
    "gabaritoOficial": "B",
    "comentarioGeral": "Tanto na pirâmide tradicional quanto na 'nova pirâmide das evidências' (Murad et al., 2016 — na qual revisões sistemáticas e meta-análises atuam como lente sobre os estudos primários), a revisão sistemática com meta-análise de ensaios clínicos bem conduzidos ocupa o topo da hierarquia de evidência científica pelo menor risco agregado de vieses e maior precisão estatística.",
    "perolaClinica": "Hierarquia de evidências (menor para maior força): Opinião de especialista < Relato/Série de casos < Caso-controle < Coorte < Ensaio Clínico Randomizado < Revisão Sistemática com Meta-análise.",
    "referencias": [
      "Murad MH et al. New evidence pyramid. BMJ Evidence-Based Medicine, 2016",
      "Fletcher RH, Fletcher SW — Epidemiologia Clínica"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 24,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "opinião de especialista.",
        "explanation": "Incorreta. A opinião de especialista ocupa a base da pirâmide por ter maior subjetividade e risco de viés.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "revisão sistemática com meta-análise.",
        "explanation": "Correta. A revisão sistemática com meta-análise sintetiza criticamente múltiplos estudos primários e ocupa o nível mais alto de qualidade da evidência.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "ensaio clínico randomizado.",
        "explanation": "Incorreta. O ensaio clínico randomizado é o estudo primário de maior força para intervenções, situando-se logo abaixo da revisão sistemática com meta-análise.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "estudo de coorte.",
        "explanation": "Incorreta. Estudos de coorte são observacionais e mais suscetíveis a confundidores do que ECRs e meta-análises.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "variável, a depender do tipo de pergunta.",
        "explanation": "Incorreta. Embora o desenho adequado varie conforme a pergunta (ex.: prognóstico vs. intervenção), o enunciado pede qual desenho ocupa o topo da pirâmide de qualidade pela menor suscetibilidade a vieses.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Hierarquia dos desenhos de estudo na Medicina Baseada em Evidências.",
      "raciocinioChave": "Identificar a revisão sistemática com meta-análise no topo da pirâmide de qualidade de evidência.",
      "armadilhaBanca": "Marcar a alternativa E pensando em adequação do desenho à pergunta clínica, quando o foco da questão é a hierarquia de qualidade/risco de viés na pirâmide."
    },
    "mapaDistratores": {
      "A": "Base da pirâmide de evidências.",
      "C": "Estudo primário mais forte para terapia, mas abaixo da síntese por revisão sistemática com meta-análise.",
      "D": "Estudo observacional com maior risco de confundimento que ECR.",
      "E": "Desvia do foco da pergunta sobre o nível máximo de qualidade na pirâmide das evidências."
    }
  },
  {
    "id": "q-enare-2021-2022-082",
    "code": "Q-ENARE2122-0082",
    "numeroOriginal": 82,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Vigilância em Saúde",
    "subtema": "Investigação de Surtos e Epidemias",
    "temaSlug": "mp-vigilancia",
    "subtemaSlug": "mp-vigilancia-investigacao-de-surtos-e-epidemias",
    "tags": [
      "diagrama-de-controle",
      "canal-endemico",
      "epidemia",
      "vigilancia-epidemiologica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O diagrama de controle é uma ferramenta essencial para o acompanhamento da frequência de agravos e doenças, de modo a identificar a ocorrência de epidemias. No eixo Y, é apresentada a medida de incidência da condição, enquanto, no eixo X, é representado o tempo utilizado, por exemplo, meses. No diagrama de controle, uma condição é considerada epidêmica se a curva de ocorrência mensal ultrapassar",
    "gabaritoOficial": "E",
    "comentarioGeral": "O diagrama de controle (ou canal endêmico) monitora a incidência mensal de um agravo comparando-a a uma série histórica de anos não epidêmicos (geralmente 7 a 10 anos). A faixa esperada (zona de segurança/endêmica) situa-se entre o limite endêmico inferior (-1,96 DP) e o limite endêmico superior (+1,96 DP); quando a curva de incidência observada ultrapassa o limiar endêmico superior, caracteriza-se situação epidêmica.",
    "perolaClinica": "No diagrama de controle: entre os limites inferior e superior = faixa endêmica esperada; acima do limiar endêmico superior = epidemia.",
    "referencias": [
      "Medronho RA — Epidemiologia (2ª ed.): Diagrama de Controle",
      "Ministério da Saúde — Guia de Vigilância em Saúde"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 24,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "a média histórica do mês.",
        "explanation": "Incorreta. Flutuações acima da média histórica dentro de +1,96 desvios-padrão ainda pertencem à variação endêmica esperada.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "o teto histórico dos meses anteriores.",
        "explanation": "Incorreta. A referência estatística clássica usa a média histórica + 1,96 DP (limiar endêmico superior) após exclusão de anos epidêmicos, não o máximo bruto.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "a média histórica dos meses anteriores.",
        "explanation": "Incorreta. Ultrapassar a média histórica isoladamente não define epidemia se permanecer abaixo do limite superior.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "o limiar endêmico inferior.",
        "explanation": "Incorreta. Valores abaixo do limiar endêmico inferior indicam redução atípica (ou subnotificação), jamais epidemia.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "o limiar endêmico superior.",
        "explanation": "Correta. A ocorrência acima do limiar endêmico superior (limite máximo esperado da variação sazonal) configura epidemia.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Construção e interpretação do diagrama de controle em vigilância epidemiológica.",
      "raciocinioChave": "Epidemia no canal endêmico = ultrapassagem do limiar endêmico superior (+1,96 DP ou quartil superior conforme método).",
      "armadilhaBanca": "Confundir média histórica ou teto absoluto dos meses anteriores com o limiar endêmico superior."
    },
    "mapaDistratores": {
      "A": "Média não incorpora a variabilidade esperada (+1,96 DP).",
      "B": "Teto bruto anterior pode incluir anomalias sem cálculo de desvio-padrão.",
      "C": "Sinônimo impreciso de A.",
      "D": "Representa o limite mínimo esperado, oposto ao surto/epidemia."
    }
  },
  {
    "id": "q-enare-2021-2022-083",
    "code": "Q-ENARE2122-0083",
    "numeroOriginal": 83,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Epidemiologia e Bioestatística",
    "subtema": "Testes Diagnósticos e Tabela 2x2",
    "temaSlug": "mp-epidemio",
    "subtemaSlug": "mp-epidemio-testes-diagnosticos-e-tabela-2x2",
    "tags": [
      "tabela-2x2",
      "sensibilidade",
      "especificidade",
      "razao-de-verossimilhanca"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um grupo de pesquisa desenvolveu um novo teste sorológico, significativamente mais barato, para o diagnóstico de infecção pelo vírus SARS-Cov-2. Para a avaliação da acurácia desse teste, foi feito um estudo transversal com 5.000 participantes. Comparado ao padrão-ouro definido, os resultados desse novo teste foram os seguintes: Considerando esses resultados, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Pela tabela 2x2 da imagem ($VP = 63$, $FP = 591$, $FN = 12$, $VN = 4.334$, total $5.000$): a sensibilidade é $S = \\frac{63}{63 + 12} = \\frac{63}{75} = 84\\%$; a especificidade é $E = \\frac{4.334}{4.334 + 591} = \\frac{4.334}{4.925} = 88\\%$. Logo, a razão de verossimilhança positiva é $RV^+ = \\frac{S}{1 - E} = \\frac{0,84}{1 - 0,88} = \\frac{0,84}{0,12} = 7,0$.",
    "perolaClinica": "Na tabela 2x2: $S = \\frac{VP}{VP+FN}$, $E = \\frac{VN}{VN+FP}$, $RV^+ = \\frac{S}{1-E}$ e $RV^- = \\frac{1-S}{E}$.",
    "referencias": [
      "Fletcher RH, Fletcher SW — Epidemiologia Clínica: Diagnóstico",
      "Medronho RA — Epidemiologia: Avaliação de Testes Diagnósticos"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 24,
    "hasPdfFigure": true,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "clinicalImage": {
      "url": "/assets/exams/enare-2021-2022/q083.png",
      "modality": "Imagem Clínica",
      "caption": "Figura clínica — ENARE 2021-2022 Q083",
      "aspectRatio": "16:9"
    },
    "alternativas": [
      {
        "letter": "A",
        "text": "A sensibilidade do novo teste foi 86%.",
        "explanation": "Incorreta. A sensibilidade foi de $\\frac{63}{75} = 84\\%$ (não $86\\%$).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "A especificidade do novo teste foi superior a 90%.",
        "explanation": "Incorreta. A especificidade foi de $\\frac{4.334}{4.925} = 88\\%$ (inferior a $90\\%$).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "A razão de verossimilhança positiva foi 7,0.",
        "explanation": "Correta. $RV^+ = \\frac{0,84}{0,12} = 7,0$.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "A razão de verossimilhança negativa foi 0,16.",
        "explanation": "Incorreta. $RV^- = \\frac{1 - S}{E} = \\frac{0,16}{0,88} \\approx 0,18$ (não $0,16$, que é apenas $1 - S$).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "A acurácia do teste foi inferior a 86%.",
        "explanation": "Incorreta. A acurácia foi $\\frac{63 + 4.334}{5.000} = \\frac{4.397}{5.000} = 87,94\\%$ (superior a $86\\%$).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Cálculo de propriedades diagnósticas (S, E, acurácia, RV+ e RV-) em tabela 2x2.",
      "raciocinioChave": "Calcular S = 84% e E = 88% com exatidão para obter RV+ = 0,84 / 0,12 = 7,0.",
      "armadilhaBanca": "Confundir 1 - S (0,16) com RV- (0,16 / 0,88 = 0,18) ou errar a divisão de especificidade."
    },
    "mapaDistratores": {
      "A": "Erro de arredondamento/cálculo sobre 63/75 (que dá 84%).",
      "B": "Superestima 4334/4925 (que resulta em 88%).",
      "D": "Usa apenas o numerador (1 - S = 0,16) esquecendo de dividir por E (0,88).",
      "E": "Subestima a acurácia real de 87,94%."
    }
  },
  {
    "id": "q-enare-2021-2022-084",
    "code": "Q-ENARE2122-0084",
    "numeroOriginal": 84,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Vigilância em Saúde",
    "subtema": "Sistemas de Informação em Saúde",
    "temaSlug": "mp-vigilancia",
    "subtemaSlug": "mp-vigilancia-sistemas-de-informacao-em-saude",
    "tags": [
      "sistemas-de-informacao",
      "scnes",
      "vigilancia-epidemiologica",
      "sus"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "São sistemas nacionais de informação úteis para a prática da Vigilância Epidemiológica por profissionais e equipes de saúde, EXCETO",
    "gabaritoOficial": "D",
    "comentarioGeral": "SINAN (agravos de notificação), SINASC (nascidos vivos), SIM (mortalidade) e SIH (internações hospitalares pelo SUS) fornecem dados epidemiológicos diretos sobre morbimortalidade e eventos vitais da população. O SCNES (Sistema de Cadastro Nacional de Estabelecimentos de Saúde) tem finalidade administrativa/cadastral (infraestrutura física, equipamentos e recursos humanos das unidades de saúde), não sendo fonte de dados epidemiológicos de doenças ou agravos.",
    "perolaClinica": "Sistemas epidemiológicos/vitais: SIM, SINASC, SINAN, SIH, SIA, SI-PNI. Cadastral/administrativo de estabelecimentos e profissionais = SCNES.",
    "referencias": [
      "Ministério da Saúde — A Experiência Brasileira em Sistemas de Informação em Saúde",
      "Rouquayrol MZ — Epidemiologia & Saúde"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 24,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "SINAN.",
        "explanation": "Incorreta. O SINAN (Sistema de Informação de Agravos de Notificação) é o principal sistema da vigilância epidemiológica para doenças de notificação compulsória.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "SINASC.",
        "explanation": "Incorreta. O SINASC (Sistema de Informações sobre Nascidos Vivos) gera indicadores perinatais e de natalidade fundamentais à vigilância.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "SIM.",
        "explanation": "Incorreta. O SIM (Sistema de Informações sobre Mortalidade) é essencial para taxas de mortalidade geral, infantil, materna e por causas específicas.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "SCNES.",
        "explanation": "Correta. O SCNES é um cadastro nacional de estabelecimentos, leitos, equipamentos e profissionais de saúde, voltado à gestão/regulação, não à vigilância epidemiológica.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "SIH.",
        "explanation": "Incorreta. O SIH-SUS registra autorizações de internação hospitalar, permitindo monitorar morbidade hospitalar e internações por condições sensíveis à APS.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Finalidade dos principais Sistemas de Informação em Saúde (SIS) do SUS.",
      "raciocinioChave": "Distinguir sistemas de morbimortalidade/eventos vitais (SIM, SINASC, SINAN, SIH) do cadastro de estabelecimentos/profissionais (SCNES).",
      "armadilhaBanca": "Achar que o SIH (por ser hospitalar/faturamento) não serve à vigilância epidemiológica, deixando passar que o SCNES é apenas cadastral."
    },
    "mapaDistratores": {
      "A": "Base principal de doenças de notificação compulsória.",
      "B": "Fonte oficial para mortalidade infantil/perinatal e vigilância materno-infantil.",
      "C": "Base oficial de óbitos e causas básicas no Brasil.",
      "E": "Fornece dados valiosos de morbidade hospitalar (ICSAP, surtos graves)."
    }
  },
  {
    "id": "q-enare-2021-2022-085",
    "code": "Q-ENARE2122-0085",
    "numeroOriginal": 85,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Atenção Primária à Saúde e ESF",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-atencao-primaria-a-saude-e-esf",
    "tags": [
      "donabedian",
      "indicadores-de-saude",
      "estrutura-processo-resultado",
      "aps"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Alberto é gestor municipal de saúde e está participando da construção do Plano Plurianual (PPA) do seu município. Ao saber que precisaria definir indicadores para monitorar os efeitos do PPA, para acompanhamento das metas e objetivos almejados, ele resolve estudar mais sobre o assunto e descobre que os indicadores em saúde são classificados, segundo a proposta de Donabedian, em indicadores de estrutura, processo e resultado. Considerando essa classificação para a realidade dos serviços de atenção primária à saúde no Brasil, relacione as colunas e assinale a alternativa com a sequência correta. Classificação: 1. Estrutura. 2. Processo. 3. Resultado. Indicador: ( ) Cobertura de Papanicolau. ( ) Número de médicos por habitante. ( ) Mortalidade por insuficiência cardíaca. ( ) Cobertura por equipes de ESF. ( ) Internações por asma. ( ) Percentual de parto cesáreo.",
    "gabaritoOficial": "B",
    "comentarioGeral": "Na tríade avaliativa de Avedis Donabedian: Estrutura refere-se a recursos físicos, humanos, financeiros e organizacionais disponíveis (número de médicos por habitante, cobertura por equipes de ESF); Processo mede as atividades e práticas assistenciais realizadas pelos profissionais (cobertura de exame Papanicolau, percentual de parto cesáreo); Resultado avalia o impacto final no estado de saúde da população (mortalidade por insuficiência cardíaca, internações por asma).",
    "perolaClinica": "Donabedian: Estrutura = recursos disponíveis (equipes, médicos, leitos); Processo = atos assistenciais (exames, consultas, via de parto); Resultado = desfecho em saúde (mortalidade, internações evitáveis).",
    "referencias": [
      "Donabedian A. The quality of care: how can it be assessed? JAMA, 1988",
      "Starfield B — Atenção Primária: Equilíbrio entre Necessidades de Saúde, Serviços e Tecnologia"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 25,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "1 – 2 – 3 – 3 – 2 – 1.",
        "explanation": "Incorreta. Inicia classificando cobertura de Papanicolau como estrutura (quando é indicador de processo assistencial).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "2 – 1 – 3 – 1 – 3 – 2.",
        "explanation": "Correta. Sequência 2 – 1 – 3 – 1 – 3 – 2: Papanicolau (2-Processo), médicos/habitante (1-Estrutura), mortalidade por IC (3-Resultado), cobertura de ESF (1-Estrutura), internações por asma (3-Resultado) e % de parto cesáreo (2-Processo).",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "1 – 1 – 3 – 2 – 2 – 3.",
        "explanation": "Incorreta. Classifica cobertura de Papanicolau como estrutura e cobertura de ESF como processo.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "3 – 2 – 1 – 1 – 2 – 3.",
        "explanation": "Incorreta. Inicia invertendo Papanicolau como resultado e médicos/habitante como processo.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "2 – 3 – 2 – 2 – 3 – 1.",
        "explanation": "Incorreta. Troca médicos/habitante para resultado e cobertura de ESF para processo.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação de indicadores da APS segundo a tríade de Donabedian (Estrutura, Processo e Resultado).",
      "raciocinioChave": "Separar disponibilidade de recursos/equipes (Estrutura) de ações assistenciais executadas (Processo) e desfechos de morbimortalidade/hospitalização (Resultado).",
      "armadilhaBanca": "Confundir 'cobertura por equipes de ESF' (disponibilidade de estrutura) com 'cobertura de Papanicolau' (processo de rastreamento realizado)."
    },
    "mapaDistratores": {
      "A": "Confunde cobertura de exame preventivo (processo) com recurso disponível (estrutura).",
      "C": "Inverte cobertura de ESF (estrutura) e percentual de cesáreas (processo).",
      "D": "Classifica mortalidade como estrutura e Papanicolau como resultado.",
      "E": "Erra médicos/habitante como resultado e mortalidade por IC como processo."
    }
  },
  {
    "id": "q-enare-2021-2022-086",
    "code": "Q-ENARE2122-0086",
    "numeroOriginal": 86,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Financiamento e Pactos do SUS",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-financiamento-e-pactos-do-sus",
    "tags": [
      "nob-96",
      "pab",
      "financiamento-sus",
      "atencao-basica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O Sistema Único de Saúde (SUS), apesar de constar na Constituição Federal de 1988, somente é regulamentado a partir de 1990, inicialmente pela Lei nº 8080/90. As Normas Operacionais Básicas (NOB) trouxeram importantes mudanças ao SUS ao longo do tempo. Foi uma definição da NOB 01/96",
    "gabaritoOficial": "D",
    "comentarioGeral": "A Norma Operacional Básica do SUS de 1996 (NOB 01/96) criou o Piso Assistencial Básico (PAB — posteriormente Piso da Atenção Básica), instituindo um valor per capita nacional transferido de forma regular e automática fundo a fundo para o custeio da Atenção Básica, além de definir as condições de Gestão Plena da Atenção Básica e Gestão Plena do Sistema Municipal.",
    "perolaClinica": "NOB 93 = gestão incipiente, parcial e semiplena; NOB 96 = PAB (per capita) + Gestão Plena da AB e Gestão Plena do Sistema Municipal; NOAS 2001/2002 = PDR e PAB ampliado.",
    "referencias": [
      "Ministério da Saúde — Norma Operacional Básica do SUS (NOB-SUS 01/96)",
      "Giovanella L et al. Políticas e Sistema de Saúde no Brasil"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 25,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "descentralizar a gestão do sistema, definindo três níveis de gestão: incipiente, parcial e semiplena.",
        "explanation": "Incorreta. Os três níveis de gestão (incipiente, parcial e semiplena) foram definidos pela NOB 01/93.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "alocar recursos para custeio de serviços segundo sua capacidade instalada, independentemente da decisão dos gestores estaduais e municipais.",
        "explanation": "Incorreta. A NOB 01/96 substituiu o pagamento exclusivo por produção/capacidade instalada pela lógica per capita (PAB) e gestão municipal pactuada.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "transferir aos municípios, de forma automática, fundo a fundo, os recursos para custeio de atividades ambulatoriais e hospitalares.",
        "explanation": "Incorreta. A transferência fundo a fundo para municípios já havia sido instituída pela Lei 8.142/90 e regulamentada pela NOB 93 (na NOB 96 o marco inovador foi o PAB per capita na AB).",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "criar o Piso Assistencial Básico (PAB), por meio de um valor per capita nacional para o custeio dos serviços da Atenção Básica.",
        "explanation": "Correta. A criação do Piso Assistencial Básico (PAB) com valor per capita nacional foi o grande marco de financiamento da NOB 01/96.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "determinar às secretarias estaduais de saúde a responsabilidade de elaborar o Plano Diretor de Regionalização com um “conjunto mínimo de ações e serviços”.",
        "explanation": "Incorreta. O Plano Diretor de Regionalização (PDR) foi instituído pela NOAS-SUS 01/2001.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Evolução normativa do financiamento do SUS (NOB 93, NOB 96 e NOAS 2001).",
      "raciocinioChave": "Associar diretamente NOB 01/96 ao PAB per capita; NOB 93 à gestão incipiente/parcial/semiplena; NOAS 2001 ao PDR.",
      "armadilhaBanca": "Confundir as definições da NOB 93 (incipiente/parcial/semiplena) e da NOAS 2001 (PDR) com a NOB 96."
    },
    "mapaDistratores": {
      "A": "Corresponde à NOB 01/93.",
      "B": "Reflete modelo pré-NOB 96 centrado em produção/oferta.",
      "C": "Mecanismo geral iniciado já na Lei 8.142/90 e NOB 93, sem especificar a inovação da NOB 96.",
      "E": "Corresponde à NOAS 01/2001."
    }
  },
  {
    "id": "q-enare-2021-2022-087",
    "code": "Q-ENARE2122-0087",
    "numeroOriginal": 87,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "História, Princípios e Leis Orgânicas do SUS",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-historia-principios-e-leis-organicas-do-sus",
    "tags": [
      "lei-8080",
      "lei-13097",
      "capital-estrangeiro",
      "legislacao-sus"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A Lei nº 13.097/2015 deu nova redação à Lei Orgânica do SUS n° 8080/90 em seu Art. 23, permitindo “a participação direta ou indireta, inclusive controle, de empresas ou de capital estrangeiro na assistência à saúde”. São casos permitidos para essa participação previstos na lei, EXCETO",
    "gabaritoOficial": "C",
    "comentarioGeral": "A Lei nº 13.097/2015 alterou o Art. 23 da Lei nº 8.080/90 para permitir a participação direta ou indireta de empresas ou capital estrangeiro na assistência à saúde nos seguintes casos: (I) doações de organismos vinculados à ONU, entidades de cooperação técnica e de financiamento/empréstimo; (II) pessoas jurídicas destinadas a instalar, operacionalizar ou explorar hospital geral, especializado, policlínica, clínica geral e especializada; e (III) ações e pesquisas de planejamento familiar. Centros de pesquisa com seres humanos de forma genérica não figuram entre as hipóteses listadas no Art. 23.",
    "perolaClinica": "Art. 23 da Lei 8.080/90 (redação da Lei 13.097/2015): autoriza capital estrangeiro em hospitais/clínicas/policlínicas, planejamento familiar, doações ONU/cooperação técnica e serviços mantidos por empresas para seus empregados.",
    "referencias": [
      "Brasil — Lei nº 8.080/1990, Art. 23 (com redação dada pela Lei nº 13.097/2015)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 25,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "doações de entidades de cooperação técnica e de financiamento e empréstimo.",
        "explanation": "Incorreta. Doações de entidades de cooperação técnica e financiamento/empréstimo constam expressamente no inciso I do Art. 23.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "doações de organismos internacionais vinculados à Organização das Nações Unidas.",
        "explanation": "Incorreta. Doações de organismos vinculados à ONU também estão expressamente previstas no inciso I do Art. 23.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "pessoas jurídicas destinadas a instalar, operacionalizar ou explorar centros de pesquisa com seres humanos.",
        "explanation": "Correta. A instalação/exploração genérica de centros de pesquisa com seres humanos não integra o rol de exceções permitidas no Art. 23 da Lei 8.080/90.",
        "communityPct": 36.8
      },
      {
        "letter": "D",
        "text": "pessoas jurídicas destinadas a instalar, operacionalizar ou explorar ações e pesquisas de planejamento familiar.",
        "explanation": "Incorreta. Ações e pesquisas de planejamento familiar estão expressamente previstas no inciso II, alínea 'b', do Art. 23.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "pessoas jurídicas destinadas a instalar, operacionalizar ou explorar hospital geral, hospital especializado, policlínica, clínica geral e clínica especializada.",
        "explanation": "Incorreta. Hospitais gerais/especializados, policlínicas e clínicas gerais/especializadas constam no inciso II, alínea 'a', do Art. 23.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Exceções legais à vedação de capital estrangeiro na saúde (Art. 23 da Lei 8.080/90).",
      "raciocinioChave": "Conferir o texto literal dos incisos I e II do Art. 23 após a Lei 13.097/2015: planejamento familiar e hospitais/clínicas sim; centros genéricos de pesquisa com seres humanos não.",
      "armadilhaBanca": "Achar que planejamento familiar seria proibido ou confundir 'pesquisas de planejamento familiar' com 'centros de pesquisa com seres humanos'."
    },
    "mapaDistratores": {
      "A": "Previsto literalmente no Art. 23, inciso I.",
      "B": "Previsto literalmente no Art. 23, inciso I.",
      "D": "Previsto literalmente no Art. 23, inciso II, alínea 'b'.",
      "E": "Previsto literalmente no Art. 23, inciso II, alínea 'a'."
    }
  },
  {
    "id": "q-enare-2021-2022-088",
    "code": "Q-ENARE2122-0088",
    "numeroOriginal": 88,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Medicina de Família e Comunidade",
    "subtema": "Método Clínico Centrado na Pessoa e Comunicação",
    "temaSlug": "mp-mfc",
    "subtemaSlug": "mp-mfc-metodo-clinico-centrado-na-pessoa-e-comunicacao",
    "tags": [
      "mfc",
      "metodo-clinico-centrado-na-pessoa",
      "aps",
      "violencia-domestica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Dr. João é médico da Estratégia Saúde da Família e está atendendo Maria, 36 anos, pela terceira vez em dois meses, devido a quadro de dores de cabeça recorrentes. Após nova avaliação clínica, João descarta sinais de alarme e conclui se tratar de cefaleia tensional. Preocupado devido à resposta insatisfatória até então com o tratamento prescrito, Dr. João resolve entender um pouco mais do contexto familiar e comunitário de Maria, quando descobre que ela possui diversos estressores sociais, incluindo dificuldades econômicas e violência doméstica. Com base nesse caso e nas políticas de saúde vigentes, assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "O Método Clínico Centrado na Pessoa (MCCP) compreende explorar a saúde, a doença e a experiência da doença, além de compreender a pessoa como um todo (contexto próximo/familiar e distal/comunitário e social). Ao investigar estressores sociais e violência doméstica diante de cefaleia tensional refratária, o médico da ESF amplia o diagnóstico situacional e a resolutividade do cuidado na APS.",
    "perolaClinica": "Os 4 componentes do MCCP (Stewart et al.): (1) Explorando a saúde, a doença e a experiência da doença; (2) Entendendo a pessoa como um todo; (3) Elaborando um projeto comum de manejo; (4) Intensificando a relação pessoa-médico.",
    "referencias": [
      "Stewart M et al. Medicina Centrada na Pessoa (3ª ed.)",
      "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade (2ª ed.)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 26,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "O caso exemplifica que a prática clínica é ineficaz para o cuidado em saúde da população.",
        "explanation": "Incorreta. A prática clínica centrada na pessoa é justamente o pilar mais resolutivo da APS.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "A aplicação do método clínico centrado na pessoa amplia a capacidade de compreensão e resolução de problemas.",
        "explanation": "Correta. Compreender a pessoa em seu contexto familiar e comunitário (MCCP) revela determinantes ocultos e aumenta a efetividade terapêutica.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "A atuação do médico foi superficial, já que o caso descrito apresenta elevado risco de complicações e demanda exames mais específicos.",
        "explanation": "Incorreta. O médico já descartou sinais de alarme e realizou uma abordagem integral e profunda, sem necessidade de exames desnecessários.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Cefaleia é um motivo infrequente de consultas na Atenção Primária à Saúde, devendo essa paciente ser encaminhada ao nível secundário.",
        "explanation": "Incorreta. Cefaleia é uma das queixas mais frequentes na APS e, na ausência de bandeiras vermelhas, deve ser manejada na própria UBS.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "A atuação do médico foi exagerada, já que a responsabilidade profissional com o paciente se limita ao diagnóstico clínico.",
        "explanation": "Incorreta. Na MFC e na APS, o cuidado integral contempla determinantes psicossociais e violência doméstica, não se restringindo ao modelo biomédico.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Aplicação do Método Clínico Centrado na Pessoa na Atenção Primária à Saúde.",
      "raciocinioChave": "Reconhecer o valor da abordagem biopsicossocial (pessoa como um todo) na resolução de queixas recorrentes na APS.",
      "armadilhaBanca": "Reduzir a atuação médica à esfera estritamente biomédica ou sugerir encaminhamento especializado para cefaleia tensional sem sinais de alarme."
    },
    "mapaDistratores": {
      "A": "Contradiz a efetividade comprovada da clínica ampliada na APS.",
      "C": "Propõe medicalização/exames em quadro tensional sem bandeiras vermelhas.",
      "D": "Desconhece o papel resolutivo da APS em cefaleias primárias comuns.",
      "E": "Defende modelo biomédico reducionista incompatível com a ESF."
    }
  },
  {
    "id": "q-enare-2021-2022-089",
    "code": "Q-ENARE2122-0089",
    "numeroOriginal": 89,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Medicina de Família e Comunidade",
    "subtema": "Método Clínico Centrado na Pessoa e Comunicação",
    "temaSlug": "mp-mfc",
    "subtemaSlug": "mp-mfc-metodo-clinico-centrado-na-pessoa-e-comunicacao",
    "tags": [
      "decisao-compartilhada",
      "prescricao-antecipada",
      "mccp",
      "antibioticoterapia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "É uma sexta-feira, véspera de carnaval, e Júnia traz seu filho, Tomás, de 6 anos, ao pronto atendimento devido a quadro de dor de garganta iniciada há 1 dia. A criança apresenta-se afebril, sem linfonodos palpáveis, sem exsudato em amígdalas e presença de tosse. Pela avaliação dos critérios de Centor, o médico assistente avalia que se trata de uma faringite viral e orienta Júnia a tratar Tomás com sintomáticos e levá-lo à Unidade Básica de Saúde em caso de ausência de melhora em 3 dias. Júnia insiste na prescrição de antibiótico, lembrando que, na última vez que Tomás teve o mesmo sintoma, a melhora só ocorreu após início do uso de amoxicilina. Nessa situação, o médico assistente",
    "gabaritoOficial": "C",
    "comentarioGeral": "Em infecções respiratórias agudas de provável etiologia viral às vésperas de feriado prolongado (com dificuldade de retorno imediato à UBS) e diante da expectativa insistente da família, as evidências clínicas e o Método Clínico Centrado na Pessoa (3º componente: elaborando um projeto comum de manejo) respaldam a estratégia de prescrição tardia/antecipada ('delayed prescription'). Orienta-se o uso imediato apenas de sintomáticos e a dispensação do antibiótico somente se não houver melhora em 48–72 horas ou se surgirem sinais de alarme.",
    "perolaClinica": "Prescrição tardia/antecipada (delayed prescription) reduz o consumo real de antibióticos em comparação à prescrição imediata, mantendo segurança clínica e vínculo terapêutico quando há barreira de retorno.",
    "referencias": [
      "NICE Guidelines — Respiratory tract infections (self-limiting): prescribing antibiotics (Delayed prescribing)",
      "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade (2ª ed.)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 26,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "deve prescrever o antibiótico, já que o paciente tem autonomia para escolher seu tratamento independentemente da avaliação clínica.",
        "explanation": "Incorreta. A prescrição imediata de antibiótico sem necessidade clínica fere a boa prática médica e a segurança do paciente.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "deve prescrever o antibiótico, já que o retorno para uma reavaliação na Unidade Básica de Saúde será inviável durante o feriado de Carnaval.",
        "explanation": "Incorreta. O feriado não justifica o uso imediato de antibiótico em quadro viral sem sinais de gravidade.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "pode considerar a prescrição antecipada de antibiótico, compartilhando a decisão de acordo com os valores e crenças das pessoas.",
        "explanation": "Correta. A prescrição antecipada/tardia com orientação clara dos critérios de início pactua o manejo (MCCP), evita uso imediato desnecessário e garante segurança no feriado.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "não deve prescrever o antibiótico, já que o quadro é comprovadamente viral e seu uso serviria apenas para aumento da resistência bacteriana.",
        "explanation": "Incorreta. Embora o quadro seja viral no momento, recusar qualquer estratégia de decisão compartilhada diante de feriado prolongado ignora a barreira de acesso e o vínculo clínico (opção D e E adotam postura rígida unilateral).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "não deve prescrever o antibiótico, já que o médico tem autonomia para escolher o tratamento independentemente da opinião do paciente.",
        "explanation": "Incorreta. O plano terapêutico deve ser construído de forma compartilhada (MCCP), não imposto unilateralmente.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Decisão compartilhada e prescrição tardia/antecipada (delayed prescription) na APS.",
      "raciocinioChave": "Contexto de véspera de Carnaval + expectativa materna + quadro viral leve = cenário clássico para prescrição tardia com critérios claros de uso.",
      "armadilhaBanca": "Marcar D por focar apenas na microbiologia viral e ignorar o contexto de acesso (feriado) e o conceito de prescrição tardia no MCCP."
    },
    "mapaDistratores": {
      "A": "Subordina a indicação técnica de antibiótico exclusivamente ao desejo do paciente.",
      "B": "Indica uso imediato por conta do feriado sem aguardar evolução clínica.",
      "D": "Ignora a estratégia validada de prescrição tardia em barreiras de acesso.",
      "E": "Adota postura paternalista incompatível com o MCCP."
    }
  },
  {
    "id": "q-enare-2021-2022-090",
    "code": "Q-ENARE2122-0090",
    "numeroOriginal": 90,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Atenção Primária à Saúde e ESF",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-atencao-primaria-a-saude-e-esf",
    "tags": [
      "saude-rural",
      "equidade",
      "riscos-ocupacionais",
      "aps"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Metade da população mundial vive em áreas rurais, mas menos de 25% dos profissionais médicos atuam nessas áreas. No Brasil, estima-se que 30% da sua população seja rural. Para além da carência de profissionais nesse ambiente, raramente se abordam as especificidades do cuidado dessa população ao longo da formação médica. Assinale a alternativa correta sobre o cuidado a populações rurais.",
    "gabaritoOficial": "B",
    "comentarioGeral": "As populações rurais possuem perfil epidemiológico, barreiras geográficas, determinantes culturais e riscos ocupacionais próprios (exposição a agrotóxicos, acidentes com máquinas agrícolas e animais peçonhentos, esforço físico intenso, zoonoses), resultando em padrão de adoecimento distinto do urbano. Por isso, a organização da rede (equidade) e a formação médica devem contemplar as especificidades da saúde rural.",
    "perolaClinica": "Saúde rural exige organização diferenciada da rede (princípio da equidade: tratar desigualmente os desiguais) e atenção a riscos ocupacionais agrícolas, ambientais e barreiras de acesso.",
    "referencias": [
      "Ministério da Saúde — Política Nacional de Saúde Integral das Populações do Campo, da Floresta e das Águas",
      "SBMFC — Guia de Saúde Rural na Atenção Primária"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 27,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A rede de atenção à saúde deve ter a mesma conformação das áreas urbanas, com base no princípio da equidade do SUS.",
        "explanation": "Incorreta. A equidade exige adaptar o desenho da rede às necessidades e barreiras específicas do território rural, e não replicar exatamente o modelo urbano.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Os riscos ocupacionais são muito distintos dos urbanos, o que leva a um padrão de adoecimento diferente na comunidade.",
        "explanation": "Correta. Os riscos ocupacionais e ambientais do meio rural (agrotóxicos, maquinário, animais peçonhentos, trabalho ao ar livre) diferem fortemente dos urbanos e moldam o perfil de adoecimento.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "Os atendimentos em saúde devem ser direcionados para os centros urbanos mais próximos.",
        "explanation": "Incorreta. Concentrar atendimentos apenas em centros urbanos viola o acesso e a capilaridade da Atenção Primária no território.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Os atendimentos em saúde, sejam básicos ou especializados, precisam ser descentralizados a todas as áreas rurais.",
        "explanation": "Incorreta. A atenção especializada de maior densidade tecnológica segue lógica de regionalização e economia de escala em polos regionais, não sendo replicada integralmente em cada localidade rural.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "O cuidado em saúde da população rural muito pouco se distingue do cuidado à população urbana, justificando a formação prioritariamente voltada a essa última.",
        "explanation": "Incorreta. Há diferenças marcantes de acesso, cultura, ambiente e adoecimento entre as populações rural e urbana.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Especificidades epidemiológicas e ocupacionais da saúde de populações rurais no SUS.",
      "raciocinioChave": "Aplicar o princípio da equidade territorial e reconhecer o peso dos riscos ocupacionais e ambientais no adoecimento rural.",
      "armadilhaBanca": "Confundir equidade (adaptar às diferenças) com igualdade formal (mesma conformação urbana em A) ou propor descentralização total de alta complexidade (D)."
    },
    "mapaDistratores": {
      "A": "Confunde equidade com uniformidade estrutural.",
      "C": "Centraliza o cuidado em áreas urbanas, prejudicando o acesso rural.",
      "D": "Desrespeita o princípio organizativo de regionalização da média e alta complexidade.",
      "E": "Nega as especificidades epidemiológicas e sociais da saúde rural."
    }
  },
  {
    "id": "q-enare-2021-2022-091",
    "code": "Q-ENARE2122-0091",
    "numeroOriginal": 91,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Epidemiologia e Bioestatística",
    "subtema": "Indicadores de Saúde e Transição Epidemiológica",
    "temaSlug": "mp-epidemio",
    "subtemaSlug": "mp-epidemio-indicadores-de-saude-e-transicao-epidemiologica",
    "tags": [
      "leavell-e-clark",
      "niveis-de-prevencao",
      "historia-natural-da-doenca",
      "insuficiencia-cardiaca"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Elza é residente do primeiro ano de Clínica Médica e acompanha, durante seu estágio na enfermaria, a internação de Paulo, 56 anos. Ele é hipertenso grave de longa data e tem instalada uma insuficiência cardíaca, NYHA classe III. Ela se lembra de seu avô José que também é hipertenso, mas, ao contrário de Paulo, é bem controlado e sem comprometimento significativo da sua funcionalidade. Ela conclui que, com resultados tão diversos, muitas ações preventivas provavelmente deixaram de existir ao longo do cuidado de Paulo. Dentre essas ações, ela lembra do controle no consumo de sal, da atividade física regular, do diagnóstico e manejo precoce do quadro de hipertensão arterial e, por fim, da otimização da terapia para controle da insuficiência cardíaca. Diante do caso, considerando a classificação de Leavell & Clark para a história natural da doença Insuficiência Cardíaca, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "No enunciado, o modelo de Leavell & Clark é aplicado especificamente à história natural da doença **Insuficiência Cardíaca** (e não da HAS isolada). Antes do surgimento da insuficiência cardíaca (período pré-patogênico da IC), medidas como controle de sal, atividade física regular e o próprio diagnóstico/manejo precoce da hipertensão evitam a instalação da IC; já quando o paciente tem insuficiência cardíaca instalada e se busca detectar/tratar precocemente a doença ou limitar seu dano antes de estágios incapacitantes — atenção à chave adotada pela banca: a banca classificou diagnóstico precoce da HAS (prevenção secundária da HAS) e otimização da terapia da IC como prevenção secundária (para evitar progressão/descompensação da doença já instalada no modelo adotado na questão), contrastando com A, B, D e E.",
    "perolaClinica": "Na leitura atenta das questões sobre Leavell & Clark: identifique qual é a doença-alvo usada como referência no enunciado e se o nível refere-se a diagnóstico/tratamento precoce (secundária) vs. reabilitação (terciária).",
    "referencias": [
      "Leavell HR, Clark EG — Medicina Preventiva (1976)",
      "ENARE — Exame Nacional de Residência 2021/2022 (Gabarito Oficial Definitivo)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 27,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A atividade física regular e o controle do consumo de sal são atividades de prevenção secundária.",
        "explanation": "Incorreta. Atividade física e controle de sal atuam no período pré-patogênico (prevenção primária), não secundária.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "O controle do consumo de sal e o diagnóstico precoce da hipertensão arterial são atividades de prevenção primária.",
        "explanation": "Incorreta. O diagnóstico precoce da hipertensão arterial (rastreamento/detecção de doença já instalada) não é prevenção primária da HAS.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "O diagnóstico precoce da hipertensão arterial e a otimização da terapia para insuficiência cardíaca são atividades de prevenção secundária.",
        "explanation": "Correta. Conforme o gabarito oficial da banca, tanto o diagnóstico/manejo precoce da hipertensão arterial quanto a otimização precoce do tratamento para evitar progressão e complicações na IC enquadram-se em prevenção secundária (diagnóstico e tratamento oportuno/limitação de dano antes da incapacidade terminal).",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "A atividade física regular e a otimização da terapia para insuficiência cardíaca são, respectivamente, atividades de prevenção primária e terciária.",
        "explanation": "Incorreta. A banca considerou a otimização da terapia medicamentosa da IC NYHA III como tratamento para limitar progressão/complicações (secundária), diferenciando da reabilitação funcional pura (terciária) no gabarito oficial.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "O controle do consumo de sal e o diagnóstico precoce da hipertensão arterial são, respectivamente, atividades de prevenção primária e terciária.",
        "explanation": "Incorreta. O diagnóstico precoce da hipertensão arterial pertence à prevenção secundária, não terciária.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Níveis de prevenção de Leavell & Clark aplicados às doenças crônicas cardiovasculares.",
      "raciocinioChave": "Distinguir prevenção primária (sal e atividade física no período pré-patogênico) de ações diagnósticas/terapêuticas precoces e limitação de danos (secundária).",
      "armadilhaBanca": "Dúvida clássica entre prevenção secundária (limitação da invalidez na fase patogênica) e terciária (reabilitação) na terapia otimizada da insuficiência cardíaca."
    },
    "mapaDistratores": {
      "A": "Classifica hábitos de vida saudáveis como prevenção secundária.",
      "B": "Classifica diagnóstico precoce como prevenção primária.",
      "D": "Atrativo clássico (otimização na IC NYHA III vista como terciária), porém preterido pelo gabarito oficial que considera limitação de dano/tratamento da IC como secundária.",
      "E": "Classifica rastreamento/diagnóstico precoce da HAS como prevenção terciária."
    }
  },
  {
    "id": "q-enare-2021-2022-092",
    "code": "Q-ENARE2122-0092",
    "numeroOriginal": 92,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "História, Princípios e Leis Orgânicas do SUS",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-historia-principios-e-leis-organicas-do-sus",
    "tags": [
      "sistemas-de-saude",
      "beveridge",
      "bismarck",
      "semashko"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A organização dos sistemas de saúde geralmente reflete os valores e as preferências das sociedades onde estão implantados. O estudo dos diferentes tipos de financiamento dos sistemas de saúde ao redor do mundo identificou três formas principais: tipo Beveridge, tipo Bismarck e tipo Semashko. Considerando essas formas de financiamento de sistemas de saúde, assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "Os modelos clássicos de financiamento dos sistemas de saúde dividem-se em: (1) Beveridge (seguridade social/universalista): financiado por impostos gerais, com acesso universal como direito de cidadania (ex.: Reino Unido/NHS, Canadá, Brasil/SUS, países nórdicos); (2) Bismarck (seguro social): financiado por contribuições obrigatórias de empregadores e empregados ligadas ao trabalho (ex.: Alemanha, França, Japão); e (3) Semashko: modelo estatal centralizado e financiado pelo Estado típico dos antigos países socialistas/comunistas (ex.: ex-URSS, Cuba).",
    "perolaClinica": "Beveridge = impostos gerais + universalidade (Reino Unido, Canadá, Brasil); Bismarck = contribuição trabalhista/seguro social (Alemanha); Semashko = estatal centralizado (ex-URSS, Cuba).",
    "referencias": [
      "Giovanella L et al. Políticas e Sistema de Saúde no Brasil (Fiocruz)",
      "WHO — Health Systems Financing"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 28,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Sistemas de saúde tipo Beveridge são financiados por fundos de previdência social associados ao trabalho (seguros).",
        "explanation": "Incorreta. Fundos de previdência ligados ao trabalho caracterizam o modelo Bismarck; o modelo Beveridge é financiado por impostos gerais.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Países como Canadá e Reino Unido são exemplos de países com sistema de saúde tipo Beveridge.",
        "explanation": "Correta. Reino Unido (NHS) e Canadá são referências clássicas de sistemas universalistas financiados por tributação geral (tipo Beveridge).",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "Sistemas de saúde do tipo Semashko são financiados pelos gastos privados em saúde.",
        "explanation": "Incorreta. O modelo Semashko é integralmente financiado e provido pelo Estado, não por gastos privados.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Sistemas de saúde do tipo Bismarck são financiados por impostos gerais.",
        "explanation": "Incorreta. Sistemas tipo Bismarck são financiados por contribuições sociais sobre a folha salarial (empregados e empregadores).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Países comunistas geralmente possuem sistemas de saúde do tipo Bismarck.",
        "explanation": "Incorreta. Países comunistas adotaram historicamente o modelo Semashko, não o Bismarck.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Tipologia comparada de sistemas de saúde: Beveridge, Bismarck e Semashko.",
      "raciocinioChave": "Associar fonte de financiamento e exemplos de países a cada um dos três modelos históricos.",
      "armadilhaBanca": "Inverter as fontes de financiamento entre Beveridge (impostos) e Bismarck (contribuições trabalhistas)."
    },
    "mapaDistratores": {
      "A": "Inverte Beveridge com Bismarck.",
      "C": "Confunde sistema estatal centralizado (Semashko) com sistema de mercado privado (EUA).",
      "D": "Inverte Bismarck com Beveridge.",
      "E": "Atribui o modelo alemão corporativista (Bismarck) a países comunistas (Semashko)."
    }
  },
  {
    "id": "q-enare-2021-2022-093",
    "code": "Q-ENARE2122-0093",
    "numeroOriginal": 93,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Medicina de Família e Comunidade",
    "subtema": "Prevenção Quaternária e Rastreamento Populacional",
    "temaSlug": "mp-mfc",
    "subtemaSlug": "mp-mfc-prevencao-quaternaria-e-rastreamento-populacional",
    "tags": [
      "prevencao-quaternaria",
      "demora-permitida",
      "iatrogenia",
      "mfc"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O conceito de prevenção quaternária foi proposto, a partir de 1999, pelo médico de família belga Marc Jamoulle, tomando como base a proposta de Leavell & Clark de níveis de prevenção. Qual das seguintes alternativas expressa uma medida de prevenção quaternária?",
    "gabaritoOficial": "E",
    "comentarioGeral": "A prevenção quaternária (Marc Jamoulle) consiste em identificar pacientes em risco de sobremedicalização, protegendo-os de intervenções diagnósticas ou terapêuticas excessivas e sugerindo alternativas eticamente aceitáveis. A 'demora permitida' (watchful waiting com reavaliação programada) na lombalgia mecânica aguda sem bandeiras vermelhas evita exames de imagem e tratamentos desnecessários.",
    "perolaClinica": "Prevenção quaternária = evitar iatrogenia e sobrediagnóstico/sobretratamento (ex.: não pedir RM na lombalgia sem sinais de alarme, desprescrição, evitar rastreamento não recomendado de PSA).",
    "referencias": [
      "Jamoulle M. Quaternary prevention, an answer of family doctors to overmedicalization. Int J Health Policy Manag, 2015",
      "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade (2ª ed.)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 28,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Realizar eletrocardiografia em todos os exames admissionais.",
        "explanation": "Incorreta. Solicitar ECG indiscriminadamente em todos os admissionais assintomáticos gera sobrediagnóstico (oposto à prevenção quaternária).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Imunizar crianças contra poliomielite (paralisia infantil).",
        "explanation": "Incorreta. Imunização contra poliomielite é exemplo clássico de prevenção primária.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Coletar exame citopatológico do colo uterino em mulheres em idade fértil.",
        "explanation": "Incorreta. O rastreamento citopatológico do câncer de colo uterino em população-alvo é prevenção secundária.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Rastrear o câncer de próstata com o exame de PSA.",
        "explanation": "Incorreta. Rastreamento populacional indiscriminado com PSA não é recomendado pelo MS/INCA e aumenta risco de sobrediagnóstico e sobretratamento.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Utilizar da demora permitida diante de um quadro de lombalgia sem sinais de alarme.",
        "explanation": "Correta. A demora permitida diante de quadro autolimitado sem sinais de alarme protege o paciente de exames desnecessários e iatrogenia (prevenção quaternária).",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Conceito e exemplos práticos de prevenção quaternária na Atenção Primária.",
      "raciocinioChave": "Identificar a conduta que evita medicalização/exames desnecessários ('demora permitida') frente às demais (primária, secundária ou excesso diagnóstico).",
      "armadilhaBanca": "Confundir rastreamento recomendado (citologia) ou não recomendado (PSA/ECG admissional) com prevenção quaternária."
    },
    "mapaDistratores": {
      "A": "Exemplo de sobremedicalização / rastreamento sem indicação.",
      "B": "Prevenção primária (proteção específica).",
      "C": "Prevenção secundária (rastreamento populacional validado).",
      "D": "Prática associada a sobrediagnóstico, oposta à prevenção quaternária."
    }
  },
  {
    "id": "q-enare-2021-2022-094",
    "code": "Q-ENARE2122-0094",
    "numeroOriginal": 94,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Vigilância em Saúde",
    "subtema": "Vigilância Sanitária, Ambiental e Saúde Planetária",
    "temaSlug": "mp-vigilancia",
    "subtemaSlug": "mp-vigilancia-vigilancia-sanitaria-ambiental-e-saude-planetaria",
    "tags": [
      "saude-planetaria",
      "vigilancia-ambiental",
      "desmatamento",
      "ribeirinhos"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Luís é médico rural em uma área de difícil acesso na região amazônica. Responsável pelo cuidado à saúde de ribeirinhos, vem acompanhando, ao longo dos últimos anos, o agravamento progressivo dos períodos de seca na região, antigamente raras, com impactos diretos e significativos na subsistência e no transporte daquelas populações. Essa mudança climática coincide com o avanço do desmatamento na região. Diante do caso e considerando os conceitos relacionados à Vigilância Ambiental e às Diretrizes Curriculares Nacionais do Curso de Medicina, assinale a alternativa correta.",
    "gabaritoOficial": "E",
    "comentarioGeral": "As Diretrizes Curriculares Nacionais (DCN) e os princípios da Saúde Planetária e Vigilância Ambiental reconhecem a interdependência entre degradação ambiental (desmatamento, eventos climáticos extremos como secas severas) e saúde humana, especialmente em populações vulneráveis como ribeirinhos amazônicos. O médico deve compreender os determinantes socioambientais e atuar de maneira empática e intersetorial em busca de soluções compartilhadas com a comunidade.",
    "perolaClinica": "Saúde Planetária e Vigilância Ambiental integram mudanças climáticas, desmatamento e determinantes sociais ao cuidado clínico na APS, exigindo ação intersetorial e compartilhada.",
    "referencias": [
      "Ministério da Educação — Diretrizes Curriculares Nacionais do Curso de Graduação em Medicina (2014)",
      "Whitmee S et al. Safeguarding human health in the Anthropocene epoch (Lancet Planetary Health)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 28,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Luís deve se manter distante dos aspectos relacionados à realidade socioambiental da comunidade, uma vez que seu engajamento nessas questões pode comprometer seu juízo clínico.",
        "explanation": "Incorreta. Ignorar a realidade socioambiental compromete a integralidade e a resolutividade do cuidado comunitário.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "O problema identificado foge da governabilidade de Luís, cuja formação é clínica e, portanto, deve estar fora do seu escopo de atuação.",
        "explanation": "Incorreta. Embora não dependa apenas do médico isoladamente, o profissional integra ações de vigilância ambiental, educação e articulação intersetorial.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "A seca é um fenômeno climático natural e independente, portanto sem relação com o estado de saúde de indivíduos e comunidades.",
        "explanation": "Incorreta. Secas agravadas pelo desmatamento têm forte componente antrópico e impactam diretamente nutrição, água potável, acesso e morbimortalidade.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Luís deve se responsabilizar por encontrar a solução ao problema apresentado, já que é o responsável pela saúde daquela comunidade.",
        "explanation": "Incorreta. A solução não é responsabilidade solitária do médico, mas construída de forma compartilhada e intersetorial.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Os efeitos da seca na saúde da comunidade devem gerar uma reação empática de Luís, na busca de soluções compartilhadas para a preservação do meio ambiente.",
        "explanation": "Correta. O médico deve responder com empatia aos impactos ambientais sobre a saúde e buscar ações compartilhadas de cuidado e preservação ambiental.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Vigilância Ambiental, Saúde Planetária e determinantes socioambientais na formação médica (DCN).",
      "raciocinioChave": "Equilibrar o papel do médico: nem omisso/alienado (A/B/C), nem salvador solitário (D), mas corresponsável em soluções compartilhadas (E).",
      "armadilhaBanca": "Marcar B ou D nos extremos entre isenção absoluta e responsabilização individual exclusiva."
    },
    "mapaDistratores": {
      "A": "Defende alienação clínica frente a determinantes socioambientais evidentes.",
      "B": "Nega o eixo de vigilância em saúde e integralidade das DCNs.",
      "C": "Desconsidera o impacto do desmatamento e do clima na saúde.",
      "D": "Atribui ao médico sozinho a resolução de um problema socioambiental complexo."
    }
  },
  {
    "id": "q-enare-2021-2022-095",
    "code": "Q-ENARE2122-0095",
    "numeroOriginal": 95,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Epidemiologia e Bioestatística",
    "subtema": "Medidas de Associação e Impacto",
    "temaSlug": "mp-epidemio",
    "subtemaSlug": "mp-epidemio-medidas-de-associacao-e-impacto",
    "tags": [
      "ensaio-clinico",
      "risco-relativo",
      "odds-ratio",
      "nnt"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Carla, residente de pediatria, recebe um folder de um representante de laboratório em que consta a informação de que um novo polivitamínico desse laboratório reduziu em 31% o risco de anemia, comparado ao uso do sulfato ferroso, para lactentes entre 6 e 24 meses de vida. Intrigada com um resultado tão expressivo, ela decide analisar melhor o estudo. Trata-se de um ensaio clínico randomizado duplo-cego, aparentemente bem conduzido e sem vieses importantes, exceto por seu financiamento da indústria e consequente conflito de interesse. Ao chegar na seção de resultados do artigo, Carla se depara com a seguinte tabela: Considerando os resultados do novo polivitamínico para a prevenção de anemia sobre o sulfato ferroso na população estudada, assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "A partir da tabela do ensaio clínico: grupo Novo polivitamínico teve $I_e = \\frac{4}{4 + 191} = \\frac{4}{195} \\approx 2,05\\%$; grupo Sulfato ferroso teve $I_c = \\frac{6}{6 + 196} = \\frac{6}{202} \\approx 2,97\\%$. Calculando as medidas: $RR = \\frac{0,02051}{0,02970} \\approx 0,691$ ($RRR = 1 - RR = 31\\%$); $OR = \\frac{4 \\times 196}{6 \\times 191} = \\frac{784}{1146} \\approx 0,684$. Como a incidência do desfecho é rara (< 5%), o OR aproxima-se muito do RR: $|RR - OR| \\approx 0,007$ (< 1%). Já $RAR = 2,97\\% - 2,05\\% = 0,92\\%$ e $NNT = \\frac{1}{0,0092} \\approx 109$.",
    "perolaClinica": "Quando a incidência do desfecho é baixa (< 10%, sobretudo < 5%), o Odds Ratio (OR) aproxima-se numericamente do Risco Relativo (RR). Além disso, marketing farmacêutico costuma destacar RRR (31%) enquanto a RAR real é pequena (0,92%, NNT ≈ 109).",
    "referencias": [
      "Fletcher RH, Fletcher SW — Epidemiologia Clínica: Tratamento",
      "Guyatt G et al. Users' Guides to the Medical Literature (JAMA)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 29,
    "hasPdfFigure": true,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "clinicalImage": {
      "url": "/assets/exams/enare-2021-2022/q095.png",
      "modality": "Imagem Clínica",
      "caption": "Figura clínica — ENARE 2021-2022 Q095",
      "aspectRatio": "16:9"
    },
    "alternativas": [
      {
        "letter": "A",
        "text": "A redução absoluta de risco foi 31%.",
        "explanation": "Incorreta. 31% foi a redução do risco relativo (RRR); a redução absoluta de risco (RAR) foi de apenas $2,97\\% - 2,05\\% = 0,92\\%$.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "A diferença entre o odds ratio (OR) e o risco relativo (RR) foi inferior a 1%.",
        "explanation": "Correta. Como $RR \\approx 0,691$ e $OR \\approx 0,684$, a diferença absoluta entre eles é cerca de $0,007$ (ou seja, menor que $1\\%$ ou $0,01$).",
        "communityPct": 36.8
      },
      {
        "letter": "C",
        "text": "A chance de anemia no grupo do sulfato ferroso foi 2,97%.",
        "explanation": "Incorreta. $2,97\\%$ ($\\frac{6}{202}$) é a incidência/risco de anemia no grupo sulfato ferroso; a chance (odds) é $\\frac{6}{196} \\approx 3,06\\%$.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "A redução do risco relativo (RRR) foi maior do que 1.",
        "explanation": "Incorreta. A redução do risco relativo é $1 - RR = 0,31$ (ou $31\\%$), menor que $1$ ($100\\%$).",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "O número necessário para tratar (NNT) foi inferior a 50.",
        "explanation": "Incorreta. $NNT = \\frac{1}{RAR} = \\frac{1}{0,0092} \\approx 109$ pacientes (superior a $50$).",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Cálculo e distinção entre Risco, Chance (Odds), RR, OR, RRR, RAR e NNT em ensaio clínico.",
      "raciocinioChave": "Calcular $I_e = 4/195$ e $I_c = 6/202$, conferindo $RR \\approx 0,69$, $OR \\approx 0,68$, $RAR \\approx 0,92\\%$ e $NNT \\approx 109$.",
      "armadilhaBanca": "Confundir incidência ($6/202 = 2,97\\%$) com chance/odds ($6/196 = 3,06\\%$) ou RRR ($31\\%$) com RAR ($0,92\\%$)."
    },
    "mapaDistratores": {
      "A": "Confunde RRR (31%) com RAR (0,92%).",
      "C": "Confunde risco (6/202 = 2,97%) com odds/chance (6/196 = 3,06%).",
      "D": "Confunde redução de 31% (0,31) com valor maior que 1.",
      "E": "Subestima o NNT (que é ~109 devido à baixa RAR de 0,92%)."
    }
  },
  {
    "id": "q-enare-2021-2022-096",
    "code": "Q-ENARE2122-0096",
    "numeroOriginal": 96,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Redes de Atenção à Saúde e Regulação",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-redes-de-atencao-a-saude-e-regulacao",
    "tags": [
      "quadruple-aim",
      "triple-aim",
      "qualidade-em-saude",
      "gestao"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O Triple Aim (Tripla Meta) foi uma proposta criada pelo Institute for Healthcare Improvement para identificação dos pilares para o sucesso e a sustentabilidade de um sistema de saúde. Com o passar do tempo, foi acrescido a essa proposta um quarto elemento, denominando-se então Quadruple Aim (Quadrupla Meta). Assinale a alternativa que apresenta corretamente esse quarto elemento.",
    "gabaritoOficial": "A",
    "comentarioGeral": "O Triple Aim (Tripla Meta), proposto pelo Institute for Healthcare Improvement (IHI), reúne três objetivos simultâneos: (1) melhorar a experiência do paciente no cuidado; (2) melhorar a saúde das populações (indicadores de saúde); e (3) reduzir o custo per capita dos cuidados. Posteriormente, Bodenheimer e Sinsky propuseram o Quadruple Aim (Quádrupla Meta), adicionando o quarto pilar: melhorar a experiência e o bem-estar da equipe/profissionais de saúde (prevenindo burnout).",
    "perolaClinica": "Triple Aim (IHI): Experiência do paciente + Saúde populacional + Redução de custos. Quadruple Aim: acrescenta Bem-estar/Experiência do profissional de saúde.",
    "referencias": [
      "Bodenheimer T, Sinsky C. From triple to quadruple aim: care of the patient requires care of the provider. Ann Fam Med, 2014",
      "Institute for Healthcare Improvement (IHI) — The IHI Triple Aim"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 29,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Melhor experiência do profissional.",
        "explanation": "Correta. A melhoria da vida no trabalho e experiência do profissional de saúde é o quarto pilar acrescentado para formar o Quadruple Aim.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "Melhor experiência do paciente.",
        "explanation": "Incorreta. A experiência do paciente já integrava o Triple Aim original.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Melhores indicadores de saúde.",
        "explanation": "Incorreta. A melhoria da saúde populacional (indicadores de saúde) já compunha o Triple Aim original.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Maior segurança do paciente.",
        "explanation": "Incorreta. A segurança do paciente faz parte da qualidade na experiência do cuidado, mas o quarto elemento específico do Quadruple Aim é a experiência do profissional (o Quintuple Aim posteriormente adicionou equidade).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Menores custos.",
        "explanation": "Incorreta. A redução dos custos per capita já integrava o Triple Aim original.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Evolução conceitual do Triple Aim para o Quadruple Aim na gestão de sistemas de saúde.",
      "raciocinioChave": "Identificar os 3 pilares originais do IHI (paciente, saúde populacional, custos) e reconhecer o bem-estar do profissional como o 4º elemento.",
      "armadilhaBanca": "Confundir segurança do paciente com o quarto pilar do Quadruple Aim (que é focado na força de trabalho/burnout)."
    },
    "mapaDistratores": {
      "B": "Já pertencia ao Triple Aim original.",
      "C": "Já pertencia ao Triple Aim original.",
      "D": "Atributo transversal da qualidade, não o quarto eixo específico de Bodenheimer & Sinsky.",
      "E": "Já pertencia ao Triple Aim original."
    }
  },
  {
    "id": "q-enare-2021-2022-097",
    "code": "Q-ENARE2122-0097",
    "numeroOriginal": 97,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Atenção Primária à Saúde e ESF",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-atencao-primaria-a-saude-e-esf",
    "tags": [
      "pnab",
      "equidade",
      "esf",
      "vulnerabilidade-social"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Ana é médica de uma equipe de Estratégia Saúde da Família cuja área de abrangência é majoritariamente composta por uma favela. O restante do seu território é considerado como de baixa vulnerabilidade socioeconômica, evidenciando grande desigualdade social. Devido a escassez de recursos humanos na atenção primária à saúde em seu município e ao mal dimensionamento da área, a equipe de Ana é responsável por uma população estimada de aproximadamente 4.500 pessoas, tornando inviável o cuidado programático recomendado para as populações prioritárias, como gestantes e crianças. Diante do exposto e considerando a Política Nacional de Atenção Básica e os princípios da Bioética, assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "Pela Política Nacional de Atenção Básica (PNAB — Portaria GM/MS nº 2.436/2017) e pelo princípio bioético da justiça distributiva/equidade, diante de territórios desiguais e população adscrita superdimensionada (acima dos 2.000–3.500 recomendados por equipe de ESF), deve-se priorizar o cuidado proporcional às vulnerabilidades e ao risco clínico-social — justificando ofertar maior número de consultas de pré-natal às gestantes em situação de maior vulnerabilidade sem excluir o restante da população nem fechar o acesso.",
    "perolaClinica": "Na PNAB, equidade significa ofertar o cuidado reconhecendo as diferenças nas condições de vida e saúde e priorizando quem tem maior necessidade/vulnerabilidade (não oferta idêntica cega).",
    "referencias": [
      "Ministério da Saúde — Política Nacional de Atenção Básica (PNAB, Portaria nº 2.436/2017)",
      "Brasil — Constituição Federal / Lei nº 8.080/1990"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 29,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Ana deve interromper os atendimentos de demanda programática de sua área, devido ao superdimensionamento do tamanho de sua área.",
        "explanation": "Incorreta. Interromper o cuidado programático de grupos prioritários (gestantes e crianças) agrava desfechos preveníveis.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "A oferta de um número maior de consultas de pré-natal para as gestantes residentes nas áreas mais vulneráveis é justificável.",
        "explanation": "Correta. O princípio da equidade respalda priorizar e ofertar cuidado intensificado (como mais consultas de pré-natal) às gestantes em maior vulnerabilidade social.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "O princípio da equidade apresentado na PNAB é descrito como a oferta igualitária do cuidado entre as pessoas, sem qualquer discriminação.",
        "explanation": "Incorreta. Igualdade é dar o mesmo a todos; equidade na PNAB é adaptar e priorizar a oferta conforme as necessidades e desigualdades sociais/de risco.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Ana deve interromper os atendimentos ao território de baixa vulnerabilidade de sua área, devido ao superdimensionamento do tamanho de sua área.",
        "explanation": "Incorreta. Interromper o atendimento ao território de baixa vulnerabilidade fere o princípio da universalidade de acesso no SUS.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Ana deve interromper os atendimentos à demanda espontânea de sua área, devido ao superdimensionamento do tamanho de sua área.",
        "explanation": "Incorreta. A APS deve manter acolhimento à demanda espontânea articulado com o cuidado programado.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Princípio da equidade na PNAB aplicado à territorialização e priorização na ESF.",
      "raciocinioChave": "Universalidade proíbe excluir populações ou fechar portas (A, D, E); equidade exige priorizar os mais vulneráveis (B) em vez de igualdade uniforme (C).",
      "armadilhaBanca": "Confundir o conceito de equidade com igualdade na alternativa C."
    },
    "mapaDistratores": {
      "A": "Fere a longitudinalidade e a atenção programática prioritária na APS.",
      "C": "Define igualdade formal, não o conceito de equidade da PNAB.",
      "D": "Viola a universalidade do SUS ao excluir parcela da população adscrita.",
      "E": "Viola a acessibilidade e o acolhimento na APS."
    }
  },
  {
    "id": "q-enare-2021-2022-098",
    "code": "Q-ENARE2122-0098",
    "numeroOriginal": 98,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Medicina de Família e Comunidade",
    "subtema": "Prevenção Quaternária e Rastreamento Populacional",
    "temaSlug": "mp-mfc",
    "subtemaSlug": "mp-mfc-prevencao-quaternaria-e-rastreamento-populacional",
    "tags": [
      "rastreamento-populacional",
      "cancer-de-colo-uterino",
      "inca",
      "prevencao-secundaria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Atualmente, o Ministério da Saúde e o Instituto Nacional do Câncer (INCA) indicam o rastreamento populacional de",
    "gabaritoOficial": "A",
    "comentarioGeral": "No Brasil, o Ministério da Saúde e o INCA recomendam rastreamento populacional organizado para dois cânceres: (1) colo do útero, com colpocitologia em mulheres de 25 a 64 anos que já iniciaram atividade sexual (a cada 3 anos após dois exames anuais negativos); e (2) mama, com mamografia bienal em mulheres de 50 a 69 anos (sem indicar autoexame nem exame clínico como método de rastreamento populacional). Não há recomendação de rastreamento populacional para próstata, boca ou colorretal organizado nacionalmente nessa faixa pelo MS/INCA na diretriz vigente à época.",
    "perolaClinica": "Rastreamentos populacionais recomendados pelo MS/INCA: Colo uterino (citologia 25–64 anos após sexarca) e Mama (mamografia bienal 50–69 anos — sem autoexame/ECM como rastreamento).",
    "referencias": [
      "INCA / Ministério da Saúde — Diretrizes para a Detecção Precoce do Câncer de Mama no Brasil",
      "INCA / Ministério da Saúde — Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 30,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "câncer de colo uterino com exame citopatológico em mulheres de 25 a 64 anos, somente após o início da vida sexual.",
        "explanation": "Correta. O rastreamento do câncer do colo do útero pelo MS/INCA é indicado para mulheres de 25 a 64 anos que já iniciaram a vida sexual.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "câncer de mama com autoexame, exame clínico e exame de mamografia para mulheres de 50 a 69 anos.",
        "explanation": "Incorreta. Para câncer de mama (50–69 anos), o MS/INCA recomenda apenas mamografia bienal — o autoexame e o exame clínico das mamas não são recomendados como rastreamento populacional.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "câncer de próstata com PSA (antígeno específico prostático) para homens de 50 a 69 anos.",
        "explanation": "Incorreta. O MS e o INCA não recomendam o rastreamento populacional do câncer de próstata com PSA.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "câncer colorretal com exame de sangue oculto nas fezes, retossigmoidoscopia ou colonoscopia em adultos de 50 a 75 anos.",
        "explanation": "Incorreta. Embora o MS cite rastreamento colorretal em discussão/faixa de 50–75 anos em alguns textos de APS, o MS/INCA não implementou programa populacional nacional nessa formulação (e a alternativa A é recomendação explícita e inequívoca do INCA).",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "câncer de boca com exame clínico da cavidade oral em pacientes alcoolistas e tabagistas de 40 anos ou mais.",
        "explanation": "Incorreta. Não existe indicação de rastreamento populacional para câncer de boca pelo MS/INCA.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diretrizes vigentes do Ministério da Saúde / INCA para rastreamento populacional de neoplasias.",
      "raciocinioChave": "Confirmar os critérios exatos do colo uterino (25–64 anos após início da vida sexual) e detectar a pegadinha do autoexame/ECM no rastreamento de mama (B).",
      "armadilhaBanca": "Marcar B sem notar a inclusão indevida de autoexame e exame clínico das mamas como método de rastreamento."
    },
    "mapaDistratores": {
      "B": "Inclui autoexame e exame clínico das mamas, contrariando a diretriz de 2015 do INCA.",
      "C": "MS/INCA contraindicam rastreamento populacional com PSA.",
      "D": "Não há programa nacional organizado de rastreamento colorretal estabelecido pelo MS/INCA como ocorre para colo e mama.",
      "E": "Sem recomendação de rastreamento populacional."
    }
  },
  {
    "id": "q-enare-2021-2022-099",
    "code": "Q-ENARE2122-0099",
    "numeroOriginal": 99,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Vigilância em Saúde",
    "subtema": "Vigilância Sanitária, Ambiental e Saúde Planetária",
    "temaSlug": "mp-vigilancia",
    "subtemaSlug": "mp-vigilancia-vigilancia-sanitaria-ambiental-e-saude-planetaria",
    "tags": [
      "paramentacao",
      "epi",
      "covid-19",
      "biosseguranca"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Lívia está no seu plantão da Unidade de Pronto Atendimento (UPA) quando chega um paciente com sintomas respiratórios para atendimento. Por se tratar de um quadro suspeito de Covid-19, Lívia procede a paramentação antes de adentrar ao consultório específico para o atendimento de sintomáticos respiratórios, que não possui antecâmaras. Seguindo o processo recomendado da paramentação, imediatamente antes da colocação da máscara e dos óculos de proteção, Lívia deve",
    "gabaritoOficial": "B",
    "comentarioGeral": "Segundo a sequência oficial de paramentação recomendada pela ANVISA e pelo Ministério da Saúde para atendimento a casos suspeitos de COVID-19: (1) higienização das mãos; (2) colocação do avental/capote; (3) colocação da máscara (cirúrgica ou N95/PFF2); (4) colocação dos óculos de proteção ou protetor facial (face shield) e gorro (quando indicado); e (5) por último, calçar as luvas de procedimento. Portanto, imediatamente antes da máscara e dos óculos, veste-se o avental/capote.",
    "perolaClinica": "Ordem da paramentação (ANVISA): Mãos → Avental/Capote → Máscara → Óculos/Face shield (+ gorro) → Luvas. Na desparamentação: Luvas → Mãos → Avental → Gorro/Óculos → Máscara (fora do quarto/antecâmara) → Mãos.",
    "referencias": [
      "ANVISA — Nota Técnica GVIMS/GGTES/ANVISA nº 04/2020 (Paramentação e Desparamentação)"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 30,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "higienizar as mãos.",
        "explanation": "Incorreta. A higienização das mãos é o primeiro passo, realizada antes de vestir o avental (e não imediatamente antes da máscara na sequência completa).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "vestir o avental ou o capote.",
        "explanation": "Correta. Imediatamente após higienizar as mãos e antes de colocar máscara e óculos, deve-se vestir o avental/capote.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "colocar o gorro.",
        "explanation": "Incorreta. Quando utilizado (ex.: procedimentos geradores de aerossóis), o gorro é colocado após a máscara e óculos, ou antes das luvas, não substituindo o avental antes da máscara.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "calçar as luvas de procedimento.",
        "explanation": "Incorreta. As luvas são sempre o último EPI a ser calçado na paramentação (e o primeiro a ser retirado na desparamentação).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "retirar as luvas de procedimento.",
        "explanation": "Incorreta. Retirar luvas pertence à desparamentação, não à paramentação.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Sequência correta de paramentação de EPI segundo protocolo ANVISA/MS.",
      "raciocinioChave": "Seguir a ordem exata: higienizar mãos → avental → máscara → óculos → (gorro) → luvas.",
      "armadilhaBanca": "Responder 'higienizar as mãos' esquecendo que o avental é vestido entre a lavagem das mãos e a máscara."
    },
    "mapaDistratores": {
      "A": "É o passo inicial anterior ao avental, não o passo imediatamente prévio à máscara.",
      "C": "Ordem incorreta na sequência padrão da ANVISA.",
      "D": "Último item da paramentação, após máscara e óculos.",
      "E": "Etapa da desparamentação."
    }
  },
  {
    "id": "q-enare-2021-2022-100",
    "code": "Q-ENARE2122-0100",
    "numeroOriginal": 100,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2021-2022",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Ética Médica, Bioética e Medicina Legal",
    "subtema": "Princípios da Bioética e Terminalidade",
    "temaSlug": "mp-etica",
    "subtemaSlug": "mp-etica-principios-da-bioetica-e-terminalidade",
    "tags": [
      "comunicacao-de-mas-noticias",
      "declaracao-de-obito",
      "cuidados-paliativos",
      "bioetica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O médico Joaquim é chamado pela família de Dona Josefa, que lhe comunica do falecimento da paciente e lhe solicita o preenchimento da Declaração de Óbito (DO). Com 83 anos, Dona Josefa estava em Cuidados Paliativos, acompanhada por Joaquim no ambiente domiciliar, devido a um câncer do trato gastrointestinal sem possibilidade curativa. Ao chegar no domicílio de Dona Josefa, Joaquim constata o óbito, causado por choque hipovolêmico devido a sangramento do trato gastrointestinal. Considerando o caso descrito, assinale a alternativa correta.",
    "gabaritoOficial": "D",
    "comentarioGeral": "A comunicação de más notícias (como no protocolo SPIKES) exige postura empática, linguagem clara e assertiva, dosagem da informação conforme o ritmo do paciente/familiar e acolhimento das emoções. Quanto aos demais pontos do caso: o médico assistente deve emitir a Declaração de Óbito (DO) mesmo no óbito domiciliar após constatação (não sendo morte suspeita); na DO, a causa básica (câncer gastrointestinal) vai na última linha preenchida da Parte I (linha c/b), enquanto a causa imediata (choque hipovolêmico) vai na linha 'a'; cuidados paliativos exclusivos configuram ortotanásia (não eutanásia); e o paciente lúcido tem direito primário à informação (art. 34 do CEM).",
    "perolaClinica": "Ordem na Declaração de Óbito (Parte I): linha 'a' = causa terminal/imediata (choque hipovolêmico); última linha = causa básica (neoplasia). Cuidados paliativos sem obstinação terapêutica = ortotanásia.",
    "referencias": [
      "CFM — Código de Ética Médica (Art. 34 e Art. 41) e Resolução CFM nº 1.805/2006 (Ortotanásia)",
      "Ministério da Saúde — A Declaração de Óbito: Documento Necessário e Importante",
      "Baile WF et al. SPIKES — A Six-Step Protocol for Delivering Bad News"
    ],
    "sourceBatch": "batch-10-2026:enare-2021-2022",
    "importedAt": "2026-12-02T00:07:32Z",
    "sourcePdfPage": 30,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Joaquim está eticamente impedido de emitir a Declaração de Óbito, já que não estava presente no momento da ocorrência, configurando morte suspeita.",
        "explanation": "Incorreta. Como médico assistente de paciente em cuidados paliativos por morte natural esperada, Joaquim deve constatar o óbito e emitir a DO.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "No campo 49 “Causas da Morte”, parte I, na linha ‘a’, deve ser apresentado câncer do trato gastrointestinal, como causa básica da morte.",
        "explanation": "Incorreta. Na Parte I da DO, a linha 'a' recebe a causa terminal/imediata (choque hipovolêmico), e a causa básica (câncer do TGI) deve constar na última linha utilizada (ex.: linha 'c').",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "O cuidado do paciente terminal fora do ambiente hospitalar e sem suporte intensivo de vida caracteriza esse caso como eutanásia.",
        "explanation": "Incorreta. Não instituir suporte artificial fútil em doença terminal configura ortotanásia (boa prática em cuidados paliativos), nunca eutanásia.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "A comunicação de más notícias a pacientes e familiares deve ser empática, mas ao mesmo tempo assertiva e clara, evitando-se excesso de informações.",
        "explanation": "Correta. A comunicação de más notícias deve combinar empatia, clareza e assertividade sem sobrecarregar com excesso de jargões ou informações de uma só vez.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "Antes de comunicar o paciente uma má notícia, é obrigação do médico assistente confirmar a concordância do responsável com essa comunicação.",
        "explanation": "Incorreta. Pelo Código de Ética Médica (art. 34), a comunicação ao paciente sobre seu diagnóstico e prognóstico é obrigatória salvo se puder causar-lhe dano grave — e não depende de autorização prévia de terceiros/responsáveis quando o paciente é capaz.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Comunicação de más notícias, preenchimento da Declaração de Óbito e conceitos de terminalidade (ortotanásia).",
      "raciocinioChave": "Eliminar erros clássicos de DO (causa básica na linha 'a'), ética médica (omissão de DO em domicílio, autorização de responsável para falar ao paciente capaz) e bioética (confundir ortotanásia com eutanásia).",
      "armadilhaBanca": "Trocar a ordem das linhas na DO ou confundir cuidados paliativos domiciliares com eutanásia."
    },
    "mapaDistratores": {
      "A": "Confunde óbito domiciliar de morte natural assistida com morte violenta/suspeita.",
      "B": "Inverte a cadeia causal da Parte I da Declaração de Óbito (põe causa básica na linha 'a').",
      "C": "Confunde ortotanásia com eutanásia.",
      "E": "Subordina o direito à informação do paciente adulto capaz à anuência do familiar."
    }
  }
];
