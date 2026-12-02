import type { MedicalQuestion } from '../types/medical';

/**
 * Prova completa UEPA 2021 — Acesso Direto (100 questões: 99 válidas + 1 anuladas).
 * Extraída deterministicamente com gabarito oficial e enriquecimento offline MedR1.
 */
export const UEPA_2021_QUESTIONS: MedicalQuestion[] = [
  {
    "id": "q-uepa-2021-001",
    "code": "Q-UEPA21-0001",
    "numeroOriginal": 1,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "História, Princípios e Leis Orgânicas do SUS",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-historia-principios-e-leis-organicas-do-sus",
    "tags": [
      "promocao-da-saude",
      "carta-de-ottawa",
      "determinantes-sociais",
      "intersetorialidade"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Na Conferência Internacional sobre a Promoção de Saúde, em 1986, a saúde foi considerada como conceito positivo, para o quê se fazem necessários recursos pessoais e sociais e capacidade física. É correto portanto afirmar que: I. A ideia de saúde como qualidade de vida é condicionada por vários fatores: paz, abrigo, alimentação, renda, educação, recursos econômicos, ecossistema estável, recursos sustentáveis, equidade e justiça social. II. No Brasil, a responsabilidade de promover a saúde, dentro desse conceito, é de responsabilidade do SUS nas suas diversas esferas. III. Esse conceito exige um estilo de vida saudável para que se atinja o bem-estar e portanto indivíduos e sociedade necessitam ampliar o conceito de saúde e cuidar para melhorá-la. IV. O setor de saúde público e privado devem melhorar a qualidade dos seus serviços de atendimento em saúde, para que o indivíduo possa atingir uma vida saudável, com bem estar. A alternativa que contém todas as afirmativas corretas é:",
    "gabaritoOficial": "D",
    "comentarioGeral": "A Carta de Ottawa (1986), marco inaugural das Conferências Internacionais sobre Promoção da Saúde, definiu a saúde como um conceito positivo e recurso para a vida diária, condicionado por pré-requisitos fundamentais como paz, habitação, educação, alimentação, renda, ecossistema estável, recursos sustentáveis, justiça social e equidade (afirmativa I correta). O documento também enfatiza o desenvolvimento de habilidades pessoais e estilos de vida saudáveis aliados ao protagonismo comunitário (afirmativa III correta), deixando claro que a promoção da saúde ultrapassa os serviços assistenciais e não é responsabilidade exclusiva do setor saúde.",
    "perolaClinica": "Na Carta de Ottawa (1986), a promoção da saúde é intrinsecamente intersetorial e não é responsabilidade exclusiva do setor saúde.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "OMS — Carta de Ottawa para a Promoção da Saúde (1986)",
      "Ministério da Saúde — Política Nacional de Promoção da Saúde (Portaria de Consolidação nº 2/2017)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 2,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "I",
        "explanation": "Incorreta: Omite a afirmativa III, que traduz o eixo de desenvolvimento de habilidades pessoais e mobilização social da Carta de Ottawa.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "I, II e III",
        "explanation": "Incorreta: Inclui erroneamente a afirmativa II, pois a Carta de Ottawa afirma que a promoção da saúde transcende o setor saúde/SUS e exige ação intersetorial.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "I, II e IV",
        "explanation": "Incorreta: Inclui as afirmativas II e IV, que restringem a promoção da saúde ao âmbito do SUS ou à melhoria assistencial de serviços públicos e privados.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "I e III",
        "explanation": "Correta: Apenas as afirmativas I e III reproduzem fielmente os pré-requisitos estruturais da saúde e a ampliação do cuidado individual e coletivo descritos na Carta de Ottawa.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "I, II, III e IV",
        "explanation": "Incorreta: Inclui as afirmativas II e IV, incompatíveis com o caráter intersetorial e não exclusivamente assistencial da promoção da saúde.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Princípios, pré-requisitos e intersetorialidade da Promoção da Saúde na Carta de Ottawa (1986).",
      "raciocinioChave": "Reconhecer os pré-requisitos listados literalmente na Carta de Ottawa (I) e a ampliação do conceito com foco em bem-estar e habilidades pessoais (III), descartando a restrição ao setor saúde (II) ou à assistência médico-hospitalar (IV).",
      "armadilhaBanca": "Induzir o candidato a marcar a afirmativa II por associar automaticamente promoção da saúde no Brasil apenas ao SUS, ignorando o princípio da intersetorialidade."
    },
    "mapaDistratores": {
      "A": "Desconsidera a afirmativa III verdadeira sobre estilos de vida saudáveis e ampliação do conceito de saúde pela sociedade.",
      "B": "Assume erroneamente a afirmativa II como verdadeira, contrariando a premissa de que a promoção da saúde não é atribuição exclusiva do setor saúde.",
      "C": "Valida as afirmativas II e IV incorretas ao reduzir a promoção da saúde ao sistema de saúde e à qualidade assistencial de serviços.",
      "E": "Considera todas corretas, falhando em identificar os erros conceituais de setorialidade nas afirmativas II e IV."
    }
  },
  {
    "id": "q-uepa-2021-002",
    "code": "Q-UEPA21-0002",
    "numeroOriginal": 2,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Atenção Primária à Saúde e ESF",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-atencao-primaria-a-saude-e-esf",
    "tags": [
      "humanizacao",
      "pnh",
      "acolhimento",
      "atencao-primaria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sabe-se que a Política Nacional de Humanização- PNH busca conduzir as ações em saúde com base em orientações específicas que abrangem aspectos éticos, clínicos e políticos. Uma diretriz específica, que norteia o trabalho da PNH, é o Acolhimento, que abrange:",
    "gabaritoOficial": "B",
    "comentarioGeral": "Na Política Nacional de Humanização (PNH / HumanizaSUS), o Acolhimento é uma diretriz ético-estético-política transversal a toda a rede de atenção, que consiste na escuta qualificada das necessidades trazidas pelo usuário, valorizando seu protagonismo no processo saúde-adoecimento e garantindo acesso com responsabilização e resposta oportuna. Não se reduz a um turno específico de agenda, a um ato médico isolado ou apenas à classificação de risco em prontos-socorros.",
    "perolaClinica": "Na PNH, acolhimento é postura transversal de escuta qualificada e responsabilização pelo cuidado, não um guichê, turno fixo ou triagem restrita à emergência.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Política Nacional de Humanização (PNH): Acolhimento nas Práticas de Produção de Saúde (2010)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 2,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "uma postura profissional que, em momento breve, oferece resposta clínico-farmacológica ao usuário, evitando demanda exacerbada.",
        "explanation": "Incorreta: Reduz o acolhimento a uma consulta rápida e medicalizante, contrariando a escuta qualificada e o cuidado integral propostos pela PNH.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "uma escuta ao usuário do serviço de saúde, com base em suas queixas, buscando reconhecer o seu protagonismo no processo saúde-adoecimento e oferecer atendimento oportuno.",
        "explanation": "Correta: Traduz exatamente a diretriz do Acolhimento na PNH — escuta atenta às queixas, reconhecimento do protagonismo do usuário e encaminhamento ou atendimento oportuno.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "uma atuação profissional em consultório clínico ou de enfermagem, realizada em um turno pré-estabelecido pela Equipe de Saúde da Família.",
        "explanation": "Incorreta: O acolhimento deve ocorrer em todos os momentos e espaços do serviço de saúde, e não em um turno pré-estabelecido ou restrito ao consultório.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "consulta médica para a resolução de casos menos complexos na Unidade de Saúde da Família.",
        "explanation": "Incorreta: Não equivale a uma consulta médica simplificada para casos de menor complexidade, sendo prática multiprofissional e contínua.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "a classificação de risco, com base em cores, apenas, nas Emergências e Urgências do Sistema Único de Saúde.",
        "explanation": "Incorreta: A classificação de risco com acolhimento aplica-se a diferentes pontos da Rede de Atenção à Saúde (incluindo a APS), não apenas às emergências hospitalares.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diretriz do Acolhimento na Política Nacional de Humanização (PNH).",
      "raciocinioChave": "Associar o Acolhimento à escuta qualificada centrada no usuário, ao reconhecimento de sua autonomia/protagonismo e à garantia de resposta oportuna em qualquer nível de atenção.",
      "armadilhaBanca": "Confundir acolhimento com classificação de risco exclusiva de pronto-socorro ou com agendamento de demanda espontânea em horário restrito."
    },
    "mapaDistratores": {
      "A": "Descreve abordagem biomédica e prescritiva breve para conter demanda, oposta aos princípios éticos da PNH.",
      "C": "Restringe o acolhimento a um turno pré-fixado em consultório, ignorando seu caráter contínuo e transversal.",
      "D": "Reduz o acolhimento a uma consulta médica de baixa complexidade, descaracterizando seu papel multiprofissional de escuta e vínculo.",
      "E": "Limita erroneamente o acolhimento à classificação de risco por cores em serviços de urgência e emergência."
    }
  },
  {
    "id": "q-uepa-2021-003",
    "code": "Q-UEPA21-0003",
    "numeroOriginal": 3,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Medicina de Família e Comunidade",
    "subtema": "Prevenção Quaternária e Rastreamento Populacional",
    "temaSlug": "mp-mfc",
    "subtemaSlug": "mp-mfc-prevencao-quaternaria-e-rastreamento-populacional",
    "tags": [
      "prevencao-quaternaria",
      "exames-complementares",
      "iatrogenia",
      "rastreamento"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Nenhum exame clínico ou paraclínico tem, ao mesmo tempo, 100% de sensibilidade e 100% de especificidade. São riscos do exame complementar, EXCETO:",
    "gabaritoOficial": "E",
    "comentarioGeral": "Como nenhum teste diagnóstico possui 100% de sensibilidade e 100% de especificidade, a solicitação excessiva ou não criteriosa de exames complementares expõe o paciente a riscos reais — conceito central da prevenção quaternária (evitar iatrogenia e sobrediagnóstico). Entre esses riscos estão efeitos adversos diretos (radiação, contraste, cascatas diagnósticas), custos financeiros/sociais, ansiedade por falsos-positivos e invasibilidade do procedimento; já o atraso no diagnóstico não constitui um risco intrínseco da realização do exame complementar.",
    "perolaClinica": "Prevenção quaternária protege o paciente dos riscos de exames e intervenções desnecessárias: efeitos adversos, invasibilidade, custo social e ansiedade.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade (2ª ed.)",
      "Norman AH, Tesser CD — Prevenção quaternária na atenção primária à saúde (Cad. Saúde Pública, 2009)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 2,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "efeitos adversos.",
        "explanation": "Incorreta: Efeitos adversos (como reações a contrastes, radiação ionizante ou complicações pós-procedimento) são riscos reais dos exames complementares.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "custo (iatrogenia social).",
        "explanation": "Incorreta: O custo financeiro para o sistema e para o paciente (iatrogenia social/econômica) é reconhecido como risco da propedêutica complementar excessiva.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "ansiedade (iatrogenia psicológica).",
        "explanation": "Incorreta: A ansiedade gerada pela espera ou por resultados falso-positivos e achados incidentais caracteriza a iatrogenia psicológica.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "invasibilidade ( ser invasivo ao paciente).",
        "explanation": "Incorreta: Procedimentos invasivos (biópsias, endoscopias, cateterismos) carreiam risco físico direto ao paciente.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "atraso no diagnóstico.",
        "explanation": "Correta (exceção solicitada no enunciado): O atraso no diagnóstico decorre geralmente da não solicitação oportuna ou de barreiras de acesso, não sendo um risco intrínseco atribuído à realização do exame complementar.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Riscos dos exames complementares, iatrogenia e prevenção quaternária.",
      "raciocinioChave": "Identificar os quatro domínios clássicos de risco de exames complementares (efeitos adversos, custo/iatrogenia social, ansiedade/iatrogenia psicológica e invasibilidade) para isolar a exceção ('atraso no diagnóstico').",
      "armadilhaBanca": "O comando negativo ('EXCETO') leva candidatos desatentos a assinalarem um risco real como 'custo' ou 'ansiedade', ou a pensarem que esperar resultado de exame causa atraso diagnóstico."
    },
    "mapaDistratores": {
      "A": "Cita um risco genuíno e direto da propedêutica complementar (efeitos adversos clínicos e toxicidades).",
      "B": "Descreve a iatrogenia social/econômica decorrente do gasto evitável com exames desnecessários.",
      "C": "Refere-se à iatrogenia psicológica provocada por falsos-positivos e incidentalomas.",
      "D": "Aponta risco físico verdadeiro inerente aos exames complementares invasivos."
    }
  },
  {
    "id": "q-uepa-2021-004",
    "code": "Q-UEPA21-0004",
    "numeroOriginal": 4,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "História, Princípios e Leis Orgânicas do SUS",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-historia-principios-e-leis-organicas-do-sus",
    "tags": [
      "determinacao-social",
      "processo-saude-doenca",
      "epidemiologia-social",
      "saude-coletiva"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "“Uma nova compreensão de determinantes da saúde só poderá emergir, se houver um diálogo entre as ciências humanas e as ciências da vida. Este diálogo não poderia deixar de ser perturbador e incômodo, pois supõe que os pesquisadores de cada disciplina repensem os fundamentos de seus trabalhos, que aceitem trabalhar com outros métodos, que encarem horizontes temporais diferentes e, consequentemente, modifiquem a maneira de conceber os fenômenos que estudam.” CONTANDRIOPOULOS (1998). A alternativa que se refere ao modelo explicativo do processo saúde e doença de determinação social da doença, é:",
    "gabaritoOficial": "A",
    "comentarioGeral": "O modelo explicativo da determinação social do processo saúde-doença rompe com a visão estritamente biológica e linear (unicausal ou biomédica) ao incorporar a estrutura socioeconômica, as relações de produção e os comportamentos culturais na gênese das desigualdades em saúde. Nesse paradigma da Saúde Coletiva latino-americana, a epidemiologia social atua como instrumento crítico de compreensão da realidade e de transformação social.",
    "perolaClinica": "O modelo da determinação social vincula o adoecimento à estrutura socioeconômica e cultural e utiliza a epidemiologia como ferramenta de transformação social.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Contandriopoulos AP — Pode-se construir modelos baseados na relação entre contextos sociais e saúde? (Cad. Saúde Pública, 1998)",
      "Rouquayrol MZ, Gurgel M — Epidemiologia & Saúde"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 2,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "Insere a perspectiva do processo de forma mais ampla, considerando os comportamentos culturais que possam relacionar-se à saúde de uma população. Considera, dessa forma, a estrutura socioeconômica, a fim de explicar o processo saúde-doença e considerando a epidemiologia um dos instrumentos de transformação social.",
        "explanation": "Correta: Sintetiza os pilares do modelo de determinação social: articulação entre estrutura socioeconômica, cultura e adoecimento coletivo, com a epidemiologia como instrumento de transformação social.",
        "communityPct": 36.8
      },
      {
        "letter": "B",
        "text": "Apresenta uma compreensão do processo saúde e doença a partir das ciências biológicas. Uma caraterística desse modelo é aceitar a lógica linear do adoecimento e a absorção, pelo senso comum, de que a doença é causada por um agente patológico específico.",
        "explanation": "Incorreta: Descreve o modelo biomédico/unicausal clássico (era bacteriológica), focado na relação linear entre agente etiológico específico e doença.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "O processo saúde-doença ocorre devido à interação entre a tríade ecológica agente, hospedeiro e meio, apresentando, portanto, dois períodos sequenciados: o epidemiológico e o patológico.",
        "explanation": "Incorreta: Descreve o modelo ecológico da História Natural da Doença de Leavell e Clark (tríade agente-hospedeiro-meio e períodos pré-patogênico/epidemiológico e patológico).",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "Prevê que os estímulos patológicos do meio ambiente desencadeiam uma resposta do corpo, e esta terá como desenlace a cura ou defeito ou invalidez ou morte.",
        "explanation": "Incorreta: Refere-se também ao desfecho evolutivo do período patológico no modelo da História Natural da Doença de Leavell e Clark.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "Reconhece que fatores políticos e socioeconômicos, fatores culturais, fatores ambientais e agentes patogênicos estão relacionados sinergicamente em níveis, de forma que, ao ser modificado um dos níveis, os demais também serão afetados.",
        "explanation": "Incorreta: Apresenta uma formulação sistêmica/multicausal genérica por níveis hierárquicos, sem explicitar a centralidade da estrutura socioeconômica e do papel transformador da epidemiologia social.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Modelos explicativos do processo saúde-doença: Determinação Social vs. Biomédico e História Natural da Doença.",
      "raciocinioChave": "Contrastando a citação de Contandriopoulos (diálogo entre ciências humanas e da vida), identificar a alternativa que integra estrutura socioeconômica, cultura e epidemiologia voltada à transformação social.",
      "armadilhaBanca": "Alternativa E usa linguagem sedutora ('fatores políticos, socioeconômicos, culturais'), mas descreve interação sistêmica genérica entre níveis, enquanto A traz os conceitos específicos da determinação social."
    },
    "mapaDistratores": {
      "B": "Caracteriza o paradigma biomédico unicausal centrado exclusivamente no agente patológico.",
      "C": "Descreve a tríade ecológica e os períodos sequenciais da História Natural da Doença (Leavell e Clark).",
      "D": "Reproduz os desfechos finais (cura, defeito, invalidez, morte) do modelo de Leavell e Clark.",
      "E": "Formula uma visão multicausal sistêmica por níveis sem os eixos estruturais e emancipatórios da determinação social."
    }
  },
  {
    "id": "q-uepa-2021-005",
    "code": "Q-UEPA21-0005",
    "numeroOriginal": 5,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Atenção Primária à Saúde e ESF",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-atencao-primaria-a-saude-e-esf",
    "tags": [
      "doenca-de-chagas",
      "atencao-primaria",
      "doencas-negligenciadas",
      "busca-ativa"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Durante uma reunião de equipe em uma Unidade Básica de Saúde sobre Doenças de Chagas, incluindo seus aspectos epidemiológicos e ações possíveis de serem planejadas pela equipe de saúde na Atenção Primária, membros da equipe manifestaram as seguintes frases: I. A preconização com relação à doença de Chagas determina que esta deve ser tratada na atenção especializada por profissionais de saúde treinados e que possuam tecnologia adequada. II. Os movimentos das pessoas nos territórios e entre territórios diferentes devem ser considerados, seja do passado e do presente, para uma análise mais adequada sobre o risco para a doença de Chagas. III. A doença de Chagas é reconhecida na maioria dos casos por limitar o desempenho do trabalho profissional e a vida social com grande impacto em aposentadorias concedidas. IV. Em caso de confirmação ou existência de caso atual ou anterior na área adscrita é fundamental realizar a busca ativa de possíveis casos crônicos em familiares e na rede de contatos sociais. V. Como doença que compõe o grupo das negligenciadas, a doença de Chagas é causa e consequência da pobreza estrutural de pessoas, famílias e comunidades, perpetuando a vulnerabilidade existente. VI. A doença de Chagas é considerada uma condição infecciosa aguda, com elevada carga de doença na população e baixa mortalidade específica no Brasil e em outros países endêmicos. Ao olhar atento dos parceiros de equipe, observou-se que há considerações corretas e incorretas entre estas, de forma que a equipe precisa reforçar o aprendizado sobre a doença para tomar as decisões mais apropriadas. Entre as frases mencionadas, estão corretas:",
    "gabaritoOficial": "E",
    "comentarioGeral": "Segundo o Ministério da Saúde e o Consenso Brasileiro em Doença de Chagas, a Atenção Primária à Saúde (APS) é o eixo ordenador do cuidado na doença de Chagas crônica não complicada (invalidando I), devendo mapear fluxos migratórios passados e presentes no território (II), realizar busca ativa em familiares e rede social diante de caso confirmado (IV) e enfrentar os determinantes de pobreza estrutural que marcam essa doença negligenciada (V). Além disso, a maioria dos portadores crônicos permanece na forma indeterminada sem incapacidade laboral (invalidando III) e a carga predominante no Brasil é crônica com relevante mortalidade cardiovascular (invalidando VI).",
    "perolaClinica": "Na APS, casos de doença de Chagas crônica sem complicações graves são manejados na própria UBS, exigindo análise de fluxos migratórios e busca ativa familiar.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Protocolo Clínico e Diretrizes Terapêuticas (PCDT) Doença de Chagas (2018)",
      "II Consenso Brasileiro em Doença de Chagas (Rev Soc Bras Med Trop, 2016)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 3,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "I, II e IV",
        "explanation": "Incorreta: Inclui a frase I falsa (o tratamento e acompanhamento da doença de Chagas não complicada devem ocorrer na APS) e omite a frase V verdadeira.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "I, II, III, IV, V e VI",
        "explanation": "Incorreta: Considera corretas I, III e VI, todas contrárias ao Consenso Brasileiro em Doença de Chagas e às diretrizes do Ministério da Saúde.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "II, IV, V e VI",
        "explanation": "Incorreta: Inclui a frase VI falsa, já que a doença de Chagas tem relevância epidemiológica predominante como condição crônica com elevada mortalidade cardiovascular específica.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "I, IV e VI",
        "explanation": "Incorreta: Inclui as frases falsas I e VI e exclui as verdadeiras II e V.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "II, IV e V",
        "explanation": "Correta: Apenas II (histórico de mobilidade territorial), IV (busca ativa em familiares e contatos) e V (doença negligenciada associada à pobreza estrutural) estão em conformidade com as diretrizes do SUS para a APS.",
        "communityPct": 36.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Manejo territorial, vigilância familiar e determinantes sociais da Doença de Chagas na Atenção Primária.",
      "raciocinioChave": "Avaliar seis afirmações distinguindo o papel resolutivo da APS (rejeitando I), a predominância da forma crônica indeterminada vs. incapacidade laboral (rejeitando III) e a carga crônica com mortalidade específica significativa (rejeitando VI).",
      "armadilhaBanca": "Superestimar a necessidade de atenção especializada (item I) ou confundir a incapacidade de uma minoria com cardiopatia grave como regra da maioria dos infectados (item III)."
    },
    "mapaDistratores": {
      "A": "Aceita erroneamente que o tratamento da doença de Chagas é exclusivo da atenção especializada (I).",
      "B": "Marca todas as seis sentenças como verdadeiras, falhando em filtrar os erros de I, III e VI.",
      "C": "Inclui erroneamente a assertiva VI, que minimiza a mortalidade específica e reduz a doença à fase aguda.",
      "D": "Combina duas assertivas incorretas (I e VI) e deixa de incluir II e V."
    }
  },
  {
    "id": "q-uepa-2021-006",
    "code": "Q-UEPA21-0006",
    "numeroOriginal": 6,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Epidemiologia e Bioestatística",
    "subtema": "Estudos Epidemiológicos",
    "temaSlug": "mp-epidemio",
    "subtemaSlug": "mp-epidemio-estudos-epidemiologicos",
    "tags": [
      "estudo-de-coorte",
      "estudos-epidemiologicos",
      "covid-19",
      "delineamento-de-pesquisa"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A Covid-19 é uma doença emergente, há cerca de um ano, surgiram os primeiros casos com rápida disseminação e alta letalidade nos pacientes moderados e graves nos diversos países. Avanços foram feitos no entendimento dos aspectos clínicos. Com o passar do tempo, observou-se condições clínicas que se prorrogavam após o quadro mais agudo. Foram relatadas alterações cardiológicas, respiratórias, fadiga crônica, anosmia prolongada e outros. Um grupo multidisciplinar de um hospital universitário delineou um estudo com o universo de pacientes, convocando os egressos da UTI, do ambulatório e da emergência, com quadros clínicos leves, moderados e graves e com registro dos dados em protocolo anteriormente definido pela instituição, no prontuário. Os pacientes foram convocados a comparecer mensalmente para avaliação, realizando diversos exames complementares. A equipe programou seguimento por três anos a fim de estabelecer correlações de causalidade e risco de sequelas clínicas ou novos quadros mórbidos com a gravidade do quadro da covid -19 apresentado, comorbidades, idade, e sintomatologia. Definiu-se a apresentação de relatórios e divulgação de dados parciais anuais. Em relação ao delineamento, é correto afirmar que:",
    "gabaritoOficial": "D",
    "comentarioGeral": "O estudo proposto seleciona pacientes a partir da exposição (infecção por COVID-19 em diferentes graus de gravidade registrados em protocolo padronizado de prontuário) e os acompanha prospectivamente por três anos com avaliações mensais para mensurar a incidência de sequelas clínicas. Trata-se, portanto, de uma coorte (com reconstituição inicial dos casos e seguimento prospectivo — coorte ambidirecional), delineamento adequado para estabelecer relação temporal entre gravidade inicial, comorbidades e risco de desfechos pós-COVID.",
    "perolaClinica": "Estudos que partem da exposição (ou doença índice) com dados padronizados e acompanham os participantes ao longo do tempo para medir incidência de desfechos são estudos de coorte.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Fletcher RH, Fletcher SW — Epidemiologia Clínica: Elementos Essenciais",
      "Gordis L — Epidemiologia (5ª ed.)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 3,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "o delineamento é inadequado. Mais rápido, barato e robusto seria realizar um estudo de corte transversal, definir uma população em determinada área, e verificar que alterações de saúde atuais e se teve Covid-19.",
        "explanation": "Incorreta: O estudo transversal avalia exposição e desfecho simultaneamente, sendo inadequado para estabelecer temporalidade e incidência de sequelas ao longo de 3 anos.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "delineamento inadequado, caro, longo e menos robusto. Melhor seria verificar no momento de novas internações e consultas, se o paciente teve Covid-19, coletar informações de doenças atuais e pregressas e formar grupos comparativos conforme grupo de doenças apresentadas no momento.",
        "explanation": "Incorreta: O desenho descrito nessa alternativa remete a um caso-controle ou comparação transversal em reinternações, sujeito a viés de seleção e incapaz de estimar incidência real na coorte inicial.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "trata-se da proposição de uma série de casos de Covid-19 atendidos num hospital. Não será possível, com esse delineamento, observar desfechos.",
        "explanation": "Incorreta: Embora envolva pacientes atendidos no hospital, há seguimento longitudinal estruturado com grupos de gravidade distinta e análise de risco/causalidade, superando uma simples série de casos descritiva.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "o delineamento é adequado. Trata-se de reconstituir uma coorte de casos de Covid- 19 atendidos no hospital, com registro de informações confiáveis e acessíveis e seguimento adequado para observar fatores de exposição e desfecho no período estabelecido.",
        "explanation": "Correta: O protocolo reconstitui uma coorte hospitalar de COVID-19 com registros confiáveis e realiza seguimento longitudinal adequado para correlacionar exposição/gravidade e desfechos.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "trata-se de uma coorte histórica. O delineamento não permitirá o acompanhamento adequado para estabelecer correlação entre as condições clínicas sequelares posteriores à internação, com a gravidade da Covid-19.",
        "explanation": "Incorreta: Uma coorte ambidirecional ou com seguimento prospectivo de 3 anos permite justamente acompanhar a evolução clínica e correlacionar a gravidade inicial às sequelas tardias.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Identificação e adequação do estudo de coorte para investigar sequelas longitudinais (COVID longa).",
      "raciocinioChave": "Perceber que o estudo parte de casos de COVID-19 estratificados por gravidade/comorbidades e os segue por 3 anos com protocolo padronizado, o que define uma coorte adequada para avaliar temporalidade e risco.",
      "armadilhaBanca": "Rotular o estudo como 'série de casos' ou 'coorte histórica incapaz de acompanhar desfechos' apenas porque os participantes eram egressos hospitalares."
    },
    "mapaDistratores": {
      "A": "Propõe substituir a coorte por um corte transversal, que não capta incidência nem garante relação temporal.",
      "B": "Sugere abordagem oportunística em novas internações que introduz grave viés de seleção (viés de Berkson) e perda de seguimento.",
      "C": "Classifica o delineamento como mera série de casos incapaz de observar desfechos, ignorando o seguimento comparativo de 3 anos.",
      "E": "Afirma equivocadamente que o delineamento impede a correlação entre gravidade aguda e sequelas posteriores."
    }
  },
  {
    "id": "q-uepa-2021-007",
    "code": "Q-UEPA21-0007",
    "numeroOriginal": 7,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Vigilância em Saúde",
    "subtema": "Vigilância Epidemiológica e Notificação Compulsória",
    "temaSlug": "mp-vigilancia",
    "subtemaSlug": "mp-vigilancia-vigilancia-epidemiologica-e-notificacao-compulsoria",
    "tags": [
      "covid-19",
      "quarentena",
      "rastreamento-de-contatos",
      "vigilancia-epidemiologica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Luana procura a Unidade de Saúde muito ansiosa, pois seu irmão que apresentara sintomas respiratórios, sendo diagnosticado como Covid-19. Os sintomas do irmão iniciaram há uma semana. Os dois moram no mesmo apartamento, porém Luana não está apresentando sintomas. Marque a alternativa correta nessa situação.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Contactantes domiciliares de caso confirmado de COVID-19 apresentam alto risco de infecção e transmissão mesmo enquanto assintomáticos (transmissão pré-sintomática ou assintomática). De acordo com os protocolos de vigilância epidemiológica vigentes à época da prova (Guia de Vigilância Epidemiológica da COVID-19 / MS), impõe-se quarentena por no mínimo 10 dias (ou 14 dias conforme atualização local) e realização de RT-PCR para detecção viral quando disponível, sendo contraindicadas medicações sem eficácia comprovada como ivermectina.",
    "perolaClinica": "Contactante domiciliar assintomático de COVID-19 deve cumprir quarentena domiciliar (mínimo de 10 dias pelo protocolo de 2021) e não deve ser liberado apenas com teste rápido negativo ou ausência de sintomas.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Guia de Vigilância Epidemiológica: Emergência de Saúde Pública de Importância Nacional pela Doença pelo Coronavírus 2019"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 4,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Luana não tem sintomas e deve ser liberada para suas atividades habituais.",
        "explanation": "Incorreta: A ausência de sintomas não exclui infecção em período de incubação nem transmissão pré-sintomática; liberar a contactante favorece a cadeia de transmissão.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Deve ser solicitada a sorologia a fim de saber o status imunológico de Luana.",
        "explanation": "Incorreta: A sorologia detecta anticorpos tardios (após a 1ª–2ª semana de doença), não servindo para descartar infecção aguda ou liberar quarentena de contactante recente.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Deve ser realizado o teste rápido no momento da consulta e liberado se o resultado for negativo.",
        "explanation": "Incorreta: Um teste rápido negativo em fase precoce/assintomática tem sensibilidade reduzida e não descarta infecção em incubação, não autorizando liberação imediata.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Deve ser prescrito uma das drogas efetivas para Covid-19. Ivermectina seria o mais indicado.",
        "explanation": "Incorreta: A ivermectina não possui eficácia comprovada para profilaxia ou tratamento da COVID-19 segundo ensaios clínicos randomizados e diretrizes oficiais.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Deve-se manter a quarentena de Luana por no mínimo 10 dias e se possível, realizar RT PCR.",
        "explanation": "Correta: A quarentena domiciliar mínima de 10 dias associada à investigação molecular por RT-PCR (padrão-ouro na fase aguda/pré-sintomática) interrompe a transmissão secundária.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Manejo de contactante domiciliar assintomático de COVID-19 na vigilância epidemiológica.",
      "raciocinioChave": "Aplicar os princípios de quarentena de contatos e janela diagnóstica dos testes (RT-PCR vs. sorologia/teste rápido) sem recorrer a terapias sem evidência.",
      "armadilhaBanca": "Considerar que teste rápido negativo ou ausência de sintomas no momento da consulta dispensa o período de quarentena."
    },
    "mapaDistratores": {
      "A": "Ignora o período de incubação e a transmissibilidade pré-sintomática/assintomática do SARS-CoV-2.",
      "B": "Emprega sorologia em contexto agudo de contactante recente, fora da janela de soroconversão.",
      "C": "Confia em resultado negativo de teste rápido pontual para suspender medidas de isolamento em contato de alto risco.",
      "D": "Indica profilaxia farmacológica com ivermectina, contrária às evidências científicas e recomendações oficiais."
    }
  },
  {
    "id": "q-uepa-2021-008",
    "code": "Q-UEPA21-0008",
    "numeroOriginal": 8,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Vigilância em Saúde",
    "subtema": "Vigilância Epidemiológica e Notificação Compulsória",
    "temaSlug": "mp-vigilancia",
    "subtemaSlug": "mp-vigilancia-vigilancia-epidemiologica-e-notificacao-compulsoria",
    "tags": [
      "vigilancia-epidemiologica",
      "monitoramento-continuo",
      "padrao-de-doencas",
      "saude-coletiva"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O objetivo final dos dados coletados por sistemas de vigilância epidemiológica numa determinada população é:",
    "gabaritoOficial": "C",
    "comentarioGeral": "Os sistemas de vigilância epidemiológica realizam coleta sistemática, consolidação e análise contínua de dados populacionais para monitorar a dinâmica das doenças e agravos ao longo do tempo. Segundo o recorte conceitual cobrado pela banca, o objetivo final dos dados coletados por esses sistemas na população é identificar mudanças no padrão de ocorrência e distribuição das doenças, permitindo reconhecer tendências e subsidiar decisões de saúde pública.",
    "perolaClinica": "A análise contínua dos dados de vigilância epidemiológica permite detectar tendências e mudanças no padrão de ocorrência das doenças na população.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Guia de Vigilância em Saúde",
      "Rouquayrol MZ, Gurgel M — Epidemiologia & Saúde"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 4,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "Identificar surtos epidêmicos.",
        "explanation": "Incorreta: A detecção de surtos epidêmicos é uma das aplicações pontuais da vigilância, mas não abrange todo o espectro contínuo do monitoramento de doenças endêmicas e crônicas.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "Recomendar medidas de controle.",
        "explanation": "Incorreta: Recomendar medidas de controle é o desdobramento operacional da vigilância a partir da análise epidemiológica, e não a síntese informacional direta dos dados coletados cobrada pela banca.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "Identificar mudanças no padrão de doenças.",
        "explanation": "Correta: A consolidação e análise contínua dos dados coletados pelos sistemas de vigilância tem como propósito central identificar mudanças no padrão de comportamento e distribuição das doenças na população.",
        "communityPct": 36.8
      },
      {
        "letter": "D",
        "text": "Identificar grupos de alto risco.",
        "explanation": "Incorreta: Identificar grupos de alto risco constitui um objetivo intermediário/específico da análise epidemiológica, subordinado ao monitoramento global do padrão de adoecimento.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "Identificar aumento de mortalidade infantil.",
        "explanation": "Incorreta: A mortalidade infantil representa apenas um indicador específico dentro de um amplo conjunto de agravos monitorados pela vigilância.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Finalidade dos dados coletados pelos sistemas de vigilância epidemiológica.",
      "raciocinioChave": "Distinguir objetivos parciais/específicos (surtos, grupos de risco, mortalidade infantil) e ações derivadas (medidas de controle) da síntese epidemiológica contínua dos dados coletados: identificar mudanças no padrão das doenças.",
      "armadilhaBanca": "A alternativa B ('Recomendar medidas de controle') é função clássica da vigilância pela Lei 8.080/1990, tornando a questão altamente discriminativa quanto à formulação específica sobre a finalidade dos dados coletados."
    },
    "mapaDistratores": {
      "A": "Restringe o papel dos dados de vigilância apenas a eventos agudos e surtos epidêmicos.",
      "B": "Aponta a etapa de intervenção/recomendação operacional subsequente, em vez do propósito analítico direto dos dados coletados definido no gabarito.",
      "D": "Foca exclusivamente na estratificação de grupos vulneráveis, que é parte do processo analítico.",
      "E": "Limita o escopo da vigilância a um único indicador específico (mortalidade infantil)."
    }
  },
  {
    "id": "q-uepa-2021-009",
    "code": "Q-UEPA21-0009",
    "numeroOriginal": 9,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Epidemiologia e Bioestatística",
    "subtema": "Estudos Epidemiológicos",
    "temaSlug": "mp-epidemio",
    "subtemaSlug": "mp-epidemio-estudos-epidemiologicos",
    "tags": [
      "medicina-baseada-em-evidencias",
      "estrategia-pico",
      "revisao-sistematica",
      "epidemiologia-clinica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A prática médica atual exige a incorporação da Medicina Baseada em Evidências (MBE). A MBE é definida como a integração das melhores evidências disponíveis na literatura com a experiência clínica individual e as preferências das pessoas. Sobre MBE é correto afirmar que: I. As informações relevantes, adequadas para cada situação, são cotadas em relação aos bons desfechos clínicos, ao custo benefício (eficiência e eficácia respectivamente), e passam a ser o elo final entre a ciência de boa qualidade e a boa prática médica. II. A estratégia PICO é utilizada para estudos de revisão sistemática a fim de gerar evidencias clínicas. III. Uma das maiores limitações da MBE é o foco na doença específica não considerando comorbidades e a pessoa. IV. Revisão sistemática de ensaios clínicos terapêuticos são estudos adequados para gerar evidências para tomada de decisão de conduta terapêutica. A alternativa que contém todas as afirmativas corretas é:",
    "gabaritoOficial": "D",
    "comentarioGeral": "Na Medicina Baseada em Evidências (MBE), a formulação de perguntas clínicas estruturadas utiliza o acrônimo PICO (Paciente/População, Intervenção, Comparação, Desfecho), fundamental em revisões sistemáticas (II correta). Revisões sistemáticas de ensaios clínicos randomizados representam o mais alto nível de evidência para decisões terapêuticas (IV correta), embora a MBE enfrente como limitação clássica a extrapolação de evidências centradas em doença isolada para pacientes com multimorbidades e contextos singulares (III correta). Já a afirmativa I confunde os conceitos de eficiência e eficácia.",
    "perolaClinica": "Na MBE, eficácia mede o efeito em condições ideais e eficiência relaciona custo-benefício; revisões sistemáticas com estratégia PICO lideram a evidência terapêutica, mas têm foco limitado na multimorbidade.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sackett DL et al. — Evidence-Based Medicine: What it is and what it isn't (BMJ, 1996)",
      "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 4,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "I e II",
        "explanation": "Incorreta: Inclui a afirmativa I errada (que inverte a correspondência entre eficiência e eficácia) e omite III e IV verdadeiras.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "I e IV",
        "explanation": "Incorreta: Inclui a afirmativa I errada e exclui II e III corretas.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "I e III",
        "explanation": "Incorreta: Inclui a afirmativa I errada e deixa de contemplar II e IV.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "II, III e IV",
        "explanation": "Correta: As afirmativas II (uso da estratégia PICO em revisões sistemáticas), III (limitação do foco na doença isolada frente a comorbidades e singularidade da pessoa) e IV (revisão sistemática de ensaios clínicos para conduta terapêutica) estão corretas.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "III e IV",
        "explanation": "Incorreta: Omite a afirmativa II, embora a estratégia PICO seja a ferramenta padrão para estruturar revisões sistemáticas na MBE.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Fundamentos, ferramentas (PICO, revisão sistemática) e limitações da Medicina Baseada em Evidências.",
      "raciocinioChave": "Detectar a inversão conceitual na assertiva I ('custo benefício — eficiência e eficácia respectivamente', já que custo-benefício remete à eficiência, e não eficácia) e validar os papéis de PICO (II), limitações da MBE centrada na doença (III) e nível de evidência terapêutica (IV).",
      "armadilhaBanca": "Não notar a troca sutil dos termos 'eficiência e eficácia' ou rejeitar a afirmativa III achando que a MBE não possui limitações em pacientes multimórbidos."
    },
    "mapaDistratores": {
      "A": "Valida a afirmativa I equivocada e deixa de incluir III e IV.",
      "B": "Aceita o erro conceitual entre eficácia e eficiência na afirmativa I e omite II e III.",
      "C": "Considera I correta e ignora as afirmativas II e IV verdadeiras.",
      "E": "Exclui a afirmativa II verdadeira sobre o emprego da estratégia PICO em revisões sistemáticas."
    }
  },
  {
    "id": "q-uepa-2021-010",
    "code": "Q-UEPA21-0010",
    "numeroOriginal": 10,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Vigilância em Saúde",
    "subtema": "Vigilância Epidemiológica e Notificação Compulsória",
    "temaSlug": "mp-vigilancia",
    "subtemaSlug": "mp-vigilancia-vigilancia-epidemiologica-e-notificacao-compulsoria",
    "tags": [
      "pnvs",
      "resolucao-588-2018",
      "vigilancia-em-saude",
      "financiamento-sus"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Com relação à Política Nacional de Vigilância em Saúde (PNVS), analise as afirmações e marque a alternativa que contenha apenas afirmativas corretas. I. Alinhada com a Lei 8080/1990, a Política Nacional de Vigilância em Saúde é uma política pública de Estado e função essencial do SUS, tendo caráter universal, transversal e orientador do modelo de atenção nos territórios, atuando exclusivamente sobre a esfera pública de saúde. II. Foi instituída pela Lei 8080/1990, a lei orgânica da saúde, que dispõe sobre as condições para a promoção, proteção e recuperação da saúde, a organização e o funcionamento dos serviços correspondentes. III. Alinhada ao conjunto de políticas de saúde do SUS, a PNVS salienta a necessidade da articulação dos saberes, processos e práticas relativos à vigilância epidemiológica, vigilância em saúde ambiental, vigilância em saúde do trabalhador e vigilância sanitária, haja vista a transversalidade das ações da vigilância sobre o processo saúde-doença. IV. Foi instituída por meio da Resolução nº 588/2018 do Conselho Nacional de Saúde (CNS), constituindo documento norteador do planejamento das ações de vigilância em saúde nas três esferas de gestão do SUS, caracterizado pela definição das responsabilidades, princípios, diretrizes e estratégias dessa vigilância. V. O financiamento das ações da vigilância em saúde deve ser garantido de forma tripartite. A PNVS determina que esse financiamento seja específico, permanente, crescente e suficiente para assegurar os recursos e tecnologias necessários ao cumprimento do papel institucional das três esferas de gestão do SUS, ademais de contribuir para o aperfeiçoamento e melhoria da qualidade de suas ações. VI. A PNVS é um documento inédito, se sobrepondo à Lei 8080/1990 com relação à política de vigilância e saúde, e portanto, com esta incompatibilizada por conta de sua nova proposta e organização. A alternativa que contém todas as afirmativas corretas é:",
    "gabaritoOficial": "E",
    "comentarioGeral": "A Política Nacional de Vigilância em Saúde (PNVS), instituída pela Resolução CNS nº 588/2018 (IV correta), está plenamente alinhada à Lei nº 8.080/1990 (invalidando II e VI). Ela estabelece a articulação transversal entre as vigilâncias epidemiológica, sanitária, ambiental e de saúde do trabalhador (III correta), com financiamento tripartite específico, permanente, crescente e suficiente (V correta), abrangendo ações tanto sobre a esfera pública quanto privada (invalidando I).",
    "perolaClinica": "A PNVS (Resolução CNS nº 588/2018) integra as 4 vigilâncias (epidemiológica, sanitária, ambiental e do trabalhador) com financiamento tripartite permanente e abrangência público-privada.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Conselho Nacional de Saúde — Resolução nº 588, de 12 de julho de 2018 (Política Nacional de Vigilância em Saúde)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 4,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "I, III, IV e V",
        "explanation": "Incorreta: Inclui a afirmativa I errada, pois a PNVS não atua exclusivamente sobre a esfera pública — suas ações regulatórias e sanitárias incidem também sobre o setor privado.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "III, IV, V e VI",
        "explanation": "Incorreta: Inclui a afirmativa VI errada, uma vez que a PNVS não se sobrepõe nem é incompatível com a Lei 8.080/1990.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "II, III e V",
        "explanation": "Incorreta: Inclui a afirmativa II falsa (a PNVS não foi instituída pela Lei 8.080/1990, e sim pela Resolução CNS nº 588/2018) e omite IV.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "III, IV e VI",
        "explanation": "Incorreta: Inclui a afirmativa VI falsa e exclui a V verdadeira sobre o financiamento tripartite.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "III, IV e V",
        "explanation": "Correta: Apenas III (articulação das 4 áreas da vigilância), IV (instituição pela Resolução CNS nº 588/2018) e V (financiamento tripartite específico, permanente, crescente e suficiente) correspondem ao texto da PNVS.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Marco normativo, transversalidade e financiamento da Política Nacional de Vigilância em Saúde (Resolução CNS nº 588/2018).",
      "raciocinioChave": "Reconhecer que a PNVS foi instituída pela Resolução CNS nº 588/2018 em consonância com a Lei 8.080/1990 (descartando II e VI), exige integração das 4 vigilâncias (III), financiamento tripartite (V) e não se restringe à esfera pública (descartando I).",
      "armadilhaBanca": "Deixar passar o advérbio restritivo 'exclusivamente sobre a esfera pública' ao final da assertiva I."
    },
    "mapaDistratores": {
      "A": "Aceita a restrição incorreta da assertiva I à esfera pública de saúde.",
      "B": "Valida a assertiva VI falsa de incompatibilidade entre a PNVS e a Lei Orgânica da Saúde.",
      "C": "Atribui erroneamente a criação da PNVS à Lei 8.080/1990 (II) em lugar da Resolução CNS nº 588/2018.",
      "D": "Inclui a assertiva VI contraditória e omite a regra de financiamento tripartite (V)."
    }
  },
  {
    "id": "q-uepa-2021-011",
    "code": "Q-UEPA21-0011",
    "numeroOriginal": 11,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Atenção Primária à Saúde e ESF",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-atencao-primaria-a-saude-e-esf",
    "tags": [
      "hanseniase-neural-primaria",
      "atencao-primaria",
      "neurite-hansenica",
      "pqt-mb"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Elton, 33 anos, morador de Rondon do Pará, compareceu à unidade básica de saúde, com relato de que sua irmã havia sido diagnosticada com hanseníase, já tendo iniciado seu tratamento com cartelas de PQT- MB. Relata que seu avô também teve hanseníase. Sua maior preocupação é que ouviu falar que hanseníase pode atingir nervos, segundo leu na internet, mesmo sem manchas. Refere que apresenta um quadro de dor nos dois pés e braço D e E, mas não consegue ver manchas. O médico da família fez o exame dermatoneurológico com a ajuda da enfermagem. Observou-se espessamento e dor no trajeto do tibial bilateralmente e no ulnar D e E não observou manchas, porém há presença de área anestésica no braço D e região do calcâneo. Solicitou baciloscopia de linfa, que resultou negativa. O médico concluiu diagnóstico de hanseníase neural primária com neurite e iniciou tratamento com esquema PQT-MB e prednisona 40 mg/dia agendando o retorno para 15 dias. Sobre a conduta médica:",
    "gabaritoOficial": "D",
    "comentarioGeral": "O diagnóstico da hanseníase é essencialmente clínico e epidemiológico, devendo ser realizado e tratado na Atenção Primária à Saúde (APS). Na forma neural pura (sem lesões cutâneas), a combinação de vínculo epidemiológico domiciliar (irmã em PQT-MB), espessamento e dor em múltiplos troncos nervosos (tibiais e ulnares bilateralmente) e perda de sensibilidade em território neural sustenta o diagnóstico clínico mesmo com baciloscopia negativa; o acometimento de mais de um tronco nervoso define forma multibacilar (PQT-MB), e a neurite aguda indica associação com prednisona na própria UBS, sem aguardar TFD.",
    "perolaClinica": "Hanseníase neural pura com acometimento de múltiplos troncos nervosos tem diagnóstico clínico na APS, é classificada como multibacilar (PQT-MB) independentemente da baciloscopia negativa e exige corticoide precoce na neurite.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Diretrizes para Vigilância, Atenção e Eliminação da Hanseníase como Problema de Saúde Pública (2016)",
      "Ministério da Saúde — Guia Prático sobre a Hanseníase (2017)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 5,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Conduta incorreta. Não há elementos clínicos e laboratoriais que suportem essa decisão.",
        "explanation": "Incorreta: Há critérios clínicos inequívocos (espessamento neural com dor e área anestésica) somados ao forte vínculo epidemiológico intradomiciliar.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Conduta incorreta. Embora seja provável o diagnóstico de hanseníase neural primária, deve ser tratado com esquema PQT- PB pois a baciloscopia é negativa.",
        "explanation": "Incorreta: Na hanseníase neural pura, o critério operacional considera o número de troncos nervosos acometidos — mais de um tronco nervoso (aqui 4 nervos) indica esquema PQT-MB, mesmo com baciloscopia negativa.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Conduta incorreta. O paciente realmente é suspeito de hanseníase neural primária porém deve ser encaminhado através de TFD a uma unidade de referência para realização de RT-PCR e eletroneuromiografia.",
        "explanation": "Incorreta: Não se deve retardar o início do tratamento nem encaminhar via TFD para exames complexos quando o exame dermatoneurológico na UBS já firma o diagnóstico de neurite hansênica.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Conduta correta. Há elementos clínicos, epidemiológicos suficientes para o diagnóstico de hanseníase neural primária e para inicio do tratamento. Não há necessidade de aguardar TFD.",
        "explanation": "Correta: O médico de família possui elementos clínicos e epidemiológicos suficientes para diagnosticar hanseníase neural primária com neurite e iniciar imediatamente PQT-MB + prednisona na APS.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "Conduta incorreta. Deve-se investigar outras patologias neurológicas periféricas.",
        "explanation": "Incorreta: Diante de contato intradomiciliar de caso MB e quadro neural sensitivo típico com espessamento de nervos periféricos, retardar a PQT para investigar diagnósticos diferenciais raros aumenta o risco de incapacidade física permanente.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Autonomia diagnóstica e terapêutica da APS na hanseníase neural primária com neurite.",
      "raciocinioChave": "Integrar vínculo intradomiciliar MB + espessamento doloroso de 4 troncos nervosos + anestesia cutânea -> diagnóstico clínico de hanseníase neural multibacilar com neurite -> PQT-MB + prednisona imediata na UBS.",
      "armadilhaBanca": "Achar que baciloscopia negativa obriga esquema paucibacilar (PQT-PB) ou que ausência de manchas cutâneas impede o médico da APS de iniciar PQT sem TFD para eletroneuromiografia."
    },
    "mapaDistratores": {
      "A": "Desvaloriza o exame dermatoneurológico e o vínculo epidemiológico como critérios diagnósticos suficientes na APS.",
      "B": "Confunde baciloscopia negativa com critério absoluto para PQT-PB, ignorando o acometimento de múltiplos troncos nervosos.",
      "C": "Preconiza burocracia de encaminhamento via TFD que atrasaria o tratamento de neurite aguda com risco de sequela.",
      "E": "Sugere investigação alternativa em detrimento da hipótese principal altamente provável e tratável imediatamente."
    }
  },
  {
    "id": "q-uepa-2021-012",
    "code": "Q-UEPA21-0012",
    "numeroOriginal": 12,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Controle Social e Participação Popular",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-controle-social-e-participacao-popular",
    "tags": [
      "lei-8142",
      "controle-social",
      "conselhos-de-saude",
      "paridade"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A Lei 8.142 de 1990 dispõe sobre a participação da comunidade na gestão do Sistema Único de Saúde - SUS e sobre as transferências intergovernamentais de recursos financeiros na área da saúde e dá outras providências. Com relação à esta lei, assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "A Lei nº 8.142/1990 institui as instâncias colegiadas de participação da comunidade na gestão do SUS — a Conferência de Saúde e o Conselho de Saúde — nas três esferas de governo. Conforme o artigo 1º, § 4º dessa lei, a representação dos usuários nos Conselhos de Saúde e Conferências deve ser paritária em relação ao conjunto dos demais segmentos (50% de usuários, 25% de trabalhadores da saúde e 25% de governo/prestadores de serviços).",
    "perolaClinica": "Pela Lei 8.142/1990, os usuários detêm 50% das vagas (paridade em relação ao conjunto dos demais segmentos) nos Conselhos e Conferências de Saúde.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Brasil — Lei nº 8.142, de 28 de dezembro de 1990",
      "Conselho Nacional de Saúde — Resolução nº 453/2012"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 5,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "A Conferência de Saúde possui representação exclusiva dos gestores executivos municipais, estaduais e federais.",
        "explanation": "Incorreta: A Conferência de Saúde conta com representação dos vários segmentos sociais (usuários, trabalhadores, gestores e prestadores), não sendo exclusiva de gestores.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "A representação dos usuários nos Conselhos de Saúde e Conferências será paritária em relação ao conjunto dos demais segmentos.",
        "explanation": "Correta: Reproduz literalmente o § 4º do art. 1º da Lei nº 8.142/1990 sobre a paridade dos usuários frente ao conjunto dos demais segmentos.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "Tem como função precípua avaliar a situação da saúde e da assistência social nos âmbitos estadual e federal.",
        "explanation": "Incorreta: A Conferência e o Conselho de Saúde atuam especificamente na política de saúde nas três esferas (inclusive municipal), não na assistência social.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "O Conselho de Saúde reúne-se a cada 4 anos.",
        "explanation": "Incorreta: Quem se reúne a cada quatro anos é a Conferência de Saúde; o Conselho de Saúde tem caráter permanente e reuniões ordinárias periódicas (usualmente mensais).",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "O Conselho de Saúde é formado pela reunião dos Secretários de Saúde Municipais, Estaduais e pelo Ministro da Saúde.",
        "explanation": "Incorreta: A reunião dos Secretários Municipais/Estaduais e do Ministro da Saúde corresponde às Comissões Intergestores (CIT/CIB), não ao Conselho de Saúde.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Composição, paridade e instâncias de controle social do SUS segundo a Lei nº 8.142/1990.",
      "raciocinioChave": "Diferenciar Conferência de Saúde (a cada 4 anos), Conselho de Saúde (permanente e deliberativo), Comissões Intergestores (gestores) e aplicar a regra de paridade dos usuários (50%).",
      "armadilhaBanca": "Trocar a periodicidade da Conferência (4 anos) pela do Conselho de Saúde ou confundir Conselho com Comissão Intergestores."
    },
    "mapaDistratores": {
      "A": "Confunde a composição plural da Conferência de Saúde com fórum exclusivo de gestores.",
      "C": "Mistura o escopo do SUS com a assistência social e omite a esfera municipal.",
      "D": "Atribui ao Conselho de Saúde a periodicidade quadrienal que pertence à Conferência de Saúde.",
      "E": "Descreve a composição das Comissões Intergestores (CIT/CIB), e não do Conselho de Saúde."
    }
  },
  {
    "id": "q-uepa-2021-013",
    "code": "Q-UEPA21-0013",
    "numeroOriginal": 13,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "História, Princípios e Leis Orgânicas do SUS",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-historia-principios-e-leis-organicas-do-sus",
    "tags": [
      "determinantes-sociais-da-saude",
      "epidemiologia-social",
      "politicas-publicas",
      "cndss"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Há várias definições para Determinantes Sociais de Saúde (DSS), que de maneira diversa evidenciam as relações entre as condições de vida e trabalho dos indivíduos e grupos da população estão relacionadas com sua situação de saúde. Com relação à definição a seguir, assinale a alternativa correta: “Fatores e mecanismos através dos quais as condições sociais afetam a saúde e que potencialmente podem ser alterados através de ações baseadas em informação.” KRIEGER N. A. Glossary for social epidemiology. J. Epidemiology Community Health, n. 55, p. 693-700, 2001.",
    "gabaritoOficial": "C",
    "comentarioGeral": "A definição de Nancy Krieger (2001) para Determinantes Sociais da Saúde (DSS) — citada inclusive no relatório final da Comissão Nacional sobre os Determinantes Sociais da Saúde (CNDSS) — destaca os fatores e mecanismos pelos quais as condições sociais afetam a saúde e que 'potencialmente podem ser alterados através de ações baseadas em informação'. Essa formulação acrescenta explicitamente ao conceito de DSS uma dimensão pragmática de intervenção e modificabilidade por políticas públicas.",
    "perolaClinica": "A definição de Nancy Krieger (2001) enfatiza que os Determinantes Sociais da Saúde são passíveis de intervenção por ações baseadas em informação.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Krieger N — A glossary for social epidemiology (J Epidemiol Community Health, 2001)",
      "CNDSS — As Causas Sociais das Iniquidades em Saúde no Brasil (Relatório Final, 2008)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 5,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Conceito incorreto de determinantes sociais de saúde, incompatível com os conceitos da OMS da Comissão Nacional sobre os Determinantes Sociais da Saúde.",
        "explanation": "Incorreta: O conceito de Krieger é plenamente compatível e amplamente citado tanto pela OMS quanto pela CNDSS brasileira.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Conceito incompatível com o modelo de Dahlgren e Whitehead de DSS.",
        "explanation": "Incorreta: É convergente com o modelo em camadas de Dahlgren e Whitehead, que organiza os DSS em níveis passíveis de intervenção política e social.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Conceito válido, introduz ao conceito de DSS um elemento de intervenção sobre estes.",
        "explanation": "Correta: A expressão 'potencialmente podem ser alterados através de ações baseadas em informação' incorpora explicitamente o caráter interventivo e modificável dos DSS.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "Conceito adotado pela Comissão Nacional sobre os Determinantes Sociais da Saúde para definição dos fatores componentes dos DSS.",
        "explanation": "Incorreta: Embora o relatório da CNDSS discuta a definição de Krieger, a CNDSS adota como definição operacional própria os fatores sociais, econômicos, culturais, étnico-raciais, psicológicos e comportamentais que influenciam a ocorrência de problemas de saúde e fatores de risco na população.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Propõe um conceito distinto de DSS do observado pela literatura anterior e hoje adotado como referência.",
        "explanation": "Incorreta: O conceito de Krieger alinha-se à tradição da epidemiologia social e não representa ruptura isolada com a literatura prévia.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Conceituação dos Determinantes Sociais da Saúde (DSS) e sua dimensão de intervenção.",
      "raciocinioChave": "Ler atentamente o trecho citado ('potencialmente podem ser alterados através de ações baseadas em informação'), que traduz exatamente a incorporação do elemento de intervenção ao conceito de DSS.",
      "armadilhaBanca": "Assinalar D por lembrar que a citação de Krieger aparece no documento da CNDSS, confundindo citação comparativa com a definição oficial adotada pela Comissão."
    },
    "mapaDistratores": {
      "A": "Afirma incompatibilidade inexistente entre Krieger e os referenciais da OMS/CNDSS.",
      "B": "Contrapõe falsamente a definição ao modelo clássico de camadas de Dahlgren e Whitehead.",
      "D": "Confunde uma definição citada no relatório da CNDSS com a definição-síntese adotada oficialmente pela Comissão.",
      "E": "Sugere ruptura conceitual que não se sustenta na literatura de epidemiologia social."
    }
  },
  {
    "id": "q-uepa-2021-014",
    "code": "Q-UEPA21-0014",
    "numeroOriginal": 14,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Vigilância em Saúde",
    "subtema": "Investigação de Surtos e Epidemias",
    "temaSlug": "mp-vigilancia",
    "subtemaSlug": "mp-vigilancia-investigacao-de-surtos-e-epidemias",
    "tags": [
      "covid-19",
      "curva-epidemica",
      "numero-basico-de-reproducao",
      "vigilancia-epidemiologica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O mundo foi assolado pela pandemia da COVID 19. Sobre o assunto é correto afirmar que: I. Toda curva epidêmica apresenta um período de ascensão, platô e posteriormente, queda. No Brasil, ascendemos de maneira uniforme e em maio atingimos o platô, desde então estamos em lento decréscimo. II. No Pará, a epidemia iniciou pela classe média, na capital, no centro da cidade. Depois houve a periferização, pauperização e interiorização. III. A curva epidêmica brasileira representa uma soma de várias epidemias ocorrendo em cada estado, em diferentes fases e diferentes níveis de severidade. IV. Um parâmetro importante é o R0 (R zero), que mede a transmissibilidade do agente viral. Se ele é superior a 1, significa que cada paciente transmite a doença a pelo menos uma pessoa. É importante para estabelecer medidas de restrição e flexibilização. A alternativa que contém todas as afirmativas corretas é:",
    "gabaritoOficial": "B",
    "comentarioGeral": "A evolução da pandemia de COVID-19 no Brasil não ocorreu de forma uniforme com platô único em maio de 2020 e queda contínua (invalidando I); na realidade, a curva nacional refletiu o somatório assíncrono de múltiplas epidemias estaduais e regionais em distintos momentos (III correta). No Pará, assim como em outros estados, a introdução deu-se em bairros centrais de classe média na capital, evoluindo para periferização, pauperização e interiorização (II correta), enquanto o R0 > 1 indica expansão da transmissão e orienta medidas de restrição e flexibilização (IV correta).",
    "perolaClinica": "Em países continentais como o Brasil, a curva epidêmica nacional resulta da soma de epidemias regionais assíncronas, cujo potencial de expansão é monitorado pelo número de reprodução (R > 1).",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Boletins Epidemiológicos Especiais COVID-19 (2020–2021)",
      "SESPA — Boletins Epidemiológicos da COVID-19 no Estado do Pará"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 5,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "IV",
        "explanation": "Incorreta: Omite as afirmativas II e III igualmente corretas sobre a dinâmica espacial no Pará e o caráter heterogêneo das curvas estaduais brasileiras.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "II, III e IV",
        "explanation": "Correta: Apenas II, III e IV descrevem corretamente a interiorização/periferização no Pará, o mosaico epidêmico brasileiro e o significado epidemiológico do R0 > 1.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "I, II e IV",
        "explanation": "Incorreta: Inclui a afirmativa I falsa, pois o Brasil não teve ascensão uniforme nem entrou em decréscimo contínuo após maio de 2020.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "II e III",
        "explanation": "Incorreta: Exclui a afirmativa IV correta sobre o papel do R0 (> 1) na avaliação da transmissibilidade e de medidas não farmacológicas.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "I e II",
        "explanation": "Incorreta: Inclui a afirmativa I incorreta e omite III e IV.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Dinâmica de curvas epidêmicas (heterogeneidade regional, interiorização) e número básico de reprodução (R0).",
      "raciocinioChave": "Rejeitar a afirmação simplista de curva nacional uniforme em queda após maio/2020 (I) e confirmar a dinâmica espacial no Pará (II), a soma de epidemias estaduais (III) e a interpretação de R0 > 1 (IV).",
      "armadilhaBanca": "Embora tecnicamente 'pelo menos uma pessoa' em IV seja uma aproximação didática para média > 1 caso secundário por infectado (e o parâmetro dinâmico seja Rt), a banca considera IV válida frente ao erro flagrante da afirmativa I."
    },
    "mapaDistratores": {
      "A": "Desconsidera a validade das afirmativas II e III sobre a dinâmica territorial da COVID-19.",
      "C": "Aceita a afirmativa I falsa de comportamento epidêmico uniforme e declínio contínuo pós-maio de 2020.",
      "D": "Deixa de incluir a afirmativa IV sobre o significado prático do R0.",
      "E": "Combina o erro da afirmativa I com a omissão das assertivas III e IV."
    }
  },
  {
    "id": "q-uepa-2021-015",
    "code": "Q-UEPA21-0015",
    "numeroOriginal": 15,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Atenção Primária à Saúde e ESF",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-atencao-primaria-a-saude-e-esf",
    "tags": [
      "pnan",
      "sisvan",
      "vigilancia-nutricional",
      "atencao-primaria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Com relação à Portaria 2.715/2011, que atualiza a Política Nacional de Alimentação e Nutrição (PNAN), observe as seguintes afirmativas: I. A Comissão Intersetorial de Alimentação e Nutrição é uma das comissões do Conselho Nacional de Saúde (CNS), criada a partir da elaboração da PNAN. II. A Vigilância Alimentar e Nutricional é componente da Política Nacional de Alimentação e Nutrição (PNAN) e consiste na descrição contínua e na predição de tendências das condições de alimentação e nutrição da população e seus fatores determinantes. III. Inclui a diretriz “Gestão das Ações de Alimentação e Nutrição” que articula dois sistemas: o Sistema Único de Saúde, seu lócus institucional, e o Sistema de Segurança Alimentar e Nutricional (SISAN), espaço de articulação e coordenação intersetorial. IV. O Sisvan (Sistema de Vigilância Alimentar e Nutricional), operado a partir da Atenção Básica à Saúde, tem como objetivo principal monitorar o padrão alimentar e o estado nutricional dos indivíduos atendidos pelo SUS, em todas as fases do curso da vida. V. O consumo médio de frutas e hortaliças ainda é metade do valor recomendado pelo Guia Alimentar para a população brasileira e manteve-se estável na última década, enquanto alimentos ultra-processados, como doces e refrigerantes, têm o seu consumo aumentado a cada ano. A alternativa que contém todas as afirmativas corretas é:",
    "gabaritoOficial": "E",
    "comentarioGeral": "A Política Nacional de Alimentação e Nutrição (PNAN, atualizada pela Portaria MS nº 2.715/2011) consolida a Vigilância Alimentar e Nutricional (VAN) para descrever e predizer tendências nutricionais (II correta), articula o SUS com o SISAN pela diretriz de Gestão das Ações de Alimentação e Nutrição (III correta) e utiliza o SISVAN operado na Atenção Básica em todas as fases da vida (IV correta), diante do cenário epidemiológico de baixo consumo de frutas/hortaliças e crescimento de ultraprocessados (V correta). Já a CIAN (Comissão Intersetorial de Alimentação e Nutrição do CNS) é prevista pela Lei nº 8.080/1990 desde 1990, não tendo sido criada a partir da PNAN (I incorreta).",
    "perolaClinica": "A PNAN (Portaria 2.715/2011) articula SUS e SISAN e operacionaliza o SISVAN na Atenção Básica em todo o curso da vida; a CIAN já existia no CNS desde a Lei 8.080/1990.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Brasil — Ministério da Saúde. Portaria nº 2.715, de 17 de novembro de 2011 (PNAN)",
      "Brasil — Lei nº 8.080/1990, art. 12–13 (Comissões Intersetoriais do CNS)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 6,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "I, III, IV e V",
        "explanation": "Incorreta: Inclui a afirmativa I errada (a CIAN não foi criada pela PNAN) e omite a afirmativa II verdadeira.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "III, IV e V",
        "explanation": "Incorreta: Omite a afirmativa II correta sobre o conceito oficial de Vigilância Alimentar e Nutricional na PNAN.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "I, III e V",
        "explanation": "Incorreta: Inclui a afirmativa I incorreta e deixa de contemplar II e IV.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "I, II, IV e V",
        "explanation": "Incorreta: Inclui a afirmativa I incorreta e omite a III verdadeira sobre a articulação SUS–SISAN.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "II, III, IV e V",
        "explanation": "Correta: As afirmativas II, III, IV e V refletem fielmente as diretrizes, o papel do SISVAN na APS e o diagnóstico nutricional descritos na Portaria nº 2.715/2011 (PNAN).",
        "communityPct": 36.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diretrizes da Política Nacional de Alimentação e Nutrição (Portaria MS nº 2.715/2011) e papel do SISVAN.",
      "raciocinioChave": "Identificar o erro histórico na assertiva I (a CIAN é comissão intersetorial do CNS prevista desde a Lei 8.080/1990, anterior à PNAN) e confirmar os quatro pilares literais do texto da PNAN (II, III, IV e V).",
      "armadilhaBanca": "Supor que a CIAN foi criada pela própria PNAN em 2011 por tratar do mesmo tema, deixando de reconhecer sua origem na Lei Orgânica da Saúde."
    },
    "mapaDistratores": {
      "A": "Assume erroneamente que a CIAN surgiu a partir da PNAN e exclui a definição de VAN (II).",
      "B": "Exclui sem justificativa a afirmativa II que define literalmente a Vigilância Alimentar e Nutricional.",
      "C": "Aceita o erro da afirmativa I e omite II e IV verdadeiras.",
      "D": "Aceita o erro da afirmativa I e omite a diretriz de articulação SUS–SISAN (III)."
    }
  },
  {
    "id": "q-uepa-2021-016",
    "code": "Q-UEPA21-0016",
    "numeroOriginal": 16,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Vigilância em Saúde",
    "subtema": "Investigação de Surtos e Epidemias",
    "temaSlug": "mp-vigilancia",
    "subtemaSlug": "mp-vigilancia-investigacao-de-surtos-e-epidemias",
    "tags": [
      "doenca-diarreica-aguda",
      "sivep-dda",
      "investigacao-de-surtos",
      "vigilancia-epidemiologica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A partir da identificação e da notificação de casos de Doença Diarreica Aguda no Sivep-DDA, da suspeição e da notificação do surto, é necessário o planejamento integrado de ações para se conhecer o(s) agente(s) etiológico(s) responsável(is), implantar medidas de prevenção e recomendar o tratamento adequado aos doentes. Quanto às coletas de amostras clínicas e de alimentos no contexto da vigilância epidemiológica das Doenças Diarreicas Agudas (VE-DDA), é correto afirmar que:",
    "gabaritoOficial": "A",
    "comentarioGeral": "Na Vigilância Epidemiológica das Doenças Diarreicas Agudas (VE-DDA) e no manejo de surtos notificados via Sivep-DDA, a coleta oportuna de amostras clínicas (fezes/swab retal) e bromatológicas (alimentos/água) é indispensável para identificar o agente etiológico (incluindo cólera e patógenos em casos graves com disenteria ou desidratação), interromper a fonte de transmissão e orientar condutas terapêuticas racionais, evitando o uso empírico indiscriminado de antibióticos.",
    "perolaClinica": "Na investigação de surtos de DDA (Sivep-DDA), coletar amostras clínicas e de alimentos permite identificar o agente (ex.: cólera), conter a fonte e evitar uso indiscriminado de antimicrobianos.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Guia de Vigilância em Saúde: Doenças Diarreicas Agudas e Cólera",
      "Ministério da Saúde — Manual de Monitorização das Doenças Diarreicas Agudas (MDDA/Sivep-DDA)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 6,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "a coleta de amostras de casos de DDA permite, dentre outras coisas: identificar casos graves (com disenteria ou desidratação grave) e casos de cólera; apontar o(s) agente(s) etiológico(s) responsável(eis) pelos surtos e subsidiar tratamentos adequados, para evitar o uso indiscriminado de antibióticos e a resistência aos antimicrobianos.",
        "explanation": "Correta: Sintetiza os objetivos da coleta de amostras na VE-DDA — detecção de casos graves e cólera, identificação etiológica de surtos e uso racional de antimicrobianos.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "não é necessário coletar amostras de alimentos nos surtos, apenas as coletas de amostras clínicas já permitem indicar os microrganismos que causaram o surto de DDA.",
        "explanation": "Incorreta: Em surtos de origem alimentar ou hídrica, a coleta de amostras de alimentos e água suspeitos é crucial para comprovar a fonte de contaminação e adotar medidas sanitárias.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "o diagnóstico clínico é suficiente para orientar o tratamento das DDA e, portanto, não é necessário coletar amostras de fezes dos doentes para se identificar a etiologia nos casos de surto.",
        "explanation": "Incorreta: Diante de surtos de DDA, a confirmação laboratorial do agente etiológico é necessária para a investigação epidemiológica e controle da cadeia de transmissão.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "a VE-DDA é sindrômica, sendo dispensável conhecer o agente etiológico que causou a diarreia. O mais importante é notificar os casos, a fim de se identificar surtos.",
        "explanation": "Incorreta: Embora a vigilância rotineira de casos isolados tenha base sindrômica, diante de surtos e casos graves/suspeitos de cólera é imprescindível identificar o agente etiológico.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "a coleta de amostras clínicas e de alimentos não é necessária, pois não é atribuição da APS.",
        "explanation": "Incorreta: A coleta de amostras clínicas em unidades sentinelas e o apoio à investigação inicial de surtos integram as atribuições da Atenção Primária em articulação com a vigilância.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Vigilância Epidemiológica das Doenças Diarreicas Agudas (VE-DDA) e investigação etiológica de surtos.",
      "raciocinioChave": "Reconhecer que a investigação de surtos de DDA exige coleta de amostras clínicas e de alimentos para identificar agentes (como Vibrio cholerae) e guiar terapia antimicrobiana racional.",
      "armadilhaBanca": "Generalizar o caráter sindrômico da notificação rotineira de DDA para concluir que nunca se deve investigar a etiologia em surtos."
    },
    "mapaDistratores": {
      "B": "Descarta indevidamente a coleta bromatológica de alimentos suspeitos durante surtos.",
      "C": "Nega a necessidade de coleta fecal etiológica mesmo em situações de surto.",
      "D": "Confunde vigilância sindrômica de rotina com dispensa de diagnóstico etiológico em surtos.",
      "E": "Exime incorretamente a Atenção Primária à Saúde de participar da vigilância e coleta de amostras na VE-DDA."
    }
  },
  {
    "id": "q-uepa-2021-017",
    "code": "Q-UEPA21-0017",
    "numeroOriginal": 17,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Epidemiologia e Bioestatística",
    "subtema": "Estudos Epidemiológicos",
    "temaSlug": "mp-epidemio",
    "subtemaSlug": "mp-epidemio-estudos-epidemiologicos",
    "tags": [
      "estudo-ecologico",
      "falacia-ecologica",
      "estudos-epidemiologicos",
      "hipertensao-arterial"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Foi realizado um estudo para estabelecer relações entre consumo de sal, gordura, carboidratos, hábito de fumar, e hipertensão arterial e história de eventos cardiovasculares em capitais brasileiras. Para tal, os autores realizaram um grande inquérito por amostragem aleatorizada captando indivíduos em praças e shoppings. Coletavam os dados e faziam a verificação de níveis pressóricos. Ao final do estudo verificaram as capitais onde a hipertensão arterial foi mais prevalente e encontraram relação positiva com consumo de sal e hábito de fumar. Eventos cardiovasculares estiveram relacionados com consumo de gordura, sal, carboidratos e hábito de fumar. Foi também observada maior prevalência de eventos cardiovasculares nos maiores centros urbanos. Nesse sentido é correto afirmar que:",
    "gabaritoOficial": "A",
    "comentarioGeral": "Embora os dados tenham sido colhidos em um inquérito pontual com indivíduos de diversas capitais brasileiras, a unidade de análise comparativa final foi agregada por população/município ('verificaram as capitais onde a hipertensão arterial foi mais prevalente e encontraram relação...'). Quando a análise correlaciona exposições e desfechos em nível agregado geográfico em um único corte temporal, caracteriza-se um estudo ecológico transversal analítico, cujo viés clássico é a falácia ecológica (inferir causalidade individual a partir de associações populacionais).",
    "perolaClinica": "Sempre que a unidade de análise comparativa é um grupo/população (ex.: capitais ou países) em vez do indivíduo, o estudo é ecológico e está sujeito à falácia ecológica.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Medronho RA et al. — Epidemiologia (2ª ed.)",
      "Gordis L — Epidemiologia (5ª ed.)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 6,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "trata-se de um estudo ecológico transversal analítico, onde existe risco de falácia ecológica.",
        "explanation": "Correta: A comparação entre médias/prevalências de capitais em um corte pontual com análise de associações entre exposição e desfecho define um estudo ecológico transversal analítico, sujeito à falácia ecológica.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "trata-se de um estudo ecológico descritivo.",
        "explanation": "Incorreta: O estudo não foi apenas descritivo, pois testou relações/associações entre fatores de exposição (sal, gordura, fumo) e desfechos (HAS e eventos cardiovasculares).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "trata-se de um estudo observacional analítico individualizado.",
        "explanation": "Incorreta: Apesar de coletar medidas em indivíduos, a comparação estatística descrita foi realizada por agregados populacionais (capitais), e não em nível individual.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "trata-se de um estudo ecológico, longitudinal de coorte.",
        "explanation": "Incorreta: Não houve seguimento longitudinal ao longo do tempo (coorte), tratando-se de inquérito em ponto único do tempo.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "trata-se de um estudo prospectivo cujo maior viés é de causalidade invertida.",
        "explanation": "Incorreta: Não é um estudo prospectivo longitudinal, e o viés característico da análise agregada é a falácia ecológica (além da limitação transversal de temporalidade).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Identificação de estudo ecológico transversal analítico e risco de falácia ecológica.",
      "raciocinioChave": "Notar que a análise comparou taxas entre capitais brasileiras (nível agregado -> estudo ecológico) em momento único (transversal) buscando associações (analítico), gerando risco de falácia ecológica.",
      "armadilhaBanca": "O texto menciona 'captando indivíduos em praças e shoppings' para induzir o candidato a marcar 'estudo individualizado' (C), mas a análise foi feita por capitais."
    },
    "mapaDistratores": {
      "B": "Ignora o componente analítico de associação entre exposições alimentares/tabagismo e desfechos cardiovasculares.",
      "C": "Foca na coleta individual inicial e deixa de perceber que a unidade de comparação final foi agregada por capitais.",
      "D": "Classifica erroneamente um inquérito pontual como estudo longitudinal de coorte.",
      "E": "Atribui caráter prospectivo inexistente ao estudo descritivo-transversal agregado."
    }
  },
  {
    "id": "q-uepa-2021-018",
    "code": "Q-UEPA21-0018",
    "numeroOriginal": 18,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Epidemiologia e Bioestatística",
    "subtema": "Estudos Epidemiológicos",
    "temaSlug": "mp-epidemio",
    "subtemaSlug": "mp-epidemio-estudos-epidemiologicos",
    "tags": [
      "estudo-de-coorte",
      "causalidade",
      "temporalidade",
      "estudos-epidemiologicos"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Para estabelecer associação causal entre uso de reposição hormonal e baixa incidência de eventos cardíacos em mulheres menopausadas, considerando o critério de temporalidade, o melhor estudo é:",
    "gabaritoOficial": "D",
    "comentarioGeral": "O critério de temporalidade de Bradford Hill exige que a causa (exposição) preceda cronologicamente o efeito (desfecho). Entre os desenhos observacionais listados, o estudo de coorte é o mais adequado para atender a esse critério porque seleciona mulheres inicialmente livres do desfecho, estratificadas quanto ao uso ou não de terapia de reposição hormonal, e as acompanha ao longo do tempo para medir a incidência de eventos cardíacos.",
    "perolaClinica": "Entre os estudos observacionais, o estudo de coorte é o melhor para respeitar o critério de temporalidade de Bradford Hill e medir incidência.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Hill AB — The Environment and Disease: Association or Causation? (Proc R Soc Med, 1965)",
      "Fletcher RH, Fletcher SW — Epidemiologia Clínica"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 7,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "prevalência.",
        "explanation": "Incorreta: Estudos de prevalência (transversais) medem exposição e doença no mesmo instante, sendo incapazes de assegurar qual precedeu a outra (causalidade reversa).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "série de casos.",
        "explanation": "Incorreta: Série de casos é estudo meramente descritivo, sem grupo controle, não permitindo inferência causal.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "casos e controles.",
        "explanation": "Incorreta: Estudos de caso-controle partem do desfecho já ocorrido para investigar exposições pregressas, sendo mais vulneráveis a viés de memória e sem garantia prospectiva de temporalidade como a coorte.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "coorte.",
        "explanation": "Correta: A coorte parte da exposição (uso de reposição hormonal) em indivíduos sem o desfecho e acompanha longitudinalmente a incidência de eventos cardíacos, assegurando o critério de temporalidade.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "ecológico transversal.",
        "explanation": "Incorreta: O estudo ecológico transversal analisa dados agregados em um único ponto temporal, sofrendo tanto de falta de temporalidade quanto de falácia ecológica.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Critério de temporalidade de Bradford Hill e escolha do desenho de estudo observacional.",
      "raciocinioChave": "Relacionar 'critério de temporalidade' e 'baixa incidência' diretamente ao desenho longitudinal prospectivo que mede incidência a partir da exposição: estudo de coorte.",
      "armadilhaBanca": "Confundir caso-controle (que olha para o passado a partir da doença) com o melhor desenho observacional para assegurar temporalidade e medir incidência."
    },
    "mapaDistratores": {
      "A": "Estudo transversal avalia exposição e desfecho simultaneamente, sem sequência temporal.",
      "B": "Série de casos não possui grupo comparador e não testa hipóteses causais.",
      "C": "Caso-controle parte do desfecho (doença) e não mede incidência diretamente.",
      "E": "Ecológico transversal sofre de falácia ecológica e não acompanha indivíduos no tempo."
    }
  },
  {
    "id": "q-uepa-2021-019",
    "code": "Q-UEPA21-0019",
    "numeroOriginal": 19,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Epidemiologia e Bioestatística",
    "subtema": "Indicadores de Saúde e Transição Epidemiológica",
    "temaSlug": "mp-epidemio",
    "subtemaSlug": "mp-epidemio-indicadores-de-saude-e-transicao-epidemiologica",
    "tags": [
      "indicadores-de-saude",
      "medidas-de-frequencia",
      "incidencia-e-prevalencia",
      "epidemiologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A epidemiologia é fundamental para definir estratégias de prevenção e controle em saúde coletiva. Para isso utiliza métodos quantitativos para estudar a ocorrência de doenças nas populações humanas. Nesse sentido, é correto afirmar que:",
    "gabaritoOficial": "B",
    "comentarioGeral": "Os indicadores epidemiológicos de saúde expressam-se matematicamente por meio de taxas, coeficientes, razões e proporções que buscam aferir o nível de saúde (higidez) de uma população. Como bem descreve a epidemiologia clássica (Rouquayrol), utiliza-se paradoxalmente a mensuração da ausência de saúde — morbidade e mortalidade — para estimar indiretamente o estado sanitário de agregados humanos.",
    "perolaClinica": "Indicadores de saúde avaliam indiretamente a higidez populacional por meio de taxas e coeficientes que medem, paradoxalmente, a doença e o óbito (ausência de saúde).",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Rouquayrol MZ, Gurgel M — Epidemiologia & Saúde",
      "OPAS/RIPSA — Indicadores Básicos para a Saúde no Brasil: Conceitos e Aplicações"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 7,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "prevalência indica o número de casos novos ocorridos em um certo período de tempo em uma população específica, enquanto incidência refere-se ao número de casos (novos e velhos) encontrados em uma população definida em um determinado ponto no tempo.",
        "explanation": "Incorreta: A alternativa inverte exatamente os conceitos — incidência mede casos novos em um período, enquanto prevalência mede o total de casos existentes (novos e antigos) em determinado momento.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "os indicadores de saúde são expressos em taxas, coeficientes e proporções e tem sido usados com o objetivo de avaliar sob o ponto de vista sanitário, a higidez de agregados humanos. Paradoxalmente, para isso utiliza-se a expressão da ausência de saúde.",
        "explanation": "Correta: Os indicadores de saúde expressam-se por taxas, coeficientes e proporções que avaliam a higidez coletiva através da mensuração negativa de doença e morte.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "prevalência é o número de casos antigos divididos pelo total de casos novos de tal doença dividido pelo total de pessoas expostas ao risco (população da área no mesmo período).",
        "explanation": "Incorreta: A prevalência resulta do número total de casos existentes (novos + antigos) dividido pela população total exposta no período/momento, e não de 'casos antigos divididos pelo total de casos novos'.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "determinantes de saúde referem-se a aspectos de hábitos pessoais e comportamentais do indivíduo, que estão associados ao aumento da probabilidade de ocorrência de alguma doença.",
        "explanation": "Incorreta: Determinantes de saúde não se restringem a hábitos comportamentais individuais; abrangem condições sociais, econômicas, ambientais, biológicas e de acesso a serviços.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "letalidade é um indicador global de saúde, útil para investigar padrão de higidez de uma população.",
        "explanation": "Incorreta: A letalidade mede a gravidade de uma doença específica (óbitos pela doença / casos da doença), não sendo indicador global de higidez populacional.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Conceito e natureza dos indicadores de saúde, prevalência, incidência e letalidade.",
      "raciocinioChave": "Identificar a inversão de incidência/prevalência (A), a fórmula absurda de prevalência (C), o reducionismo comportamental de determinantes (D) e o escopo específico da letalidade (E) para validar a formulação clássica de Rouquayrol (B).",
      "armadilhaBanca": "O termo 'higidez' e a aparente contradição em 'expressão da ausência de saúde' fazem candidatos hesitarem na alternativa B, apesar de ser definição clássica de livro-texto."
    },
    "mapaDistratores": {
      "A": "Troca as definições de incidência (casos novos) e prevalência (casos existentes).",
      "C": "Apresenta fórmula matematicamente incorreta para o cálculo da prevalência.",
      "D": "Reduz determinantes de saúde apenas ao estilo de vida individual.",
      "E": "Confunde letalidade (gravidade de agravo específico) com indicador global de saúde populacional."
    }
  },
  {
    "id": "q-uepa-2021-020",
    "code": "Q-UEPA21-0020",
    "numeroOriginal": 20,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "História, Princípios e Leis Orgânicas do SUS",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-historia-principios-e-leis-organicas-do-sus",
    "tags": [
      "promocao-da-saude",
      "pnps",
      "carta-de-ottawa",
      "politicas-de-saude"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Promoção da saúde é o “[…] processo de capacitação da comunidade para atuar na melhoria de sua qualidade de vida e saúde, incluindo uma maior participação no controle deste processo […] saúde é um conceito positivo, que enfatiza os recursos sociais e pessoais, bem como as capacidades físicas […] a promoção da saúde não é responsabilidade exclusiva do setor saúde, e vai para além de um estilo de vida saudável, na direção de um bem- estar global.” (Conferência Internacional sobre Promoção da Saúde, realizada em Ottawa, no Canadá, 1986). Desde então a promoção à saúde vem se inserindo na visão de saúde a ser adotada nas políticas brasileiras de saúde e desenvolvimento social, incluindo a Portaria de Consolidação nº 2, de 28 de setembro de 2017 e diversas outras. Com relação à promoção à saúde, observe as seguintes afirmativas: I. Ações relativas ao uso de álcool e drogas, violência na adolescência, violência no trânsito e prevenção do suicídio estão incluídas como promoção da saúde, e devem ser abrigadas na discussão de políticas do campo. II. Reconhece as demais políticas e tecnologias existentes visando à equidade e à qualidade de vida, com redução de vulnerabilidades e riscos à saúde decorrentes dos determinantes sociais, econômicos, políticos, culturais e ambientais. III. Há também no contexto da saúde suplementar, como impulsionado pela ANS, políticas que modificam a perspectiva regulatória da saúde suplementar para reorientação do modelo assistencial, no sentido de estimular que as operadoras de planos de assistência à saúde implantem ações de Promoção da Saúde e Prevenção de Riscos e Doenças. IV. A observação dos perfis epidemiológicos e as necessidades dos territórios são partes integrantes da Política Nacional de Promoção da Saúde (PNPS). V. A promoção da saúde deve considerar a autonomia e a singularidade dos sujeitos, das coletividades e dos territórios, pois as formas como eles elegem seus modos de viver, como organizam suas escolhas e como criam possibilidades de satisfazer suas necessidades dependem não apenas da vontade ou da liberdade individual e comunitária, mas estão condicionadas e determinadas pelos contextos social, econômico, político e cultural em que eles vivem. A alternativa que contém todas as afirmativas corretas é:",
    "gabaritoOficial": "D",
    "comentarioGeral": "A Política Nacional de Promoção da Saúde (PNPS, consolidada no Anexo I da Portaria de Consolidação nº 2/2017) incorpora os princípios da Carta de Ottawa ao prever ações sobre álcool/drogas, violências e prevenção do suicídio (I), redução de vulnerabilidades ligadas aos determinantes sociais, econômicos, políticos, culturais e ambientais (II), uso dos perfis epidemiológicos e necessidades territoriais (IV) e respeito à autonomia e singularidade dos sujeitos condicionadas por seus contextos sociais (V). Paralelamente, a ANS fomenta programas de Promoção da Saúde e Prevenção de Riscos e Doenças (Promoprev) na saúde suplementar (III).",
    "perolaClinica": "A PNPS (Portaria de Consolidação nº 2/2017) abrange enfrentamento de violências, álcool/drogas e suicídio, determinantes sociais e autonomia territorial, coexistindo com estímulos da ANS à promoção na saúde suplementar.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Brasil — Ministério da Saúde. Portaria de Consolidação nº 2, de 28 de setembro de 2017 (Anexo I — PNPS)",
      "ANS — Manual Técnico para Promoção da Saúde e Prevenção de Riscos e Doenças na Saúde Suplementar"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 7,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "I, II, IV e V",
        "explanation": "Incorreta: Omite a afirmativa III, pois a ANS possui política regulatória específica (Promoprev) incentivando operadoras de saúde suplementar a desenvolver ações de promoção e prevenção.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "II, III, IV e V",
        "explanation": "Incorreta: Omite a afirmativa I, visto que os temas prioritários da PNPS incluem explicitamente enfrentamento do uso abusivo de álcool e outras drogas, prevenção de violências, trânsito e suicídio.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "II, IV e V",
        "explanation": "Incorreta: Exclui as afirmativas I e III verdadeiras.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "I, II, III, IV e V",
        "explanation": "Correta: Todas as cinco afirmativas (I, II, III, IV e V) estão em consonância com a PNPS (Portaria de Consolidação nº 2/2017) e com as diretrizes regulatórias da ANS.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "I, IV e V",
        "explanation": "Incorreta: Omite as afirmativas II e III igualmente corretas.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Temas prioritários, princípios e abrangência da Política Nacional de Promoção da Saúde (PNPS) e interface com a ANS.",
      "raciocinioChave": "Confirmar que todos os cinco itens refletem dispositivos literais da PNPS (I, II, IV, V) e da regulação da ANS para promoção da saúde na saúde suplementar (III).",
      "armadilhaBanca": "Desconfiar do item III por mencionar a saúde suplementar (ANS) em uma questão sobre políticas brasileiras de promoção da saúde."
    },
    "mapaDistratores": {
      "A": "Desconhece os programas de indução à Promoção da Saúde e Prevenção de Riscos (Promoprev) da ANS.",
      "B": "Exclui temas prioritários centrais da PNPS (álcool/drogas, violências e prevenção ao suicídio).",
      "C": "Omite simultaneamente os eixos temáticos da PNPS (I) e a atuação da ANS (III).",
      "E": "Deixa de incluir o reconhecimento dos determinantes sociais para redução de vulnerabilidades (II) e a saúde suplementar (III)."
    }
  },
  {
    "id": "q-uepa-2021-021",
    "code": "Q-UEPA21-0021",
    "numeroOriginal": 21,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Nefrologia",
    "subtema": "Síndrome Nefrítica e Glomerulonefrites",
    "temaSlug": "cm-nefro",
    "subtemaSlug": "cm-nefro-sindrome-nefritica-e-glomerulonefrites",
    "tags": [
      "sindrome-de-goodpasture",
      "glomerulonefrite-rapidamente-progressiva",
      "sindrome-pulmao-rim",
      "anti-mbg"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um homem de 40 anos de idade, com história de tabagismo, procura o pronto atendimento queixando de falta de ar e hematúria. Ele vem tossindo há 7 dias e apresentou vários episódios de hemoptoicos. A creatinina sérica obtida há 8 meses era de 1.0mg/dl. A creatinina atual é 4.1mg/dl, os níveis de C3 e C4 são normais. Uma biopsia renal imediata revela proliferação extracapilar na maioria dos glomérulos e marcação linear da membrana basal glomerular com antissoro para IgG. O diagnóstico mais provável neste caso é:",
    "gabaritoOficial": "C",
    "comentarioGeral": "O quadro reúne hemorragia alveolar difusa (tosse, hemoptoicos e dispneia em tabagista) e glomerulonefrite rapidamente progressiva (elevação aguda da creatinina de 1,0 para 4,1 mg/dL com hematúria e proliferação extracapilar em crescentes na biópsia), configurando síndrome pulmão-rim. A combinação de níveis normais de complemento (C3 e C4) com padrão de imunofluorescência linear de IgG na membrana basal glomerular é patognomônica da doença antimembrana basal glomerular (Síndrome de Goodpasture).",
    "perolaClinica": "Síndrome pulmão-rim + GNRP crescêntica + complemento normal + depósito LINEAR de IgG na membrana basal glomerular = Síndrome de Goodpasture.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "KDIGO Clinical Practice Guideline for Glomerular Diseases (2021)",
      "Harrison's Principles of Internal Medicine (21st ed.)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 8,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Síndrome de Alport",
        "explanation": "Incorreta: A síndrome de Alport é nefropatia hereditária (colágeno tipo IV) associada a surdez neurossensorial e alterações oculares, sem hemorragia alveolar aguda nem depósito linear de IgG.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Crioglobulinemia essencial",
        "explanation": "Incorreta: A crioglobulinemia cursa tipicamente com consumo acentuado de complemento (C4 muito baixo) e depósitos imunes granulares/subendoteliais, não lineares.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Síndrome de Goodpasture",
        "explanation": "Correta: A presença de autoanticorpos anti-MBG causa hemorragia alveolar e GNRP com crescentes e imunofluorescência linear característica para IgG, definindo a Síndrome de Goodpasture.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Granulomatose de Wegener",
        "explanation": "Incorreta: A granulomatose com poliangiite (Wegener) também causa síndrome pulmão-rim com C3/C4 normais, mas sua GNRP é pauci-imune (ausência de depósitos lineares de IgG na imunofluorescência).",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Síndrome de Dobrin",
        "explanation": "Incorreta: A síndrome de Dobrin corresponde à nefrite tubulointersticial associada a uveíte (TINU), sem hemorragia alveolar nem GNRP com depósito linear glomerular.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico diferencial das glomerulonefrites rapidamente progressivas (GNRP) e síndrome pulmão-rim.",
      "raciocinioChave": "Associar hemoptise + GNRP crescêntica + C3/C4 normais + imunofluorescência LINEAR para IgG na MBG à Síndrome de Goodpasture (GNRP tipo I).",
      "armadilhaBanca": "Confundir com Granulomatose de Wegener (GPA), que também cursa com síndrome pulmão-rim e complemento normal, mas é pauci-imune na imunofluorescência (GNRP tipo III)."
    },
    "mapaDistratores": {
      "A": "Nefropatia hereditária do colágeno IV que cursa com surdez e lenticone, sem GNRP com depósito linear de IgG.",
      "B": "Vasculite por imunocomplexos que consome complemento (especialmente C4) e exibe padrão granular.",
      "D": "Vasculite ANCA-associada pauci-imune, sem marcação linear de IgG na membrana basal glomerular.",
      "E": "Entidade caracterizada por nefrite tubulointersticial e uveíte (síndrome TINU), sem comprometimento pulmonar alveolar."
    }
  },
  {
    "id": "q-uepa-2021-022",
    "code": "Q-UEPA21-0022",
    "numeroOriginal": 22,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Gastroenterologia e Hepatologia",
    "subtema": "Complicações da Cirrose",
    "temaSlug": "cm-gastro",
    "subtemaSlug": "cm-gastro-complicacoes-da-cirrose",
    "tags": [
      "peritonite-bacteriana-secundaria",
      "cirrose-hepatica",
      "criterios-de-runyon",
      "ascite"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Uma mulher de 52 anos de idade é admitida no hospital queixando-se de dor abdominal aguda e febre alta nos últimos 3 dias. Tem antecedente de cirrose por hepatite C. Nega cefaleia e sintomas respiratórios. No exame físico está febril (38ºC), pulso com 110 batimentos/minuto, pressão arterial de 100/60 mmHg, frequência respiratória de 16 respirações/minuto e saturação de oxigênio de 98% em ar ambiente. Os pulmões estão limpos. O abdome está difusamente doloroso, ruídos hidroaéreos reduzidos e ligeira descompressão brusca positiva. Os exames laboratoriais revelam: leucócitos de 12.300/mm3, com 89% de neutrófilos, hematócrito de 31% e contagem de plaquetas de 58.000/mm3. A paracentese revela 700 neutrófilos, proteína total 1.1g/dL, glicose de 30mg/dl desidrogenase láctica (LDH) mais elevada que a LDH sérica. A coloração de Gram mostra bacilos Gram negativos, cocos Gram positivos em cadeias e bacilos Gram positivos e formas de leveduras. Todas as seguintes condutas estão indicadas, EXCETO:",
    "gabaritoOficial": "E",
    "comentarioGeral": "Apesar da ascite em paciente cirrótica com >= 250 neutrófilos/mm³ (700/mm³), os achados do líquido ascítico preenchem os critérios de Runyon para Peritonite Bacteriana Secundária (proteína total > 1,0 g/dL [1,1 g/dL], glicose < 50 mg/dL [30 mg/dL] e LDH do líquido > LDH sérica), agravados por Gram polimicrobiano com leveduras e irritação peritoneal. Portanto, impõem-se reposição volêmica, antibioticoterapia empírica de amplo espectro (incluindo anaeróbios), parecer cirúrgico e imagem (radiografia/TC) para buscar perfuração visceral, não havendo indicação de terlipressina.",
    "perolaClinica": "Na ascite neutrofílica do cirrótico, preencher >= 2 critérios de Runyon (PT > 1 g/dL, glicose < 50 mg/dL, LDH > sérica) ou ter Gram polimicrobiano indica Peritonite Bacteriana Secundária e exige avaliação cirúrgica.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "EASL Clinical Practice Guidelines for the management of patients with decompensated cirrhosis (2018)",
      "AASLD Practice Guidance: Diagnosis, Evaluation, and Management of Ascites, SBP and HRS (2021)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 8,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "Reposição volêmica com soluções cristaloides.",
        "explanation": "Incorreta: A paciente apresenta taquicardia (110 bpm), febre e PA limítrofe (100/60 mmHg) por infecção intra-abdominal grave, indicando expansão volêmica inicial com cristaloides.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "Antibioticoterapia empírica de amplo espectro.",
        "explanation": "Incorreta: A antibioticoterapia empírica imediata de amplo espectro (cobrindo Gram-negativos, cocos Gram-positivos e anaeróbios) é mandatória na peritonite bacteriana secundária.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "Parecer cirúrgico.",
        "explanation": "Incorreta: Diante de critérios de Runyon positivos, flora polimicrobiana e descompressão brusca positiva, o parecer cirúrgico precoce é obrigatório para controle de foco (perfuração/abscesso).",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "Radiografia do tórax.",
        "explanation": "Incorreta: A radiografia de tórax (em ortostase) auxilia na pesquisa imediata de pneumoperitônio decorrente de perfuração de víscera oca.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "Terlipressina.",
        "explanation": "Correta (exceção solicitada no enunciado): A terlipressina é indicada para hemorragia digestiva varicosa aguda ou síndrome hepatorrenal tipo 1 (associada à albumina), não fazendo parte do manejo inicial da peritonite bacteriana secundária.",
        "communityPct": 36.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diferenciação entre Peritonite Bacteriana Espontânea (PBE) e Peritonite Bacteriana Secundária (critérios de Runyon) no cirrótico.",
      "raciocinioChave": "Reconhecer os 3 critérios de Runyon positivos (PT > 1 g/dL, glicose < 50 mg/dL, LDH > sérica) + Gram polimicrobiano com leveduras -> peritonite secundária -> requer volume, ATB amplo, RX para pneumoperitônio e cirurgia; descartar terlipressina.",
      "armadilhaBanca": "Tratar automaticamente como PBE simples e achar que 'parecer cirúrgico' ou 'radiografia de tórax' seriam desnecessários, ou confundir com síndrome hepatorrenal pelo uso da terlipressina."
    },
    "mapaDistratores": {
      "A": "A reposição volêmica com cristaloides está indicada diante da resposta inflamatória sistêmica e hipotensão relativa.",
      "B": "Antibioticoterapia empírica de amplo espectro é pilar imediato na sepse de foco abdominal.",
      "C": "O parecer cirúrgico é indispensável na suspeita de peritonite bacteriana secundária por perfuração visceral.",
      "D": "A radiografia de tórax integra a propedêutica inicial para detectar ar livre subdiafragmático (pneumoperitônio)."
    }
  },
  {
    "id": "q-uepa-2021-023",
    "code": "Q-UEPA21-0023",
    "numeroOriginal": 23,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Nefrologia",
    "subtema": "Injúria Renal Aguda",
    "temaSlug": "cm-nefro",
    "subtemaSlug": "cm-nefro-injuria-renal-aguda",
    "tags": [
      "ateroembolismo-por-colesterol",
      "injuria-renal-aguda",
      "eosinofiluria",
      "cateterismo-cardiaco"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um homem de 65 anos de idade com história de dislipidemia mista e hipertensão arterial foi submetido recentemente a cateterismo cardíaco devido quadro de angina instável. Na avaliação de lesão renal aguda, o achado no exame de urina mais sugestivo de êmbolos de colesterol como causa da insuficiência renal, deste paciente, é:",
    "gabaritoOficial": "A",
    "comentarioGeral": "A ateroembolia por cristais de colesterol (doença renal ateroembólica) ocorre tipicamente após procedimentos vasculares invasivos — como cateterismo cardíaco — em pacientes idosos com aterosclerose difusa, dislipidemia e hipertensão. O deslocamento de placas ateromatosas provoca microembolização de artérias renais arqueadas e interlobulares com reação inflamatória eosinofílica, manifestando-se no exame de urina caracteristicamente por eosinofilúria (além de eosinofilia sérica e hipocomplementemia).",
    "perolaClinica": "LRA subaguda após cateterismo cardíaco + livedo reticular/dedos azuis + eosinofilia e eosinofilúria = ateroembolismo por cristais de colesterol.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "KDIGO Clinical Practice Guideline for Acute Kidney Injury",
      "Brenner & Rector's The Kidney (11th ed.)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 8,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Eosinofilúria.",
        "explanation": "Correta: A eosinofilúria (detectada na coloração de Hansel ou Wright da urina) é o achado urinário clássico associado à reação inflamatória da nefropatia por êmbolos de colesterol pós-cateterismo.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "Dimorfismo eritrocitário.",
        "explanation": "Incorreta: O dimorfismo eritrocitário indica hematúria de origem glomerular (glomerulonefrites), não sendo o marcador clássico da ateroembolia renal.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Cilindros granulosos.",
        "explanation": "Incorreta: Cilindros granulosos pigmentados ('lamacentos') são característicos de necrose tubular aguda (NTA), como na nefropatia isquêmica ou induzida por contraste.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Cristais de oxalato de cálcio.",
        "explanation": "Incorreta: Cristais de oxalato de cálcio associam-se a nefrolitíase, hiperoxalúria ou intoxicação por etilenoglicol, e não a êmbolos de colesterol.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Cilindros leucocitários.",
        "explanation": "Incorreta: Cilindros leucocitários sugerem pielonefrite aguda ou nefrite intersticial aguda infecciosa/alérgica.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico laboratorial urinário da doença renal ateroembólica por cristais de colesterol pós-cateterismo.",
      "raciocinioChave": "Homem 65 anos, aterosclerótico (HAS + dislipidemia), submetido a cateterismo cardíaco com LRA por êmbolos de colesterol -> achado urinário clássico é eosinofilúria.",
      "armadilhaBanca": "Assinalar cilindros granulosos (NTA por contraste) por associar automaticamente cateterismo a nefrotoxicidade por contraste iodado, ignorando que o enunciado especificou 'êmbolos de colesterol'."
    },
    "mapaDistratores": {
      "B": "Aponta sinal de hematúria glomerular típico de glomerulopatias.",
      "C": "Caracteriza necrose tubular aguda (como a nefropatia por contraste), mas não o ateroembolismo.",
      "D": "Relaciona-se a litíase urinária e intoxicação por etilenoglicol, não a placas ateroscleróticas.",
      "E": "Indica inflamação parenquimatosa/infecciosa (pielonefrite ou nefrite intersticial), não sendo o marcador específico pedido."
    }
  },
  {
    "id": "q-uepa-2021-024",
    "code": "Q-UEPA21-0024",
    "numeroOriginal": 24,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Cardiologia",
    "subtema": "Insuficiência Cardíaca",
    "temaSlug": "cm-cardio",
    "subtemaSlug": "cm-cardio-insuficiencia-cardiaca",
    "tags": [
      "bendopneia",
      "insuficiencia-cardiaca",
      "semiologia-cardiologica",
      "dispneia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O significado clínico de bendopneia é:",
    "gabaritoOficial": "E",
    "comentarioGeral": "Bendopneia (do inglês 'bend' = inclinar-se) é um sintoma descrito na insuficiência cardíaca avançada ou descompensada que consiste no surgimento ou agravamento de dispneia em até cerca de 30 segundos ao fletir o tronco para a frente (como ao calçar ou amarrar sapatos). Fisiopatologicamente, a flexão anterior do tronco aumenta agudamente a pressão intra-abdominal e as pressões de enchimento ventriculares (pressão capilar pulmonar e de átrio direito), exacerbando a congestão.",
    "perolaClinica": "Bendopneia é a dispneia ao inclinar o tronco para frente (ex.: amarrar sapatos), marcador clínico de pressões de enchimento elevadas na insuficiência cardíaca descompensada.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Thibodeau JT et al. — Characterization of a novel symptom of advanced heart failure: bendopnea (JACC Heart Fail, 2014)",
      "SBC — Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 8,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "dispneia que piora com a posição deitada associada a obesidade grave e traqueomalacia.",
        "explanation": "Incorreta: Dispneia que piora em decúbito dorsal define ortopneia (associada a congestão pulmonar, e não especificamente a traqueomalacia).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "a sensação de dispneia, que surge ou piora em uma posição lateral, e desaparece ou melhora com o decúbito lateral oposto associada com derrame pleural ou obstrução brônquica unilateral.",
        "explanation": "Incorreta: Dispneia desencadeada por um decúbito lateral específico que melhora no decúbito oposto define trepopneia.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "o nome dado à sensação de dispneia, que surge ou se agrava com a adoção da posição ortostática, particularmente em pé, classicamente associada a síndrome hepatopulmonar.",
        "explanation": "Incorreta: Dispneia que piora na posição ortostática e melhora ao deitar — clássica da síndrome hepatopulmonar — denomina-se platipneia.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "um termo, geralmente, usado para designar o aumento da amplitude dos movimentos respiratórios. Pode estar presente em diferentes situações tais como acidose metabólica.",
        "explanation": "Incorreta: Aumento da amplitude dos movimentos respiratórios (como na acidose metabólica) define hiperpneia ou respiração de Kussmaul.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "a piora da dispneia ao inclinar-se para frente, é descrita em pacientes com insuficiência cardíaca descompensada.",
        "explanation": "Correta: A bendopneia é exatamente a dispneia desencadeada ao inclinar o tronco para a frente, associada à insuficiência cardíaca descompensada com pressões de enchimento elevadas.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Semiologia das dispneias posicionais na Insuficiência Cardíaca: bendopneia vs. ortopneia, trepopneia e platipneia.",
      "raciocinioChave": "Associar o prefixo 'bend-' (inclinar/dobrar o corpo para frente) à piora da dispneia por elevação aguda das pressões de enchimento na IC descompensada.",
      "armadilhaBanca": "Confundir as definições de trepopneia (decúbito lateral) e platipneia (posição ortostática) listadas nos distratores B e C."
    },
    "mapaDistratores": {
      "A": "Descreve ortopneia (piora ao deitar-se em decúbito dorsal).",
      "B": "Define trepopneia (dispneia associada ao decúbito lateral).",
      "C": "Define platipneia (dispneia em ortostatismo típica da síndrome hepatopulmonar).",
      "D": "Descreve hiperpneia / respiração de Kussmaul vista na acidose metabólica."
    }
  },
  {
    "id": "q-uepa-2021-025",
    "code": "Q-UEPA21-0025",
    "numeroOriginal": 25,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Endocrinologia e Metabologia",
    "subtema": "Distúrbios do Cálcio e Paratireoide",
    "temaSlug": "cm-endocrino",
    "subtemaSlug": "cm-endocrino-disturbios-do-calcio-e-paratireoide",
    "tags": [
      "hipercalcemia",
      "pthrp",
      "metabolismo-mineral",
      "endocrinologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em um empresário da construção civil, de 56 anos de idade foi detectada hipercalcemia de 12md/dL (VR: 8.6 – 10.3). Outros exames realizados posteriormente mostraram hipofosfatemia, PTH diminuído, níveis baixos de 1,25(OH)2 vitamina D3 e AMP cíclico urinário aumentado. O diagnóstico mais provável é:",
    "gabaritoOficial": "E",
    "comentarioGeral": "O perfil laboratorial mostra hipercalcemia (12 mg/dL) com PTH endógeno suprimido (afastando causas PTH-dependentes como hiperplasia/adenoma das paratireoides), associada a hipofosfatemia, 1,25(OH)2 vitamina D3 baixa e AMP cíclico urinário elevado. Esse conjunto é clássico da hipercalcemia humoral da malignidade mediada por PTHrP (peptídeo relacionado ao PTH): o PTHrP ativa o receptor PTH1R renal promovendo fosfatúria (hipofosfatemia) e aumento do AMPc urinário, enquanto o feedback da hipercalcemia suprime o PTH e a 1,25(OH)2D3 costuma permanecer baixa.",
    "perolaClinica": "Hipercalcemia + PTH suprimido + hipofosfatemia + AMPc urinário elevado + calcitriol baixo = hipercalcemia humoral da malignidade por PTHrP.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Harrison's Principles of Internal Medicine (21st ed.) — Disorders of Calcium and Bone",
      "SBEM — Diretrizes Brasileiras de Metabolismo Ósseo e Mineral"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 8,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Sarcoidose.",
        "explanation": "Incorreta: Na sarcoidose, macrófagos granulomatosos produzem 1-alfa-hidroxilase, gerando níveis ELEVADOS de 1,25(OH)2D3, além de tendência à hiperfosfatemia e AMPc urinário baixo.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Intoxicação por vitamina D.",
        "explanation": "Incorreta: A intoxicação por vitamina D suprime o PTH, reduz o AMPc urinário e cursa tipicamente com hiperfosfatemia (e não hipofosfatemia) e 25(OH)D elevada.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Síndrome poliglandular autoimune Tipo 1.",
        "explanation": "Incorreta: A síndrome poliglandular autoimune tipo 1 cursa caracteristicamente com hipoparatireoidismo e hipocalcemia, e não hipercalcemia.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Hiperplasia das paratireoides.",
        "explanation": "Incorreta: A hiperplasia das paratireoides (hiperparatireoidismo primário) apresenta PTH elevado ou inapropriadamente normal e calcitriol elevado, não PTH diminuído.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Tumor produtor de PTHrP.",
        "explanation": "Correta: O tumor produtor de PTHrP mimetiza o PTH no túbulo renal (elevando AMPc urinário e causando hipofosfatemia por fosfatúria), porém com PTH sérico suprimido e 1,25(OH)2D3 tipicamente reduzida.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico diferencial bioquímico das hipercalcemias (PTH, fósforo, calcitriol e AMPc urinário).",
      "raciocinioChave": "PTH baixo exclui hiperparatireoidismo primário (D); 1,25(OH)2D3 baixa exclui sarcoidose (A); hipofosfatemia + AMPc urinário alto apontam ação PTH-símile mediada por PTHrP (E).",
      "armadilhaBanca": "Associar hipofosfatemia + AMPc urinário alto automaticamente a hiperparatireoidismo primário sem notar que o PTH sérico está diminuído e o calcitriol está baixo."
    },
    "mapaDistratores": {
      "A": "Doença granulomatosa eleva 1,25(OH)2D3 por ativação extrarrenal da 1-alfa-hidroxilase e reduz AMPc urinário.",
      "B": "Intoxicação por vitamina D causa hiperfosfatemia e suprime tanto o PTH quanto o AMPc urinário.",
      "C": "SPA tipo 1 manifesta-se com hipoparatireoidismo (hipocalcemia), insuficiência adrenal e candidíase mucocutânea.",
      "D": "Hiperparatireoidismo por hiperplasia cursa com PTH elevado/não suprimido e elevação de 1,25(OH)2D3."
    }
  },
  {
    "id": "q-uepa-2021-026",
    "code": "Q-UEPA21-0026",
    "numeroOriginal": 26,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Perioperatório, Cicatrização e Anestesiologia",
    "subtema": "Complicações Pós-Operatórias e Infecção de Sítio Cirúrgico",
    "temaSlug": "cg-periop",
    "subtemaSlug": "cg-periop-complicacoes-pos-operatorias-e-infeccao-de-sitio-cirurgico",
    "tags": [
      "infeccao-pos-operatoria",
      "pneumonia-nosocomial",
      "vrsa",
      "linezolida"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Uma mulher de 59 anos está internada em pós- operatório de histerectomia devido adenocarcinoma de colo uterino. No quarto dia de pós-operatório surge febre de 38.7ºC acompanhada de calafrios e taquicardia. A radiografia do tórax mostrou infiltrado na base do pulmão esquerdo, de modo que se inicia o tratamento com Cefepime em dose plena. Após dois dias, duas hemoculturas demonstram o crescimento de estafilococos coagulase positiva resistente a glicopeptídeos. Entre as alternativas abaixo o antibiótico mais apropriado para o tratamento é:",
    "gabaritoOficial": "C",
    "comentarioGeral": "No quarto dia pós-operatório, a paciente evoluiu com pneumonia associada à assistência e bacteremia por Staphylococcus aureus resistente a glicopeptídeos (VRSA). A linezolida (oxazolidinona) é o fármaco de escolha por manter excelente atividade contra cepas VRSA e alcançar elevada concentração no parênquima pulmonar e no fluido de revestimento epitelial alveolar, ao contrário da daptomicina, que é inativada pelo surfactante pulmonar.",
    "perolaClinica": "A daptomicina é inativada pelo surfactante pulmonar e NÃO deve ser usada em pneumonias; para MRSA ou VRSA pulmonar, a linezolida é a droga de escolha.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "IDSA Guidelines — Management of Hospital-Acquired and Ventilator-Associated Pneumonia",
      "Sabiston Textbook of Surgery"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 8,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Oxacilina.",
        "explanation": "Incorreta: A oxacilina é ativa apenas contra Staphylococcus aureus sensível à meticilina (MSSA), não tendo ação contra cepas resistentes a glicopeptídeos.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Daptomicina.",
        "explanation": "Incorreta: Embora tenha boa ação contra cocos Gram-positivos resistentes em bacteremia e endocardite de câmaras direitas, a daptomicina é inativada pelo surfactante pulmonar e falha no tratamento de pneumonias.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Linezolida.",
        "explanation": "Correta: A linezolida é uma oxazolidinona ativa contra Staphylococcus aureus resistente a glicopeptídeos (VRSA) com excelente penetração no tecido pulmonar.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "Colistina.",
        "explanation": "Incorreta: A colistina (polimixina E) possui espectro voltado exclusivamente a bacilos Gram-negativos multirresistentes, sem atividade contra estafilococos.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Teicoplanina.",
        "explanation": "Incorreta: A teicoplanina é um glicopeptídeo da mesma classe da vancomicina, de modo que cepas resistentes a glicopeptídeos também apresentam resistência a ela.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Escolha antimicrobiana na pneumonia e bacteremia pós-operatória por Staphylococcus aureus resistente a glicopeptídeos (VRSA).",
      "raciocinioChave": "O quadro combina pneumonia pós-operatória (infiltrado em base esquerda no 4º DPO) com hemoculturas positivas para estafilococo coagulase-positivo resistente a glicopeptídeos. Entre as opções com cobertura anti-estafilocócica contra VRSA, a linezolida destaca-se por preservar atividade plena no pulmão.",
      "armadilhaBanca": "Assinalar daptomicina apenas por sua ação contra cepas resistentes à vancomicina, esquecendo que ela é inativada pelo surfactante pulmonar e contraindicada em pneumonias."
    },
    "mapaDistratores": {
      "A": "Oxacilina cobre apenas MSSA e perde eficácia diante de resistência à meticilina ou aos glicopeptídeos.",
      "B": "Daptomicina sofre inativação pelo surfactante pulmonar, sendo inadequada quando há foco pneumônico.",
      "D": "Colistina atua sobre Gram-negativos multirresistentes e não possui cobertura contra cocos Gram-positivos.",
      "E": "Teicoplanina pertence à classe dos glicopeptídeos, exatamente a classe à qual a cepa se mostrou resistente."
    }
  },
  {
    "id": "q-uepa-2021-027",
    "code": "Q-UEPA21-0027",
    "numeroOriginal": 27,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Nefrologia",
    "subtema": "Distúrbios Ácido-Básicos",
    "temaSlug": "cm-nefro",
    "subtemaSlug": "cm-nefro-disturbios-acido-basicos",
    "tags": [
      "acidose-metabolica",
      "hiato-anionico",
      "gap-osmolar",
      "etilenoglicol"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um homem de 51 anos foi internado em hospital após ser encontrado em estado de coma. No exame no departamento de emergência, o escore de Glasgow era 8, pressão arterial= 110/70mmHg, frequência cardíaca= 88 bpm e saturação de oxigênio 97% em ambiente. As pupilas rapidamente reativas à luz. Os pulmões, os sons cardíacos estavam normais, e o abdome era indolor. Os dados laboratoriais foram os seguintes: sódio- 141mEq/l; potássio- 4.2mEq/l; cloreto- 96mEq/L; glicose-108 mg/dL, ureia- 12mg/dL; creatinina–1.1mg/dL; gasometria arterial (pH- 7.23, HCO3- 10 mEq/l, pCO2- 23 mmHg, pO2- 85mmHg) e osmolalidade- 394 mOsm/kg de H2O. O exame do sedimento urinário de uma amostra de urina colhida aproximadamente 12 h após a internação revelou cristais de oxalato de cálcio. O distúrbio acidobásico presente nesse paciente é:",
    "gabaritoOficial": "D",
    "comentarioGeral": "A gasometria evidencia acidemia metabólica grave (pH 7,23; HCO3- 10 mEq/L). O ânion gap é elevado: 141 - (96 + 10) = 35 mEq/L (VR 8–12). Pela fórmula de Winter, a pCO2 esperada é 1,5 × 10 + 8 = 23 ± 2 mmHg, exatamente igual à pCO2 medida (23 mmHg), confirmando compensação respiratória adequada sem distúrbio misto. A osmolaridade calculada (2 × 141 + 108/18 + 12/6 = 290 mOsm/kg) comparada à medida (394 mOsm/kg) revela gap osmolar de 104 mOsm/kg, que, somado aos cristais de oxalato de cálcio na urina, fecha o diagnóstico de intoxicação por etilenoglicol.",
    "perolaClinica": "Acidose metabólica com ânion gap elevado + gap osmolar aumentado + cristais de oxalato de cálcio na urina é a assinatura clássica da intoxicação por etilenoglicol.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Harrison's Principles of Internal Medicine — Acid-Base Disorders",
      "UpToDate — Methanol and ethylene glycol poisoning"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 9,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "acidose metabólica com hiato aniônico normal.",
        "explanation": "Incorreta: O hiato aniônico calculado é de 35 mEq/L (141 - 96 - 10), muito acima do limite superior da normalidade (12 mEq/L).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "distúrbio acidobásico misto consistindo em acidose metabólica com hiato aniônico normal e alcalose respiratória primária.",
        "explanation": "Incorreta: O hiato aniônico está aumentado e a pCO2 de 23 mmHg corresponde à compensação esperada pela fórmula de Winter, não havendo alcalose respiratória primária.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "distúrbio acidobásico misto consistindo em acidose metabólica com hiato aniônico aumentado e alcalose respiratória primária.",
        "explanation": "Incorreta: Embora o hiato aniônico esteja elevado, a pCO2 de 23 mmHg coincide exatamente com a resposta compensatória esperada (1,5 × HCO3- + 8 = 23 mmHg), descartando alcalose respiratória primária associada.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "acidose metabólica com hiato aniônico aumentado com gap osmolar.",
        "explanation": "Correta: Trata-se de acidose metabólica com hiato aniônico aumentado (35 mEq/L), compensação respiratória adequada e gap osmolar elevado (394 - 290 = 104 mOsm/kg), típico da intoxicação por etilenoglicol.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "acidose tubular renal do tipo IV com gap osmolar.",
        "explanation": "Incorreta: A acidose tubular renal tipo IV cursa com hipercalemia e acidose metabólica hiperclorêmica de hiato aniônico normal, incompatível com o quadro.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Interpretação sistemática da acidose metabólica com cálculo de ânion gap, fórmula de Winter e gap osmolar.",
      "raciocinioChave": "Calcula-se o ânion gap (35 mEq/L, aumentado), verifica-se a compensação respiratória pela fórmula de Winter (pCO2 esperada = 23 mmHg = medida) e calcula-se o gap osmolar (~104 mOsm/kg), correlacionando com os cristais de oxalato de cálcio da intoxicação por etilenoglicol.",
      "armadilhaBanca": "Interpretar a pCO2 baixa (23 mmHg) como alcalose respiratória primária concomitante sem aplicar a fórmula de Winter, ou deixar de calcular a osmolaridade sérica estimada."
    },
    "mapaDistratores": {
      "A": "O ânion gap é francamente elevado (35 mEq/L), afastando acidose hiperclorêmica.",
      "B": "Erra tanto ao classificar o hiato aniônico como normal quanto ao atribuir alcalose respiratória primária à compensação fisiológica.",
      "C": "A pCO2 de 23 mmHg está dentro da faixa exata da fórmula de Winter (21–25 mmHg), não configurando distúrbio misto.",
      "E": "ATR tipo IV gera acidose de ânion gap normal com hipercalemia, sem relação com gap osmolar ou oxalato de cálcio."
    }
  },
  {
    "id": "q-uepa-2021-028",
    "code": "Q-UEPA21-0028",
    "numeroOriginal": 28,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Endocrinologia e Metabologia",
    "subtema": "Diabetes Mellitus - Diagnóstico e Tratamento",
    "temaSlug": "cm-endocrino",
    "subtemaSlug": "cm-endocrino-diabetes-mellitus-diagnostico-e-tratamento",
    "tags": [
      "diabetes-mellitus-tipo-2",
      "antidiabeticos-orais",
      "metformina",
      "pioglitazona"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Entre os antidiabéticos orais abaixo relacionados os que não aumentam a secreção de insulina são:",
    "gabaritoOficial": "C",
    "comentarioGeral": "A metformina (biguanida) reduz a produção hepática de glicose e melhora a sensibilidade à insulina, enquanto a pioglitazona (tiazolidinediona) ativa receptores PPAR-gama aumentando a captação periférica de glicose em tecido adiposo e músculo. Nenhuma das duas classes atua estimulando a secreção pancreática de insulina pelas células beta, diferentemente de sulfonilureias, glinidas, inibidores de DPP-4 e agonistas de GLP-1.",
    "perolaClinica": "Sensibilizadores de insulina (metformina e pioglitazona) e inibidores de SGLT2 reduzem a glicemia sem estimular a secreção pancreática de insulina, acarretando baixo risco de hipoglicemia isolada.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Diretriz da Sociedade Brasileira de Diabetes (SBD)",
      "ADA Standards of Care in Diabetes"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 9,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Glicazida - Repaglinida",
        "explanation": "Incorreta: Tanto a glicazida (sulfonilureia) quanto a repaglinida (glinida) são secretagogos diretos de insulina que atuam fechando canais de potássio ATP-dependentes na célula beta.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Linagliptina - Lixisenatida",
        "explanation": "Incorreta: A linagliptina (inibidor de DPP-4) e a lixisenatida (agonista de GLP-1) potencializam o efeito incretínico, estimulando a secreção de insulina dependente de glicose.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Metformina - Pioglitazona",
        "explanation": "Correta: Metformina (biguanida) e pioglitazona (glitazona) atuam reduzindo a neoglicogênese hepática e a resistência periférica à insulina, sem aumentar sua secreção.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Sitagliptina - Semaglutida",
        "explanation": "Incorreta: A sitagliptina (inibidor de DPP-4) e a semaglutida (agonista de GLP-1) aumentam a secreção de insulina mediada por incretinas.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Liraglutida - Glibenclamida",
        "explanation": "Incorreta: A liraglutida (agonista de GLP-1) e a glibenclamida (sulfonilureia) estimulam a liberação pancreática de insulina.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Mecanismo de ação dos antidiabéticos: sensibilizadores versus secretagogos de insulina.",
      "raciocinioChave": "Identificar o par composto exclusivamente por fármacos que reduzem a resistência insulínica e a produção hepática de glicose (biguanida + tiazolidinediona), excluindo pares que contêm sulfonilureias, glinidas, inibidores da DPP-4 ou análogos de GLP-1.",
      "armadilhaBanca": "Confundir o efeito incretínico glicose-dependente (inibidores de DPP-4 e agonistas de GLP-1) com ausência de estímulo à secreção insulínica."
    },
    "mapaDistratores": {
      "A": "Glicazida e repaglinida são secretagogos clássicos de insulina, independentes dos níveis glicêmicos.",
      "B": "Linagliptina e lixisenatida aumentam a secreção de insulina por meio da via das incretinas.",
      "D": "Sitagliptina e semaglutida estimulam a secreção pós-prandial de insulina via GLP-1.",
      "E": "Liraglutida (incretinomimético) e glibenclamida (sulfonilureia) elevam a secreção insulínica."
    }
  },
  {
    "id": "q-uepa-2021-029",
    "code": "Q-UEPA21-0029",
    "numeroOriginal": 29,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Reumatologia",
    "subtema": "Esclerose Sistêmica e Miopatias Inflamatórias",
    "temaSlug": "cm-reumato",
    "subtemaSlug": "cm-reumato-esclerose-sistemica-e-miopatias-inflamatorias",
    "tags": [
      "fenomeno-de-raynaud",
      "amlodipina",
      "vasoespasmo",
      "esclerose-sistemica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O fenômeno Raynaud é uma resposta vascular exagerada à temperatura fria ou ao estresse emocional. O fenômeno se manifesta clinicamente por alterações de cor acentuadamente demarcadas da pele dos dígitos. Todas as seguintes drogas podem precipitar ou exacerbar o fenômeno de Raynaud, EXCETO:",
    "gabaritoOficial": "A",
    "comentarioGeral": "O fenômeno de Raynaud decorre de vasoespasmo episódico das artérias digitais desencadeado por frio ou estresse emocional. Os bloqueadores dos canais de cálcio di-hidropiridínicos (como nifedipino e amlodipina) promovem vasodilatação arterial periférica e constituem o tratamento farmacológico de primeira linha para reduzir a frequência e a gravidade das crises, não sendo agentes desencadeantes. Em contraste, alcaloides do ergot, quimioterápicos (bleomicina, cisplatina) e interferon podem precipitar ou agravar o quadro.",
    "perolaClinica": "Bloqueadores dos canais de cálcio di-hidropiridínicos (nifedipino, amlodipina) tratam o fenômeno de Raynaud; ergotamina, bleomicina, cisplatina, interferon e betabloqueadores podem precipitá-lo.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Harrison's Principles of Internal Medicine — Raynaud's Phenomenon",
      "Sociedade Brasileira de Reumatologia — Esclerose Sistêmica"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 9,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Amlodipina",
        "explanation": "Correta (exceção solicitada no enunciado): A amlodipina é um bloqueador dos canais de cálcio di-hidropiridínico com efeito vasodilatador arterial, sendo usada como terapia de primeira linha para o fenômeno de Raynaud, e não como agente precipitante.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "Ergotamina",
        "explanation": "Incorreta: A ergotamina é um potente vasoconstritor arterial capaz de precipitar vasoespasmo digital grave e isquemia periférica.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Cisplatina",
        "explanation": "Incorreta: A cisplatina associa-se a disfunção endotelial e indução ou agravamento do fenômeno de Raynaud após quimioterapia.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Bleomicina",
        "explanation": "Incorreta: A bleomicina é classicamente implicada no fenômeno de Raynaud induzido por quimioterápicos (especialmente em esquemas como BEP).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Interferon",
        "explanation": "Incorreta: O interferon alfa pode desencadear vasoespasmo e fenômeno de Raynaud secundário durante o tratamento.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Fármacos precipitantes versus tratamento vasodilatador no fenômeno de Raynaud.",
      "raciocinioChave": "Em questão de exceção, reconhecer que a amlodipina é vasodilatadora e trata o fenômeno de Raynaud, enquanto ergotamina, cisplatina, bleomicina e interferon são agentes classicamente associados ao seu desencadeamento.",
      "armadilhaBanca": "Desconhecer a associação de quimioterápicos (cisplatina e bleomicina) e interferon com Raynaud secundário, hesitando diante da lista de drogas oncológicas."
    },
    "mapaDistratores": {
      "B": "A ergotamina promove vasoconstrição direta e é causa clássica de Raynaud medicamentoso.",
      "C": "A cisplatina lesa o endotélio vascular e pode precipitar fenômeno de Raynaud persistente.",
      "D": "A bleomicina é um dos quimioterápicos mais frequentemente associados ao Raynaud secundário.",
      "E": "O interferon está descrito entre os imunomoduladores capazes de exacerbar o vasoespasmo digital."
    }
  },
  {
    "id": "q-uepa-2021-030",
    "code": "Q-UEPA21-0030",
    "numeroOriginal": 30,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Pneumologia",
    "subtema": "Insuficiência Respiratória e Ventilação Mecânica",
    "temaSlug": "cm-pneumo",
    "subtemaSlug": "cm-pneumo-insuficiencia-respiratoria-e-ventilacao-mecanica",
    "tags": [
      "apneia-obstrutiva-do-sono",
      "polissonografia",
      "cpap",
      "indice-apneia-hipopneia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um empresário de 62 anos, procurou um médico especialista em distúrbios do Sono pois sua esposa reclamava dos seus roncos e engasgos noturnos. Ao exame físico tem IMC- 38, aumento das circunferências cervical e abdominal e Mallampati classe IV. Foi solicitada Polissonografia de noite inteira que evidenciou Índice de Apneia e Hipopneia de 23 com dessaturações e hipoxemia durante o exame. Sendo assim, a gravidade da apneia obstrutiva do sono e o melhor tratamento proposto são:",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na apneia obstrutiva do sono (AOS) em adultos, a gravidade é estratificada pelo Índice de Apneia e Hipopneia (IAH): leve (5 a < 15 eventos/h), moderada (15 a < 30 eventos/h) e grave (>= 30 eventos/h). Com IAH de 23 eventos/h e dessaturações noturnas, o quadro é classificado como moderado, tendo o CPAP (pressão positiva contínua em vias aéreas) como tratamento padrão-ouro de primeira linha.",
    "perolaClinica": "IAH 5–14: AOS leve; IAH 15–29: AOS moderada; IAH ≥ 30: AOS grave. A partir da forma moderada (ou leve sintomática), o CPAP é a terapia de primeira linha.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "American Academy of Sleep Medicine (AASM) — Clinical Practice Guideline for PAP Treatment of OSA",
      "Sociedade Brasileira de Pneumologia e Tisiologia (SBPT)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 9,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Leve / Uso de aparelho intraoral.",
        "explanation": "Incorreta: Um IAH de 23 eventos/hora caracteriza AOS moderada (15–29), e não leve (5–14).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Moderada / Cirurgia Ortognática.",
        "explanation": "Incorreta: Embora a gravidade seja moderada, a cirurgia ortognática não é o tratamento inicial de escolha; reserva-se a casos selecionados refratários ao CPAP ou com deformidade craniofacial específica.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Moderada / CPAP (Continuous Positive Airway Pressure).",
        "explanation": "Correta: O IAH de 23 classifica a AOS como moderada (faixa de 15 a 29,9), sendo o CPAP a conduta terapêutica padrão de primeira escolha.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Grave / BPAP (Bilevel Positive Airway Pressure).",
        "explanation": "Incorreta: A AOS grave exige IAH ≥ 30 eventos/h, e o BPAP não é a modalidade inicial padrão na AOS não complicada.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Grave / Uso de aparelho intraoral.",
        "explanation": "Incorreta: Erra tanto na classificação (IAH 23 é moderada, não grave) quanto na escolha do aparelho intraoral como melhor opção para doença avançada.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação polissonográfica da gravidade da apneia obstrutiva do sono e indicação de CPAP.",
      "raciocinioChave": "Identificar que IAH = 23 situa-se entre 15 e 29,9 eventos/hora (AOS moderada) e associar ao tratamento de escolha com pressão positiva contínua (CPAP).",
      "armadilhaBanca": "Confundir o limiar de AOS grave (≥ 30/h) ou optar por aparelho intraoral em paciente com AOS moderada, obesidade importante (IMC 38) e hipoxemia."
    },
    "mapaDistratores": {
      "A": "AOS leve compreende IAH entre 5 e 14,9 eventos/h, abaixo do valor observado.",
      "B": "Cirurgia ortognática (avanço maxilomandibular) é opção de exceção, não tratamento inicial padrão.",
      "D": "IAH de 23 não atinge o critério de gravidade (≥ 30) e CPAP precede BPAP na AOS habitual.",
      "E": "Subestima a gravidade ou erra o ponto de corte do IAH e propõe dispositivo intraoral em vez de CPAP."
    }
  },
  {
    "id": "q-uepa-2021-031",
    "code": "Q-UEPA21-0031",
    "numeroOriginal": 31,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Endocrinologia e Metabologia",
    "subtema": "Nódulos e Câncer de Tireoide",
    "temaSlug": "cm-endocrino",
    "subtemaSlug": "cm-endocrino-nodulos-e-cancer-de-tireoide",
    "tags": [
      "nodulo-tireoidiano",
      "tsh-suprimido",
      "cintilografia-de-tireoide",
      "adenoma-toxico"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente do sexo feminino, 22 anos, notou recentemente tumoração na região cervical anterior. Nega queixas. Foi realizado US de tireóide que mostrou nódulo 2,5 cm, sólido, hipoecóico em LD. TSH =0,2 (VR 0,4 a 4,0 mUI/L) T4 livre = 1,8 (VR 0,7 a 1,8 ng/dL). A conduta mais apropriada a ser realizada, neste caso, é:",
    "gabaritoOficial": "B",
    "comentarioGeral": "Na investigação de nódulo tireoidiano, o primeiro exame laboratorial é o TSH. Diante de TSH suprimido ou subnormal (0,2 mUI/L, abaixo da referência de 0,4), as diretrizes da ATA recomendam realizar cintilografia de tireoide antes de indicar PAAF, para avaliar se o nódulo é hipercaptante ('quente'/autônomo). Nódulos autônomos hiperfuncionantes possuem risco mínimo de malignidade e dispensam biópsia por PAAF.",
    "perolaClinica": "Nódulo tireoidiano com TSH suprimido? Peça cintilografia de tireoide ANTES da PAAF — nódulo 'quente' raramente é maligno.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "American Thyroid Association (ATA) — Management Guidelines for Adult Patients with Thyroid Nodules",
      "Sociedade Brasileira de Endocrinologia e Metabologia (SBEM)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 9,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "PAAF de tireóide guiada por USG.",
        "explanation": "Incorreta: Embora o nódulo tenha 2,5 cm e seja hipoecoico, a presença de TSH suprimido (0,2 mUI/L) impõe avaliar autonomia funcional pela cintilografia antes de realizar PAAF.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Cintilografia de tireóide.",
        "explanation": "Correta: TSH abaixo do valor de referência diante de nódulo tireoidiano indica cintilografia de tireoide para diferenciar nódulo hiperfuncionante (que dispensa PAAF) de nódulo hipocaptante/frio.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "Iniciar terapia com metimazol e reavaliar TSH e T4 livre em 30 dias.",
        "explanation": "Incorreta: Não há diagnóstico estabelecido de hipertireoidismo franco sintomático ou doença de Graves que justifique iniciar metimazol empiricamente sem definir a etiologia.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Solicitar TRAB, anti- TPO e anti- tireoglobulina.",
        "explanation": "Incorreta: Autoanticorpos tireoidianos auxiliam na suspeita de doença autoimune difusa, mas não substituem a cintilografia na estratificação funcional do nódulo com TSH baixo.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Solcitar dosagens de tireoglobulina e calcitonina.",
        "explanation": "Incorreta: Tireoglobulina sérica não serve para diagnóstico inicial de malignidade em nódulos tireoidianos, e calcitonina é reservada para suspeita de carcinoma medular.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Fluxograma de investigação de nódulo tireoidiano com TSH subnormal/suprimido.",
      "raciocinioChave": "TSH de 0,2 mUI/L abaixo do limite inferior (0,4) aponta possível nódulo autônomo; segundo o fluxograma clássico, o passo subsequente é a cintilografia com iodo ou tecnécio para confirmar hipercaptação focal e evitar PAAF desnecessária.",
      "armadilhaBanca": "Indicar PAAF imediatamente apenas pelo tamanho (2,5 cm) e aspecto hipoecoico do nódulo, ignorando o TSH suprimido."
    },
    "mapaDistratores": {
      "A": "A PAAF direta é indicada quando o TSH está normal ou elevado; com TSH suprimido, precede-se pela cintilografia.",
      "C": "Tratar com antitireoidiano sem definir se há nódulo autônomo, tireoidite ou Graves é conduta prematura.",
      "D": "A dosagem de TRAb/anti-TPO não define se o nódulo específico é hipercaptante ou frio.",
      "E": "Tireoglobulina e calcitonina não constituem o próximo passo após TSH subnormal na avaliação nodular inicial."
    }
  },
  {
    "id": "q-uepa-2021-032",
    "code": "Q-UEPA21-0032",
    "numeroOriginal": 32,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Cardiologia",
    "subtema": "Endocardite Infecciosa",
    "temaSlug": "cm-cardio",
    "subtemaSlug": "cm-cardio-endocardite-infecciosa",
    "tags": [
      "endocardite-infecciosa",
      "valva-tricuspide",
      "staphylococcus-aureus",
      "drogas-injetaveis"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em relação à endocardite infecciosa, assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "Em usuários de drogas endovenosas, a endocardite infecciosa acomete preferencialmente as câmaras cardíacas direitas, sendo a valva tricúspide a mais afetada (cerca de 70% dos casos), com predomínio etiológico de Staphylococcus aureus, frequentemente cursando com embolias sépticas pulmonares. Já os nódulos de Osler e as manchas de Roth são fenômenos imunológicos classificados como critérios menores de Duke.",
    "perolaClinica": "Endocardite em usuário de drogas endovenosas = valva tricúspide + Staphylococcus aureus + risco de embolia séptica pulmonar.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "ESC Guidelines for the Management of Infective Endocarditis",
      "Diretriz Brasileira de Valvopatias — SBC"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 9,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Os nódulos de Osler e as manchas de Roth são critérios maiores para o diagnóstico.",
        "explanation": "Incorreta: Nódulos de Osler e manchas de Roth são fenômenos imunológicos que pontuam como critérios MENORES de Duke (critérios maiores são hemoculturas típicas positivas e evidência ecocardiográfica de envolvimento endocárdico).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Nos usuários de drogas injetáveis, a válvula triscúpide é a mais acometida e o S. aureus é o agente etiológico mais comum.",
        "explanation": "Correta: Usuários de drogas injetáveis têm maior risco de endocardite de coração direito, acometendo principalmente a valva tricúspide e tendo o S. aureus como agente mais frequente.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "O tratamento da endorcadite infecciosa subaguda de valva nativa é feito com Vancomicina e Oxacilina por 4 semanas.",
        "explanation": "Incorreta: Na endocardite subaguda de valva nativa (em geral por estreptococos do grupo viridans ou enterococos), utiliza-se penicilina cristalina/ampicilina ou ceftriaxona (com ou sem gentamicina), e não vancomicina + oxacilina.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "O ecocardiograma transesofágico, de fácil realização e acesso deve ser realizado em todos os pacientes.",
        "explanation": "Incorreta: O ecocardiograma transtorácico (ETT) é o exame inicial padrão; o transesofágico (ETE) é reservado a casos com alta suspeita e ETT negativo/inconclusivo, próteses valvares ou suspeita de complicações.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Na maioria dos pacientes com endocardite fúngica com grandes vegetações não há necessidade de tratamento cirúrgico.",
        "explanation": "Incorreta: A endocardite fúngica apresenta vegetações volumosas, baixa resposta isolada a antifúngicos e alta mortalidade, constituindo indicação clássica de tratamento cirúrgico precoce.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Epidemiologia, critérios de Duke, diagnóstico ecocardiográfico e manejo da endocardite infecciosa.",
      "raciocinioChave": "Reconhecer a associação clássica entre uso de drogas injetáveis, acometimento da valva tricúspide e infecção por Staphylococcus aureus, diferenciando dos erros conceituais sobre critérios de Duke e indicações de ETE/cirurgia.",
      "armadilhaBanca": "Confundir fenômenos imunológicos/vasculares (critérios menores) com critérios maiores de Duke, ou achar que todo paciente exige ecocardiograma transesofágico."
    },
    "mapaDistratores": {
      "A": "Nódulos de Osler e manchas de Roth são critérios menores, e não maiores, de Duke.",
      "C": "O esquema empírico subagudo não combina vancomicina com oxacilina de forma rotineira.",
      "D": "O ETE não precisa ser realizado indiscriminadamente em todos os pacientes quando o ETT já é diagnóstico e não há suspeita de complicação.",
      "E": "Endocardite fúngica com grandes vegetações é indicação formal de abordagem cirúrgica."
    }
  },
  {
    "id": "q-uepa-2021-033",
    "code": "Q-UEPA21-0033",
    "numeroOriginal": 33,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Reumatologia",
    "subtema": "Lúpus Eritematoso Sistêmico",
    "temaSlug": "cm-reumato",
    "subtemaSlug": "cm-reumato-lupus-eritematoso-sistemico",
    "tags": [
      "lupus-induzido-por-drogas",
      "anti-histona",
      "autoanticorpos",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "Dentre os marcadores abaixo o que deve estar obrigatoriamente presente no lúpus induzido por drogas.",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca UEPA 2021. Clinicamente, o autoanticorpo classicamente associado ao lúpus induzido por drogas (presente em mais de 95% dos casos, desencadeado por hidralazina, procainamida, isoniazida, entre outros) é o anti-histona (alternativa D), e não o anti-P ribossomal apontado preliminarmente.",
    "perolaClinica": "No lúpus induzido por fármacos, o anticorpo anti-histona é o marcador clássico (>95% dos casos), enquanto anti-dsDNA costuma ser negativo e há menor acometimento renal e do SNC.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Reumatologia (SBR) — Lúpus Eritematoso Sistêmico",
      "Harrison's Principles of Internal Medicine"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 9,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "Anti-P ribossomal",
        "explanation": "Questão anulada pela banca: o anti-P ribossomal associa-se a manifestações neuropsiquiátricas (como psicose lúpica) no LES idiopático, e não ao lúpus induzido por drogas.",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "Anti-RO",
        "explanation": "O anti-Ro/SSA relaciona-se principalmente à síndrome de Sjögren, ao lúpus cutâneo subagudo e ao lúpus neonatal (bloqueio atrioventricular congênito).",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "Anti-ds-DNA",
        "explanation": "O anti-dsDNA é altamente específico do LES idiopático e correlaciona-se com atividade de doença e nefrite lúpica, sendo raramente positivo no lúpus induzido por drogas.",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "Anti-histona",
        "explanation": "O anticorpo anti-histona é o marcador clássico do lúpus induzido por drogas (presente em >95% dos pacientes), justificando a anulação da questão pela divergência do gabarito preliminar.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "Anticoagulante lúpico",
        "explanation": "O anticoagulante lúpico integra os critérios laboratoriais da síndrome antifosfolípide (SAF), não sendo marcador obrigatório do lúpus induzido por drogas.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-uepa-2021-034",
    "code": "Q-UEPA21-0034",
    "numeroOriginal": 34,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Pneumologia",
    "subtema": "Derrame Pleural",
    "temaSlug": "cm-pneumo",
    "subtemaSlug": "cm-pneumo-derrame-pleural",
    "tags": [
      "derrame-pleural",
      "criterios-de-light",
      "exsudato",
      "toracocentese"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente do sexo masculino, 25 anos em investigação de derrame pleural. Das alternativas abaixo a que diagnostica que esse paciente apresenta um exsudato, é:",
    "gabaritoOficial": "E",
    "comentarioGeral": "Pelos critérios de Light, um derrame pleural é classificado como exsudato quando preenche ao menos um dos três parâmetros: (1) relação proteína pleural / proteína sérica > 0,5; (2) relação DHL pleural / DHL sérica > 0,6; ou (3) DHL pleural superior a dois terços do limite superior da normalidade do DHL sérico. As demais alternativas invertem numerador e denominador ou os sinais de desigualdade.",
    "perolaClinica": "Critérios de Light para exsudato (basta 1): Proteína pleural/sérica > 0,5; DHL pleural/sérica > 0,6; ou DHL pleural > 2/3 do limite superior do soro.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Light RW et al. — Pleural Effusions: The Diagnostic Separation of Transudates and Exudates",
      "Diretrizes da Sociedade Brasileira de Pneumologia e Tisiologia (SBPT)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 10,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "relação entre proteína sérica e do líquido pleural acima de 0,5.",
        "explanation": "Incorreta: A razão correta coloca a proteína do líquido pleural no numerador e a sérica no denominador (pleural/sérica > 0,5), e não o inverso.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "relação entre DHL do soro e do líquido pleural acima de 0,6.",
        "explanation": "Incorreta: Inverte os termos da razão de Light; o correto é DHL do líquido pleural dividido pelo DHL sérico > 0,6.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "relação entre DHL do líquido pleural e do soro menor que 0,6.",
        "explanation": "Incorreta: Para exsudato, a relação entre DHL do líquido pleural e DHL sérico deve ser MAIOR que 0,6, e não menor.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "DHL do soro acima de dois terços do limite superior do líquido pleural.",
        "explanation": "Incorreta: O terceiro critério avalia se o DHL do LÍQUIDO PLEURAL (e não do soro) ultrapassa dois terços do limite superior da normalidade do soro.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "relação entre proteína do líquido pleural e sérica maior que 0,5.",
        "explanation": "Correta: A razão proteína do líquido pleural / proteína sérica maior que 0,5 define exsudato pelos critérios de Light.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Aplicação exata dos critérios de Light para diferenciação entre transudato e exsudato pleural.",
      "raciocinioChave": "Verificar cuidadosamente qual parâmetro está no numerador (líquido pleural) e qual está no denominador (soro), bem como o sentido da desigualdade (> 0,5 para proteína e > 0,6 para DHL).",
      "armadilhaBanca": "Trocar a ordem da razão (sérica/pleural em vez de pleural/sérica) em uma leitura apressada das alternativas."
    },
    "mapaDistratores": {
      "A": "Inverte numerador e denominador da razão proteica (sérica/pleural em vez de pleural/sérica).",
      "B": "Inverte numerador e denominador da razão de DHL (soro/pleural em vez de pleural/soro).",
      "C": "Usa o sinal '< 0,6' em vez de '> 0,6', descrevendo um critério compatível com transudato.",
      "D": "Inverte a referência do terceiro critério, atribuindo ao soro o valor que deve ser medido no líquido pleural."
    }
  },
  {
    "id": "q-uepa-2021-035",
    "code": "Q-UEPA21-0035",
    "numeroOriginal": 35,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Endocrinologia e Metabologia",
    "subtema": "Diabetes Mellitus - Diagnóstico e Tratamento",
    "temaSlug": "cm-endocrino",
    "subtemaSlug": "cm-endocrino-diabetes-mellitus-diagnostico-e-tratamento",
    "tags": [
      "diabetes-mellitus",
      "criterios-diagnosticos",
      "totg",
      "glicemia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Assinale a alternativa que contém um critério diagnóstico adequado para diabetes.",
    "gabaritoOficial": "D",
    "comentarioGeral": "Segundo os critérios da ADA e da Sociedade Brasileira de Diabetes, o diagnóstico de diabetes mellitus é estabelecido por: glicemia de jejum ≥ 126 mg/dL, hemoglobina glicada (HbA1c) ≥ 6,5%, glicemia após 2 horas no TOTG (75 g de glicose) ≥ 200 mg/dL, ou glicemia aleatória ≥ 200 mg/dL na presença de sintomas clássicos de hiperglicemia (poliúria, polidipsia, perda ponderal inexplicada).",
    "perolaClinica": "Os pontos de corte diagnósticos do diabetes mellitus são: Jejum ≥ 126 mg/dL, TOTG 2h ≥ 200 mg/dL, HbA1c ≥ 6,5% ou glicemia ao acaso ≥ 200 mg/dL com sintomas.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Diretriz Oficial da Sociedade Brasileira de Diabetes (SBD)",
      "ADA Standards of Care in Diabetes"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 10,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Glicemia de jejum maior ou igual 125 mg/dL.",
        "explanation": "Incorreta: A glicemia de jejum diagnóstica de diabetes é maior ou igual a 126 mg/dL; valores entre 100 e 125 mg/dL correspondem a glicemia de jejum alterada (pré-diabetes).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Hemoglobina glicada maior ou igual a 6,4%.",
        "explanation": "Incorreta: O ponto de corte diagnóstico da hemoglobina glicada é maior ou igual a 6,5%; 6,4% situa-se na faixa de pré-diabetes (5,7% a 6,4%).",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Glicemia ao acaso acima de 180 mg/dL com sintomas típicos.",
        "explanation": "Incorreta: A glicemia ao acaso com sintomas típicos de hiperglicemia deve ser maior ou igual a 200 mg/dL (e não apenas > 180 mg/dL).",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Valor do TOTG no tempo de 120 minutos maior ou igual a 200 mg/dL.",
        "explanation": "Correta: Glicemia maior ou igual a 200 mg/dL aos 120 minutos após sobrecarga oral de 75 g de glicose (TOTG) é critério diagnóstico padrão para diabetes mellitus.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "Valor do TOTG no tempo de 120 minutos maior que 180 mg/dL.",
        "explanation": "Incorreta: O limiar no TOTG de 2 horas para diagnóstico de diabetes é ≥ 200 mg/dL (valores entre 140 e 199 mg/dL definem tolerância à glicose diminuída).",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Pontos de corte laboratoriais para o diagnóstico de diabetes mellitus.",
      "raciocinioChave": "Checar cada valor limítrofe: 125 mg/dL (jejum) e 6,4% (HbA1c) pertencem ao pré-diabetes; 180 mg/dL é insuficiente; apenas TOTG 120 min ≥ 200 mg/dL atende exatamente ao critério diagnóstico.",
      "armadilhaBanca": "Confundir os limites superiores do pré-diabetes (125 mg/dL no jejum e 6,4% na HbA1c) com os valores diagnósticos de diabetes (≥ 126 mg/dL e ≥ 6,5%)."
    },
    "mapaDistratores": {
      "A": "125 mg/dL é o teto da faixa de glicemia de jejum alterada, faltando 1 mg/dL para atingir ≥ 126 mg/dL.",
      "B": "6,4% é o limite superior de pré-diabetes, abaixo do ponto de corte diagnóstico de ≥ 6,5%.",
      "C": "Glicemia casual diagnóstica exige valor ≥ 200 mg/dL associado a sintomas clássicos, não 180 mg/dL.",
      "E": "O critério do TOTG em 2h requer ≥ 200 mg/dL, e não > 180 mg/dL."
    }
  },
  {
    "id": "q-uepa-2021-036",
    "code": "Q-UEPA21-0036",
    "numeroOriginal": 36,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Pneumologia Pediátrica",
    "subtema": "Asma na Infância e Fibrose Cística",
    "temaSlug": "ped-pneumo-ped",
    "subtemaSlug": "ped-pneumo-ped-asma-na-infancia-e-fibrose-cistica",
    "tags": [
      "asma-na-adolescencia",
      "gina",
      "ics-formoterol",
      "etapa-1"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente do sexo masculino, 17 anos, procurou atendimento médico devido dispneia com sibilância, recebendo diagnóstico presuntivo de asma brônquica, conseguindo-se reversão da crise na urgência. O paciente recebeu alta deste atendimento com solicitação de exames diagnósticos, porém sem prescrição inicial de medicações; ele procura por atendimento ambulatorial após os resultados, que confirmam critérios para o diagnóstico de asma. No momento ele refere crises ocasionais, associadas principalmente à atividade física, aproximadamente 3 vezes por semana que em geral remitem de forma espontânea com repouso. Com base no quadro exposto, assinale a alternativa que descreve a abordagem preferencial para este paciente.",
    "gabaritoOficial": "D",
    "comentarioGeral": "Em adolescente de 17 anos com diagnóstico confirmado de asma e sintomas pouco frequentes (esparsos, desencadeados por esforço físico e sem despertar noturno), a abordagem pela diretriz GINA (Via 1 / Track 1) na Etapa 1 contraindica o uso isolado de SABA de resgate e preconiza como terapia preferencial a associação de corticoide inalatório (CI) em dose baixa + formoterol sob demanda. Essa estratégia reduz significativamente o risco de exacerbações graves ao garantir ação anti-inflamatória já no alívio sintomático.",
    "perolaClinica": "Pela GINA (≥ 12 anos), na Etapa 1 da asma, a conduta preferencial (Via 1) é CI em dose baixa + formoterol por demanda, abandonando o SABA isolado.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Global Initiative for Asthma (GINA) — Global Strategy for Asthma Management and Prevention",
      "Sociedade Brasileira de Pneumologia e Tisiologia (SBPT) — Recomendações para o Manejo da Asma"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 10,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Iniciar medidas de etapa I devido baixa frequência de sintomas, orientando uso de corticoide intranasal diário e salbutamol por demanda.",
        "explanation": "Incorreta: Corticoide intranasal trata rinite alérgica (não asma brônquica), e a GINA não recomenda SABA isolado de resgate como via preferencial sem CI concomitante.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Iniciar medidas de etapa II devido risco de exacerbações graves de forma súbita devido idade, orientando o uso de corticoide inalatório diário e salbutamol por demanda.",
        "explanation": "Incorreta: Embora o corticoide inalatório diário associado a SABA de resgate seja opção alternativa na Etapa 2, a via preferencial atual na Etapa 1 para quadros pouco frequentes é CI-formoterol por demanda.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Iniciar medidas de etapa II para prevenir perda de função pulmonar por remodelamento, com introdução de montelucaste diário e formoterol + corticoide inalatório por demanda.",
        "explanation": "Incorreta: O montelucaste diário não é terapia inicial preferencial na Etapa 2 da GINA, apresentando eficácia inferior ao corticoide inalatório.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Iniciar medidas de etapa I devido baixa frequência de sintomas, orientando uso de formoterol + corticoide inalatório por demanda.",
        "explanation": "Correta: Em paciente de 17 anos com sintomas pouco frequentes na Etapa 1, a recomendação preferencial da GINA é o uso de formoterol associado a corticoide inalatório em dose baixa sob demanda.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "Iniciar medidas de etapa II devido risco de exacerbações graves de forma súbita devido idade, orientando o uso de corticoide intranasal diário e formoterol por demanda.",
        "explanation": "Incorreta: Corticoide intranasal atua nas vias aéreas superiores (rinite), não controlando a inflamação brônquica da asma.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Tratamento inicial preferencial da asma em adolescente conforme a atualização da GINA (Etapa 1 / Via 1).",
      "raciocinioChave": "Trata-se de paciente menor de 18 anos (17 anos) com diagnóstico confirmado de asma e baixa carga sintomática, enquadrando-se na Etapa 1 da GINA, cuja escolha preferencial é CI + formoterol por demanda (eliminando o uso de corticoide intranasal ou SABA isolado).",
      "armadilhaBanca": "Escolher salbutamol isolado sob demanda (conduta antiga da GINA pré-2019) ou confundir corticoide intranasal com corticoide inalatório."
    },
    "mapaDistratores": {
      "A": "Associa erroneamente corticoide intranasal (para rinite) com SABA isolado sob demanda.",
      "B": "Mantém o esquema clássico da Via 2 (CI diário + SABA) atribuindo-o a risco súbito por idade na Etapa 2.",
      "C": "Propõe antagonista de leucotrieno (montelucaste) como terapia diária de manutenção preferencial.",
      "E": "Substitui o corticoide inalatório por corticoide intranasal, sem efeito sobre a via aérea inferior."
    }
  },
  {
    "id": "q-uepa-2021-037",
    "code": "Q-UEPA21-0037",
    "numeroOriginal": 37,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Cardiologia",
    "subtema": "Síndrome Coronariana Aguda sem Supra de ST",
    "temaSlug": "cm-cardio",
    "subtemaSlug": "cm-cardio-sindrome-coronariana-aguda-sem-supra-de-st",
    "tags": [
      "sindrome-coronariana-aguda",
      "infarto-de-vd",
      "pre-carga",
      "contraindicacao-nitrato"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente do sexo masculino, 65 anos, hipertenso e diabético, dá entrada na sala de emergência referindo dor precordial de forte intensidade há aproximadamente 3 horas, sem irradiação, associado a náuseas e vômitos; ao exame encontra-se gemente, orientado, diaforético, jugulares túrgidas, SpO2 de 96%, PA 109x71 mmHg e afebril. O ECG de 12 derivações mostra discreto infradesnivelamento nas derivações DIII, AVF, AVR e V1. Assinale dentre as alternativas abaixo a que descreve a abordagem correta para o caso.",
    "gabaritoOficial": "A",
    "comentarioGeral": "O paciente apresenta síndrome coronariana aguda com dor anginosa intensa há 3 horas, pressão arterial limítrofe (109×71 mmHg), pulmões limpos (SpO2 96%) e turgência jugular, além de alterações isquêmicas em território inferior (DIII e aVF). A associação de turgência jugular, ausculta pulmonar limpa e PA limítrofe alerta para possível comprometimento isquêmico de ventrículo direito (pré-carga dependente). Nessa situação, nitratos e morfina devem ser evitados pelo risco de hipotensão refratária; indica-se dupla antiagregação (AAS + clopidogrel), anticoagulação plena, estatina precoce e expansão cautelosa com salina isotônica.",
    "perolaClinica": "SCA inferior com turgência jugular e pulmões limpos sugere envolvimento de ventrículo direito: evite nitratos e morfina e otimize a pré-carga com cristaloide isotônico.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Diretriz Brasileira da Sociedade Brasileira de Cardiologia sobre Síndromes Coronarianas Agudas",
      "AHA/ACC Guidelines for Non-ST-Elevation Acute Coronary Syndromes"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 10,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "Iniciar dupla antiagregação plaquetária (AAS + clopidogrel), hidratação com salina isotônica, heparinização plena e início precoce de estatinas.",
        "explanation": "Correta: Institui terapia antitrombótica completa (AAS + clopidogrel + anticoagulação plena), estatina precoce e hidratação com salina isotônica para sustentar a pré-carga diante da suspeita de comprometimento de VD, evitando venodilatadores.",
        "communityPct": 36.8
      },
      {
        "letter": "B",
        "text": "Iniciar dupla antiagregação plaquetária (AAS + clopidogrel), morfina e nitrato sublingual.",
        "explanation": "Incorreta: Nitrato sublingual e morfina reduzem a pré-carga e podem precipitar choque cardiogênico grave em pacientes com isquemia/infarto de ventrículo direito.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "Iniciar dupla antiagregação plaquetária (AAS + clopidogrel), morfina e nitrato sublingual e submeter o paciente à cineangiocoronariografia de urgência, pois em pacientes diabéticos os quadros de infarto possuem risco elevado para complicações.",
        "explanation": "Incorreta: Além de incluir morfina e nitrato (contraindicados neste cenário hemodinâmico), omite a anticoagulação plena obrigatória na SCA.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "Iniciar antiagregação plaquetária somente com AAS na primeira abordagem, devido risco de sangramento durante cineangiocoronariografia após uso de clopidogrel.",
        "explanation": "Incorreta: A dupla antiagregação plaquetária (AAS + inibidor P2Y12) deve ser iniciada prontamente na SCA sem contraindicação, não devendo ser postergada pelo receio de sangramento na cineangiocoronariografia.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "Iniciar dupla antiagregação plaquetária (AAS + clopidogrel) e anticoagulação com enoxaparina, associar morfina e nitrato sublingual.",
        "explanation": "Incorreta: Associa morfina e nitrato sublingual em paciente com turgência jugular e PA limítrofe, com elevado risco de queda acentuada do débito cardíaco.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Manejo da síndrome coronariana aguda com comprometimento ventricular direito (dependência de pré-carga).",
      "raciocinioChave": "Turgência jugular com PA 109×71 mmHg, boa oxigenação (SpO2 96%) e alterações em DIII/aVF sinalizam disfunção de VD dependente de pré-carga, impondo expansão com salina isotônica e exclusão de nitratos/morfina, aliados ao tratamento padrão da SCA (DAPT, anticoagulação e estatina).",
      "armadilhaBanca": "Prescrever automaticamente o mnemônico clássico com nitrato e morfina para toda dor torácica coronariana, ignorando a turgência jugular e a dependência de pré-carga."
    },
    "mapaDistratores": {
      "B": "Prescreve nitrato e morfina sem anticoagulação e sem suporte volêmico, agravando a queda de pré-carga.",
      "C": "Mantém nitrato e morfina deletérios ao VD e falha ao omitir a anticoagulação plena.",
      "D": "Retarda indevidamente a dupla antiagregação plaquetária na fase aguda da SCA.",
      "E": "Apesar de conter DAPT e enoxaparina, inclui nitrato e morfina que devem ser evitados nesse perfil hemodinâmico."
    }
  },
  {
    "id": "q-uepa-2021-038",
    "code": "Q-UEPA21-0038",
    "numeroOriginal": 38,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Gastroenterologia e Hepatologia",
    "subtema": "Doença Inflamatória Intestinal",
    "temaSlug": "cm-gastro",
    "subtemaSlug": "cm-gastro-doenca-inflamatoria-intestinal",
    "tags": [
      "retocolite-ulcerativa",
      "doenca-de-crohn",
      "manifestacoes-extraintestinais",
      "artrite"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A retocolite ulcerativa (RU) é uma doença caracterizada por episódios recorrentes de inflamação dos cólons, limitada à mucosa, que comumente acomete o reto e pode se estender na forma de uma lesão contínua para acometer outras partes do cólon. A RU é classificada como uma doença inflamatória intestinal, juntamente com a Doença de Crohn (DC); embora sejam agrupadas em uma conceituação comum, guardam entre si diferenças clínicas importantes. Sobre as doenças inflamatórias intestinais, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na retocolite ulcerativa (RCU), a inflamação é restrita à mucosa e submucosa superficial, iniciando no reto com extensão contínua e retrógrada pelo cólon, sem acometer o trato digestório alto. Entre as manifestações extraintestinais das doenças inflamatórias intestinais, a mais frequente é a artrite periférica (pauciarticular de grandes articulações, geralmente paralela à atividade inflamatória intestinal).",
    "perolaClinica": "Na RCU, a lesão é contínua da mucosa retal para cima (sem acometer esôfago/estômago), e a manifestação extraintestinal mais comum é a artrite periférica de grandes articulações.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sleisenger and Fordtran's Gastrointestinal and Liver Disease",
      "ECCO Guidelines on Ulcerative Colitis and Crohn's Disease"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 10,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A RU ocorre predominantemente no reto e sigmoide, mas nos casos mais severos pode apresentar lesões mais disseminadas, inclusive em porções mais altas do trato digestório, como estômago e esôfago.",
        "explanation": "Incorreta: A RCU restringe-se ao reto e ao cólon (podendo haver apenas ileíte de refluxo em pancolites), não acometendo esôfago ou estômago — característica exclusiva da doença de Crohn.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Na DC, de forma semelhante à RU as lesões são limitadas à mucosa.",
        "explanation": "Incorreta: Na doença de Crohn, o processo inflamatório é transmural (acomete toda a espessura da parede intestinal), explicando fístulas, estenoses e abscessos, ao contrário da RCU.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "A RU apresenta manifestações extra intestinais, sendo a mais comum delas a artrite de grandes articulações.",
        "explanation": "Correta: A artrite periférica envolvendo grandes articulações é a manifestação extraintestinal mais comum da retocolite ulcerativa.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "Na RU as lesões são mais profundas e com maior destruição da mucosa, com aproximadamente 85% dos pacientes evoluindo para colectomia após 10 anos de doença.",
        "explanation": "Incorreta: Lesões transmurais profundas pertencem à doença de Crohn, e a taxa de colectomia na RCU em 10 anos gira em torno de 10% a 20%, muito abaixo de 85%.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "O diagnóstico de DC deve ser suspeitado em pacientes com diarreia por um período superior a 2 meses, com ou sem presença de sangramento, associado à alterações em colonoscopia.",
        "explanation": "Incorreta: A diarreia crônica suspeita para DII já se define a partir de 4 semanas (e não > 2 meses), além de a colonoscopia isolada não avaliar todo o intestino delgado frequentemente acometido na DC.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diferenças anatomopatológicas e manifestações extraintestinais entre retocolite ulcerativa e doença de Crohn.",
      "raciocinioChave": "Contrastando RCU (mucosa, reto-cólon contínua) com DC (transmural, da boca ao ânus, descontínua), identifica-se corretamente que a artrite de grandes articulações é a manifestação extraintestinal mais prevalente na RCU.",
      "armadilhaBanca": "Superestimar a necessidade de colectomia na RCU (85%) ou confundir o prazo de diarreia crônica (> 4 semanas) com > 2 meses."
    },
    "mapaDistratores": {
      "A": "Atribui à RCU acometimento de trato digestório superior (esôfago e estômago), que ocorre na doença de Crohn.",
      "B": "Afirma erroneamente que a doença de Crohn limita-se à mucosa, ignorando seu caráter transmural.",
      "D": "Troca a profundidade transmural da DC pela RCU e exagera grosseiramente a taxa de colectomia em 10 anos.",
      "E": "Define arbitrariamente diarreia > 2 meses como critério temporal e reduz a suspeita de DC à colonoscopia."
    }
  },
  {
    "id": "q-uepa-2021-039",
    "code": "Q-UEPA21-0039",
    "numeroOriginal": 39,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Hematologia",
    "subtema": "Anemias Carenciais",
    "temaSlug": "cm-hemato",
    "subtemaSlug": "cm-hemato-anemias-carenciais",
    "tags": [
      "anemia",
      "reticulocitose",
      "sangramento-gastrointestinal",
      "endoscopia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente do sexo feminino, 52 anos, procura atendimento médico devido queixas de dispneia e intolerância ao esforço iniciadas nos últimos 10 dias. Ao exame físico inicial observam-se mucosas hipocoradas e hidratadas, com paciente taquicárdica, anictérica, tegumento íntegro e ausência de adenopatias. O laboratório solicitado para investigação de anemia mostra abordagem cinética com reticulocitose, e cinética do ferro preservada, com abordagem morfológica mostrando anisocitose com discreta microcitose. Considerando o quadro exposto, assinale a alternativa correta.",
    "gabaritoOficial": "A",
    "comentarioGeral": "Paciente de 52 anos com sintomas anêmicos recentes (10 dias), anictérica e sem linfonodomegalias apresenta anemia hiperproliferativa (reticulocitose) com cinética do ferro ainda preservada. A ausência de icterícia fala contra hemólise franca, tornando a perda sanguínea aguda/subaguda pelo trato gastrointestinal a principal hipótese antes mesmo da depleção dos estoques de ferro. Em pacientes acima de 50 anos com suspeita de sangramento digestivo oculto, impõe-se investigação endoscópica bidirecional com endoscopia digestiva alta e colonoscopia.",
    "perolaClinica": "Anemia com reticulocitose, sem icterícia e com estoques de ferro ainda preservados em paciente > 50 anos sugere perda sanguínea digestiva recente, indicando EDA e colonoscopia.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Harrison's Principles of Internal Medicine — Approach to the Patient with Anemia",
      "British Society of Gastroenterology Guidelines for Iron Deficiency Anaemia / GI Blood Loss"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 11,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "Para a abordagem diagnóstica subsequente é necessária a realização de endoscopia digestiva alta e colonoscopia.",
        "explanation": "Correta: Diante de anemia hiperproliferativa recente sem sinais de hemólise (anictérica) e com cinética do ferro preservada em mulher de 52 anos, deve-se investigar perda sanguínea gastrointestinal oculta por EDA e colonoscopia.",
        "communityPct": 36.8
      },
      {
        "letter": "B",
        "text": "Os resultados da abordagem cinética indicam necessidade de coleta de mielograma para melhor investigação.",
        "explanation": "Incorreta: A reticulocitose demonstra resposta medular íntegra e funcionante (medula regenerativa), não havendo indicação inicial de mielograma.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "O próximo passo de investigação envolve avaliação detalhada dos hábitos alimentares da paciente, pois a abordagem cinética indica quadro carencial.",
        "explanation": "Incorreta: Anemias carenciais (ferropriva, megaloblástica) cursam classicamente com reticulocitopenia (hipoproliferativas) e alteração da cinética do ferro, ao contrário do perfil apresentado.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "A paciente deve ser encaminhada para avaliação especializada devido elevada suspeição para neoplasias hematológicas.",
        "explanation": "Incorreta: Não há bicitopenia/pancitopenia, blastos, adenopatias ou quadro hipoproliferativo que justifique alta suspeição primária de neoplasia hematológica.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "Em pacientes com essa apresentação clínica a possibilidade de talassemia deve ser investigada.",
        "explanation": "Incorreta: As talassemias cursam com microcitose pronunciada de longa data e história familiar/crônica, não justificando quadro agudo de 10 dias em mulher de 52 anos.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Abordagem cinética e morfológica das anemias e indicação de investigação do trato gastrointestinal.",
      "raciocinioChave": "Reticulocitose indica medula responsiva (hemólise ou sangramento recente); estando anictérica (sem hemólise evidente) e com estoques de ferro ainda preservados nos primeiros 10 dias, o quadro aponta para perda sanguínea digestiva, exigindo EDA e colonoscopia em paciente de 52 anos.",
      "armadilhaBanca": "Associar automaticamente discreta microcitose a anemia ferropriva carencial alimentar ou talassemia, ignorando a reticulocitose e o curto tempo de evolução."
    },
    "mapaDistratores": {
      "B": "O mielograma é reservado a anemias hipoproliferativas ou suspeita de infiltração/displasia medular, não quando há reticulocitose.",
      "C": "Anemias carenciais evoluem com índice reticulocitário baixo e depleção férrica ou vitamínica.",
      "D": "Ausência de adenomegalias, hepatoesplenomegalia ou falência medular afasta neoplasia hematológica como primeira hipótese.",
      "E": "Talassemia menor é condição crônica hereditária e não explica descompensação sintomática aguda de 10 dias."
    }
  },
  {
    "id": "q-uepa-2021-040",
    "code": "Q-UEPA21-0040",
    "numeroOriginal": 40,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Endocrinologia e Metabologia",
    "subtema": "Diabetes Mellitus - Diagnóstico e Tratamento",
    "temaSlug": "cm-endocrino",
    "subtemaSlug": "cm-endocrino-diabetes-mellitus-diagnostico-e-tratamento",
    "tags": [
      "diabetes-mellitus-tipo-2",
      "insuficiencia-cardiaca",
      "dapagliflozina",
      "isglt2"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente do sexo masculino, 64 anos, hipertenso, em tratamento de insuficiência cardíaca devido infarto do miocárdio anterior, realizou exames para controles clínicos que se mostraram diagnósticos para dislipidemia e diabetes mellitus, sendo introduzido ao seu esquema medicamentoso rosuvastatina e metformina. Nos controles clínicos não se observou redução significativa da HbA1c. De acordo com o quadro exposto, assinale a alternativa abaixo que descreve a conduta correta para o caso.",
    "gabaritoOficial": "E",
    "comentarioGeral": "O paciente possui diabetes mellitus tipo 2, doença arterial coronariana prévia (IAM anterior) e insuficiência cardíaca (IC), sem controle adequado apenas com metformina. As diretrizes da SBD, ADA e ESC/SBC recomendam associar um inibidor de SGLT2 (como dapagliflozina ou empagliflozina) mantendo a metformina, pois essa classe reduz consistentemente internações por insuficiência cardíaca, progressão renal e mortalidade cardiovascular.",
    "perolaClinica": "Paciente com DM2 e insuficiência cardíaca (ou doença renal crônica): associe um inibidor de SGLT2 (dapagliflozina ou empagliflozina) à metformina.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Diretriz da Sociedade Brasileira de Diabetes (SBD) — Manejo Farmacológico do DM2",
      "ESC Guidelines on Heart Failure / ADA Standards of Care"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 11,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "A melhor opção é introduzir vildagliptina e aumentar a dose da metformina.",
        "explanation": "Incorreta: Os inibidores de DPP-4 (como a vildagliptina) são neutros ou não reduzem desfechos de insuficiência cardíaca, sendo inferiores aos iSGLT2 nesse cenário.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Dada a idade de diagnóstico do paciente e baixo controle com antidiabéticos orais a melhor opção é a introdução da insulinoterapia, mantendo o uso da metformina.",
        "explanation": "Incorreta: Não há sinais de catabolismo franco ou descompensação hiperglicêmica grave que imponham insulinoterapia antes da otimização com drogas de benefício cardiorrenal comprovado.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Uma vez que não houve resultado clínico apreciável a melhor opção é a suspensão da metformina e introdução de insulinoterapia.",
        "explanation": "Incorreta: Suspender a metformina sem contraindicação formal (como TFG < 30 mL/min ou IC descompensada aguda) priva o paciente de droga de primeira linha bem tolerada.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "A melhor indicação é a introdução de liraglutida, por proporcionar queda mais acelerada da HbA1c.",
        "explanation": "Incorreta: Embora agonistas de GLP-1 tenham benefício aterosclerótico, em pacientes com insuficiência cardíaca estabelecida a prioridade absoluta recai sobre os inibidores de SGLT2.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "A melhor opção é a introdução da dapagliflozina, mantendo a metformina.",
        "explanation": "Correta: A adição de dapagliflozina (iSGLT2) mantendo a metformina melhora o controle glicêmico e reduz hospitalizações por insuficiência cardíaca e mortalidade cardiovascular.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Personalização da segunda droga no diabetes mellitus tipo 2 com insuficiência cardíaca estabelecida.",
      "raciocinioChave": "Identificar a comorbidade definidora de conduta (insuficiência cardíaca pós-IAM) e selecionar o inibidor de SGLT2 (dapagliflozina) em associação à metformina.",
      "armadilhaBanca": "Escolher liraglutida pelo benefício cardiovascular aterosclerótico sem perceber que a insuficiência cardíaca torna o iSGLT2 a classe prioritária."
    },
    "mapaDistratores": {
      "A": "Inibidores da DPP-4 não oferecem proteção cardiovascular nem redução de hospitalização por IC.",
      "B": "A insulinoterapia precoce não traz o benefício cardioprotetor específico dos iSGLT2 na IC.",
      "C": "Suspender a metformina na IC crônica estável é conduta inadequada.",
      "D": "Agonistas de GLP-1 atuam sobretudo em desfechos ateroscleróticos (MACE), enquanto os iSGLT2 lideram na redução de desfechos de insuficiência cardíaca."
    }
  },
  {
    "id": "q-uepa-2021-041",
    "code": "Q-UEPA21-0041",
    "numeroOriginal": 41,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Gastroenterologia e Hepatologia",
    "subtema": "Cirrose Hepática e Hipertensão Portal",
    "temaSlug": "cm-gastro",
    "subtemaSlug": "cm-gastro-cirrose-hepatica-e-hipertensao-portal",
    "tags": [
      "hipertensao-portal",
      "cirrose-hepatica",
      "hemodinamica-hepatica",
      "sinusoides"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A Cirrose hepática pode ser uma evolução clínica de pacientes com doença hepática avançada, inúmeras sequelas podem ser manisfestadas, entre elas a Hipertensão Portal (HP). Com relação a HP é correto afirmar que:",
    "gabaritoOficial": "B",
    "comentarioGeral": "Em condições fisiológicas, a pressão portal é baixa (cerca de 5 a 10 mmHg, equivalente a 10 a 15 cm de solução salina) porque a resistência vascular nos sinusoides hepáticos é mínima, permitindo acomodar grandes variações de fluxo sem elevar a pressão. A hipertensão portal resulta primariamente do aumento da resistência ao fluxo portal (associado posteriormente à hiperemia esplâncnica), e o sistema venoso porta não possui válvulas, o que facilita a inversão de fluxo (fluxo hepatofugal) para colaterais portossistêmicas.",
    "perolaClinica": "A pressão portal normal é baixa (10–15 cm H2O / 5–10 mmHg) devido à baixa resistência sinusoidal, e o sistema porta é avalvular, permitindo fluxo hepatofugal na hipertensão portal.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sabiston Textbook of Surgery — Portal Hypertension",
      "Sleisenger and Fordtran's Gastrointestinal and Liver Disease"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 11,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "a hipertensão portal resulta, mas comumente, da diminuição da resistência do fluxo sanguíneo porta.",
        "explanation": "Incorreta: A hipertensão portal decorre do AUMENTO (e não da diminuição) da resistência ao fluxo sanguíneo portal, frequentemente somado ao aumento do fluxo esplâncnico.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "a pressão normal da veia porta é baixa (10 a 15 cm de solução salina) porque a resistência vascular nos sinusóides hepáticos é mínima.",
        "explanation": "Correta: A resistência vascular mínima nos sinusoides hepáticos mantém a pressão venosa portal normal baixa, em torno de 10 a 15 cm de solução salina.",
        "communityPct": 36.8
      },
      {
        "letter": "C",
        "text": "a HP também pode decorrer de um aumento do fluxo da porta, mas a alta resistência ao fluxo de saída do fígado normal faz com que este seja um problema clínico comum.",
        "explanation": "Incorreta: Em um fígado normal, a resistência ao fluxo de saída é baixa (e não alta), de modo que aumentos isolados de fluxo raramente geram hipertensão portal clínica significativa.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "a oclusão da veia porta pode resultar em hematêmese maciça decorrente de varizes gástricas.",
        "explanation": "Incorreta: A trombose isolada da veia esplênica causa tipicamente varizes gástricas isoladas (hipertensão portal segmentar), enquanto a hipertensão portal difusa costuma manifestar-se sobretudo com varizes esofágicas ou gastroesofágicas.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "a presença de válvulas no sistema venoso porta facilita o fluxo sanguíneo retrógrado (hepatofugal) do sistema venoso porta de alta pressão para a circulação venosa sistêmica de baixa pressão.",
        "explanation": "Incorreta: O sistema venoso porta NÃO possui válvulas (é avalvular), razão pela qual o aumento pressórico se transmite livremente de forma retrógrada às colaterais sistêmicas.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Fisiopatologia e hemodinâmica da circulação portal normal e da hipertensão portal.",
      "raciocinioChave": "Conhecer a baixa resistência sinusoidal normal (mantendo pressão de 10–15 cm de salina), o fato de a hipertensão portal resultar de aumento da resistência e a ausência de válvulas no sistema porta.",
      "armadilhaBanca": "Acreditar que o sistema venoso porta possua válvulas como as veias dos membros inferiores ou confundir os efeitos da obstrução da veia esplênica com oclusão portal."
    },
    "mapaDistratores": {
      "A": "Inverte a fisiopatologia básica da HP, que depende do aumento da resistência vascular hepática.",
      "C": "Atribui erroneamente alta resistência ao fluxo de saída ao parênquima hepático normal.",
      "D": "Confunde a apresentação clássica da trombose isolada da veia esplênica (varizes gástricas isoladas).",
      "E": "Afirma existência de válvulas no sistema porta, quando sua ausência anatômica é justamente o que permite o fluxo hepatofugal."
    }
  },
  {
    "id": "q-uepa-2021-042",
    "code": "Q-UEPA21-0042",
    "numeroOriginal": 42,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Pneumologia",
    "subtema": "Doenças Pulmonares Intersticiais",
    "temaSlug": "cm-pneumo",
    "subtemaSlug": "cm-pneumo-doencas-pulmonares-intersticiais",
    "tags": [
      "pneumonite-por-hipersensibilidade",
      "alveolite-alergica",
      "doenca-intersticial",
      "diagnostico-laboratorial"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A pneumonite por hipersensibilidade (PH) ou alveolite alérgica extrínseca, é uma inflamação do parênquima pulmonar produzidas por mecanismos imunes, que engloba a parede alveolares e vias respiratórias terminais. Marque a alternativa que corresponde corretamente o diagnóstico laboratorial da doença.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na pneumonite por hipersensibilidade (alveolite alérgica extrínseca) aguda, observa-se resposta inflamatória mediada por imunocomplexos e imunidade celular após exposição a antígenos orgânicos inalados. Laboratorialmente, além da elevação de provas inflamatórias (VHS e PCR) e hipergamaglobulinemia, o hemograma costuma exibir leucocitose com neutrofilia e linfopenia transitória (sem eosinofilia típica), podendo haver elevação do fator reumatoide em até metade dos pacientes.",
    "perolaClinica": "Na pneumonite por hipersensibilidade aguda, espere neutrofilia, linfopenia, aumento de VHS/PCR e fator reumatoide frequentemente positivo — sem eosinofilia periférica.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Harrison's Principles of Internal Medicine — Hypersensitivity Pneumonitis",
      "ATS/JRS/ALAT Clinical Practice Guideline — Diagnosis of Hypersensitivity Pneumonitis"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 11,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "Neutropenia, linfopenia com eosinofilia.",
        "explanation": "Incorreta: A fase aguda da pneumonite por hipersensibilidade cursa tipicamente com neutrofilia (e não neutropenia), e a eosinofilia periférica está geralmente ausente.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "Neutropenia, elevação de VHS e PCR.",
        "explanation": "Incorreta: Embora VHS e PCR estejam elevados na reação aguda, há neutrofilia leucocitária e não neutropenia.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "Neutrofilia, linfopenia e aumento do fator reumatóide.",
        "explanation": "Correta: A pneumonite por hipersensibilidade aguda cursa classicamente com neutrofilia, linfopenia relativa/transitória e elevação do fator reumatoide (além de VHS e PCR aumentados).",
        "communityPct": 36.8
      },
      {
        "letter": "D",
        "text": "Neutropenia, diminuição do PCR e VHS.",
        "explanation": "Incorreta: Trata-se de processo inflamatório agudo com elevação (e não redução) de VHS e PCR, acompanhado de neutrofilia.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "Neutrofilia, diminuição de VHS e aumento do fator reumatóide.",
        "explanation": "Incorreta: As provas de fase aguda (VHS e PCR) elevam-se durante a exacerbação aguda da alveolite alérgica, não havendo diminuição de VHS.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Alterações laboratoriais sanguíneas na pneumonite por hipersensibilidade (alveolite alérgica extrínseca).",
      "raciocinioChave": "Combinar o perfil leucocitário clássico após exposição aguda antigênica (neutrofilia com linfopenia) à elevação de marcadores inflamatórios e possível positividade do fator reumatoide.",
      "armadilhaBanca": "Associar o termo 'alveolite alérgica' a eosinofilia periférica, quando na PH predomina neutrofilia sanguínea aguda e linfocitose no lavado broncoalveolar."
    },
    "mapaDistratores": {
      "A": "Propõe neutropenia e eosinofilia, ambas incompatíveis com o hemograma clássico da PH aguda.",
      "B": "Erra ao indicar neutropenia em vez de neutrofilia.",
      "D": "Erra ao afirmar neutropenia e queda das proteínas de fase aguda.",
      "E": "Acerta neutrofilia e fator reumatoide, mas erra ao afirmar diminuição da VHS."
    }
  },
  {
    "id": "q-uepa-2021-043",
    "code": "Q-UEPA21-0043",
    "numeroOriginal": 43,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Reumatologia",
    "subtema": "Vasculites Sistêmicas",
    "temaSlug": "cm-reumato",
    "subtemaSlug": "cm-reumato-vasculites-sistemicas",
    "tags": [
      "sindrome-de-behcet",
      "ulceras-orais-e-genitais",
      "vasculite",
      "aftas-bipolares"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 23 anos com quadro de ulcerações bucais e genitais recorrentes, muito dolorosas e profundas, com base necrótica central amarelada. Após 10 dias com uso de sintomáticos as lesões desapareceram sem deixar cicatrizes. Assinale a Síndrome que corresponde a este quadro clínico.",
    "gabaritoOficial": "D",
    "comentarioGeral": "A doença (ou síndrome) de Behçet é uma vasculite sistêmica de vasos de calibre variável marcada classicamente por ulcerações aftosas orais recorrentes e dolorosas (critério obrigatório) associadas a úlceras genitais, lesões oculares (uveíte), cutâneas (eritema nodoso, pseudofoliculite) e teste da patergia positivo. Tipicamente, as úlceras orais têm base amarelada e cicatrizam em 1 a 2 semanas sem deixar cicatrizes (enquanto úlceras genitais maiores podem cicatrizar com marca).",
    "perolaClinica": "Úlceras orais e genitais dolorosas recorrentes ('aftose bipolar') em adulto jovem = pensar imediatamente em síndrome de Behçet.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "International Criteria for Behçet's Disease (ICBD)",
      "Sociedade Brasileira de Reumatologia (SBR)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 11,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Doença de Kawasaki",
        "explanation": "Incorreta: A doença de Kawasaki acomete tipicamente crianças < 5 anos com febre ≥ 5 dias, conjuntivite, língua em framboesa, exantema e adenopatia cervical, sem úlceras genitais recorrentes.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Síndrome do arco aórtico",
        "explanation": "Incorreta: A síndrome do arco aórtico corresponde à arterite de Takayasu (vasculite de grandes vasos com claudicação de membros e redução de pulsos), sem aftose bipolar.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Síndrome de superposição da poliangiite",
        "explanation": "Incorreta: A síndrome de superposição da poliangiite (como Churg-Strauss/EGPA ou MPA) manifesta-se com asma, eosinofilia, glomerulonefrite ou mononeurite múltipla, não com úlceras orogenitais recorrentes isoladas.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Síndrome de Behçet",
        "explanation": "Correta: A tríade/associação de úlceras orais e genitais recorrentes dolorosas de fundo necrótico amarelado em adulto jovem é característica da síndrome de Behçet.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "Síndrome de Reiter",
        "explanation": "Incorreta: A síndrome de Reiter (artrite reativa) cursa com artrite, uretrite e conjuntivite, podendo gerar balanite circinada indolor, mas não úlceras orogenitais profundas recorrentes típicas de Behçet.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico clínico da síndrome de Behçet a partir da aftose bipolar recorrente.",
      "raciocinioChave": "Adulto jovem (23 anos) com úlceras orais e genitais recorrentes, muito dolorosas e com base amarelada configura a apresentação clínica mais característica da síndrome de Behçet.",
      "armadilhaBanca": "Confundir as lesões mucocutâneas dolorosas de Behçet com a balanite circinada ou ceratodermia da artrite reativa (síndrome de Reiter)."
    },
    "mapaDistratores": {
      "A": "Kawasaki é vasculite febril pediátrica com risco de aneurismas coronarianos.",
      "B": "Síndrome do arco aórtico refere-se à arterite de Takayasu, com sopros e ausência de pulsos.",
      "C": "Vasculites ANCA-associadas afetam pulmão, rim e nervos periféricos, não cursando com aftose bipolar típica.",
      "E": "Síndrome de Reiter (artrite reativa) associa oligoartrite, conjuntivite e uretrite pós-infecciosa."
    }
  },
  {
    "id": "q-uepa-2021-044",
    "code": "Q-UEPA21-0044",
    "numeroOriginal": 44,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Psiquiatria",
    "subtema": "Transtornos de Ansiedade, TOC e TEPT",
    "temaSlug": "cm-psiq",
    "subtemaSlug": "cm-psiq-transtornos-de-ansiedade-toc-e-tept",
    "tags": [
      "transtorno-de-ansiedade-generalizada",
      "ansiedade",
      "psiquiatria",
      "dsm-5"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 18 anos chega no pronto atendimento com queixa de tensão muscular; preocupações persistentes, excessivas e irreais; inquietude e insônia. Na anamnese relata que na infância tinha medos e inibição social. O distúrbio em questão é:",
    "gabaritoOficial": "A",
    "comentarioGeral": "O transtorno de ansiedade generalizada (TAG) caracteriza-se por ansiedade e preocupação excessivas, persistentes e de difícil controle acerca de diversos eventos ou atividades, acompanhadas de sintomas físicos e psíquicos como inquietação, tensão muscular, fadiga, irritabilidade, dificuldade de concentração e perturbação do sono (insônia).",
    "perolaClinica": "Preocupação excessiva e persistente associada a tensão muscular, inquietude e insônia define o núcleo clínico do transtorno de ansiedade generalizada.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "DSM-5-TR — Manual Diagnóstico e Estatístico de Transtornos Mentais",
      "Kaplan & Sadock — Compêndio de Psiquiatria"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Distúrbio ansiedade generalizada.",
        "explanation": "Correta: A combinação de preocupações persistentes, excessivas e irreais com tensão muscular, inquietude e insônia descreve o transtorno de ansiedade generalizada.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "Distúrbio fóbico.",
        "explanation": "Incorreta: Nos transtornos fóbicos, o medo ou ansiedade é circunscrito e desencadeado especificamente por um objeto, situação ou exposição social bem definida.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Distúrbio de estresse.",
        "explanation": "Incorreta: O transtorno de estresse (agudo ou pós-traumático) exige exposição prévia a evento traumático grave com sintomas intrusivos, evitação e hipervigilância.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Distúrbio obsessivo-compulsivo.",
        "explanation": "Incorreta: O TOC caracteriza-se por pensamentos intrusivos recorrentes (obsessões) e rituais ou atos mentais repetitivos (compulsões) para neutralizar a angústia.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Distúrbio do humor.",
        "explanation": "Incorreta: Transtornos do humor (depressivo ou bipolar) têm como eixo central alteração sustentada do humor (humor deprimido, anedonia ou mania/hipomania).",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Reconhecimento dos critérios clínicos do transtorno de ansiedade generalizada (TAG).",
      "raciocinioChave": "Preocupação excessiva generalizada acompanhada de sintomas somáticos (tensão muscular), motores (inquietude) e de sono (insônia) em adulto jovem aponta diretamente para TAG.",
      "armadilhaBanca": "Valorizar isoladamente o antecedente infantil de inibição social para marcar transtorno fóbico, ignorando que o quadro atual é difuso e não situacional."
    },
    "mapaDistratores": {
      "B": "Fobias dependem de estímulo desencadeante específico ou situação social focal.",
      "C": "Transtornos relacionados a estresse/trauma pressupõem evento traumático definidor.",
      "D": "Faltam obsessões e compulsões características do TOC.",
      "E": "Ausência de sintomas cardinais de episódio depressivo ou maníaco."
    }
  },
  {
    "id": "q-uepa-2021-045",
    "code": "Q-UEPA21-0045",
    "numeroOriginal": 45,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Abdome Agudo",
    "subtema": "Abdome Agudo Hemorrágico",
    "temaSlug": "cg-abdome",
    "subtemaSlug": "cg-abdome-abdome-agudo-hemorragico",
    "tags": [
      "pancreatite-aguda",
      "hemorragia-retroperitoneal",
      "abdome-agudo",
      "ileo-paralitico"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 36 anos com distensão abdominal, alteração do peristaltismo intestinal, irritação peritoneal e hemorragia retroperitoneal. O diagnóstico provável, neste caso, é:",
    "gabaritoOficial": "B",
    "comentarioGeral": "A pancreatite aguda grave (especialmente na forma necro-hemorrágica) envolve um órgão retroperitoneal e pode provocar íleo paralítico reflexo (distensão abdominal e redução do peristaltismo), irritação peritoneal por exsudato enzimático e hemorragia retroperitoneal, clinicamente traduzida pelos sinais de Grey-Turner (equimose em flancos) e Cullen (equimose periumbilical).",
    "perolaClinica": "Irritação peritoneal, íleo paralítico e hemorragia retroperitoneal (sinais de Cullen e Grey-Turner) são marcos clássicos da pancreatite aguda grave.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sabiston Textbook of Surgery — Acute Pancreatitis",
      "Revised Atlanta Classification of Acute Pancreatitis"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Litíase biliar",
        "explanation": "Incorreta: A litíase biliar não complicada manifesta-se por cólica biliar intermitente, sem irritação peritoneal nem hemorragia retroperitoneal.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Pancreatite aguda",
        "explanation": "Correta: A pancreatite aguda grave é processo inflamatório retroperitoneal capaz de gerar distensão abdominal por íleo adinâmico, irritação peritoneal e hemorragia retroperitoneal.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "Litíase renal",
        "explanation": "Incorreta: A litíase renal causa dor em cólica nefrética irradiada para virilha e hematúria, sem irritação peritoneal franca ou hemorragia retroperitoneal espontânea.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Apendicite aguda",
        "explanation": "Incorreta: A apendicite aguda cursa com dor migratória para fossa ilíaca direita e sinais de irritação peritoneal local, não sendo causa típica de hemorragia retroperitoneal.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Neoplasia de Cólon direito",
        "explanation": "Incorreta: A neoplasia de cólon direito manifesta-se tipicamente de forma subaguda/crônica com anemia ferropriva ou massa palpável, e não como hemorragia retroperitoneal aguda.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico sindrômico da pancreatite aguda grave com manifestação retroperitoneal.",
      "raciocinioChave": "Entre as causas listadas de abdome agudo, a pancreatite aguda é a única condição retroperitoneal cuja forma necro-hemorrágica reúne íleo paralítico, irritação peritoneal e sangramento no retroperitônio.",
      "armadilhaBanca": "Relacionar exclusivamente o retroperitônio a órgãos urinários (litíase renal), deixando de associar a hemorragia retroperitoneal à necrose pancreática."
    },
    "mapaDistratores": {
      "A": "Litíase biliar isolada não provoca irritação peritoneal nem sangramento retroperitoneal.",
      "C": "Cálculo renal produz dor cólica lombar sem peritonite nem hemorragia retroperitoneal.",
      "D": "Apendicite aguda é causa intraperitoneal de abdome agudo inflamatório, sem hemorragia retroperitoneal característica.",
      "E": "Tumor de cólon direito cursa com anemia crônica ou obstrução, não com sangramento retroperitoneal agudo."
    }
  },
  {
    "id": "q-uepa-2021-046",
    "code": "Q-UEPA21-0046",
    "numeroOriginal": 46,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Hérnias e Parede Abdominal",
    "subtema": "Complicações de Hérnias",
    "temaSlug": "cg-hernias",
    "subtemaSlug": "cg-hernias-complicacoes-de-hernias",
    "tags": [
      "hernia-de-amyand",
      "hernia-inguinal",
      "apendicite-aguda",
      "eponimos-cirurgicos"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente apresentando dor ao esforço e abaulamento em região inguinal direita, ao exame clínico foi identificado um abaulamento irredutível com diagnóstico inicial de hérnia encarcerada e tratamento cirúrgico. No ato cirúrgico identificado no saco herniário apendicite. Esta hérnia denomina-se:",
    "gabaritoOficial": "A",
    "comentarioGeral": "A presença do apêndice cecal (normal ou inflamado) no interior de um saco herniário inguinal define a hérnia de Amyand. É fundamental distingui-la da hérnia de De Garengeot, na qual o apêndice encontra-se no interior de uma hérnia femoral (crural), e da hérnia de Littré, que contém um divertículo de Meckel.",
    "perolaClinica": "Apêndice no saco herniário INGUINAL = Hérnia de Amyand; apêndice no saco herniário FEMORAL = Hérnia de De Garengeot.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sabiston Textbook of Surgery — Hernias",
      "Schwartz's Principles of Surgery — Inguinal Hernias"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Hérnia de Amyand",
        "explanation": "Correta: A hérnia de Amyand é definida pela presença do apêndice cecal (com ou sem apendicite aguda) no interior de uma hérnia inguinal.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "Hérnia de Béclard",
        "explanation": "Incorreta: A hérnia de Béclard corresponde a uma variedade de hérnia femoral que se insinua através da fossa oval (abertura safena).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Hérnia de Cloquet",
        "explanation": "Incorreta: A hérnia de Cloquet designa uma hérnia femoral em que o saco herniário penetra pela fáscia pectínea.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Hérnia de Garengeot",
        "explanation": "Incorreta: A hérnia de De Garengeot ocorre quando o apêndice cecal está contido dentro de um saco herniário FEMORAL, e não inguinal.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Hérnia de Spigel",
        "explanation": "Incorreta: A hérnia de Spigel é uma hérnia ventral que ocorre na linha semilunar (borda lateral do músculo reto abdominal), geralmente abaixo da linha arqueada de Douglas.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Epônimos de hérnias especiais da parede abdominal: hérnia de Amyand versus De Garengeot.",
      "raciocinioChave": "O enunciado especifica abaulamento na região INGUINAL direita com apendicite dentro do saco herniário, correspondendo exatamente à definição de hérnia de Amyand.",
      "armadilhaBanca": "Trocar hérnia de Amyand (inguinal) por hérnia de De Garengeot (femoral)."
    },
    "mapaDistratores": {
      "B": "Hérnia de Béclard é uma hérnia femoral através do hiato safeno, sem relação com apêndice cecal.",
      "C": "Hérnia de Cloquet é variante de hérnia femoral através da aponeurose do músculo pectíneo.",
      "D": "Na hérnia de De Garengeot o saco herniário que abriga o apêndice é femoral, e não inguinal.",
      "E": "Hérnia de Spigel ocorre na parede anterolateral do abdome (linha semilunar)."
    }
  },
  {
    "id": "q-uepa-2021-047",
    "code": "Q-UEPA21-0047",
    "numeroOriginal": 47,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Vias Biliares, Fígado e Pâncreas Cirúrgico",
    "subtema": "Colelitíase e Colecistite Aguda",
    "temaSlug": "cg-biliar",
    "subtemaSlug": "cg-biliar-colelitiase-e-colecistite-aguda",
    "tags": [
      "lama-biliar",
      "colelitiase",
      "vesicula-biliar",
      "ultrassonografia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre a lama biliar é correto afirmar que:",
    "gabaritoOficial": "D",
    "comentarioGeral": "A lama (barro) biliar é uma suspensão espessa formada principalmente por grânulos de bilirrubinato de cálcio, cristais de colesterol monohidratado e mucina (muco) secretada pelo epitélio da vesícula biliar. Associa-se à estase vesicular (jejum prolongado, nutrição parenteral total, gestação, perda ponderal rápida), é visível à ultrassonografia como ecos móveis sem sombra acústica posterior, atua como precursora de cálculos biliares e pode desencadear cólica biliar, colecistite aguda e pancreatite.",
    "perolaClinica": "Lama biliar = bilirrubinato de cálcio + cristais de colesterol monohidratado + muco; surge na estase biliar, aparece ao USG sem sombra acústica e pode causar colecistite e pancreatite.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sabiston Textbook of Surgery — Biliary System",
      "Tokyo Guidelines (TG18) — Acute Cholecystitis"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "não é detectada ao exame ultrassonográfico",
        "explanation": "Incorreta: A ultrassonografia abdominal é o método de escolha para detectar lama biliar, visualizada como material ecogênico em camada na porção pendente da vesícula, sem sombra acústica.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "não é precursora da litíase.",
        "explanation": "Incorreta: A lama biliar é reconhecidamente um estágio precursor na formação de cálculos biliares (colelitíase).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "é frequente em vesículas de drenagem rápida.",
        "explanation": "Incorreta: Ocorre tipicamente em vesículas com ESTASE ou esvaziamento lento (jejum, NPT, gestação), e não drenagem rápida.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "normalmente é uma mistura de bilirrubinato de cálcio, muco e cristais de colesterol monohidratado.",
        "explanation": "Correta: A composição bioquímica clássica da lama biliar reúne bilirrubinato de cálcio, muco (mucina) e cristais de colesterol monohidratado.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "não causa colecistite aguda.",
        "explanation": "Incorreta: A lama biliar pode provocar obstrução transitória ou irritação química, causando cólica biliar, colecistite aguda (inclusive alitiásica) e pancreatite aguda.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Composição, fisiopatologia e implicações clínicas da lama biliar.",
      "raciocinioChave": "Reconhecer os três componentes clássicos da lama biliar (bilirrubinato de cálcio, muco e cristais de colesterol monohidratado) e descartar afirmações falsas sobre sua detecção ultrassonográfica e potencial patogênico.",
      "armadilhaBanca": "Supor que a lama biliar seja um achado puramente benigno incapaz de evoluir para litíase ou de causar colecistite aguda."
    },
    "mapaDistratores": {
      "A": "O ultrassom detecta facilmente a lama biliar (diferenciando-a de cálculos pela ausência de sombra acústica posterior).",
      "B": "A lama biliar precede e origina cálculos biliares ao longo do tempo.",
      "C": "A hipomotilidade e estase vesicular — e não o esvaziamento acelerado — favorecem a precipitação de lama.",
      "E": "Pacientes com lama biliar têm risco real de colecistite aguda e pancreatite biliar."
    }
  },
  {
    "id": "q-uepa-2021-048",
    "code": "Q-UEPA21-0048",
    "numeroOriginal": 48,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Urologia",
    "subtema": "Neoplasias de Rim, Bexiga e Testículo",
    "temaSlug": "cg-uro",
    "subtemaSlug": "cg-uro-neoplasias-de-rim-bexiga-e-testiculo",
    "tags": [
      "cancer-de-testiculo",
      "tumor-nao-seminomatoso",
      "retroperitonio",
      "metastase-linfonodal"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 32 anos submetido a tratamento cirúrgico para retirada do testículo esquerdo por tumor. O local mais comum para a recorrência tardia do tumor de testículo de células germinativas não-seminomatosas, é:",
    "gabaritoOficial": "C",
    "comentarioGeral": "Em razão da origem embriológica abdominal dos testículos, a drenagem linfática testicular segue os vasos gonadais diretamente para os linfonodos retroperitoneais (para-aórticos à esquerda e interaortocavais à direita). Por isso, o retroperitônio é o sítio mais comum tanto de metástase inicial quanto de recorrência (incluindo recorrências tardias) dos tumores de células germinativas não seminomatosos.",
    "perolaClinica": "A drenagem linfática testicular drena para o retroperitônio (para-aórticos à esquerda, interaortocavais à direita), que é o local mais comum de metástase e recorrência.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Campbell-Walsh-Wein Urology — Testicular Tumors",
      "NCCN Guidelines — Testicular Cancer"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Testículo contralateral",
        "explanation": "Incorreta: O testículo contralateral pode desenvolver segundo tumor primário em pequena parcela dos casos (~1–2%), mas não é o sítio mais comum de recorrência metastática.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Pulmão",
        "explanation": "Incorreta: O pulmão é o sítio visceral extranodal mais frequente de metástases hematogênicas, porém fica atrás do retroperitônio em frequência global de recorrência.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Retroperitônio",
        "explanation": "Correta: O retroperitônio (linfonodos para-aórticos/retroperitoneais) é o local mais comum de recorrência precoce e tardia dos tumores testiculares de células germinativas não seminomatosos.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "Mediastino",
        "explanation": "Incorreta: O acometimento mediastinal ocorre por disseminação linfática ascendente pelo ducto torácico, sendo menos frequente que a recorrência retroperitoneal.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Fígado",
        "explanation": "Incorreta: Metástases hepáticas ocorrem em doença avançada hematogênica (prognóstico desfavorável), sendo bem menos comuns que as retroperitoneais.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Via preferencial de disseminação e sítio mais frequente de recorrência das neoplasias testiculares.",
      "raciocinioChave": "Aplicar o conceito anatômico-embriológico da drenagem linfática dos testículos para o retroperitônio (e não para a região inguinal) para identificar o sítio predominante de recidiva.",
      "armadilhaBanca": "Escolher pulmão (sítio visceral mais comum) em detrimento do retroperitônio (sítio global mais comum de metástase e recorrência)."
    },
    "mapaDistratores": {
      "A": "Tumor contralateral reflete neoplasia metacrônica rara, não sendo o foco habitual de recidiva.",
      "B": "Pulmão é o principal alvo visceral hematogênico, mas menos comum que os linfonodos retroperitoneais.",
      "D": "Mediastino é sítio linfonodal secundário após o retroperitônio.",
      "E": "Fígado representa disseminação hematogênica avançada menos frequente."
    }
  },
  {
    "id": "q-uepa-2021-049",
    "code": "Q-UEPA21-0049",
    "numeroOriginal": 49,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Oncologia Ginecológica e Mastologia",
    "subtema": "Câncer de Ovário e Massas Anexiais",
    "temaSlug": "go-onco-go",
    "subtemaSlug": "go-onco-go-cancer-de-ovario-e-massas-anexiais",
    "tags": [
      "disgerminoma",
      "tumor-de-celulas-germinativas",
      "cancer-de-ovario",
      "radiossensibilidade"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Assinale a alternativa correta com relação aos disgerminomas.",
    "gabaritoOficial": "C",
    "comentarioGeral": "O disgerminoma é o tumor maligno de células germinativas mais comum do ovário, acometendo preferencialmente mulheres jovens (2ª e 3ª décadas de vida). É a contrapartida ovariana exata do seminoma testicular, caracterizando-se por elevada radiossensibilidade e quimiossensibilidade (esquema BEP), ausência habitual de produção hormonal intrínseca e elevação frequente de DHL sérica.",
    "perolaClinica": "Disgerminoma = equivalente ovariano do seminoma testicular: tumor maligno de células germinativas, típico de jovens, altamente radiossensível e quimiossensível.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Berek & Novak's Gynecology — Ovarian Germ Cell Tumors",
      "FEBRASGO — Tratado de Ginecologia"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Neoplasias com importante expressão endócrina.",
        "explanation": "Incorreta: Tumores com expressiva produção hormonal são os tumores dos cordões sexuais/estroma (como células da granulosa, produtores de estrogênio, e Sertoli-Leydig, produtores de androgênios); disgerminomas são habitualmente não funcionantes.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Equivalem a tumores de células de Leydig do testículo.",
        "explanation": "Incorreta: O disgerminoma equivale histologicamente ao SEMINOMA testicular, e não ao tumor de células de Leydig.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "são tumores malignos.",
        "explanation": "Correta: Os disgerminomas são tumores ovarianos malignos derivados de células germinativas primitivas.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Neoplasias radiorresistentes.",
        "explanation": "Incorreta: Pelo contrário, os disgerminomas são classicamente muito radiossensíveis (assim como os seminomas).",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "são tumores benignos.",
        "explanation": "Incorreta: Apesar do excelente prognóstico com tratamento adequado, são neoplasias malignas invasivas, e não tumores benignos.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Características histopatológicas e comportamento biológico do disgerminoma ovariano.",
      "raciocinioChave": "Reconhecer que o disgerminoma é uma neoplasia maligna de células germinativas (homóloga ao seminoma testicular), altamente radiossensível e sem função endócrina significativa.",
      "armadilhaBanca": "Assinalar que são benignos por causa do excelente prognóstico ou confundi-los com tumores estromais secretores de hormônios."
    },
    "mapaDistratores": {
      "A": "Expressão endócrina é típica de tumores do estroma e cordões sexuais (granulosa, tecoma, Sertoli-Leydig).",
      "B": "Seu equivalente masculino é o seminoma testicular, não o tumor de Leydig.",
      "D": "São tumores notavelmente radiossensíveis (o oposto de radiorresistentes).",
      "E": "São neoplasias malignas, embora cursem com alta taxa de cura."
    }
  },
  {
    "id": "q-uepa-2021-050",
    "code": "Q-UEPA21-0050",
    "numeroOriginal": 50,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Oncologia Ginecológica e Mastologia",
    "subtema": "Rastreamento e Câncer de Mama",
    "temaSlug": "go-onco-go",
    "subtemaSlug": "go-onco-go-rastreamento-e-cancer-de-mama",
    "tags": [
      "bi-rads",
      "mamografia",
      "rastreamento-cancer-de-mama",
      "bi-rads-0"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Segundo a classificação de imagem do sistema Birads, a mamografia classe 0 (zero) representa:",
    "gabaritoOficial": "A",
    "comentarioGeral": "No sistema BI-RADS (Breast Imaging Reporting and Data System), a categoria 0 indica exame incompleto, exigindo avaliação adicional por imagem (como incidências mamográficas complementares, compressão localizada, ampliação ou ultrassonografia mamária) ou comparação com exames anteriores antes de emitir uma classificação definitiva.",
    "perolaClinica": "BI-RADS 0 = Exame incompleto (necessita estudo adicional ou comparação com exames prévios); 1 = Normal; 2 = Benigno; 3 = Provavelmente benigno.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "ACR BI-RADS Atlas — Breast Imaging Reporting and Data System",
      "INCA / FEBRASGO — Diretrizes para a Detecção Precoce do Câncer de Mama"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Necessidade de estudo adicional.",
        "explanation": "Correta: A categoria BI-RADS 0 significa avaliação incompleta, com necessidade de investigação adicional por imagem ou comparação com exames prévios.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "Patologia benigna.",
        "explanation": "Incorreta: Achados tipicamente benignos correspondem à categoria BI-RADS 2.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Mamas normais.",
        "explanation": "Incorreta: Mamas normais (exame negativo sem achados relevantes) correspondem à categoria BI-RADS 1.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Patologia provavelmente benigna.",
        "explanation": "Incorreta: Achados provavelmente benignos (risco de malignidade ≤ 2%, controle em 6 meses) correspondem à categoria BI-RADS 3.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Suspeita de malignidade.",
        "explanation": "Incorreta: Achados suspeitos ou altamente sugestivos de malignidade correspondem às categorias BI-RADS 4 e 5, respectivamente.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação mamográfica BI-RADS e conduta diante da categoria 0.",
      "raciocinioChave": "Associar diretamente cada categoria numérica do BI-RADS ao seu significado clínico: 0 = incompleto/estudo adicional; 1 = normal; 2 = benigno; 3 = provavelmente benigno; 4/5 = suspeito/altamente suspeito.",
      "armadilhaBanca": "Confundir BI-RADS 0 (exame incompleto) com BI-RADS 1 (exame normal)."
    },
    "mapaDistratores": {
      "B": "Descreve a categoria BI-RADS 2 (achados benignos).",
      "C": "Descreve a categoria BI-RADS 1 (exame negativo/normal).",
      "D": "Descreve a categoria BI-RADS 3 (provavelmente benigno).",
      "E": "Descreve as categorias BI-RADS 4 e 5 (suspeição/alta suspeição de malignidade)."
    }
  },
  {
    "id": "q-uepa-2021-051",
    "code": "Q-UEPA21-0051",
    "numeroOriginal": 51,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Geral e Uroginecologia",
    "subtema": "Vulvovaginites e Corrimentos Genitais",
    "temaSlug": "go-gineco-geral",
    "subtemaSlug": "go-gineco-geral-vulvovaginites-e-corrimentos-genitais",
    "tags": [
      "cisto-de-naboth",
      "colo-uterino",
      "metaplasia-escamosa",
      "ginecologia-geral"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Marque a alternativa FALSA sobre os cistos de Naboth.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Os cistos de Naboth são cistos benignos de retenção mucinosa do colo uterino, formados quando o epitélio escamoso metaplásico recobre e obstrui os ductos das glândulas endocervicais na zona de transformação (muito comuns após a gestação). Na grande maioria dos casos são assintomáticos e dispensam tratamento, mas a afirmativa de que sua cauterização 'nunca' é recomendada é falsa, pois cistos volumosos, sintomáticos ou que atrapalham a visualização colposcópica podem ser puncionados ou cauterizados.",
    "perolaClinica": "Cistos de Naboth são cistos de retenção benignos formados pela obstrução de glândulas endocervicais pela metaplasia escamosa, em geral expectantes, mas passíveis de drenagem ou cauterização se sintomáticos ou volumosos.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Tratado de Ginecologia",
      "Berek & Novak's Gynecology"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "São observados frequentemente após a gravidez.",
        "explanation": "Incorreta: Os cistos de Naboth são frequentemente observados em mulheres em idade reprodutiva e após a gestação, devido à intensa metaplasia escamosa e remodelação da zona de transformação cervical.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Resultam da invaginação traumática do epitélio de superfície.",
        "explanation": "Incorreta: Dentro do modelo cobrado pela banca, descreve-se a formação dos cistos por aprisionamento/invaginação do epitélio glandular endocervical na zona de transformação cervical.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Nunca é recomendada a sua cauterização.",
        "explanation": "Correta (afirmativa falsa solicitada no enunciado): Embora os cistos de Naboth sejam achados benignos que geralmente dispensam intervenção, sua drenagem ou cauterização pode ser indicada em casos selecionados — como cistos muito volumosos, sintomáticos, associados a cervicite crônica ou que dificultam a avaliação colposcópica.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "São cistos de inclusão.",
        "explanation": "Incorreta: Os cistos de Naboth são classicamente classificados como cistos de retenção/inclusão mucosa decorrentes da obstrução dos ductos das glândulas endocervicais.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "São cistos não ceratinizados.",
        "explanation": "Incorreta: Histologicamente, o revestimento dos cistos de Naboth é composto por epitélio colunar mucossecretor ou escamoso metaplásico não ceratinizado, sem produção de queratina.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Características anatomoclínicas e manejo dos cistos de Naboth (questão de afirmativa falsa).",
      "raciocinioChave": "O enunciado pede a alternativa FALSA. Termos absolutos como 'nunca é recomendada a sua cauterização' denunciam a exceção incorreta, pois lesões sintomáticas ou volumosas podem receber drenagem/cauterização eletiva.",
      "armadilhaBanca": "Assinalar a alternativa B por rigor terminológico moderno (metaplasia escamosa vs. invaginação traumática) ou inverter a polaridade do comando 'FALSA'."
    },
    "mapaDistratores": {
      "A": "Afirmativa verdadeira: são achados muito comuns após a gestação devido à remodelação e metaplasia cervical.",
      "B": "Afirmativa considerada verdadeira pela banca sobre a gênese dos cistos de inclusão epitelial cervical.",
      "D": "Afirmativa verdadeira: os cistos de Naboth são cistos de inclusão/retenção mucinosa benignos.",
      "E": "Afirmativa verdadeira: o epitélio de revestimento desses cistos não é ceratinizado."
    }
  },
  {
    "id": "q-uepa-2021-052",
    "code": "Q-UEPA21-0052",
    "numeroOriginal": 52,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Geral e Uroginecologia",
    "subtema": "Incontinência Urinária e Prolapsos Genitais",
    "temaSlug": "go-gineco-geral",
    "subtemaSlug": "go-gineco-geral-incontinencia-urinaria-e-prolapsos-genitais",
    "tags": [
      "rotura-perineal",
      "laceracao-perineal",
      "assoalho-pelvico",
      "esfincter-anal"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre a rotura perineal de segundo grau, é correto afirmar que:",
    "gabaritoOficial": "C",
    "comentarioGeral": "A classificação anatômica das lacerações ou roturas perineais divide-se em quatro graus conforme as estruturas acometidas. Na rotura perineal de segundo grau ocorre lesão de pele, mucosa vaginal e musculatura do corpo perineal (fáscia e músculos transverso superficial e bulbocavernoso), mantendo o esfíncter anal totalmente preservado.",
    "perolaClinica": "Na rotura perineal de 2º grau há lesão da musculatura do corpo perineal, porém o esfíncter anal permanece intacto (sua lesão define o 3º grau).",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Tratado de Obstetrícia",
      "Zugaib Obstetrícia"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Ocorre colpocistorretocele.",
        "explanation": "Incorreta: Colpocistorretocele refere-se ao prolapso conjunto de bexiga e reto através das paredes vaginais, não definindo a rotura perineal de segundo grau.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Ocorre colpocistocele.",
        "explanation": "Incorreta: Colpocistocele designa o prolapso da parede vaginal anterior com descenso vesical, distinto da classificação anatômica das roturas perineais.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "O esfíncter anal se encontra intacto.",
        "explanation": "Correta: Na rotura perineal de segundo grau há comprometimento da pele, mucosa vaginal e musculatura do corpo perineal, porém o esfíncter anal se encontra intacto.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "O esfíncter anal se encontra comprometido.",
        "explanation": "Incorreta: O comprometimento do esfíncter anal externo ou interno caracteriza as roturas perineais de terceiro grau (3a, 3b e 3c), e não as de segundo grau.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Pele e mucosa comprometidos.",
        "explanation": "Incorreta: O comprometimento restrito à pele perineal e mucosa vaginal, sem envolver a musculatura perineal, define a rotura perineal de primeiro grau.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação anatômica das roturas perineais de primeiro a quarto graus.",
      "raciocinioChave": "O 1º grau acomete apenas pele e mucosa; o 2º grau estende-se à musculatura perineal poupando o esfíncter anal; o 3º grau envolve o esfíncter anal e o 4º grau atinge a mucosa retal.",
      "armadilhaBanca": "Confundir o acometimento do esfíncter anal (3º grau) ou a lesão restrita à pele e mucosa (1º grau) com a rotura de 2º grau."
    },
    "mapaDistratores": {
      "A": "Colpocistorretocele é distopia/prolapso genital de paredes anterior e posterior, não critério de rotura de 2º grau.",
      "B": "Colpocistocele corresponde ao prolapso vesical na parede vaginal anterior, sem relação com a definição de rotura de 2º grau.",
      "D": "O comprometimento do esfíncter anal define rotura perineal de 3º grau.",
      "E": "O acometimento isolado de pele e mucosa caracteriza a rotura de 1º grau."
    }
  },
  {
    "id": "q-uepa-2021-053",
    "code": "Q-UEPA21-0053",
    "numeroOriginal": 53,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Neonatologia",
    "subtema": "Sepse Neonatal e Infecções Congênitas no RN",
    "temaSlug": "ped-neo",
    "subtemaSlug": "ped-neo-sepse-neonatal-e-infeccoes-congenitas-no-rn",
    "tags": [
      "toxoplasmose-congenita",
      "tetrade-de-sabin",
      "infeccoes-congenitas",
      "neonatologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "RN ao nascer apresentou as seguintes manifestações clinicas: calcificações cranianas difusas, coriorretinite, hepatoesplenomegalia e hidrocefalia. De acordo com estas manifestações, a provável infecção congênita correta, é:",
    "gabaritoOficial": "C",
    "comentarioGeral": "A toxoplasmose congênita manifesta-se classicamente pela tétrade de Sabin: coriorretinite, hidrocefalia, calcificações intracranianas difusas pelo parênquima cerebral e retardo psicomotor, frequentemente acompanhadas de hepatoesplenomegalia e icterícia no período neonatal. Esse padrão radiológico e neurológico diferencia-se da citomegalovirose congênita, na qual predominam microcefalia e calcificações periventriculares.",
    "perolaClinica": "Hidrocefalia + coriorretinite + calcificações intracranianas difusas no RN = Toxoplasmose congênita (Tétrade de Sabin); microcefalia + calcificações periventriculares = CMV.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Tratado de Pediatria",
      "Ministério da Saúde — Protocolo Clínico e Diretrizes Terapêuticas para Infecções Congênitas"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Sífilis",
        "explanation": "Incorreta: A sífilis congênita precoce cursa tipicamente com rinite serossanguinolenta, pênfigo palmoplantar, hepatoesplenomegalia, osteocondrite e pseudoparalisia de Parrot, sem calcificações difusas e hidrocefalia típicas.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Citomegalovírus",
        "explanation": "Incorreta: A citomegalovirose congênita apresenta-se classicamente com microcefalia, calcificações intracranianas periventriculares, petéquias e perda auditiva neurossensorial.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Toxoplasmose",
        "explanation": "Correta: A associação de calcificações cranianas difusas, coriorretinite e hidrocefalia (componentes da tétrade de Sabin), somada a hepatoesplenomegalia, é clássica da toxoplasmose congênita.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Herpes simples vírus",
        "explanation": "Incorreta: A infecção neonatal pelo herpes simples vírus manifesta-se com vesículas mucocutâneas, encefalite aguda ou doença disseminada grave, e não com calcificações difusas e hidrocefalia congênita.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Rubéola",
        "explanation": "Incorreta: A síndrome da rubéola congênita caracteriza-se principalmente pela tríade de catarata congênita, surdez neurossensorial e cardiopatia congênita (como persistência do canal arterial).",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico diferencial clínico-radiológico das infecções congênitas do grupo TORCH.",
      "raciocinioChave": "Os achados-chave do enunciado são calcificações cranianas difusas, hidrocefalia e coriorretinite, que compõem o quadro clássico da toxoplasmose congênita (tétrade de Sabin).",
      "armadilhaBanca": "Trocar toxoplasmose congênita (calcificações difusas + hidrocefalia) por citomegalovírus (calcificações periventriculares + microcefalia)."
    },
    "mapaDistratores": {
      "A": "A sífilis congênita manifesta-se por lesões cutaneomucosas, hepatoesplenomegalia e lesões ósseas, sem a tétrade de Sabin.",
      "B": "O CMV congênito cursa tipicamente com microcefalia e calcificações periventriculares, e não difusas com hidrocefalia.",
      "D": "O HSV neonatal causa doença vesicular, encefalite ou sepse disseminada, sem calcificações difusas ao nascer.",
      "E": "A rubéola congênita associa-se classicamente a catarata, surdez e cardiopatia congênita."
    }
  },
  {
    "id": "q-uepa-2021-054",
    "code": "Q-UEPA21-0054",
    "numeroOriginal": 54,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Neonatologia",
    "subtema": "Triagens Neonatais",
    "temaSlug": "ped-neo",
    "subtemaSlug": "ped-neo-triagens-neonatais",
    "tags": [
      "teste-do-pezinho",
      "triagem-neonatal",
      "pntn",
      "fibrose-cistica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O significado da fase III do Teste do Pezinho como triagem biológica do PNTN, é:",
    "gabaritoOficial": "A",
    "comentarioGeral": "O Programa Nacional de Triagem Neonatal (PNTN) do SUS estruturou a implantação do Teste do Pezinho em fases progressivas. Na Fase I foram contempladas fenilcetonúria e hipotireoidismo congênito; na Fase II acrescentaram-se as hemoglobinopatias (doença falciforme); na Fase III foi incorporada a triagem da fibrose cística (dosagem de tripsina imunorreativa — IRT); e na Fase IV incluíram-se hiperplasia adrenal congênita e deficiência de biotinidase.",
    "perolaClinica": "Fases clássicas do PNTN: Fase I (PKU + HC), Fase II (+ doença falciforme), Fase III (+ fibrose cística), Fase IV (+ HAC e deficiência de biotinidase).",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Manual Técnico de Triagem Neonatal Biológica (PNTN)",
      "Sociedade Brasileira de Pediatria (SBP) — Tratado de Pediatria"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Fibrose cística",
        "explanation": "Correta: A Fase III do PNTN corresponde exatamente à inclusão da triagem neonatal para fibrose cística por meio da dosagem de tripsina imunorreativa (IRT).",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "Fenilcetonúria – hipotireoidismo congênito",
        "explanation": "Incorreta: Fenilcetonúria e hipotireoidismo congênito integram a Fase I do Programa Nacional de Triagem Neonatal.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Doença falciforme",
        "explanation": "Incorreta: A doença falciforme e demais hemoglobinopatias foram acrescentadas na Fase II do PNTN.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Hiperplasia adrenal congênita",
        "explanation": "Incorreta: A hiperplasia adrenal congênita foi incorporada na Fase IV do PNTN, junto à deficiência de biotinidase.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Hipoplasia gonodal",
        "explanation": "Incorreta: Hipoplasia gonadal não faz parte do painel clássico das fases I a IV do Teste do Pezinho no PNTN.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Escalonamento histórico das doenças triadas nas fases do PNTN (Teste do Pezinho).",
      "raciocinioChave": "Associar cada fase do PNTN às respectivas doenças incorporadas: Fase I (PKU e hipotireoidismo), Fase II (hemoglobinopatias) e Fase III (fibrose cística).",
      "armadilhaBanca": "Confundir a Fase III (fibrose cística) com a Fase II (doença falciforme) ou Fase IV (hiperplasia adrenal congênita)."
    },
    "mapaDistratores": {
      "B": "Fenilcetonúria e hipotireoidismo congênito compõem a Fase I do PNTN.",
      "C": "Doença falciforme e hemoglobinopatias integram a Fase II do PNTN.",
      "D": "Hiperplasia adrenal congênita foi incorporada na Fase IV do PNTN.",
      "E": "Hipoplasia gonadal não integra a triagem biológica do Teste do Pezinho no PNTN."
    }
  },
  {
    "id": "q-uepa-2021-055",
    "code": "Q-UEPA21-0055",
    "numeroOriginal": 55,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Emergências Pediátricas e Proteção Infantil",
    "subtema": "Convulsão Febril e Emergências Neurológicas",
    "temaSlug": "ped-emerg-ped",
    "subtemaSlug": "ped-emerg-ped-convulsao-febril-e-emergencias-neurologicas",
    "tags": [
      "convulsoes-neonatais",
      "canalopatia",
      "heranca-autossomica-dominante",
      "neonatologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Com relação as convulsões neonatais familiares benignas é correto afirmar que:",
    "gabaritoOficial": "B",
    "comentarioGeral": "As convulsões neonatais familiares benignas (atualmente denominadas epilepsia neonatal autossômica dominante autolimitada) constituem uma canalopatia de herança autossômica dominante associada a mutações nos genes de canais de potássio KCNQ2 e KCNQ3. Iniciam-se tipicamente entre o 2º e o 5º dia de vida em recém-nascidos a termo hígidos, com EEG intercrítico habitualmente normal e desenvolvimento neuropsicomotor preservado, embora 10% a 15% possam apresentar crises epilépticas mais tarde na vida.",
    "perolaClinica": "As convulsões neonatais familiares benignas têm herança autossômica dominante (KCNQ2/KCNQ3), início na primeira semana de vida e EEG intercrítico tipicamente normal.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Nelson Textbook of Pediatrics",
      "International League Against Epilepsy (ILAE) — Neonatal Seizure Syndromes Classification"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "O RN desenvolve crises clônicas unifocais entre a sexta e sétima semana de vida.",
        "explanation": "Incorreta: As crises iniciam-se classicamente nos primeiros dias de vida (2º ao 5º dia), e não entre a sexta e a sétima semana, sendo frequentemente multifocais ou clônicas focais alternantes.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "Tem caráter autossômico dominante.",
        "explanation": "Correta: A síndrome possui transmissão genética autossômica dominante com alta penetrância, decorrente principalmente de variantes patogênicas nos genes KCNQ2 e KCNQ3.",
        "communityPct": 36.8
      },
      {
        "letter": "C",
        "text": "Sempre ocorre crises de apneia.",
        "explanation": "Incorreta: Embora apneia e cianose possam acompanhar episódios convulsivos, elas não ocorrem obrigatoriamente em todas as crises.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "As crianças não desenvolvem epilepsia no futuro.",
        "explanation": "Incorreta: Embora a maioria evolua sem sequelas cognitivas e com remissão precoce, cerca de 10% a 15% das crianças acometidas desenvolvem epilepsia posteriormente.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "O EEG intercrítico é alterado.",
        "explanation": "Incorreta: O EEG intercrítico costuma ser normal ou mostrar apenas o padrão transitório benigno 'theta pointu alternant', sem alterações epileptiformes graves sustentadas.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Genética e história natural das convulsões neonatais familiares benignas.",
      "raciocinioChave": "Reconhecer o padrão autossômico dominante dessa canalopatia neonatal (KCNQ2/KCNQ3) e distinguir sua idade de início (primeira semana de vida) e o risco residual (~10–15%) de epilepsia futura.",
      "armadilhaBanca": "Assinalar que as crianças nunca desenvolvem epilepsia no futuro por conta do termo 'benignas' no nome da síndrome."
    },
    "mapaDistratores": {
      "A": "O início típico ocorre no 2º–5º dia de vida, e não na 6ª–7ª semana de vida.",
      "C": "Apneia pode estar associada às crises, mas não é um achado obrigatório em 100% dos casos.",
      "D": "Apesar do nome 'benignas', cerca de 10%–15% dos pacientes podem evoluir com crises epilépticas na infância ou idade adulta.",
      "E": "O EEG intercrítico é tipicamente normal nessa síndrome autolimitada."
    }
  },
  {
    "id": "q-uepa-2021-056",
    "code": "Q-UEPA21-0056",
    "numeroOriginal": 56,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Urologia",
    "subtema": "Trauma Urológico e Litíase Cirúrgica",
    "temaSlug": "cg-uro",
    "subtemaSlug": "cg-uro-trauma-urologico-e-litiase-cirurgica",
    "tags": [
      "litiase-ureteral",
      "rim-unico",
      "cateter-duplo-j",
      "injuria-renal-aguda"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Homem, 35 anos, procura serviço de urgência, referindo dor lombar a direita, há 3 dias, com irradiação pra fossa ilíaca e testículo ipsilateral, de forte intensidade, tipo cólica, associado a hematúria leve, nega disúria e febre, apresenta edema de membros inferiores e está eupneico. Tomografia de abdome identificou que paciente tem rim único a direita, com cálculo de 8 mm em ureter distal direito, com importante ureterohidronefrose a montante. Leucócitos: 8 mil, creatinina 9,8 ng/dl; uréia: 252 ng/dl. A conduta correta, neste caso, é:",
    "gabaritoOficial": "D",
    "comentarioGeral": "Paciente com rim único funcionante apresentando obstrução ureteral por cálculo de 8 mm, ureterohidronefrose importante e insuficiência renal aguda grave (creatinina 9,8 mg/dL, ureia 252 mg/dL e edema) configura emergência urológica absoluta. A prioridade imediata é analgesia segura e desobstrução rápida da via urinária com cateter duplo J (ou nefrostomia percutânea), postergando a remoção definitiva do cálculo para após recuperação da função renal.",
    "perolaClinica": "Cálculo ureteral obstrutivo em rim único com insuficiência renal aguda (ou infecção associada) exige desobstrução imediata com duplo J ou nefrostomia, sem abordagem definitiva do cálculo na urgência.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "European Association of Urology (EAU) — Guidelines on Urolithiasis",
      "Sabiston Textbook of Surgery"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "realizar analgesia com antiespasmódico, pois segundo a fisiopatologia da cólica renal é o melhor analgésico para tratamento.",
        "explanation": "Incorreta: Antiespasmódicos são inferiores a AINEs/opioides na analgesia da cólica renal e não resolvem a obstrução mecânica crítica em rim único com uremia grave.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "associar analgesia endovenosa com opióide a hiper-hidratação e diurético, pois ajudarão no controle da dor.",
        "explanation": "Incorreta: Hiper-hidratação e diuréticos não aceleram a eliminação do cálculo, elevam a pressão pielocalicial e agravam a sobrecarga volêmica na lesão renal aguda obstrutiva.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "se houver controle da dor com analgesia, o paciente preenche critérios para realizar a terapia expulsiva medicamentosa com Tansulosina.",
        "explanation": "Incorreta: A terapia médica expulsiva com alfa-bloqueador (tansulosina) é contraindicada diante de obstrução em rim único com disfunção renal aguda grave, que demanda drenagem imediata.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "analgesia e realizar imediata desobstrução ureteral com cateter duplo j, sem a retirada do cálculo ureteral neste procedimento de urgência.",
        "explanation": "Correta: Em obstrução ureteral aguda de rim único com uremia grave, realiza-se analgesia adequada e desobstrução ureteral imediata com passagem de cateter duplo J, deixando a litotripsia definitiva para momento eletivo pós-estabilização.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "analgesia e realizar ureterolitotripsia endoscópica com a colocação de cateter duplo j.",
        "explanation": "Incorreta: Na vigência de uremia grave por obstrução em rim único, evita-se manipulação endoscópica prolongada para retirada definitiva do cálculo na urgência pelo maior risco de complicações e sepse/lesão renal.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Emergência urológica: obstrução ureteral calculosa em rim único com lesão renal aguda grave.",
      "raciocinioChave": "Rim único + ureterohidronefrose obstrutiva + escórias nitrogenadas gravemente elevadas = indicação absoluta de derivação urinária imediata (cateter duplo J ou nefrostomia) antes do tratamento definitivo do cálculo.",
      "armadilhaBanca": "Indicar ureterolitotripsia definitiva imediata na urgência (E) ou terapia expulsiva medicamentosa (C) em rim único com insuficiência renal avançada."
    },
    "mapaDistratores": {
      "A": "Analgesia isolada com antiespasmódico é ineficaz frente à obstrução crítica em rim único.",
      "B": "Hiper-hidratação e diurético aumentam a pressão intrarrenal e o risco de congestão em paciente urêmico.",
      "C": "Tansulosina não pode ser usada como conduta expectante diante de rim único obstruído com disfunção renal grave.",
      "E": "A ureterolitotripsia definitiva deve ser adiada até estabilização clínica e recuperação renal após drenagem."
    }
  },
  {
    "id": "q-uepa-2021-057",
    "code": "Q-UEPA21-0057",
    "numeroOriginal": 57,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Urologia",
    "subtema": "Trauma Urológico e Litíase Cirúrgica",
    "temaSlug": "cg-uro",
    "subtemaSlug": "cg-uro-trauma-urologico-e-litiase-cirurgica",
    "tags": [
      "nefrolitiase",
      "nefrolitotripsia-percutanea",
      "calculo-renal",
      "urologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Mulher, 55 anos, refere cólica renal a direita de forte intensidade há 6 meses, tomografia identifica cálculo renal a direita de 2,1 cm. Nega febre ou disúria. Urocultura negativa, creatinina 0.8 ng/dl, uréia 25 ng/dl. O melhor nível de evidência para tratar esse caso é:",
    "gabaritoOficial": "C",
    "comentarioGeral": "O tratamento cirúrgico da nefrolitíase baseia-se principalmente no tamanho e na localização do cálculo. Para cálculos renais maiores que 2,0 cm (neste caso, 2,1 cm), as diretrizes urológicas da AUA e EAU recomendam a nefrolitotripsia percutânea (NLPC) como terapia de primeira linha, por oferecer as maiores taxas de eliminação completa em procedimento único.",
    "perolaClinica": "Cálculo renal > 2,0 cm tem como tratamento padrão-ouro (maior nível de evidência) a nefrolitotripsia percutânea (NLPC).",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "European Association of Urology (EAU) — Guidelines on Urolithiasis",
      "American Urological Association (AUA) — Surgical Management of Stones Guideline"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Nefrolitotomia por lombotomia",
        "explanation": "Incorreta: A nefrolitotomia aberta por lombotomia possui elevada morbidade cirúrgica e fica restrita a casos raros de anatomia anômala complexa ou falha de técnicas endourológicas.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Nefrolitotomia videolaparoscopica",
        "explanation": "Incorreta: A abordagem videolaparoscópica não é primeira escolha para cálculo renal de 2,1 cm quando o acesso percutâneo é factível.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Nefrolitotripsia Percutânea",
        "explanation": "Correta: Segundo as diretrizes da EAU e AUA, cálculos renais > 2,0 cm têm na nefrolitotripsia percutânea (NLPC) o tratamento de maior nível de evidência e maior taxa livre de cálculos.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Ureterorrenolitotripsia flexível a laser",
        "explanation": "Incorreta: A ureterorrenolitotripsia flexível a laser é preferencial para cálculos renais de até 2,0 cm, perdendo eficácia relativa acima desse diâmetro.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Litotripsia extracorpórea",
        "explanation": "Incorreta: A litotripsia extracorpórea (LECO) é indicada para cálculos ≤ 2,0 cm (especialmente não localizados em polo inferior desfavorável), tendo baixa taxa de sucesso acima de 2 cm.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Indicação cirúrgica na nefrolitíase conforme o tamanho do cálculo (> 2,0 cm).",
      "raciocinioChave": "O ponto de corte clássico de 2,0 cm direciona a escolha para a nefrolitotripsia percutânea (NLPC) como primeira opção em cálculos renais maiores.",
      "armadilhaBanca": "Escolher ureterorrenolitotripsia flexível a laser (reservada em primeira linha para cálculos ≤ 2 cm) ou LECO."
    },
    "mapaDistratores": {
      "A": "Cirurgia aberta por lombotomia tem alta morbidade e é exceção na era endourológica.",
      "B": "Nefrolitotomia laparoscópica não supera a NLPC como primeira linha em cálculo de 2,1 cm.",
      "D": "Ureteroscopia flexível tem menor taxa de clearance em único tempo para cálculos > 2,0 cm.",
      "E": "LECO apresenta baixa taxa de fragmentação completa e risco de obstrução ureteral por múltiplos fragmentos em cálculos > 2,0 cm."
    }
  },
  {
    "id": "q-uepa-2021-058",
    "code": "Q-UEPA21-0058",
    "numeroOriginal": 58,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Hérnias e Parede Abdominal",
    "subtema": "Hérnia Inguinal e Femoral",
    "temaSlug": "cg-hernias",
    "subtemaSlug": "cg-hernias-hernia-inguinal-e-femoral",
    "tags": [
      "hernia-inguinal-pediatrica",
      "hidrocele-comunicante",
      "herniorrafia-sem-tela",
      "cirurgia-pediatrica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Menino, 2 anos, apresenta abaulamento inguinal a direita redutível a manobra manual e hidrocele a direita, de início há duas semanas, sem sinais flogísticos locais. A conduta correta, neste caso, é:",
    "gabaritoOficial": "A",
    "comentarioGeral": "Na população pediátrica, a hérnia inguinal indireta e a hidrocele comunicante compartilham a mesma etiologia: persistência do conduto peritoneovaginal patente. O tratamento cirúrgico padrão é a herniorrafia inguinal sem uso de tela protética (ligadura alta do saco herniário/conduto peritoneovaginal), não sendo indicada tela devido ao crescimento da criança e à ausência de fraqueza aponeurótica, nem incisão escrotal separada.",
    "perolaClinica": "Hérnia inguinal infantil (com ou sem hidrocele comunicante) trata-se com herniorrafia sem tela (ligadura alta do conduto peritoneovaginal), sem necessidade de escrotomia adicional.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sabiston Textbook of Surgery",
      "Ashcraft's Pediatric Surgery"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Herniorrafia inguinal a direita sem tela.",
        "explanation": "Correta: A hérnia inguinal associada à hidrocele na criança de 2 anos decorre de conduto peritoneovaginal patente e é tratada por via inguinal com ligadura alta do saco herniário e esvaziamento/comunicação distal, sem colocação de tela.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "Herniorrafia inguinal a direita com tela pela técnica de Liechestein.",
        "explanation": "Incorreta: A técnica de Lichtenstein utiliza tela sintética de polipropileno e destina-se a adultos com fraqueza da parede posterior, sendo contraindicada em crianças.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Herniorrafia inguinal a direita sem tela e escrotomia mediana para correção de hidrocele.",
        "explanation": "Incorreta: Não há necessidade de escrotomia mediana adicional para a hidrocele comunicante infantil, pois a abordagem inguinal do conduto peritoneovaginal corrige ambas as condições.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Herniorrafia inguinal a direita com tela pela técnica de Liechestein e escrotomia mediana para correção de hidrocele.",
        "explanation": "Incorreta: Associa dois erros na cirurgia pediátrica: o implante de tela protética (Lichtenstein) e a realização de escrotomia mediana desnecessária.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Herniorrafia inguinal a direita por via laparoscópica com colocação de tela.",
        "explanation": "Incorreta: Mesmo quando optada a via laparoscópica na infância, jamais se coloca tela protética em crianças com hérnia inguinal congênita.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Técnica cirúrgica da hérnia inguinal e hidrocele comunicante na infância.",
      "raciocinioChave": "Em menino de 2 anos, a patência do conduto peritoneovaginal explica simultaneamente a hérnia inguinal e a hidrocele; basta a herniorrafia inguinal sem tela com ligadura alta do conduto.",
      "armadilhaBanca": "Aplicar conceitos de hernioplastia de adulto (técnica de Lichtenstein com tela) ou acrescentar escrotomia separada para tratar a hidrocele."
    },
    "mapaDistratores": {
      "B": "Técnica de Lichtenstein com tela é indicada em adultos, não em crianças em crescimento.",
      "C": "A hidrocele associada à hérnia inguinal na infância resolve-se pela via inguinal, dispensando escrotomia mediana.",
      "D": "Combina o uso contraindicado de tela em crianças com escrotomia mediana desnecessária.",
      "E": "Não se utiliza tela protética no reparo de hérnia inguinal pediátrica, nem por laparoscopia."
    }
  },
  {
    "id": "q-uepa-2021-059",
    "code": "Q-UEPA21-0059",
    "numeroOriginal": 59,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia do Aparelho Digestivo e Coloproctologia",
    "subtema": "Câncer Colorretal e Pólipos",
    "temaSlug": "cg-cad",
    "subtemaSlug": "cg-cad-cancer-colorretal-e-polipos",
    "tags": [
      "carcinoma-espinocelular-anal",
      "protocolo-de-nigro",
      "quimiorradioterapia",
      "coloproctologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Mulher, 49 anos, queixa de dor perianal, ao exame físico identifica-se lesão ulcerada em ânus, realizado biópsia que identificou carcinoma espinocelular. O melhor tratamento para este caso é:",
    "gabaritoOficial": "E",
    "comentarioGeral": "O carcinoma espinocelular (CEC) do canal anal tem como tratamento padrão-ouro definitivo a quimiorradioterapia combinada (protocolo de Nigro: radioterapia associada a 5-fluorouracil e mitomicina C). Essa estratégia promove elevadas taxas de cura com preservação da continência esfincteriana, reservando a amputação abdominoperineal do reto (cirurgia de Miles) exclusivamente para doença residual ou recidiva após a radioquimioterapia.",
    "perolaClinica": "O tratamento de primeira linha do carcinoma espinocelular de canal anal é quimiorradioterapia definitiva (esquema de Nigro), poupando o esfíncter.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "NCCN Guidelines — Anal Carcinoma",
      "Sabiston Textbook of Surgery"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "ressecção da borda anal onde encontra-se a úlcera com margem livre de 2 cm.",
        "explanation": "Incorreta: A ressecção cirúrgica local com margem de 2 cm não substitui a terapia multimodal no CEC anal (exceto lesões muito iniciais e bem selecionadas apenas da margem anal sem invasão esfincteriana), além de comprometer função esfincteriana.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "amputação abdominoperineal do reto com colostomia definitiva.",
        "explanation": "Incorreta: A amputação abdominoperineal do reto com colostomia definitiva é cirurgia de resgate para falha ou recidiva após quimiorradioterapia, não mais a conduta inicial padrão.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "radioterapia.",
        "explanation": "Incorreta: A radioterapia isolada apresenta controle tumoral e sobrevida livre de colostomia inferiores aos da associação com quimioterapia.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "quimioterapia neoadjuvante e ressecção local.",
        "explanation": "Incorreta: O esquema combinado não é neoadjuvante para ressecção cirúrgica programada, e sim tratamento definitivo curativo na maioria dos casos.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "radioterapia e quimioterapia.",
        "explanation": "Correta: A associação de radioterapia e quimioterapia (esquema de Nigro) é o tratamento de escolha para o carcinoma espinocelular anal, garantindo controle oncológico e preservação anal.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Tratamento padrão do carcinoma espinocelular (CEC) anal (protocolo de Nigro).",
      "raciocinioChave": "Diferentemente do adenocarcinoma de reto baixo, o CEC anal é altamente radiossensível e quimiossensível, sendo tratado primariamente com quimiorradioterapia definitiva.",
      "armadilhaBanca": "Indicar cirurgia mutilante inicial (amputação abdominoperineal do reto) ou ressecção local como no câncer colorretal/cutâneo comum."
    },
    "mapaDistratores": {
      "A": "Ressecção local isolada não é o tratamento padrão do CEC de canal anal.",
      "B": "Amputação abdominoperineal fica reservada apenas para resgate após falha da quimiorradioterapia.",
      "C": "Radioterapia exclusiva tem menor eficácia que a quimiorradioterapia combinada.",
      "D": "Não se faz quimioterapia neoadjuvante seguida de ressecção local como padrão; a radioquimioterapia é definitiva."
    }
  },
  {
    "id": "q-uepa-2021-060",
    "code": "Q-UEPA21-0060",
    "numeroOriginal": 60,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Trauma e ATLS",
    "subtema": "Trauma Cranioencefálico e Raquimedular",
    "temaSlug": "cg-trauma",
    "subtemaSlug": "cg-trauma-trauma-cranioencefalico-e-raquimedular",
    "tags": [
      "hematoma-extradural",
      "intervalo-lucido",
      "herniacao-uncal",
      "traumatismo-cranioencefalico"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Homem, 22 anos, vítima de acidente automobilístico, estava na moto sem capacete e colidiu com carro, tendo no momento do trauma perda momentânea de consciência, a seguir recobrou o nível de consciência, porém com cefaleia, entrando lúcido na ambulância e durante a chegada ao pronto-socorro, apresentou hemiparesia esquerda e midríase a direita, seguido por rebaixamento do nível de consciência, no restante do exame físico se identificou apenas algumas escoriações em braços e pernas. O tipo de TCE e lateralidade, neste caso, é:",
    "gabaritoOficial": "D",
    "comentarioGeral": "O quadro clínico de traumatismo cranioencefálico com perda transitória da consciência seguida de recuperação plena (intervalo lúcido) e subsequente deterioração neurológica rápida é altamente característico do hematoma extradural (epidural), geralmente por ruptura da artéria meníngea média. A midríase à direita indica compressão ipsilateral do III nervo craniano por herniação do uncus à direita, enquanto a hemiparesia esquerda resulta da compressão do pedúnculo cerebral direito (vias motoras cruzam abaixo na decussação das pirâmides).",
    "perolaClinica": "Intervalo lúcido no TCE aponta para hematoma extradural; a midríase ocorre ipsilateralmente à lesão (III par) e a hemiparesia contralateralmente.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "American College of Surgeons — ATLS (Advanced Trauma Life Support), 10ª ed.",
      "Sabiston Textbook of Surgery"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Hematoma subdural à direita.",
        "explanation": "Incorreta: O hematoma subdural agudo decorre de ruptura de veias-ponte e cursa tipicamente com lesão parenquimatosa grave e rebaixamento progressivo sem o clássico intervalo lúcido.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Hematoma subdural à esquerda.",
        "explanation": "Incorreta: Além de não corresponder ao intervalo lúcido clássico do hematoma extradural, a midríase à direita localiza a lesão expansiva no hemisfério direito, e não no esquerdo.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Lesão axonal difusa.",
        "explanation": "Incorreta: A lesão axonal difusa manifesta-se por coma imediato e sustentado desde o trauma, sem intervalo lúcido e sem síndrome de herniação uncal focal precoce.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Hematoma extradural à direita.",
        "explanation": "Correta: O intervalo lúcido é clássico do hematoma extradural; a midríase paralítica ipsilateral (à direita) e a hemiparesia contralateral (à esquerda) localizam o hematoma extradural à direita.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "Hematoma extradural à esquerda.",
        "explanation": "Incorreta: Embora reconheça o hematoma extradural, erra a lateralidade, pois a midríase ocorre do mesmo lado da lesão (direita) e a hemiparesia do lado oposto (esquerda).",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico sindrômico e topográfico do hematoma extradural agudo no TCE.",
      "raciocinioChave": "Intervalo lúcido = hematoma extradural; midríase à direita = compressão ipsilateral do nervo oculomotor à direita; hemiparesia esquerda = compressão piramidal direita acima da decussação.",
      "armadilhaBanca": "Inverter a lateralidade guiando-se pela hemiparesia esquerda (que é contralateral) em vez da midríase direita (que é ipsilateral à lesão)."
    },
    "mapaDistratores": {
      "A": "Hematoma subdural agudo raramente apresenta intervalo lúcido clássico.",
      "B": "Erra tanto o compartimento (subdural) quanto o lado da lesão (esquerda em vez de direita).",
      "C": "Lesão axonal difusa provoca coma imediato sem intervalo lúcido.",
      "E": "Erra a lateralidade: a midríase ipsilateral indica hematoma à direita, não à esquerda."
    }
  },
  {
    "id": "q-uepa-2021-061",
    "code": "Q-UEPA21-0061",
    "numeroOriginal": 61,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Endócrina e Reprodutiva",
    "subtema": "Fisiologia do Ciclo Menstrual e Amenorreias",
    "temaSlug": "go-gineco-endocrino",
    "subtemaSlug": "go-gineco-endocrino-fisiologia-do-ciclo-menstrual-e-amenorreias",
    "tags": [
      "prolactinoma",
      "macroadenoma-hipofisario",
      "agonista-dopaminergico",
      "amenorreia-secundaria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 25 anos de idade, chega com queixa de ciclos irregularidade menstrual desde janeiro de 2020. Refere períodos de ausência de menstruação e nega comorbidades. Sem vida sexual ativa há 2 anos. Ao exame físico geral e ginecológico, nada digno de nota. Sua dosagem de prolactina está elevada (175 ng/dl) com dosagem de hormônios tireoidianos normais. Foi solicitada uma ressonância magnética de sela túrcica que revelou um macroadenoma hipofisário. Dentre as opções abaixo, a conduta mais adequada para o referido caso, é:",
    "gabaritoOficial": "A",
    "comentarioGeral": "Paciente jovem com irregularidade menstrual/amenorreia, prolactina elevada e macroadenoma hipofisário à ressonância magnética apresenta prolactinoma (descartado hipotireoidismo primário pelos hormônios tireoidianos normais). Tanto para micro quanto para macroprolactinomas, o tratamento de primeira escolha é clínico com agonistas da dopamina (cabergolina preferencialmente ou bromocriptina), que normalizam a prolactina e reduzem o volume tumoral.",
    "perolaClinica": "Agonistas dopaminérgicos (cabergolina/bromocriptina) são a primeira linha de tratamento para todos os prolactinomas, inclusive macroadenomas.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Endocrine Society — Diagnosis and Treatment of Hyperprolactinemia Clinical Practice Guideline",
      "FEBRASGO — Tratado de Ginecologia"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "uso de agonistas da dopamina.",
        "explanation": "Correta: Os agonistas da dopamina (como a cabergolina) inibem a secreção de prolactina e promovem redução tumoral acentuada, sendo primeira linha mesmo nos macroprolactinomas.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "radioterapia.",
        "explanation": "Incorreta: A radioterapia tem indicação excepcional apenas em tumores agressivos e refratários à terapia medicamentosa e cirúrgica.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "uso de agonistas do GnRH.",
        "explanation": "Incorreta: Agonistas do GnRH não atuam em lactotrofos e agravariam o estado hipoestrogênico da paciente.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "uso de contraceptivos hormonais orais.",
        "explanation": "Incorreta: Contraceptivos orais apenas induzem sangramento por privação sem tratar o macroadenoma hipofisário nem a causa da hiperprolactinemia.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "cirurgia.",
        "explanation": "Incorreta: A cirurgia transesfenoidal fica reservada aos casos de resistência ou intolerância aos agonistas dopaminérgicos ou emergência neuro-oftalmológica refratária.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Manejo terapêutico de primeira linha do macroprolactinoma.",
      "raciocinioChave": "Mesmo diante de um macroadenoma hipofisário (≥ 10 mm), quando a etiologia é prolactinoma, a terapia clínica com agonista dopaminérgico antecede e geralmente dispensa cirurgia.",
      "armadilhaBanca": "Indicar cirurgia transesfenoidal imediata pelo fato de o tumor ser um macroadenoma (conduta que seria válida para outros macroadenomas funcionantes ou não funcionantes com compressão, mas não para prolactinoma)."
    },
    "mapaDistratores": {
      "B": "Radioterapia é terapia de exceção para prolactinomas refratários.",
      "C": "Agonistas de GnRH não reduzem prolactina nem tamanho de prolactinomas.",
      "D": "Contraceptivos hormonais não tratam o tumor hipofisário subjacente.",
      "E": "Cirurgia não é primeira linha para prolactinoma, mesmo quando macroadenoma."
    }
  },
  {
    "id": "q-uepa-2021-062",
    "code": "Q-UEPA21-0062",
    "numeroOriginal": 62,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Geral e Uroginecologia",
    "subtema": "Úlceras Genitais e ISTs em Ginecologia",
    "temaSlug": "go-gineco-geral",
    "subtemaSlug": "go-gineco-geral-ulceras-genitais-e-ists-em-ginecologia",
    "tags": [
      "sifilis-primaria",
      "cancro-duro",
      "ulcera-genital",
      "penicilina-benzatina"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Mulher de 23 anos, refere relação sexual desprotegida. Ao exame ginecológico foi evidenciada lesão vulvar ulcerada única, indolor, com base endurecida e fundo limpo, linfonodos em região inguinal duros e indolores. Assinale o provável diagnóstico e o tratamento para este caso.",
    "gabaritoOficial": "B",
    "comentarioGeral": "Úlcera genital única, indolor, de base endurecida e fundo limpo, acompanhada de linfonodos inguinais duros e indolores, configura a apresentação clássica do cancro duro (sífilis primária), causado pelo Treponema pallidum. O tratamento de escolha, segundo o Ministério da Saúde (PCDT-IST), é a penicilina G benzatina 2,4 milhões UI por via intramuscular em dose única.",
    "perolaClinica": "Úlcera genital única + indolor + base endurecida + fundo limpo + linfonodos indolores = Sífilis primária (cancro duro), tratada com penicilina benzatina.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Protocolo Clínico e Diretrizes Terapêuticas para Atenção Integral às Pessoas com IST (PCDT-IST)",
      "FEBRASGO — Tratado de Ginecologia"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 14,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Cancro mole. Tratamento: Azitromicina",
        "explanation": "Incorreta: O cancro mole (Haemophilus ducreyi) produz úlceras múltiplas, dolorosas, de fundo sujo/purulento e linfadenopatia dolorosa que tende à fistulização.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Sífilis. Tratamento: Penicilina benzatina",
        "explanation": "Correta: A descrição corresponde ao cancro duro da sífilis primária, cujo tratamento de primeira escolha é a penicilina benzatina 2,4 milhões UI IM em dose única.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "Herpes Genital. Tratamento: Aciclovir",
        "explanation": "Incorreta: O herpes genital caracteriza-se por vesículas agrupadas que se rompem formando múltiplas úlceras rasas muito dolorosas.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Linfogranuloma venéreo. Tratamento: Doxiciclina",
        "explanation": "Incorreta: O linfogranuloma venéreo apresenta lesão primária fugaz frequentemente despercebida e evolui com linfadenopatia inguinal dolorosa e supurativa (bubão).",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Donovanose. Tratamento: Azitromicina",
        "explanation": "Incorreta: A donovanose causa úlcera crônica vegetante, friável e sangrante ('em carne viva'), geralmente sem adenopatia inguinal expressiva.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico sindrômico e etiológico das úlceras genitais (sífilis primária).",
      "raciocinioChave": "Associar os descritores patognomônicos do cancro duro (única, indolor, fundo limpo, base endurecida, adenopatia indolor) à sífilis e ao seu tratamento padrão (penicilina benzatina).",
      "armadilhaBanca": "Confundir cancro duro (sífilis) com cancro mole (Haemophilus ducreyi, doloroso e fundo sujo) ou donovanose (também indolor, porém vegetante e sem linfadenopatia)."
    },
    "mapaDistratores": {
      "A": "Cancro mole cursa com úlceras dolorosas e fundo purulento/sujo.",
      "C": "Herpes genital manifesta-se com vesículas e múltiplas úlceras dolorosas.",
      "D": "Linfogranuloma venéreo cursa com úlcera fugaz e bubão inguinal doloroso supurativo.",
      "E": "Donovanose apresenta lesões vegetantes crônicas sangrantes sem linfadenopatia marcada."
    }
  },
  {
    "id": "q-uepa-2021-063",
    "code": "Q-UEPA21-0063",
    "numeroOriginal": 63,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Endócrina e Reprodutiva",
    "subtema": "Planejamento Familiar e Anticoncepção",
    "temaSlug": "go-gineco-endocrino",
    "subtemaSlug": "go-gineco-endocrino-planejamento-familiar-e-anticoncepcao",
    "tags": [
      "larc",
      "anticoncepcao-na-adolescencia",
      "criterios-oms",
      "dispositivo-intrauterino"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 16 anos de idade, nuligesta, vem ao consultório referindo vida sexual ativa e desejo de método contraceptivo reversível de longa duração (LARC). De acordo com os Critérios de Elegibilidade da Organização Mundial de Saúde, assinale a alternativa que contém opções para a paciente.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Os métodos contraceptivos reversíveis de longa duração (LARC — Long-Acting Reversible Contraception) caracterizam-se por alta eficácia independente da adesão diária/mensal da usuária e compreendem os dispositivos intrauterinos (DIU de cobre e sistema intrauterino liberador de levonorgestrel) e o implante subdérmico de etonogestrel. Pelos Critérios de Elegibilidade Médica da OMS, adolescência e nuligestação não contraindicam nenhum desses métodos (categorias 1 ou 2).",
    "perolaClinica": "Os 3 métodos LARC são: DIU de cobre, SIU hormonal (levonorgestrel) e implante subdérmico — todos elegíveis (OMS categorias 1 ou 2) em adolescentes nuligestas.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Organização Mundial da Saúde (OMS) — Critérios Médicos de Elegibilidade para Uso de Contraceptivos",
      "FEBRASGO — Manual de Anticoncepção"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 14,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Sistema intrauterino liberador de hormônio, implante subcutâneo, injetável mensal.",
        "explanation": "Incorreta: O injetável mensal é método de curta duração (SARC), pois requer aplicação regular a cada 30 dias.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Injetável mensal, injetável trimestral, implante subcutâneo.",
        "explanation": "Incorreta: Os injetáveis mensal e trimestral não são considerados LARCs devido à necessidade de administrações repetidas em intervalos curtos.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Adesivo transdérmico, anel vaginal, injetável mensal.",
        "explanation": "Incorreta: Adesivo transdérmico, anel vaginal e injetável mensal são métodos hormonais combinados de curta duração.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Pílulas combinadas, pílulas com progestagênio isolado, pílulas combinadas de uso estendido.",
        "explanation": "Incorreta: Pílulas anticoncepcionais orais (combinadas ou isoladas) exigem tomada diária e são métodos de curta duração.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Sistema intrauterino liberador de hormônio, implante subcutâneo, dispositivo intrauterino de cobre.",
        "explanation": "Correta: Sistema intrauterino liberador de hormônio (SIU-LNG), implante subdérmico e DIU de cobre compõem exatamente os métodos LARC, todos seguros e elegíveis para adolescente de 16 anos nuligesta segundo a OMS.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Definição dos métodos LARC e elegibilidade contraceptiva em adolescentes nuligestas.",
      "raciocinioChave": "Identificar a única alternativa que contém exclusivamente os três métodos de longa duração (DIU de cobre, SIU hormonal e implante subdérmico), afastando injetáveis e métodos combinados de curta duração.",
      "armadilhaBanca": "Achar que o injetável trimestral é LARC ou acreditar erroneamente que DIU/SIU seriam contraindicados em adolescentes nuligestas."
    },
    "mapaDistratores": {
      "A": "Injetável mensal não é método reversível de longa duração (LARC).",
      "B": "Injetáveis mensais e trimestrais são métodos de curta duração.",
      "C": "Adesivo, anel e injetável mensal são métodos de curta duração.",
      "D": "Anticoncepcionais orais demandam uso diário e não são LARCs."
    }
  },
  {
    "id": "q-uepa-2021-064",
    "code": "Q-UEPA21-0064",
    "numeroOriginal": 64,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Oncologia Ginecológica e Mastologia",
    "subtema": "Doenças Benignas da Mama",
    "temaSlug": "go-onco-go",
    "subtemaSlug": "go-onco-go-doencas-benignas-da-mama",
    "tags": [
      "fibroadenoma",
      "nodulo-mamario-benigno",
      "bi-rads-3",
      "mastologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 27 anos de idade, retorna à consulta de rotina com exame ultrassonográfico evidenciando nódulo hipoecogênico, ovalado, com limites regulares e bem delimitados, de maior eixo paralelo à pele e sem sombra acústica posterior. Ao exame físico, a lesão é palpável e menor que 2cm, em quadrante superior lateral de mama direita, móvel, com consistência fibroelástica e indolor. Quando questionada de antecedentes mórbidos familiares, refere que avó paterna teve câncer de mama aos 68 anos, e que no momento não gostaria de passar por cirurgia. Neste caso a melhor conduta é:",
    "gabaritoOficial": "B",
    "comentarioGeral": "Paciente jovem (27 anos) com nódulo mamário palpável < 2 cm, móvel, fibroelástico e indolor, associado a ultrassonografia demonstrando nódulo hipoecogênico ovalado, circunscrito, com maior eixo paralelo à pele e sem sombra acústica posterior (BI-RADS 3), apresenta quadro típico de fibroadenoma. Como câncer de mama em avó paterna aos 68 anos não configura alto risco hereditário e a paciente não deseja cirurgia, a conduta padrão é o acompanhamento clínico e ultrassonográfico.",
    "perolaClinica": "Nódulo mamário com características clínicas e ultrassonográficas típicas de fibroadenoma (oval, circunscrito, paralelo à pele, < 2 cm em jovem sem alto risco) permite seguimento clínico-ultrassonográfico (BI-RADS 3).",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Tratado de Ginecologia (Mastologia)",
      "Colégio Brasileiro de Radiologia (CBR) — BI-RADS"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 14,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "uma vez que a paciente tem alto risco para câncer de mama, a conduta imediata é exérese cirúrgica do nódulo.",
        "explanation": "Incorreta: Parente de 2º grau (avó paterna) diagnosticada aos 68 anos não caracteriza alto risco familiar, e lesões típicas de fibroadenoma pequenas em mulheres jovens permitem conduta conservadora.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "é possível realizar acompanhamento clínico e ultrassonográfico, haja visto que a principal hipótese diagnóstica é de fibroadenoma.",
        "explanation": "Correta: A clínica e a ultrassonografia são clássicas de fibroadenoma (BI-RADS 3), permitindo acompanhamento clínico e ultrassonográfico seriado, respeitando a preferência da paciente.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "está indicada realização de mamografia, pois se trata de um nódulo suspeito e o método é o melhor para avaliar nódulos.",
        "explanation": "Incorreta: O nódulo descrito não apresenta características suspeitas e a mamografia não é o exame de escolha inicial em mulher de 27 anos devido à densidade mamária.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "indicar biópsia excisional do nódulo e pesquisa de linfonodos axilares com a finalidade de descartar malignidade de lesão suspeita.",
        "explanation": "Incorreta: Não há justificativa para biópsia excisional imediata nem para pesquisa de linfonodos axilares em nódulo tipicamente benigno.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "em se tratando de um nódulo anecóico, estaria indicada core biopsy para avaliação histológica.",
        "explanation": "Incorreta: O enunciado descreve nódulo hipoecogênico (sólido), e não anecoico (que corresponderia a cisto simples benigno BI-RADS 2, que tampouco exigiria core biopsy).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Conduta conservadora no fibroadenoma típico em mulher jovem e avaliação de risco familiar.",
      "raciocinioChave": "Integrar idade (27 anos), tamanho (< 2 cm), morfologia ultrassonográfica benigna (oval, circunscrito, eixo paralelo) e ausência de alto risco familiar (avó aos 68 anos) para validar o seguimento conservador.",
      "armadilhaBanca": "Supervalorizar o antecedente de câncer de mama em avó paterna pós-menopausa (68 anos) como critério de alto risco para indicar exérese cirúrgica imediata."
    },
    "mapaDistratores": {
      "A": "Avó paterna com câncer aos 68 anos não define alto risco hereditário nem obriga exérese de fibroadenoma típico.",
      "C": "O nódulo não é suspeito e mamografia não é o método preferencial aos 27 anos.",
      "D": "Exérese cirúrgica e avaliação axilar são desproporcionais para lesão benigna BI-RADS 3.",
      "E": "O nódulo é hipoecogênico (não anecoico) e não tem suspeição para exigir core biopsy obrigatória neste contexto."
    }
  },
  {
    "id": "q-uepa-2021-065",
    "code": "Q-UEPA21-0065",
    "numeroOriginal": 65,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Oncologia Ginecológica e Mastologia",
    "subtema": "Rastreamento e Lesões Precursoras do Colo Uterino",
    "temaSlug": "go-onco-go",
    "subtemaSlug": "go-onco-go-rastreamento-e-lesoes-precursoras-do-colo-uterino",
    "tags": [
      "hsil",
      "colposcopia",
      "rastreamento-colo-uterino",
      "lesao-intraepitelial"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 26 anos de idade, nuligesta, vida sexual ativa, sem uso de contraceptivos, refere 4 parceiros no último ano, sem uso de método de barreira, nega queixas ginecológicas. O exame preventivo para o câncer de colo uterino apresenta o laudo lesão intraepitelial escamosas cervical de alto grau (HSIL). A melhor conduta nesse caso, é:",
    "gabaritoOficial": "D",
    "comentarioGeral": "Diante de exame citopatológico do colo uterino com resultado de lesão intraepitelial escamosa de alto grau (HSIL), existe probabilidade substancial de lesão histológica de alto grau (NIC 2/3) ou neoplasia invasora inicial. Conforme as Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero (INCA/Ministério da Saúde), a conduta imediata obrigatória é o encaminhamento para colposcopia com biópsia dirigida das áreas anormais.",
    "perolaClinica": "Citologia cervical com HSIL impõe encaminhamento imediato para colposcopia e biópsia dirigida.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "INCA / Ministério da Saúde — Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero",
      "FEBRASGO — Tratado de Ginecologia"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 14,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Seguimento com exame de preventivo de 6/6 meses.",
        "explanation": "Incorreta: O seguimento citológico semestral é indicado para achados de baixo risco (como ASC-US em < 30 anos ou LSIL em jovens), jamais para HSIL.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Conização.",
        "explanation": "Incorreta: A conização não deve ser indicada às cegas antes da avaliação colposcópica que define a visibilidade da junção escamocolunar e a extensão da lesão.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Vacina quadrivalente para HPV.",
        "explanation": "Incorreta: A vacina contra HPV tem finalidade preventiva e não substitui a investigação diagnóstica nem trata lesões precursoras já presentes.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Realizar colposcopia e biópsia dirigida.",
        "explanation": "Correta: Segundo o protocolo do INCA/MS, toda citologia com resultado HSIL deve ser investigada imediatamente por colposcopia e biópsia dirigida.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "Cirurgia de Wertheim-Meigs.",
        "explanation": "Incorreta: A cirurgia de Wertheim-Meigs (histerectomia radical) é tratamento de carcinoma invasor de colo uterino, não sendo indicada apenas com laudo citológico de HSIL.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Conduta frente ao laudo citopatológico de HSIL no rastreamento do câncer de colo uterino.",
      "raciocinioChave": "HSIL na citologia exige confirmação histopatológica guiada por colposcopia (e não repetição de preventivo ou cirurgia imediata sem colposcopia).",
      "armadilhaBanca": "Indicar conização direta (pulando a etapa da colposcopia) ou controle semestral como se fosse LSIL."
    },
    "mapaDistratores": {
      "A": "Repetir preventivo em 6 meses atrasa o diagnóstico de lesão de alto grau (NIC 2/3) ou invasora.",
      "B": "Conização sem colposcopia prévia não é a conduta inicial recomendada.",
      "C": "Vacinação contra HPV não trata lesão intraepitelial de alto grau já instalada.",
      "E": "Wertheim-Meigs é cirurgia radical para câncer invasor confirmado, não para HSIL citológico."
    }
  },
  {
    "id": "q-uepa-2021-066",
    "code": "Q-UEPA21-0066",
    "numeroOriginal": 66,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Pré-Natal e Fisiologia Obstétrica",
    "subtema": "Assistência Pré-Natal de Baixo Risco",
    "temaSlug": "go-prenatal",
    "subtemaSlug": "go-prenatal-assistencia-pre-natal-de-baixo-risco",
    "tags": [
      "translucencia-nucal",
      "rastreamento-aneuploidias",
      "primeiro-trimestre",
      "pre-natal"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Primigesta, com 12 semanas de idade gestacional. Durante a consulta de pré-natal indaga qual seria a finalidade da medida chamada translucência nucal (TN), presente no exame ultrassonográfico morfológico de primeiro trimestre ao qual a mesma foi submetida. A resposta correta diante dessa indagação, é:",
    "gabaritoOficial": "B",
    "comentarioGeral": "A translucência nucal (TN) corresponde à coleção líquida subcutânea na região cervical posterior fetal medida pela ultrassonografia entre 11 semanas e 13 semanas e 6 dias (comprimento cabeça-nádega entre 45 e 84 mm). Trata-se de um método de rastreamento (não diagnóstico) para aneuploidias e síndromes genéticas fetais — especialmente trissomia do 21, 18 e 13 e síndrome de Turner — além de associar-se a cardiopatias congênitas.",
    "perolaClinica": "A translucência nucal (11 a 13+6 semanas) é exame de rastreamento de cromossomopatias e síndromes genéticas fetais, não um teste diagnóstico definitivo.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Tratado de Obstetrícia",
      "Fetal Medicine Foundation (FMF) — First Trimester Screening Guidelines"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 14,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "avaliação da integridade do sistema nervoso central.",
        "explanation": "Incorreta: A avaliação morfológica pormenorizada do sistema nervoso central ocorre sobretudo na ultrassonografia morfológica de segundo trimestre (20–24 semanas).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "método de rastreamento de doenças genéticas do embrião.",
        "explanation": "Correta: A medida da translucência nucal tem como finalidade principal o rastreamento de doenças genéticas e cromossomopatias do embrião/feto (como síndrome de Down), indicando pesquisa invasiva confirmatória quando alterada.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "avaliação da vitalidade fetal.",
        "explanation": "Incorreta: A vitalidade fetal é avaliada por frequência cardíaca fetal, perfil biofísico, cardiotocografia e Doppler, e não pela translucência nucal.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "diagnóstico precoce de meningomielocele.",
        "explanation": "Incorreta: A translucência nucal não visa ao diagnóstico precoce de mielomeningocele (avaliada pelo exame da coluna e sinais intracranianos específicos).",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "avaliação histológica embrionária.",
        "explanation": "Incorreta: A ultrassonografia é exame de imagem não invasivo e não realiza análise histológica embrionária.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Finalidade clínica da medida da translucência nucal no pré-natal de primeiro trimestre.",
      "raciocinioChave": "Distinguir claramente que a translucência nucal é ferramenta de rastreamento de cromossomopatias/doenças genéticas, não de vitalidade ou análise histológica.",
      "armadilhaBanca": "Confundir rastreamento genético com avaliação de vitalidade fetal ou diagnóstico direto de defeitos abertos do tubo neural."
    },
    "mapaDistratores": {
      "A": "A avaliação detalhada do SNC é feita principalmente na morfológica de 2º trimestre.",
      "C": "Translucência nucal não mede vitalidade fetal.",
      "D": "Mielomeningocele não é o alvo diagnóstico específico da medida da translucência nucal.",
      "E": "Ultrassonografia não fornece avaliação histológica."
    }
  },
  {
    "id": "q-uepa-2021-067",
    "code": "Q-UEPA21-0067",
    "numeroOriginal": 67,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Síndromes Hipertensivas e Metabólicas na Gestação",
    "subtema": "Pré-Eclâmpsia, Eclâmpsia e Síndrome HELLP",
    "temaSlug": "go-shg",
    "subtemaSlug": "go-shg-pre-eclampsia-eclampsia-e-sindrome-hellp",
    "tags": [
      "iminencia-de-eclampsia",
      "sulfato-de-magnesio",
      "hidralazina",
      "betametasona"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Primigesta com idade gestacional de 33 semanas, deu entrada no pronto-socorro com queixa de cefaleia intensa e dor epigástrica, iniciados há 1 hora. Relatou ganho de peso de 6 kg no último mês. Ao exame, a altura uterina era de 32 cm, a frequência cardíaca fetal de 132 bpm, não havia dinâmica uterina, os membros inferiores, mãos e rosto estavam inchados. PA: 180 x 120 mmHg. A conduta que deve ser realizada neste caso, é:",
    "gabaritoOficial": "E",
    "comentarioGeral": "Gestante de 33 semanas com hipertensão grave (PA 180x120 mmHg), ganho ponderal excessivo, edema generalizado, cefaleia intensa e epigastralgia apresenta quadro clínico de pré-eclâmpsia com sinais de gravidade (iminência de eclâmpsia). A conduta imediata envolve: (1) controle da emergência hipertensiva com anti-hipertensivo EV (hidralazina 5 mg EV); (2) prevenção de convulsões com sulfato de magnésio (4 g EV de ataque + manutenção); (3) solicitação de exames laboratoriais para pesquisar síndrome HELLP e lesão de órgão-alvo; e (4) corticoterapia antenatal (betametasona 12 mg IM) para maturação pulmonar fetal antes da resolução.",
    "perolaClinica": "Iminência de eclâmpsia + PA ≥ 160/110 mmHg em < 34 semanas: estabilizar com hidralazina EV + sulfato de magnésio + exames de gravidade + betametasona IM antes da interrupção.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Manual de Gestação de Alto Risco",
      "FEBRASGO — Protocolo de Pré-Eclâmpsia / Eclâmpsia"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 14,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "dipirona, omeprazol e metildopa 500 mg. Solicitar exames laboratoriais para pré- eclâmpsia.",
        "explanation": "Incorreta: Metildopa oral é inadequada para crise hipertensiva grave (180x120 mmHg), além de omitir sulfato de magnésio em paciente com cefaleia e epigastralgia.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Diazepam 10 mg EV, dipirona e metildopa 500 mg. Solicitar exames laboratoriais para pré-eclâmpsia.",
        "explanation": "Incorreta: Diazepam não é anticonvulsivante de escolha na eclâmpsia/iminência de eclâmpsia pelo risco de depressão neonatal e inferioridade frente ao sulfato de magnésio, além de omitir hidralazina.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Hidralazina 5 mg e dipirona EV, solicitar exames laboratoriais para pré-eclâmpsia e iniciar betametasona 12 mg IM.",
        "explanation": "Incorreta: Embora inclua hidralazina, exames e betametasona, omite o sulfato de magnésio, droga indispensável e prioritária diante de iminência de eclâmpsia.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Hidralazina 5 mg EV, solicitar exames laboratoriais para pré-eclâmpsia e interromper a gravidez por cesariana imediatamente.",
        "explanation": "Incorreta: Interromper por cesariana imediata sem prévia estabilização com sulfato de magnésio eleva o risco de convulsão eclâmptica intraoperatória e morbidade materna.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Hidralazina 5 mg EV, solicitar exames laboratoriais para pré-eclâmpsia, iniciar sulfato de magnésio 4 g de dose de ataque e a seguir dose de manutenção, e betametasona 12 mg IM.",
        "explanation": "Correta: Contempla integralmente o protocolo de urgência obstétrica: hidralazina 5 mg EV para crise hipertensiva, exames laboratoriais para pré-eclâmpsia/HELLP, sulfato de magnésio (4 g ataque + manutenção) e betametasona 12 mg IM às 33 semanas.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Protocolo completo de estabilização na iminência de eclâmpsia pré-termo (< 34 semanas) com crise hipertensiva.",
      "raciocinioChave": "Cefaleia + epigastralgia = iminência de eclâmpsia (exige MgSO4); PA 180x120 = crise hipertensiva (exige hidralazina EV); IG 33 semanas = indicação de corticoide (betametasona) se possível estabilizar antes do parto.",
      "armadilhaBanca": "Escolher a alternativa C (que traz hidralazina e betametasona, mas esquece o sulfato de magnésio) ou D (cesariana imediata sem sulfato de magnésio prévio)."
    },
    "mapaDistratores": {
      "A": "Metildopa não trata crise hipertensiva aguda e falta sulfato de magnésio.",
      "B": "Diazepam é contraindicado como substituto do sulfato de magnésio.",
      "C": "Falta o sulfato de magnésio, obrigatório na iminência de eclâmpsia.",
      "D": "Cesariana imediata sem estabilização com sulfato de magnésio aumenta o risco de eclâmpsia e complicações."
    }
  },
  {
    "id": "q-uepa-2021-068",
    "code": "Q-UEPA21-0068",
    "numeroOriginal": 68,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Parto, Prematuridade e Puerpério",
    "subtema": "Partograma e Distocias",
    "temaSlug": "go-parto",
    "subtemaSlug": "go-parto-partograma-e-distocias",
    "tags": [
      "partograma",
      "parada-secundaria-da-descida",
      "desproporcao-cefalopelvica",
      "cesarea"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Primigesta, 29 anos, 41 semanas de gestação, apresenta evolução do trabalho de parto segundo partograma abaixo. Altura uterina 39 cm, avaliação da bacia: conjugado diagonal: 11,0 cm; espinhas ciáticas salientes, bituberoso: 10 cm e ângulo subpúbico < 90°. À meia-noite, foi instalada analgesia peridural contínua. Considerando a avaliação realizada às 3:00 h, o diagnóstico do partograma e a conduta, RESPECTIVAMENTE, são:",
    "gabaritoOficial": "D",
    "comentarioGeral": "O partograma mostra dilatação cervical completa (10 cm) desde as 24h mantida até as 3h, com a apresentação fetal estacionada no plano +2 de De Lee durante essas 3 horas consecutivas, apesar de contrações uterinas efetivas (≥ 4 contrações/10 min com duração ≥ 40s) e bolsa rota às 24h com líquido claro — caracterizando parada secundária da descida. Associada à pelve clinicamente estreitada (conjugado diagonal de 11,0 cm, espinhas ciáticas salientes e ângulo subpúbico < 90°) e altura uterina de 39 cm, há desproporção cefalopélvica, contraindicando parto instrumental e impondo cesariana.",
    "perolaClinica": "Dilatação completa (10 cm) com apresentação parada no mesmo plano de De Lee por ≥ 1–2 horas apesar de dinâmica eficaz define parada secundária da descida; se associada a vício pélvico/DCP, indica cesariana.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Tratado de Obstetrícia",
      "Ministério da Saúde — Diretrizes Nacionais de Assistência ao Parto Normal"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 15,
    "hasPdfFigure": true,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "clinicalImage": {
      "url": "/assets/exams/uepa-2021/q068.png",
      "modality": "Partograma",
      "caption": "Partograma mostrando dilatação cervical completa (10 cm) mantida às 24h, 1h e 3h com apresentação fetal estacionada no plano +2 de De Lee nesse intervalo, apesar de contrações uterinas efetivas e bolsa rota às 24h com líquido claro.",
      "aspectRatio": "1:1"
    },
    "alternativas": [
      {
        "letter": "A",
        "text": "parada secundária da descida / aplicação do fórcipe de Kielland.",
        "explanation": "Incorreta: Embora acerte o diagnóstico de parada secundária da descida, o fórcipe de Kielland é contraindicado na desproporção cefalopélvica evidenciada pelo estreitamento pélvico clínico (conjugado diagonal 11,0 cm, espinhas salientes, ângulo < 90°).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "parada secundária da rotação / realização da cesárea.",
        "explanation": "Incorreta: O partograma demonstra estagnação do plano de descida (+2 de De Lee) por 3 horas após dilatação total, o que caracteriza parada secundária da descida.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "período pélvico prolongado / ultimação do parto com o vácuo-extrator.",
        "explanation": "Incorreta: No período pélvico prolongado ocorre descida progressiva lenta, e não parada completa em +2 de De Lee por 3 horas; além disso, o vácuo-extrator é contraindicado diante de suspeita de desproporção cefalopélvica.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "parada secundária da descida / realização da cesárea.",
        "explanation": "Correta: O registro gráfico confirma parada secundária da descida (3 horas com dilatação de 10 cm e altura fetal fixa em +2 de De Lee com contrações eficazes), e os sinais clínicos de bacia estreitada indicam cesariana por desproporção cefalopélvica.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "parada secundária da rotação / aplicação do fórcipe de Kielland.",
        "explanation": "Incorreta: Erra tanto na classificação da distocia evidenciada no partograma quanto na indicação de fórcipe de Kielland em pelve clinicamente desfavorável.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Leitura de partograma (parada secundária da descida) e contraindicação ao parto instrumental na desproporção cefalopélvica.",
      "raciocinioChave": "Verificar no partograma que os triângulos (dilatação) atingiram 10 cm às 24h enquanto os círculos (descida) permaneceram imóveis em +2 de De Lee de 24h às 3h com dinâmica adequada; somando bacia estreitada, indica-se cesárea.",
      "armadilhaBanca": "Indicar fórcipe de Kielland (alternativa A) por enxergar apresentação baixa (+2 de De Lee) sem considerar os achados de vício pélvico descritos no enunciado."
    },
    "mapaDistratores": {
      "A": "Fórcipe é contraindicado quando há evidência clínica de desproporção cefalopélvica.",
      "B": "Confunde parada secundária da descida (ausência de progressão do plano de De Lee) com parada secundária da rotação.",
      "C": "Não é período pélvico prolongado (descida ausente por 3h) e o vácuo-extrator é contraindicado na DCP.",
      "E": "Erra o diagnóstico no partograma e propõe fórcipe em bacia desfavorável."
    }
  },
  {
    "id": "q-uepa-2021-069",
    "code": "Q-UEPA21-0069",
    "numeroOriginal": 69,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Sangramentos da Gestação",
    "subtema": "Abortamento e Incompetência Istmocervical",
    "temaSlug": "go-sangramento",
    "subtemaSlug": "go-sangramento-abortamento-e-incompetencia-istmocervical",
    "tags": [
      "abortamento-incompleto",
      "curetagem-uterina",
      "sangramento-primeiro-trimestre",
      "obstetricia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente 30 anos de idade, no decorrer de 11 semanas de gestação. Queixa de dor em baixo ventre e sangramento genital de pequeno volume. Ao exame físico observou-se útero intrapélvico e não palpável, colo com 2cm de dilatação. B-hCG positivo. A ultrassonografia evidencia espessamento endometrial de 25mm e descreve imagem sugestiva de restos ovulares. O diagnóstico e conduta adequada neste caso, é:",
    "gabaritoOficial": "C",
    "comentarioGeral": "Gestante de 11 semanas com dor em baixo ventre, sangramento genital, colo uterino pérvio (2 cm) e ultrassonografia mostrando espessamento endometrial de 25 mm com restos ovulares apresenta diagnóstico clássico de abortamento incompleto. A conduta padrão é o esvaziamento uterino cirúrgico por curetagem uterina (ou AMIU até 12 semanas).",
    "perolaClinica": "Colo aberto + restos ovulares/eco endometrial > 15 mm no 1º trimestre = Abortamento incompleto, tratado com esvaziamento uterino (AMIU ou curetagem).",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Tratado de Obstetrícia",
      "Ministério da Saúde — Atenção Humanizada ao Abortamento"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 15,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Mola hidatiforme; realizar vácuo-aspiração.",
        "explanation": "Incorreta: A mola hidatiforme cursa com útero aumentado além do esperado para a IG, β-hCG muito elevado e imagem ultrassonográfica vesicular ('em tempestade de neve'), e não apenas restos ovulares.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Abortamento completo; realizar AMIU.",
        "explanation": "Incorreta: No abortamento completo o colo já se encontra fechado e o útero vazio (endométrio < 15 mm), dispensando AMIU ou curetagem.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Abortamento incompleto; realizar curetagem uterina.",
        "explanation": "Correta: A presença de colo dilatado (2 cm) e imagem ultrassonográfica sugestiva de restos ovulares (endométrio de 25 mm) caracteriza abortamento incompleto, indicando esvaziamento uterino por curetagem.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Gestação em curso; conduta expectante.",
        "explanation": "Incorreta: Diante de restos ovulares sem embrião vivo e colo pérvio, não se trata de gestação viável em curso.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Incompetência istmocervical; realizar cerclagem.",
        "explanation": "Incorreta: A incompetência istmocervical manifesta-se no segundo trimestre com dilatação cervical indolor e bolsa protrusa com feto vivo, sem restos ovulares.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico diferencial e manejo das formas clínicas de abortamento no primeiro trimestre.",
      "raciocinioChave": "Colo dilatado + restos ovulares na USG = abortamento incompleto -> esvaziamento uterino.",
      "armadilhaBanca": "Confundir com abortamento completo pareado com AMIU (B), quando o colo aberto e restos ovulares definem abortamento incompleto."
    },
    "mapaDistratores": {
      "A": "Faltam achados característicos de mola hidatiforme (útero aumentado, vesículas difusas).",
      "B": "Abortamento completo não apresenta restos ovulares nem indicação de AMIU.",
      "D": "Não há gestação viável em curso quando há apenas restos ovulares e colo pérvio.",
      "E": "Incompetência istmocervical ocorre no 2º trimestre com feto vivo, não com restos ovulares às 11 semanas."
    }
  },
  {
    "id": "q-uepa-2021-070",
    "code": "Q-UEPA21-0070",
    "numeroOriginal": 70,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Endócrina e Reprodutiva",
    "subtema": "Fisiologia do Ciclo Menstrual e Amenorreias",
    "temaSlug": "go-gineco-endocrino",
    "subtemaSlug": "go-gineco-endocrino-fisiologia-do-ciclo-menstrual-e-amenorreias",
    "tags": [
      "sindrome-de-sheehan",
      "necrose-hipofisaria",
      "amenorreia-secundaria",
      "hemorragia-pos-parto"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 27 anos, primigesta, encaminhada ao ambulatório de ginecologia da Universidade do Estado do Pará, teve parto normal há 9 meses, com forte sangramento devido a descolamento prematuro da placenta. Devido ao forte sangramento, a paciente recebeu três unidades de glóbulos vermelhos. A paciente relatou não ter menstruado desde o parto, não ter amamentado, nem produzido leite materno. Não faz uso de drogas ilícitas, nega dores de cabeça e anormalidades visuais. Traz teste gonadotrofína coriôníca (ß-HCG) negativo. Diante dessa situação clínica. A melhor hipótese diagnóstica e as possíveis complicações secundárias ao diagnóstico, são:",
    "gabaritoOficial": "A",
    "comentarioGeral": "A síndrome de Sheehan decorre da necrose isquêmica da adeno-hipófise (hipófise anterior) desencadeada por choque hipovolêmico e hemorragia obstétrica grave periparto. Manifesta-se classicamente por agalactia (falha da lactação por deficiência de prolactina) e amenorreia secundária (hipogonadismo hipogonadotrófico), podendo evoluir com pan-hipopituitarismo incluindo hipotireoidismo central e insuficiência adrenal secundária.",
    "perolaClinica": "Hemorragia grave no parto + agalactia + amenorreia secundária = Síndrome de Sheehan (necrose da hipófise anterior com hipotireoidismo e insuficiência adrenal secundários).",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Tratado de Ginecologia",
      "Williams Textbook of Endocrinology"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 15,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Síndrome de Sheehan; hipotireoidismo e insuficiência adrenal.",
        "explanation": "Correta: O antecedente de sangramento obstétrico maciço por DPP com transfusão seguido de agalactia e amenorreia secundária é clássico da síndrome de Sheehan, cujas complicações endócrinas incluem hipotireoidismo central e insuficiência adrenal secundária.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "Necrose hipofisária posterior; hipertireoidismo e insuficiência adrenal.",
        "explanation": "Incorreta: A síndrome de Sheehan compromete a hipófise anterior (adeno-hipófise), não a posterior, e causa hipotireoidismo em vez de hipertireoidismo.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Síndrome de Asherman; hipertiroidismo e elevação de gonadotrofinas.",
        "explanation": "Incorreta: A síndrome de Asherman (sinéquias uterinas) provoca amenorreia, mas não cursa com agalactia pós-parto nem com hipertireoidismo.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Aderências intrauterinas; hipotireoidismo e redução de gonadotrofinas.",
        "explanation": "Incorreta: Aderências intrauterinas (Asherman) não justificam a ausência de produção láctea nem provocam hipotireoidismo e redução de gonadotrofinas.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Necrose hipofisária anterior; hipertireoidismo e excesso de hormônios hipofisários.",
        "explanation": "Incorreta: Embora ocorra necrose da hipófise anterior, há déficit (e não excesso) dos hormônios tróficos hipofisários, resultando em hipotireoidismo e hipocortisolismo.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico clínico e repercussões endócrinas da síndrome de Sheehan.",
      "raciocinioChave": "Associar hemorragia obstétrica grave (DPP + 3 concentrados de hemácias) à tríade agalactia + amenorreia secundária -> necrose da adeno-hipófise (Sheehan) -> deficiência de TSH e ACTH (hipotireoidismo + insuficiência adrenal).",
      "armadilhaBanca": "Confundir com síndrome de Asherman (que também causa amenorreia secundária pós-parto/curetagem, mas preserva lactação e eixo hipotálamo-hipofisário) ou trocar hipotireoidismo por hipertireoidismo."
    },
    "mapaDistratores": {
      "B": "A lesão é na hipófise anterior e causa hipotireoidismo, não hipertireoidismo.",
      "C": "Síndrome de Asherman não causa agalactia nem hipertireoidismo.",
      "D": "Aderências intrauterinas não explicam agalactia, hipotireoidismo nem hipogonadotropismo.",
      "E": "Necrose da hipófise anterior leva a hipopituitarismo (deficiência hormonal), nunca excesso."
    }
  },
  {
    "id": "q-uepa-2021-071",
    "code": "Q-UEPA21-0071",
    "numeroOriginal": 71,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Sangramentos da Gestação",
    "subtema": "Placenta Prévia, Acretismo e Vasa Prévia",
    "temaSlug": "go-sangramento",
    "subtemaSlug": "go-sangramento-placenta-previa-acretismo-e-vasa-previa",
    "tags": [
      "placenta-previa-centro-total",
      "cesariana",
      "sangramento-terceiro-trimestre",
      "obstetricia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Multípara, 33 anos de idade, com 4 partos normais anteriores, 39 semanas de gestação. Relata que apresentou vários episódios de pequeno sangramento vaginal vermelho vivo desde o sexto mês de gestação. Exame físico: hipocorada 1+/4, PA= 100/60 mmhg, pulso =98 ppm, tônus uterino normal, dinâmica uterina com 3 contrações fortes em 10 minutos, contorno uterino normal, batimentos cardíacos fetais=125 bpm, presença de sangramento uterino ativo, colo médio centralizado pérvio para 5 cm, sendo observado tecido placentário obstruindo todo o orifício interno do colo uterino. Considerando a principal hipótese diagnóstica diante do quadro clínico é correto afirmar, que:",
    "gabaritoOficial": "E",
    "comentarioGeral": "Sangramento vaginal vermelho-vivo recorrente e indolor na segunda metade da gestação, associado a tônus uterino normal, vitalidade fetal preservada e tecido placentário obstruindo integralmente o orifício interno do colo uterino, confirma o diagnóstico de placenta prévia centro-total. Diante de trabalho de parto ativo e sangramento às 39 semanas, a via de parto vaginal é absolutamente contraindicada, impondo-se cesariana imediata.",
    "perolaClinica": "Placenta prévia centro-total (obstruindo todo o orifício interno do colo) em trabalho de parto é indicação absoluta de cesariana imediata.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Tratado de Obstetrícia",
      "Zugaib Obstetrícia"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 15,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "trata-se de descolamento prematuro de placenta devendo-se realizar cesariana imediatamente.",
        "explanation": "Incorreta: No descolamento prematuro de placenta há tipicamente dor abdominal súbita, hipertonia uterina e frequentemente sofrimento fetal, sem interposição placentária no orifício interno.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "trata-se de rotura uterina subclínica, devendo-se realizar laparotomia exploradora imediatamente.",
        "explanation": "Incorreta: A rotura uterina cursa com dor intensa, alteração do contorno uterino, parada das contrações e comprometimento fetal grave, não correspondendo ao quadro.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "trata-se de placenta de inserção baixa (placenta previa), devendo-se solicitar ultrassonografia, fazer controle de anemia materna e de vitalidade fetal.",
        "explanation": "Incorreta: Tecido placentário obstruindo todo o orifício interno define placenta prévia centro-total (e não apenas inserção baixa), e no termo em trabalho de parto ativo com sangramento não se adota conduta conservadora.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "trata-se de descolamento prematuro de placenta, iniciar misoprostol.",
        "explanation": "Incorreta: Não há descolamento prematuro de placenta, e o uso de misoprostol para indução em placenta prévia centro-total provocaria hemorragia catastrófica.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "trata-se de placenta prévia centro total e trabalho de parto, devendo-se realizar cesariana imediatamente.",
        "explanation": "Correta: A obstrução completa do orifício interno cervical pelo tecido placentário em gestante de 39 semanas com dinâmica uterina confirma placenta prévia centro-total em trabalho de parto, indicando cesariana imediata.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico diferencial dos sangramentos do terceiro trimestre (placenta prévia centro-total vs. DPP) e via de parto.",
      "raciocinioChave": "Tônus uterino normal + sangramento vermelho-vivo indolor recorrente + placenta cobrindo totalmente o orifício interno = placenta prévia centro-total -> cesariana imediata.",
      "armadilhaBanca": "Tratar como placenta de inserção baixa passível de conduta expectante ou confundir com descolamento prematuro de placenta."
    },
    "mapaDistratores": {
      "A": "Tônus uterino normal e ausência de dor intensa afastam DPP clássico.",
      "B": "Contorno uterino normal e FCF 125 bpm com dinâmica mantida afastam rotura uterina.",
      "C": "Obstrução total do orifício interno é placenta prévia centro-total e exige cesárea imediata no trabalho de parto.",
      "D": "Misoprostol é formalmente contraindicado na placenta prévia centro-total."
    }
  },
  {
    "id": "q-uepa-2021-072",
    "code": "Q-UEPA21-0072",
    "numeroOriginal": 72,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Parto, Prematuridade e Puerpério",
    "subtema": "Rotura Prematura de Membranas Ovulares",
    "temaSlug": "go-parto",
    "subtemaSlug": "go-parto-rotura-prematura-de-membranas-ovulares",
    "tags": [
      "corioamnionite",
      "rpmo",
      "inducao-do-parto",
      "antibioticoterapia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Primigesta, 28 anos de idade, 34 semanas de gestação, perdendo líquido via vaginal há 2 semanas, queixa-se de febre e dor em baixo ventre há 24 horas. Ao exame físico: PA= 110/70 mmHg, febril (temperatura axilar= 39 ºC), frequência cardíaca materna de 112 bpm, conteúdo vaginal com odor fétido, dinâmica uterina ausente e colo impérvio. A cardiotocografia fetal é normal (categoria 1 ou tranquilizadora). Os exames da admissão da paciente mostravam proteína C reativa elevada e leucocitose com desvio para esquerda. Considerando o diagnóstico mais provável, a conduta correta dentre as alternativas abaixo é:",
    "gabaritoOficial": "A",
    "comentarioGeral": "Gestante de 34 semanas com rotura prematura de membranas ovulares (RPMO) há 2 semanas evoluindo com febre (39 °C), taquicardia materna (112 bpm), dor em baixo ventre, líquido amniótico fétido, leucocitose com desvio à esquerda e PCR elevada apresenta diagnóstico de corioamnionite clínica. O tratamento definitivo exige antibioticoterapia endovenosa de amplo espectro imediata e resolução da gestação, dando preferência à indução do parto vaginal (misoprostol/ocitocina) quando a cardiotocografia é tranquilizadora (categoria 1).",
    "perolaClinica": "Corioamnionite exige parto imediato + antibioticoterapia de amplo espectro, sendo preferida a indução do parto vaginal se a vitalidade fetal estiver preservada (CTG categoria 1).",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Protocolo de Rotura Prematura de Membranas",
      "ACOG Committee Opinion — Intrapartum Management of Intraamniotic Infection"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 16,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "iniciar indução do trabalho de parto com misoprostol e antibioticoterapia de amplo espectro.",
        "explanation": "Correta: Na corioamnionite com cardiotocografia categoria 1 e colo fechado, deve-se iniciar antibioticoterapia de amplo espectro e induzir o trabalho de parto (ex.: misoprostol), evitando cesariana desnecessária que eleva o risco infeccioso materno.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "indicar cesariana imediatamente devido risco imediato de óbito fetal e iniciar ampicilina isolada.",
        "explanation": "Incorreta: A corioamnionite não indica cesariana imediata quando a cardiotocografia é tranquilizadora, além de ampicilina isolada ser insuficiente para cobertura polimicrobiana.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "iniciar corticóide para maturação pulmonar fetal e iniciar ampicilina isolada.",
        "explanation": "Incorreta: Corticoterapia para postergar o parto em conduta expectante é contraindicada na vigência de infecção intra-amniótica declarada, e ampicilina isolada não fornece cobertura adequada.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "indicar cesariana imediatamente devido risco de óbito fetal e iniciar antibioticoterapia de amplo espectro.",
        "explanation": "Incorreta: Apesar de indicar corretamente antibioticoterapia de amplo espectro, erra ao indicar cesariana imediata diante de feto com cardiotocografia categoria 1.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "iniciar indução do trabalho de parto com misoprostol e iniciar ampicilina isolada.",
        "explanation": "Incorreta: Acerta na indução do parto, porém ampicilina isolada não cobre bacilos Gram-negativos e anaeróbios na corioamnionite (que requer esquema amplo, como ampicilina + gentamicina).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Conduta obstétrica e antimicrobiana na corioamnionite após RPMO.",
      "raciocinioChave": "Identificar a corioamnionite pelos critérios de Gibbs (febre + taquicardia materna + dor uterina + líquido fétido + leucocitose); associar resolução imediata por via preferencialmente vaginal (CTG categoria 1) + antibiótico de amplo espectro.",
      "armadilhaBanca": "Assinalar cesariana imediata (D) por acreditar que infecção intra-amniótica exige parto operatório de urgência, quando na verdade a via vaginal é preferida se não houver sofrimento fetal."
    },
    "mapaDistratores": {
      "B": "Cesariana não é obrigatória com CTG categoria 1 e ampicilina isolada é insuficiente.",
      "C": "Conduta expectante com corticoide é contraindicada na corioamnionite.",
      "D": "Via vaginal induzida é preferível à cesariana na ausência de sofrimento fetal ou contraindicação obstétrica.",
      "E": "Ampicilina isolada não tem espectro suficiente para tratar corioamnionite."
    }
  },
  {
    "id": "q-uepa-2021-073",
    "code": "Q-UEPA21-0073",
    "numeroOriginal": 73,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Síndromes Hipertensivas e Metabólicas na Gestação",
    "subtema": "Pré-Eclâmpsia, Eclâmpsia e Síndrome HELLP",
    "temaSlug": "go-shg",
    "subtemaSlug": "go-shg-pre-eclampsia-eclampsia-e-sindrome-hellp",
    "tags": [
      "iminencia-de-eclampsia",
      "restricao-de-crescimento-fetal",
      "oligoamnio",
      "pre-eclampsia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Primigesta, 23 anos de idade, 35 semanas de gestação, passou a apresentar hipertensão arterial desde a 26ª semana de gravidez, controlada com uso de metildopa, comparece a consulta de pré-natal referindo cefaléia e visão turva. Nega hipertensão arterial antes da gestação. Exame físico: pressão arterial= 170/ 110 mmHg. dinâmica uterina ausente, tônus uterino normal, Batimentos cardíacos fetais= 125 bpm, colo uterino impérvio. Traz os seguintes exames realizados há 1 dia: • Ultrassonografia obstétrica com doppler: peso fetal= 1500 g (percentil menor que 5), índice de líquido amniótico (ILA)= 4 cm, placenta grau III. • Proteinúria de 24 horas= 1200 mg Com base no caso descrito acima é possível se obter as seguintes impressões diagnósticas:",
    "gabaritoOficial": "D",
    "comentarioGeral": "Primigesta sem hipertensão prévia que desenvolve hipertensão após a 20ª semana (26ª semana) associada a proteinúria significativa (1.200 mg/24h), PA de 170/110 mmHg e sintomas premonitórios neurológicos (cefaleia e visão turva) apresenta pré-eclâmpsia grave em iminência de eclâmpsia. Na avaliação fetal às 35 semanas, o peso estimado de 1.500 g (< percentil 5) define restrição do crescimento fetal (RCF) e o índice de líquido amniótico de 4 cm (< 5 cm) caracteriza oligoâmnio.",
    "perolaClinica": "Hipertensão pós-20 semanas + proteinúria ≥ 300 mg/24h + cefaleia/escotomas = iminência de eclâmpsia; peso fetal < p5 = RCF; ILA < 5 cm = oligoâmnio.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Tratado de Obstetrícia",
      "Ministério da Saúde — Manual de Gestação de Alto Risco"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 16,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "hipertensão arterial crônica, restrição do crescimento fetal e oligoâmnio.",
        "explanation": "Incorreta: O início da hipertensão na 26ª semana em paciente previamente normotensa com proteinúria de 1.200 mg/24h e sintomas visuais/cefaleia define pré-eclâmpsia com iminência de eclâmpsia, não hipertensão crônica.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "pré-eclâmpsia, restrição do crescimento fetal e normohidrâmnio.",
        "explanation": "Incorreta: Subestima os sintomas neurológicos de iminência de eclâmpsia e classifica erroneamente ILA de 4 cm como normoidrâmnio (o limite normal inferior é 5 cm).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "pré-eclâmpsia, peso esperado para a idade gestacional e oligoâmnio.",
        "explanation": "Incorreta: Omite a iminência de eclâmpsia e erra ao considerar 1.500 g (< p5) às 35 semanas como peso esperado para a idade gestacional.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "iminência de eclâmpsia, restrição do crescimento fetal e oligoâmnio.",
        "explanation": "Correta: Reúne os três diagnósticos exatos do caso: iminência de eclâmpsia (PA 170/110 mmHg, proteinúria 1.200 mg/24h, cefaleia e turvação visual), restrição do crescimento fetal (peso < percentil 5) e oligoâmnio (ILA = 4 cm < 5 cm).",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "iminência de eclâmpsia, restrição do crescimento fetal e normohidrâmnio.",
        "explanation": "Incorreta: Um índice de líquido amniótico (ILA) de 4 cm encontra-se abaixo de 5 cm, definindo oligoâmnio e não normoidrâmnio.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico integrado de pré-eclâmpsia grave (iminência de eclâmpsia) e insuficiência placentária (RCF e oligoâmnio).",
      "raciocinioChave": "Checar os três eixos: materno (cefaleia + visão turva + PA 170/110 + proteinúria = iminência de eclâmpsia), crescimento fetal (p < 5 = RCF) e líquido amniótico (ILA 4 cm < 5 cm = oligoâmnio).",
      "armadilhaBanca": "Confundir os pontos de corte do ILA (< 5 cm = oligoâmnio) ou deixar de classificar cefaleia e visão turva como iminência de eclâmpsia."
    },
    "mapaDistratores": {
      "A": "Hipertensão surgida após 20 semanas com proteinúria e sintomas cerebrais não é HAS crônica.",
      "B": "Ignora iminência de eclâmpsia e erra o conceito de oligoâmnio (ILA < 5 cm).",
      "C": "Ignora iminência de eclâmpsia e peso fetal abaixo do percentil 5.",
      "E": "ILA de 4 cm define oligoâmnio, não normoidrâmnio."
    }
  },
  {
    "id": "q-uepa-2021-074",
    "code": "Q-UEPA21-0074",
    "numeroOriginal": 74,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Intercorrências Clínicas e Infecciosas na Gestação",
    "subtema": "ITU, Tromboembolismo e Intercorrências Clínicas",
    "temaSlug": "go-intercorrencias",
    "subtemaSlug": "go-intercorrencias-itu-tromboembolismo-e-intercorrencias-clinicas",
    "tags": [
      "hipotireoidismo-na-gestacao",
      "levotiroxina",
      "pre-natal",
      "intercorrencias-clinicas"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Primigesta, 32 anos de idade, com 15 semanas de gestação, comparece à consulta de pré-natal queixando-se de muita sonolência e intolerância ao frio.Traz os seguintes exames: glicemia de jejum = 75 mg/dL (valor de referência < 99 mg/dL); sorologia para toxoplasma gondii = IgG reagente e IgM não reagente ; sorologia para rubéola = IgG reagente e IgM não reagente; VDRL não reagente; TSH (hormônio tireoestimulante) = 15 μUI/ml (valor de referência = 0,4 a 5,0 μUI/ml), T4 (tiroxina) livre = 0,4 ng/dl (valor de referência = 0.7–1.8 ng/dl), T4 total = 3,1 ( valor de referência = 4,5 a 10,9 mcg/dL) hemograma com Hb = 12,0 g/dL (valor de referência = 11,3 a 16,3 g/dL), leucócitos e plaquetas normais. Com base na história clínica e nos resultados dos exames acima apresentados é correto afirmar que:",
    "gabaritoOficial": "A",
    "comentarioGeral": "A gestante de 15 semanas apresenta sonolência acentuada e intolerância ao frio associadas a TSH francamente elevado (15 µUI/mL) e T4 livre reduzido (0,4 ng/dL), confirmando hipotireoidismo clínico manifesto na gravidez. O tratamento imediato com levotiroxina oral é mandatório para evitar desfechos adversos como abortamento, pré-eclâmpsia, parto prematuro e déficit neurocognitivo fetal.",
    "perolaClinica": "Hipotireoidismo clínico na gestação (TSH elevado + T4 livre baixo) exige início imediato de reposição com levotiroxina.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "American Thyroid Association (ATA) — Guidelines for the Diagnosis and Management of Thyroid Disease During Pregnancy",
      "FEBRASGO — Tratado de Obstetrícia"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 16,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "a gestante deve iniciar reposição de hormônio tireoidiano.",
        "explanation": "Correta: Diante de hipotireoidismo manifesto na gravidez (TSH = 15 µUI/mL e T4 livre = 0,4 ng/dL, abaixo da referência), deve-se iniciar imediatamente reposição de hormônio tireoidiano (levotiroxina).",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "os níveis de T4 livre da gestante estão fisiologicamente aumentados.",
        "explanation": "Incorreta: Os valores apresentados mostram T4 livre reduzido (0,4 ng/dL para referência de 0,7–1,8 ng/dL), e não fisiologicamente aumentado.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "o quadro descrito acima sugere hipertireoidismo.",
        "explanation": "Incorreta: O hipertireoidismo caracterizar-se-ia por TSH suprimido e T4 livre elevado, o inverso do encontrado.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "o quadro descrito acima sugere alterações fisiológicas da gravidez, não requerendo nenhuma intervenção.",
        "explanation": "Incorreta: Na gestação normal espera-se TSH discretamente reduzido ou normal-baixo no 1º/2º trimestre pela ação tireotrófica do hCG; TSH de 15 µUI/mL com T4 livre baixo é patológico.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "a gestante está assintomática, fato que não indica reposição de hormônio tireoidiano.",
        "explanation": "Incorreta: A gestante é claramente sintomática (muita sonolência e intolerância ao frio), e mesmo que estivesse assintomática, hipotireoidismo manifesto exigiria tratamento.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico e tratamento do hipotireoidismo clínico no pré-natal.",
      "raciocinioChave": "Sintomas de hipometabolismo + TSH elevado (15) + T4 livre baixo (0,4) = hipotireoidismo primário manifesto -> iniciar levotiroxina imediatamente.",
      "armadilhaBanca": "Interpretar alterações laboratoriais francamente patológicas como adaptações fisiológicas da gravidez."
    },
    "mapaDistratores": {
      "B": "O T4 livre está abaixo do limite inferior de referência, não aumentado.",
      "C": "TSH alto e T4 livre baixo indicam hipotireoidismo, jamais hipertireoidismo.",
      "D": "TSH de 15 µUI/mL e T4 livre de 0,4 ng/dL não são fisiológicos na gestação.",
      "E": "A paciente refere sonolência e intolerância ao frio e tem indicação formal de reposição."
    }
  },
  {
    "id": "q-uepa-2021-075",
    "code": "Q-UEPA21-0075",
    "numeroOriginal": 75,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Sangramentos da Gestação",
    "subtema": "Doença Hemolítica Perinatal",
    "temaSlug": "go-sangramento",
    "subtemaSlug": "go-sangramento-doenca-hemolitica-perinatal",
    "tags": [
      "aloimunizacao-rh",
      "doenca-hemolitica-perinatal",
      "doppler-acm",
      "coombs-indireto"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Secundigesta, com 22 semanas de idade gestacional, comparece à consulta de pré-natal trazendo exames recentes de coombs indireto com título= 1:64 e tipagem sanguínea= O RH negativo. Considerando o diagnóstico diante deste quadro é correto afirmar que:",
    "gabaritoOficial": "A",
    "comentarioGeral": "Gestante Rh negativo com teste de Coombs indireto reagente em título ≥ 1:16 (neste caso 1:64) encontra-se aloimunizada em nível crítico, com risco elevado de hemólise e anemia fetal grave (doença hemolítica perinatal). O método padrão-ouro não invasivo para rastrear e monitorar a anemia fetal é a medida do pico de velocidade sistólica na dopplervelocimetria da artéria cerebral média (PVS-ACM), reservando a cordocentese para casos com PVS-ACM > 1,5 MoM.",
    "perolaClinica": "Na aloimunização Rh com Coombs indireto ≥ 1:16, o monitoramento não invasivo da anemia fetal faz-se pelo pico de velocidade sistólica da artéria cerebral média (PVS-ACM).",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Tratado de Obstetrícia (Doença Hemolítica Perinatal)",
      "ACOG Practice Bulletin — Management of Alloimmunization During Pregnancy"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 16,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "há risco de anemia fetal, que pode ser monitorada por meio da medida do pico de velocidade sistólica na dopplervelocimetria da artéria cerebral média.",
        "explanation": "Correta: Com Coombs indireto de 1:64 (≥ 1:16), há risco real de anemia fetal por doença hemolítica perinatal, devendo-se monitorar o feto seriadamente por meio do pico de velocidade sistólica na artéria cerebral média (Doppler ACM).",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "a gestação pode cursar com hidropisia fetal, que deve ser diagnosticada por meio da dosagem de anticorpos anti-Rh no capilar fetal.",
        "explanation": "Incorreta: Não se pesquisa hidropisia fetal dosando anticorpos anti-Rh no capilar fetal; o rastreamento pré-hidropisia é feito pelo Doppler da ACM, indicando cordocentese para hematócrito/hemoglobina e transfusão se PVS-ACM > 1,5 MoM.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "há risco de anemia fetal, que deve ser diagnosticada por meio da dosagem de anticorpos anti-Rh no capilar fetal.",
        "explanation": "Incorreta: A investigação inicial do risco de anemia fetal na gestante aloimunizada é não invasiva pela dopplervelocimetria da artéria cerebral média, não pela dosagem de anticorpos em capilar fetal.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "a gestação pode cursar com hidropisia fetal, que pode ser monitorada por meio da medida da translucência nucal na ultrassonografia.",
        "explanation": "Incorreta: A translucência nucal é marcador de primeiro trimestre (11–13+6 semanas) para rastreio de aneuploidias, não tendo utilidade no seguimento de aloimunização Rh às 22 semanas.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "a gestação pode cursar com hidropisia fetal, cujo manejo deve ser realizado por meio da amniodrenagem.",
        "explanation": "Incorreta: A amniodrenagem trata polidrâmnio sintomático, não corrigindo a anemia hemolítica nem a hidropisia fetal (cujo tratamento intrauterino é a transfusão sanguínea fetal por cordocentese).",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Rastreamento e monitoramento não invasivo da anemia fetal na aloimunização Rh.",
      "raciocinioChave": "Gestante Rh negativa + Coombs indireto 1:64 (≥ 1:16) = aloimunização crítica -> monitorar anemia fetal com PVS na artéria cerebral média ao Doppler.",
      "armadilhaBanca": "Assinalar métodos invasivos inadequados ('dosagem de anticorpos no capilar fetal') ou procedimentos sem relação com anemia hemolítica (translucência nucal, amniodrenagem)."
    },
    "mapaDistratores": {
      "B": "Não se diagnostica hidropisia dosando anticorpos anti-Rh em capilar fetal.",
      "C": "A monitorização da anemia fetal é feita por Doppler da ACM, não por punção capilar fetal para dosar anticorpos.",
      "D": "Translucência nucal é exame de 1º trimestre para aneuploidias, inadequado para monitorar hidropisia às 22 semanas.",
      "E": "Amniodrenagem não trata anemia hemolítica nem hidropisia fetal."
    }
  },
  {
    "id": "q-uepa-2021-076",
    "code": "Q-UEPA21-0076",
    "numeroOriginal": 76,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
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
      "ressonancia-magnetica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Mulher de 32 anos refere dismenorréia intensa e sangramento vaginal intenso durante o período menstrual. Nega: uso de medicamentos e traumas. Exame físico: hipocorada 2+/4, PA= 90/60 mmHg, pulso= 76 pulsações por minuto. Exame especular e toque vaginal bimanual sem alterações. Ausência de lesões em órgãos genitais externos. Exames complementares: Beta-HCG negativo (gonadotrofina coriônica humana), hemoglobina= 8.2 g/dl, plaquetas= 250 000 / mm3, ressonância magnética da pelve mostrando zona funcional espessada, sem outras alterações. Dentre as alternativas abaixo o diagnóstico mais provável é:",
    "gabaritoOficial": "E",
    "comentarioGeral": "A adenomiose caracteriza-se pela presença de glândulas e estroma endometriais no interior do miométrio, cursando classicamente com dismenorreia intensa e sangramento uterino aumentado em mulheres na menacma. Na ressonância magnética da pelve, o achado típico é o espessamento da zona juncional (zona funcional) acima de 12 mm, podendo ocorrer mesmo com exame físico bimanual sem alterações evidentes.",
    "perolaClinica": "Dismenorreia progressiva + menorragia com anemia + espessamento da zona juncional na RNM pélvica = adenomiose.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Tratado de Ginecologia",
      "Berek & Novak's Gynecology — Sangramento Uterino Anormal e Adenomiose"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 17,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Neoplasia de endométrio",
        "explanation": "Incorreta: A neoplasia de endométrio predomina na pós-menopausa e manifesta-se com espessamento endometrial focal ou difuso, não com espessamento isolado da zona juncional miometrial.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Espessamento endometrial",
        "explanation": "Incorreta: O espessamento endometrial simples não explica a dismenorreia intensa característica nem corresponde ao achado descrito de espessamento da zona juncional na RNM.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Miomatose uterina",
        "explanation": "Incorreta: A miomatose uterina cursa tipicamente com nódulos miometriais bem delimitados à RNM e, em geral, aumento ou irregularidade uterina ao toque bimanual.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Pólipo endometrial",
        "explanation": "Incorreta: O pólipo endometrial apresenta-se como lesão intracavitária focal na cavidade uterina, geralmente causando sangramento intermenstrual sem espessamento da zona juncional.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "adenomiose",
        "explanation": "Correta: A associação de dismenorreia intensa, sangramento menstrual abundante levando à anemia ferropriva (Hb 8,2 g/dL) e espessamento da zona juncional na RNM pélvica é altamente característica de adenomiose.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico clínico e por ressonância magnética da adenomiose como causa de sangramento uterino anormal e dismenorreia.",
      "raciocinioChave": "Mulher jovem com menorragia intensa, anemia importante, beta-hCG negativo e RNM evidenciando espessamento da zona funcional/juncional aponta diretamente para invasão endometrial no miométrio (adenomiose).",
      "armadilhaBanca": "Trocar o espessamento da zona juncional (miométrio interno, típico de adenomiose) por espessamento endometrial ou miomatose uterina."
    },
    "mapaDistratores": {
      "A": "Câncer de endométrio acomete sobretudo mulheres na pós-menopausa e altera a cavidade/endométrio, não a zona juncional isoladamente.",
      "B": "Espessamento endometrial refere-se à camada interna da cavidade uterina e não justifica a dismenorreia intensa nem o achado na zona juncional.",
      "C": "Miomas aparecem como nódulos circunscritos no miométrio e costumam alterar o contorno ou volume uterino ao exame físico.",
      "D": "Pólipo endometrial produz lesão focal intracavitária e não determina espessamento da zona juncional na ressonância magnética."
    }
  },
  {
    "id": "q-uepa-2021-077",
    "code": "Q-UEPA21-0077",
    "numeroOriginal": 77,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Geral e Uroginecologia",
    "subtema": "Miomatose Uterina e Pólipos",
    "temaSlug": "go-gineco-geral",
    "subtemaSlug": "go-gineco-geral-miomatose-uterina-e-polipos",
    "tags": [
      "miomatose-uterina",
      "histerectomia",
      "sangramento-uterino-anormal",
      "tratamento-definitivo"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 37 anos, tem 3 filhos vivos, todos de parto normal, queixa-se de metrorragia há 20 dias. Submetida a laqueadura tubária há 2 anos. Faz uso contínuo de anticoncepcional combinado hormonal oral há 8 meses devido miomatose uterina. Exame especular normal. Toque bimanual: útero endurecido, com superfície irregular e fundo uterino ao nível de cicatriz umbilical. Ultrassonografia sugestiva de miomatose uterina, com volume de 450 cm3 e presença de 12 formações miomatosas. Considera-se como tratamento definitivo para os sintomas da miomatose:",
    "gabaritoOficial": "B",
    "comentarioGeral": "Em paciente com miomatose uterina múltipla e volumosa (450 cm³, 12 nódulos), refratária ao tratamento clínico com anticoncepcional hormonal combinado contínuo e sem desejo reprodutivo (prole constituída e laqueadura prévia), a histerectomia é o único tratamento definitivo para resolução dos sintomas hemorrágicos e compressivos. Tratamentos clínicos ou conservadores não garantem controle definitivo diante de útero muito aumentado e múltiplos miomas.",
    "perolaClinica": "Histerectomia é o tratamento definitivo da miomatose uterina sintomática refratária em pacientes com prole constituída.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Protocolo de Leiomioma Uterino",
      "ACOG Practice Bulletin — Management of Symptomatic Uterine Leiomyomas"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 17,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Uso de análogos do GnRH",
        "explanation": "Incorreta: Os análogos de GnRH reduzem temporariamente o volume dos miomas e induzem amenorreia transitória, sendo usados no preparo pré-operatório por tempo limitado devido aos efeitos hipoestrogênicos.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Histerectomia",
        "explanation": "Correta: A histerectomia remove definitivamente o útero miomatoso, sendo a conduta definitiva de escolha diante de falha do tratamento clínico, útero volumoso (450 cm³) com múltiplos nódulos e prole definida (laqueadura).",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "Miomectomia",
        "explanation": "Incorreta: A miomectomia preserva o útero para mulheres com desejo reprodutivo, mas apresenta risco relevante de recidiva em úteros com múltiplos nódulos (12 miomas) e não é o tratamento definitivo nessa paciente laqueada.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "uso de dispositivo intra-uterino liberador de levonogestrel (Mirena®)",
        "explanation": "Incorreta: O SIU-LNG (Mirena®) atua no controle do sangramento, mas apresenta maior taxa de expulsão e menor eficácia em úteros muito volumosos e distorcidos por múltiplos miomas, além de não ser definitivo.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "uso de moduladores seletivos dos receptores de estrogênio (SERMs)",
        "explanation": "Incorreta: Os moduladores seletivos dos receptores de estrogênio (SERMs) não são terapia definitiva padrão para miomatose sintomática e podem até estimular miomas ou o endométrio dependendo do agente.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Indicação de tratamento definitivo cirúrgico (histerectomia) na miomatose uterina sintomática.",
      "raciocinioChave": "Paciente de 37 anos com 3 filhos, laqueadura tubária, sangramento prolongado refratário a ACO contínuo e útero de 450 cm³ com 12 miomas reúne critérios clássicos para histerectomia definitiva.",
      "armadilhaBanca": "Optar por miomectomia ou SIU-LNG ignorando que a paciente já tem prole definida (laqueadura), múltiplos miomas e falha prévia do tratamento hormonal."
    },
    "mapaDistratores": {
      "A": "Análogos de GnRH promovem regressão apenas temporária e são limitados pela perda de massa óssea e sintomas climatéricos.",
      "C": "Miomectomia é reservada a quem deseja preservar a fertilidade ou o útero e cursa com risco de recorrência em miomatose múltipla.",
      "D": "O SIU-LNG é opção clínica conservadora para sangramento, porém não é definitivo e tem desempenho inferior em úteros muito volumosos.",
      "E": "SERMs não constituem tratamento definitivo nem padrão para controle de metrorragia por miomatose uterina volumosa."
    }
  },
  {
    "id": "q-uepa-2021-078",
    "code": "Q-UEPA21-0078",
    "numeroOriginal": 78,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Oncologia Ginecológica e Mastologia",
    "subtema": "Rastreamento e Câncer de Mama",
    "temaSlug": "go-onco-go",
    "subtemaSlug": "go-onco-go-rastreamento-e-cancer-de-mama",
    "tags": [
      "bi-rads-0",
      "mamografia",
      "rastreamento-de-cancer-de-mama",
      "mastologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Mulher de 52 anos, assintomática no momento e em uso de terapia de reposição hormonal pois anteriormente apresentava fogachos. Comparece ao consultório solicitando esclarecimento sobre sua mamografia, cujo resultado foi BI RADS = 0 (Sistema de dados e relatórios de imagens de mama do American College of Radiology). O esclarecimento correto a se fazer é:",
    "gabaritoOficial": "E",
    "comentarioGeral": "Na classificação ACR BI-RADS para mamografia, a categoria 0 indica exame incompleto ou inconclusivo, exigindo avaliação adicional por imagem antes de emitir uma conclusão definitiva. Essa complementação pode envolver incidências mamográficas adicionais, compressão localizada, magnificação, ultrassonografia mamária ou comparação com exames prévios.",
    "perolaClinica": "BI-RADS 0 = exame inconclusivo/incompleto, necessitando de complementação diagnóstica (USG, incidências extras ou comparação).",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "ACR BI-RADS Atlas — 5th Edition (Mammography)",
      "Sociedade Brasileira de Mastologia (SBM) / CBR — Consenso sobre Classificação BI-RADS"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 17,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "a mamografia está normal.",
        "explanation": "Incorreta: Mamografia normal sem achados suspeitos corresponde à categoria BI-RADS 1.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "foi visibilizada uma lesão benigna.",
        "explanation": "Incorreta: Achado tipicamente benigno (como fibroadenoma calcificado ou linfonodo intramamário) corresponde à categoria BI-RADS 2.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "o exame mostra uma suspeita de malignidade.",
        "explanation": "Incorreta: Suspeita de malignidade corresponde às categorias BI-RADS 4 (suspeita variável) ou BI-RADS 5 (altamente suspeito).",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "o exame mostra uma lesão provavelmente benigna.",
        "explanation": "Incorreta: Lesão provavelmente benigna (< 2% de risco de malignidade), com seguimento em 6 meses, corresponde à categoria BI-RADS 3.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "o exame foi inconclusivo, necessitando de avaliação adicional.",
        "explanation": "Correta: A categoria BI-RADS 0 define exame inconclusivo/incompleto que requer avaliação complementar (como ultrassonografia mamária ou novas incidências) para reclassificação.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Interpretação e conduta na classificação mamográfica BI-RADS 0.",
      "raciocinioChave": "O sistema BI-RADS padroniza laudos e condutas mamográficas; o escore 0 significa explicitamente estudo incompleto que demanda investigação complementar imediata.",
      "armadilhaBanca": "Confundir o zero (inconclusivo) com ausência de alterações (BI-RADS 1) ou com lesão provavelmente benigna (BI-RADS 3)."
    },
    "mapaDistratores": {
      "A": "Exame normal sem alterações é classificado como BI-RADS 1, não BI-RADS 0.",
      "B": "Achado definitivamente benigno corresponde à categoria BI-RADS 2.",
      "C": "Suspeita de malignidade é classificada como BI-RADS 4 ou BI-RADS 5, indicando biópsia.",
      "D": "Lesão provavelmente benigna corresponde ao BI-RADS 3, com indicação de controle em intervalo curto."
    }
  },
  {
    "id": "q-uepa-2021-079",
    "code": "Q-UEPA21-0079",
    "numeroOriginal": 79,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Endócrina e Reprodutiva",
    "subtema": "Climatério e Terapia Hormonal",
    "temaSlug": "go-gineco-endocrino",
    "subtemaSlug": "go-gineco-endocrino-climaterio-e-terapia-hormonal",
    "tags": [
      "climaterio",
      "terapia-hormonal",
      "fogachos",
      "sintomas-vasomotores"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A terapêutica hormonal (TH) no climatério é importante recurso para melhorar a qualidade de vida em pacientes com sintomáticas na peri- menopausa. Neste contexto é correto afirmar que:",
    "gabaritoOficial": "B",
    "comentarioGeral": "A terapia hormonal (TH) da menopausa é o tratamento mais eficaz e a primeira escolha para o alívio dos sintomas vasomotores (fogachos e sudorese noturna) em mulheres sintomáticas na perimenopausa ou pós-menopausa recente, desde que respeitada a janela de oportunidade e ausentes as contraindicações. Hipertensão arterial e diabetes mellitus bem controlados não contraindicam a TH, preferindo-se a via transdérmica de estrogênio quando há fatores de risco metabólicos ou trombóticos.",
    "perolaClinica": "TH é a primeira linha para fogachos na ausência de contraindicações; HAS e DM bem controlados não são contraindicações absolutas.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "SOBRAC / FEBRASGO — Consenso Brasileiro de Terapêutica Hormonal do Climatério",
      "The North American Menopause Society (NAMS) — Hormone Therapy Position Statement"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 17,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "a TH está indicada em pacientes assintomáticas com osteopenia para prevenção de osteoporose.",
        "explanation": "Incorreta: A TH não é indicada de rotina em mulheres assintomáticas apenas por osteopenia; seu uso primário visa tratar sintomas vasomotores ou síndrome geniturinária, embora também previna perda óssea.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "a TH deve ser a primeira escolha em pacientes que se queixam de fogachos e que não possuam contra-indicação ao uso da terapia.",
        "explanation": "Correta: A terapia hormonal sistêmica (estrogênio isolado em histerectomizadas ou associado a progestagênio em pacientes com útero) é o padrão-ouro de primeira escolha para fogachos sem contraindicações.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "sempre que possível deve-se optar pelos inibidores de recaptação de serotonina devido a TH aumentar o risco de câncer de mama.",
        "explanation": "Incorreta: Os inibidores seletivos da recaptação de serotonina (ISRS/IRSN) são alternativas não hormonais úteis quando há contraindicação ou recusa à TH, não substituindo a TH como primeira escolha geral.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "a TH está contra-indicada em pacientes com hipertensão arterial sistêmica controlada.",
        "explanation": "Incorreta: Hipertensão arterial sistêmica controlada não contraindica a TH; apenas hipertensão grave não controlada exige controle prévio, dando-se preferência ao estrogênio transdérmico.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "a TH está contra-indicada em pacientes com diabetes controlada.",
        "explanation": "Incorreta: Diabetes mellitus compensado não é contraindicação à TH (preferindo-se, nesses casos, a via transdérmica pelo efeito neutro sobre triglicerídeos e fatores de coagulação).",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Indicações e contraindicações da terapia hormonal no climatério.",
      "raciocinioChave": "Os sintomas vasomotores moderados a intensos constituem a principal indicação de TH na janela de oportunidade (< 60 anos ou < 10 anos de menopausa) quando não há contraindicações formais.",
      "armadilhaBanca": "Considerar HAS ou DM controlados como contraindicações absolutas à TH ou supervalorizar antidepressivos como primeira linha universal."
    },
    "mapaDistratores": {
      "A": "Osteopenia em mulher assintomática não justifica início de TH sistêmica de forma isolada.",
      "C": "ISRS são opções de segunda linha para pacientes com contraindicação (ex.: câncer de mama prévio) ou recusa à TH.",
      "D": "HAS controlada permite TH, preferencialmente por via transdérmica.",
      "E": "Diabetes mellitus controlado não contraindica a terapia hormonal da menopausa."
    }
  },
  {
    "id": "q-uepa-2021-080",
    "code": "Q-UEPA21-0080",
    "numeroOriginal": 80,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Geral e Uroginecologia",
    "subtema": "Endometriose e Adenomiose",
    "temaSlug": "go-gineco-geral",
    "subtemaSlug": "go-gineco-geral-endometriose-e-adenomiose",
    "tags": [
      "endometriose",
      "dismenorreia-progressiva",
      "infertilidade-conjugal",
      "dor-pelvica-cronica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Mulher de 32 anos de idade, tentando engravidar há 3 anos, queixa-se de dor pélvica tipo cólica, cíclica, com intensidade progressiva há cerca de 5 anos. A dor ocorre durante a menstruação e não está associada a fatores coito, longos períodos em pé e situação de estresse. Nega: febre, alterações no fluxo menstrual, sintomas urinários e gastro- intestinais. Toque bimanual: útero indolor a mobilização, com volume, contorno, superfície e mobilidade normais. Especular: colo e vagina sem lesões, conteúdo vaginal fisiológico, muco cervical cristalino. Dentre as alternativas abaixo, o diagnóstico mais provável é:",
    "gabaritoOficial": "C",
    "comentarioGeral": "A endometriose caracteriza-se pela presença de tecido endometrial funcional fora da cavidade uterina, manifestando-se tipicamente em mulheres jovens com dismenorreia secundária e progressiva associada à infertilidade conjugal. O exame físico especular e bimanual pode ser completamente normal, especialmente em formas peritoneais superficiais ou iniciais, sem excluir o diagnóstico.",
    "perolaClinica": "Dismenorreia cíclica progressiva + infertilidade com exame físico normal em mulher na menacma = forte suspeita de endometriose.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Protocolo de Endometriose",
      "ESHRE Guideline: Endometriosis"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 17,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Pielonefrite de repetição",
        "explanation": "Incorreta: Pielonefrite de repetição cursa com febre, disúria, polaciúria e sinal de Giordano, sintomas urinários explicitamente negados pela paciente.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Varizes pélvicas",
        "explanation": "Incorreta: A síndrome da congestão pélvica (varizes pélvicas) provoca dor pélvica crônica não cíclica que piora ao final do dia, após longos períodos em ortostatismo e após o coito — exatamente o oposto do descrito.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Endometriose",
        "explanation": "Correta: A história de dor pélvica tipo cólica, estritamente cíclica durante a menstruação, com caráter progressivo há 5 anos e associada à infertilidade há 3 anos, é o quadro clássico de endometriose.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Doença inflamatória pélvica",
        "explanation": "Incorreta: A doença inflamatória pélvica cursa tipicamente com febre, corrimento purulento e dor à mobilização do colo uterino ao toque bimanual, ausentes no caso.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Síndrome do cólon irritável",
        "explanation": "Incorreta: A síndrome do intestino irritável relaciona-se a alteração do hábito intestinal e melhora ou piora com a evacuação, sem relação exclusiva com o ciclo menstrual ou infertilidade.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico clínico de endometriose com base na dor pélvica cíclica progressiva e infertilidade.",
      "raciocinioChave": "O enunciado descarta sistematicamente congestão pélvica (não piora em pé), DIP (sem febre, secreção ou dor à mobilização uterina), causas urinárias e gastrointestinais, deixando a associação clássica dismenorreia progressiva + infertilidade.",
      "armadilhaBanca": "Afastar endometriose apenas porque o exame físico ginecológico está normal."
    },
    "mapaDistratores": {
      "A": "Ausência de febre e de sintomas urinários afasta pielonefrite de repetição.",
      "B": "Varizes pélvicas pioram caracteristicamente após ortostatismo prolongado e dispareunia profunda pós-coito, negados na vinheta.",
      "D": "DIP cursa com dor à mobilização cervical, febre e secreção mucopurulenta, todos ausentes ao exame.",
      "E": "Síndrome do cólon irritável acompanha-se de sintomas gastrointestinais e alteração do ritmo intestinal."
    }
  },
  {
    "id": "q-uepa-2021-081",
    "code": "Q-UEPA21-0081",
    "numeroOriginal": 81,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Infectologia Pediátrica e Exantemáticas",
    "subtema": "Tuberculose e Arboviroses na Infância",
    "temaSlug": "ped-infecto-ped",
    "subtemaSlug": "ped-infecto-ped-tuberculose-e-arboviroses-na-infancia",
    "tags": [
      "tuberculose-infantil",
      "sistema-de-pontuacao-ms",
      "ppd",
      "tosse-prolongada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "João, 5 anos de idade, apresenta tosse produtiva há 20 dias, acompanhada de febre noturna não aferida, sudorese, fadiga e perda ponderal (10% do peso desde o início do quadro). Foi atendido no início dos sintomas, recebeu diagnóstico clínico de pneumonia e foi tratado com Amoxicilina durante 10 dias, sem melhora. Atualmente no décimo dia de claritromicina. Levando em consideração a principal hipótese diagnóstica e as recomendações do ministério da Saúde, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Criança com tosse prolongada (> 2 semanas), febre noturna, sudorese, fadiga e perda ponderal >= 10% sem resposta a antibióticos para germes comunitários típicos e atípicos (amoxicilina e claritromicina) levanta forte suspeita de tuberculose pulmonar. Como crianças menores de 10 anos são frequentemente paucibacilares e têm dificuldade de expectorar, o Ministério da Saúde preconiza o Sistema de Pontuação Diagnóstica, que integra quadro clínico-radiológico, contato com adulto tuberculoso, prova tuberculínica (PPD) e estado nutricional.",
    "perolaClinica": "Na tuberculose pulmonar infantil (paucibacilar), o diagnóstico baseia-se no sistema de pontuação do MS (clínica, RX de tórax, contato, PPD e nutrição), e não na baciloscopia isolada.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Manual de Recomendações para o Controle da Tuberculose no Brasil",
      "Sociedade Brasileira de Pediatria (SBP) — Tuberculose na Infância"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 17,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Deve ser realizado pesquisa de Baar no escarro em 2 amostras e sendo negativas, afastam o diagnóstico.",
        "explanation": "Incorreta: A criança pequena raramente produz escarro espontâneo e apresenta doença paucibacilar; portanto, duas pesquisas de BAAR negativas não afastam tuberculose na infância.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Existe indicação formal de iniciar tratamento empírico com esquema específico.",
        "explanation": "Incorreta: O tratamento específico (esquema básico) deve ser respaldado pela investigação e pontuação diagnóstica (>= 30 pontos para possível / >= 40 pontos muito provável), não sendo iniciado às cegas antes da propedêutica.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "O estado nutricional, achados no Rx de tórax e PPD são importantes para a definição diagnóstica.",
        "explanation": "Correta: O sistema de pontuação do Ministério da Saúde para tuberculose pulmonar em crianças negativas à baciloscopia utiliza exatamente achados clínicos, radiografia de tórax, prova tuberculínica (PPD), história de contato e estado nutricional.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "deve ser realizado teste do suor e tomografia de tórax para elucidação diagnóstica.",
        "explanation": "Incorreta: Teste do suor investiga fibrose cística e a tomografia de tórax não é o exame inicial de rotina na suspeita de tuberculose pulmonar infantil.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "deve ser iniciado tratamento empírico com Domperidona e inibidor de bomba de prótons.",
        "explanation": "Incorreta: Refluxo gastroesofágico tratado com domperidona e IBP não explica febre noturna, sudorese e perda ponderal de 10% refratárias em criança de 5 anos.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico da tuberculose pulmonar na infância pelo sistema de pontuação do Ministério da Saúde.",
      "raciocinioChave": "Tosse há 20 dias com sintomas consumptivos e falha de betalactâmico e macrolídeo direciona para tuberculose infantil, cujo diagnóstico clínico-radiológico depende da avaliação nutricional, RX de tórax e PPD no escore do MS.",
      "armadilhaBanca": "Exigir confirmação bacteriológica pelo escarro (BAAR) para confirmar ou excluir tuberculose em uma criança de 5 anos."
    },
    "mapaDistratores": {
      "A": "Baciloscopia negativa não exclui tuberculose pediátrica devido ao caráter paucibacilar e à dificuldade de coleta de escarro.",
      "B": "Deve-se primeiro aplicar o sistema de pontuação (RX, PPD, contato e estado nutricional) antes de instituir esquema RIPE.",
      "D": "Teste do suor (fibrose cística) e TC de tórax não representam a propedêutica padrão inicial para TB pulmonar infantil.",
      "E": "DRGE não justifica febre, sudorese noturna e emagrecimento expressivo."
    }
  },
  {
    "id": "q-uepa-2021-082",
    "code": "Q-UEPA21-0082",
    "numeroOriginal": 82,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Gastroenterologia e Nefrologia Pediátrica",
    "subtema": "Diarreia Aguda e Desidratação",
    "temaSlug": "ped-gastro-nefro-ped",
    "subtemaSlug": "ped-gastro-nefro-ped-diarreia-aguda-e-desidratacao",
    "tags": [
      "desidratacao-grave",
      "plano-c",
      "diarreia-aguda",
      "hidratacao-venosa"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Dona Rita leva seu filho de 3 anos de idade a UPA de Icoaraci com queixa de diarreia aquosa volumosa há 2 dias, 8 episódios por dia, sem febre. Relata que nas últimas 12 horas a criança não apresenta diurese e evolui com queda do estado geral. Na última consulta de puericultura (há 2 meses), pesou 10 kg. Ao exame físico, criança irritada, com olhos fundos, choro sem lágrimas, pulso periférico muito fraco, desaparecimento da prega em 3 segundos e tempo de enchimento capilar de 6 segundos. Peso no atendimento inicial de 8,5 Kg. Nesse contexto, assinale a alternativa que contém o tratamento adequado.",
    "gabaritoOficial": "D",
    "comentarioGeral": "O lactente/pré-escolar apresenta sinais inequívocos de desidratação grave (perda ponderal de 15% — de 10 kg para 8,5 kg, olhos muito fundos, choro sem lágrimas, pulso periférico muito fraco, prega abdominal > 2 segundos, TEC de 6 segundos e anúria há 12 horas). De acordo com o Ministério da Saúde (AIDPI), o Plano C impõe hidratação endovenosa imediata na fase de expansão com SF 0,9% (ou Ringer lactato) 20 mL/kg em alíquotas repetidas até reversão dos sinais de choque/desidratação, seguida de fase de manutenção (100 mL/kg/dia para até 10 kg pela regra de Holliday-Segar) e reposição de perdas.",
    "perolaClinica": "Desidratação grave (pulso fraco, TEC > 3s, prega > 2s, anúria) = Plano C: expansão EV 20 mL/kg de SF 0,9% repetida até estabilização, depois manutenção e reposição.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Manejo do Paciente com Diarreia (Planos A, B e C)",
      "Sociedade Brasileira de Pediatria (SBP) — Guia Prático de Diarreia Aguda"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 18,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Administrar 500 ml de soro fisiológico endovenoso acrescido de complexo B e glicose, monitorar o ganho ponderal, e dar alta com a orientação de aumentar a ingesta de líquidos.",
        "explanation": "Incorreta: Volume fixo de 500 mL com complexo B e glicose sem cálculo por peso e alta precoce não respeitam o Plano C nem corrigem o choque hipovolêmico.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Administrar soro de reidratação oral, 50 ml/kg em 4 horas, suspender a alimentação durante a terapia de reidratação e manter em observação clínica por 6 horas antes da alta.",
        "explanation": "Incorreta: Reidratação oral de 50–100 mL/kg em 4–6h corresponde ao Plano B (desidratação leve/moderada) e não deve substituir a via EV no choque/desidratação grave; além disso, não se suspende alimentação por rotina sem choque.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Administrar soro de reidratação oral, 100 ml/kg, manter alimentação durante a reidratação e dar alta após 2 diureses claras e de bom volume. Orientar sinais de desidratação antes da alta.",
        "explanation": "Incorreta: O Plano B por via oral é insuficiente e arriscado diante de pulso periférico muito fraco, TEC de 6 segundos e perda de 15% do peso.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Administrar soro fisiológico 0,9% endovenoso, 20 ml/kg, quantas vezes sejam necessárias até que a criança esteja hidratada, seguida de fase de manutenção 100 ml/kg/dia e reposição de perdas.",
        "explanation": "Correta: A expansão rápida com SF 0,9% 20 mL/kg EV repetida quantas vezes forem necessárias até hidratação, seguida da fase de manutenção (100 mL/kg/dia para criança <= 10 kg) e reposição de perdas, traduz fielmente o Plano C do MS.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "Administrar ringer lactato, 20 ml/kg/dia, avaliando continuamente os sinais de desidratação, até que desapareçam, seguida de soro de reidratação oral após cada evacuação.",
        "explanation": "Incorreta: Prescrever 20 mL/kg/dia (ao longo de 24h) em vez de bolus rápidos repetidos é insuficiente para reverter choque hipovolêmico em criança gravemente desidratada.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação de desidratação grave e manejo pelo Plano C (fase rápida, manutenção e reposição).",
      "raciocinioChave": "Perda de 1,5 kg em criança de 10 kg (15%), pulso muito fraco, TEC de 6s e anúria caracterizam desidratação grave com choque, exigindo expansão venosa rápida em bolus de 20 mL/kg antes da fase de manutenção.",
      "armadilhaBanca": "Indicar terapia de reidratação oral (Plano B) em criança com sinais francos de choque ou confundir bolus de 20 mL/kg com volume diário de 20 mL/kg/dia."
    },
    "mapaDistratores": {
      "A": "Volume empírico de 500 mL e alta imediata são inadequados para choque hipovolêmico pediátrico.",
      "B": "A TRO de 50 mL/kg em 4 horas destina-se a casos sem sinais de choque ou desidratação grave.",
      "C": "A via oral isolada não é segura diante de pulso muito fraco, TEC de 6s e anúria prolongada.",
      "E": "Administrar 20 mL/kg/dia diluídos nas 24 horas não corrige a hipovolemia aguda grave."
    }
  },
  {
    "id": "q-uepa-2021-083",
    "code": "Q-UEPA21-0083",
    "numeroOriginal": 83,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Infectologia Pediátrica e Exantemáticas",
    "subtema": "Doenças Exantemáticas",
    "temaSlug": "ped-infecto-ped",
    "subtemaSlug": "ped-infecto-ped-doencas-exantematicas",
    "tags": [
      "escabiose",
      "permetrina",
      "lactente",
      "prurido-noturno"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 3 meses de idade é levado em consulta por apresentar lesões papulares pruriginosas há 5 dias. Mãe relata que a criança se encontra mais irritada, principalmente a noite. Tem 2 irmãos que apresentam quadro semelhante. Ao exame, lesões papulares, algumas com túnel, marcas de escoriação, sem sinais de infecção secundaria em mãos, punhos, abdômen e região axilar bilateral. Sobre o caso descrito, assinale a alternativa que contém o tratamento correto.",
    "gabaritoOficial": "A",
    "comentarioGeral": "O lactente de 3 meses apresenta quadro típico de escabiose (Sarcoptes scabiei): prurido com piora noturna, lesões papulares com túneis e escoriações em regiões características (mãos, punhos, axilas e abdômen) e história epidemiológica positiva em irmãos. O tratamento tópico de primeira linha é a permetrina loção a 5% (aplicada à noite por 8–12 horas e repetida após 7 dias, estendendo a aplicação à cabeça/couro cabeludo em lactentes jovens quando necessário e tratando todos os contactantes). A ivermectina oral é contraindicada em crianças menores de 5 anos ou com peso inferior a 15 kg.",
    "perolaClinica": "Escabiose em lactente (< 15 kg / < 5 anos): ivermectina oral é contraindicada; a escolha padrão é permetrina tópica a 5% (e tratar todos os contactantes).",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Departamento Científico de Dermatologia: Escabiose",
      "Ministério da Saúde — Cadernos de Atenção Básica: Dermatologia na Atenção Básica"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 18,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Permetrina loção a 5% em toda superfície corporal, do pescoço para baixo.",
        "explanation": "Correta: A permetrina loção a 5% é o escabicida tópico de primeira escolha em pediatria (seguro acima de 2 meses de idade), devendo ser aplicada em toda a superfície corporal conforme orientação clínica e associada ao tratamento dos contactantes.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "Ivermectina 200 mcg/kg/dia, repetir após 7 dias.",
        "explanation": "Incorreta: A ivermectina oral é contraindicada em lactentes de 3 meses (peso < 15 kg e idade < 5 anos) pelo risco de neurotoxicidade através da barreira hematoencefálica imatura.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Orientação sobre o quadro autolimitado e higiene ambiental.",
        "explanation": "Incorreta: A escabiose não se resolve apenas com medidas de higiene ambiental; exige tratamento específico do paciente e dos comunicantes domiciliares.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Corticoide tópico associado a anti- histamínicos de segunda geração.",
        "explanation": "Incorreta: Corticoide tópico e anti-histamínico aliviam sintomas secundários, mas não erradicam o ácaro e podem mascarar a infestação (escabiose incógnita).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Cremes de antibiótico associado a antifúngico e corticoide para uso tópico.",
        "explanation": "Incorreta: Não há infecção bacteriana secundária nem etiologia fúngica, sendo inadequado usar associação de antibiótico, antifúngico e corticoide.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico clínico e escolha terapêutica segura na escabiose em lactente jovem.",
      "raciocinioChave": "Túneis em áreas típicas com prurido noturno e caso familiar firmam escabiose; aos 3 meses de idade (< 15 kg), exclui-se ivermectina e indica-se permetrina loção 5%.",
      "armadilhaBanca": "Prescrever ivermectina oral em lactente com menos de 15 kg ou confundir escabiose com dermatite atópica."
    },
    "mapaDistratores": {
      "B": "Ivermectina sistêmica é contraindicada em crianças abaixo de 15 kg ou menores de 5 anos.",
      "C": "Higiene isolada não elimina o Sarcoptes scabiei sem uso de escabicida.",
      "D": "Corticoides tópicos isolados não tratam o parasita e podem agravar ou mascarar as lesões.",
      "E": "Associações tópicas polivalentes não erradicam o ácaro e não estão indicadas na ausência de infecção secundária."
    }
  },
  {
    "id": "q-uepa-2021-084",
    "code": "Q-UEPA21-0084",
    "numeroOriginal": 84,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Neonatologia",
    "subtema": "Sepse Neonatal e Infecções Congênitas no RN",
    "temaSlug": "ped-neo",
    "subtemaSlug": "ped-neo-sepse-neonatal-e-infeccoes-congenitas-no-rn",
    "tags": [
      "sifilis-congenita",
      "vdrl",
      "penicilina-cristalina",
      "neonatologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente primigesta de 20 anos de idade, admitida em hospital de referência em obstetrícia, em trabalho de parto. Afirma não ter realizado pré-natal, deu a luz de parto normal a um recém-nascido de termo, com peso 3000 g, VDRL 1:64, sem alterações clínicas. Realizado VDRL da mãe, com resultado positivo 1:16. Nesse contexto, é correto afirmar que:",
    "gabaritoOficial": "D",
    "comentarioGeral": "Recém-nascido de mãe não tratada (sem pré-natal, VDRL materno 1:16 no parto) com VDRL neonatal 1:64 (superior ao materno em duas diluições) preenche critério de caso de sífilis congênita mesmo quando assintomático ao exame físico. Segundo o protocolo do Ministério da Saúde (PCDT-IST), todo RN de mãe não tratada ou inadequadamente tratada deve passar por investigação completa (hemograma, punção lombar com análise do líquor e radiografia de ossos longos) e receber tratamento hospitalar com penicilina G cristalina por 10 dias quando há alteração liquórica ou impossibilidade de descartar neurossífilis — sendo a conduta padrão completa na sífilis congênita com titulação elevada.",
    "perolaClinica": "RN de mãe sem pré-natal/não tratada com VDRL do RN >= 2 diluições acima do materno: investigação completa (incluindo LCR) e Penicilina Cristalina EV por 10 dias.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Protocolo Clínico e Diretrizes Terapêuticas (PCDT) para Atenção Integral às Pessoas com IST",
      "Sociedade Brasileira de Pediatria (SBP) — Sífilis Congênita"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 18,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "o VDRL, por se tratar de teste não treponêmico, não tem valor no diagnóstico de Sífilis Congênita, devendo ser realizado o teste treponêmico para confirmação diagnóstica.",
        "explanation": "Incorreta: Os testes não treponêmicos quantitativos (VDRL) são fundamentais na avaliação e no seguimento da sífilis congênita; testes treponêmicos no RN refletem anticorpos IgG maternos transferidos pela placenta.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "o bebê deve ser considerado como portador de sífilis congênita e receber tratamento com Penicilina G Benzatina por 10 dias.",
        "explanation": "Incorreta: Penicilina G benzatina nunca é usada por 10 dias e não atravessa adequadamente a barreira hematoencefálica para tratar eventual neurossífilis.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "por não apresentar alterações clínicas, o bebê deve receber uma dose de Penicilina G Benzatina e ser acompanhado para monitoramento durante 2 anos.",
        "explanation": "Incorreta: Dose única de penicilina benzatina é insuficiente diante de mãe não tratada e VDRL do RN maior que o materno em duas diluições (1:64 vs 1:16).",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "deve ser realizada investigação completa do RN, incluindo análise de líquor, e iniciado tratamento com Penicilina Cristalina durante 10 dias.",
        "explanation": "Correta: Diante de mãe sem pré-natal e VDRL neonatal de 1:64 (> 2 diluições acima do materno 1:16), impõem-se investigação completa do RN (incluindo análise liquórica) e tratamento com Penicilina Cristalina por 10 dias.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "deve ser realizada investigação completa do RN, e caso haja indícios de neurossífilis, tratar com Penicilina procaína durante 10 dias.",
        "explanation": "Incorreta: A penicilina procaína NÃO atinge níveis liquóricos adequados para tratar neurossífilis; se houver indícios de neurossífilis, o tratamento obrigatório é Penicilina Cristalina EV por 10 dias.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Conduta diagnóstica e terapêutica na sífilis congênita em RN de mãe sem pré-natal.",
      "raciocinioChave": "Mãe não tratada no pré-natal + VDRL do RN 4 vezes maior que o materno (1:64 vs 1:16) exige estadiamento completo (hemograma, LCR, RX de ossos longos) e Penicilina Cristalina EV por 10 dias.",
      "armadilhaBanca": "Confiar na ausência de sintomas clínicos para dar apenas dose única de benzatina ou indicar procaína na suspeita de neurossífilis."
    },
    "mapaDistratores": {
      "A": "Testes treponêmicos no RN sofrem interferência da IgG materna transplacentária; o VDRL quantitativo é o exame-chave inicial e de seguimento.",
      "B": "Não existe esquema de 10 dias de penicilina benzatina para sífilis congênita.",
      "C": "A dose única de benzatina (quando aplicável em cenários selecionados de mãe não tratada) não se aplica quando o VDRL do RN supera o materno em duas diluições ou há falha na investigação.",
      "E": "Neurossífilis exige obrigatoriamente Penicilina Cristalina endovenosa, pois a penicilina procaína não penetra satisfatoriamente no SNC."
    }
  },
  {
    "id": "q-uepa-2021-085",
    "code": "Q-UEPA21-0085",
    "numeroOriginal": 85,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Pneumologia Pediátrica",
    "subtema": "Infecções de Vias Aéreas Superiores",
    "temaSlug": "ped-pneumo-ped",
    "subtemaSlug": "ped-pneumo-ped-infeccoes-de-vias-aereas-superiores",
    "tags": [
      "crupe-viral",
      "laringotraqueite",
      "estridor-em-repouso",
      "epinefrina"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Criança de 5 anos de idade é levada a UPA por sua mãe, com queixa de ter iniciado rinorreia hialina, dor de garganta e tosse seca de leve intensidade há 48 horas. Hoje acordou com piora da tosse, dificuldade em respirar e febre. Ao exame, paciente alerta, com retração de fúrcula, batimento de asa nasal e estridor mesmo em repouso, ausculta pulmonar com entrada de ar diminuída. Com base no caso exposto, assinale a alternativa que contém o diagnóstico e tratamento corretos.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Pródromos virais de via aérea superior (rinorreia hialina, odinofagia e tosse seca leve) que evoluem em 48 horas para tosse ladrante/piora da tosse, estridor inspiratório em repouso, retração de fúrcula e batimento de asa nasal caracterizam laringotraqueíte aguda viral (crupe viral) de gravidade moderada a grave. A presença de estridor em repouso indica nebulização imediata com epinefrina para rápida redução do edema subglótico, associada a corticoide sistêmico (dexametasona dose única).",
    "perolaClinica": "Crupe viral com estridor em repouso = dexametasona sistêmica + nebulização com epinefrina.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Laringotraqueobronquite Viral Aguda",
      "Nelson Textbook of Pediatrics — Acute Inflammatory Upper Airway Obstruction (Croup)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 18,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Obstrução de vias aéreas superiores por corpo estranho/ manobra de Heimlich.",
        "explanation": "Incorreta: Aspiração de corpo estranho apresenta início súbito sem pródromo viral de 48h com rinorreia e febre; além disso, manobra de Heimlich aplica-se a obstrução total/engasgo agudo.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Crise aguda de asma/ salbutamol inalatório e corticoide oral.",
        "explanation": "Incorreta: Crise asmática cursa com sibilância expiratória e broncoespasmo, não com estridor laríngeo em repouso.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Crupe viral/ nebulização com epinefrina e dexametasona em dose única.",
        "explanation": "Correta: Quadro clássico de crupe viral moderado a grave (pródromo catarral + estridor em repouso + tiragem), cujo tratamento padrão é nebulização com epinefrina associada à dexametasona em dose única.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Crupe bacteriana/ intubação orotraqueal e antibioticoterapia.",
        "explanation": "Incorreta: Traqueíte bacteriana cursa com toxemia grave, febre alta e secreção purulenta espessa refratária à epinefrina, não sendo a primeira hipótese nem havendo falha respiratória iminente com rebaixamento para IOT imediata.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Resfriado comum/ higiene nasal com soro fisiológico e sintomáticos.",
        "explanation": "Incorreta: Resfriado comum não produz estridor em repouso, retração de fúrcula nem batimento de asa nasal.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico de crupe viral moderado/grave e indicação de epinefrina inalatória + dexametasona.",
      "raciocinioChave": "Pródromo gripal de 48h seguido de estridor em repouso e esforço respiratório alto define laringotraqueíte viral com obstrução moderada/grave, demandando epinefrina nebulizada + corticoide.",
      "armadilhaBanca": "Confundir estridor laríngeo (via aérea superior) com sibilância brônquica (asma) ou indicar intubação imediata antes da tentativa clínica com adrenalina e dexametasona."
    },
    "mapaDistratores": {
      "A": "Corpo estranho tem início abrupto sem pródromo catarral de 48 horas e febre.",
      "B": "Asma aguda manifesta-se por sibilância e broncoespasmo, não por estridor em repouso.",
      "D": "Crupe bacteriana (traqueíte) é mais rara, cursa com toxemia intensa e não substitui o diagnóstico clássico após pródromo viral.",
      "E": "Estridor em repouso e tiragem supraesternal descartam resfriado comum simples."
    }
  },
  {
    "id": "q-uepa-2021-086",
    "code": "Q-UEPA21-0086",
    "numeroOriginal": 86,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Emergências Pediátricas e Proteção Infantil",
    "subtema": "Convulsão Febril e Emergências Neurológicas",
    "temaSlug": "ped-emerg-ped",
    "subtemaSlug": "ped-emerg-ped-convulsao-febril-e-emergencias-neurologicas",
    "tags": [
      "convulsao-febril",
      "crise-febril-simples",
      "heranca-familiar",
      "neurologia-pediatrica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Você está de plantão no Pronto Socorro Municipal e atende um lactente de 9 meses de idade que apresentou crise convulsiva generalizada, tônico-clônica, há 10 minutos. Segundo a mãe, o paciente apresenta tosse seca, coriza hialina e febre moderada há 2 dias. A crise convulsiva cessou espontaneamente, após 5 minutos. Ao exame, lactente dormindo, porém reativo ao manuseio, febril, hidratado, corado, otoscopia com hiperemia leve, ausculta pulmonar e cardíaca sem alterações, fontanelas planas e normotensas. Levando em consideração a principal hipótese diagnóstica para esse caso, assinale a alternativa correta.",
    "gabaritoOficial": "A",
    "comentarioGeral": "Lactente de 9 meses com crise tônico-clônica generalizada de duração < 15 minutos (5 minutos), episódio único, associada a quadro febril agudo sem infecção do SNC (fontanela normotensa, reativo ao manuseio após o período pós-ictal) configura crise febril simples. Trata-se de uma condição benigna da infância (6 meses a 5 anos), cujo principal fator predisponente é a história/herança familiar, apresentando excelente prognóstico neurológico e baixo risco de evolução para epilepsia.",
    "perolaClinica": "Crise febril simples (6m–5a, generalizada, < 15 min, única em 24h) é evento benigno com forte predisposição genética/familiar e ótimo prognóstico.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Convulsão Febril",
      "AAP Clinical Practice Guideline — Febrile Seizures"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 19,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Trata-se de evento benigno, cujo principal fator predisponente é a herança familiar.",
        "explanation": "Correta: A crise febril simples é um evento benigno e autolimitado, tendo como principal fator predisponente a herança genética familiar.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "Deve-se iniciar medicação anticonvulsivante de uso contínuo por se tratar de condição crônica e recidivante.",
        "explanation": "Incorreta: Não há indicação de anticonvulsivante de uso contínuo (como fenobarbital ou ácido valproico) para crise febril simples, pois o risco de efeitos adversos supera o benefício.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "O início precoce de antibioticoterapia muda o curso da doença, diminuindo a morbimortalidade.",
        "explanation": "Incorreta: A maioria dos quadros febris precipitantes é de etiologia viral (IVAS) e o uso de antibióticos não previne recorrência nem altera o curso da crise febril.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "O tratamento das crises, nesse caso, é feito apenas com observação e suporte clínico.",
        "explanation": "Incorreta: Embora a crise já tenha cessado aos 5 minutos no caso, em crises febris prolongadas (> 5 minutos em atividade) indica-se benzodiazepínico de resgate (diazepam/midazolam), além da investigação e manejo do foco febril e orientação aos pais.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "O prognóstico é reservado, com chance de evoluir para epilepsia na maioria dos casos.",
        "explanation": "Incorreta: O prognóstico é excelente e a imensa maioria das crianças com crise febril simples não desenvolve epilepsia (risco de 1–2%, próximo ao da população geral).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "História natural, predisposição familiar e conduta na crise febril simples.",
      "raciocinioChave": "Crise generalizada única de 5 minutos em lactente de 9 meses com IVAS e exame neurológico sem sinais meníngeos define crise febril simples, condição benigna fortemente ligada à história familiar.",
      "armadilhaBanca": "Indicar profilaxia anticonvulsivante contínua ou superestimar o risco de evolução para epilepsia."
    },
    "mapaDistratores": {
      "B": "Profilaxia anticonvulsivante contínua não é recomendada na crise febril simples.",
      "C": "O foco provável é IVAS viral; antibiótico não altera o curso nem previne crises febris.",
      "D": "O manejo de crises febris em curso com duração >= 5 minutos envolve medicação de resgate (benzodiazepínico), não apenas observação passiva em toda e qualquer crise.",
      "E": "O prognóstico da crise febril simples é favorável, sem evolução para epilepsia na grande maioria dos casos."
    }
  },
  {
    "id": "q-uepa-2021-087",
    "code": "Q-UEPA21-0087",
    "numeroOriginal": 87,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Imunizações",
    "subtema": "Calendário Nacional de Vacinação - PNI",
    "temaSlug": "ped-vacinas",
    "subtemaSlug": "ped-vacinas-calendario-nacional-de-vacinacao-pni",
    "tags": [
      "calendario-vacinal",
      "vacinacao-em-atraso",
      "pni",
      "rotavirus"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Dona Anastácia leva seu filho de 9 meses pela primeira vez ao pediatra do posto de saúde. Não possui queixas, porém tem dúvidas em relação as vacinas de seu filho, atrasadas devido a pandemia do novo Coronavírus. A criança nasceu a termo e recebeu, ainda na maternidade, a BCG e a primeira dose da vacina contra Hepatite B. Aos dois meses, recebeu apenas a Pneumocócica e a primeira dose da vacina contra Rotavírus. Desde então não foi vacinado. Assinale abaixo a alternativa que contém a orientação correta que deve ser dada para essa mãe.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Na atualização vacinal do lactente de 9 meses que recebeu apenas BCG/Hepatite B ao nascer e Pneumocócica 10v (1ª dose) + Rotavírus (1ª dose) aos 2 meses, deve-se iniciar imediatamente os esquemas em atraso sem reiniciar do zero. Aos 9 meses, estão indicadas: Pentavalente (1ª dose), VIP (1ª dose), Meningocócica C (1ª dose), Pneumocócica 10v (2ª dose) e Influenza (indicada a partir dos 6 meses). A segunda dose da vacina contra Rotavírus é contraindicada porque a idade máxima para a 2ª dose no PNI é 7 meses e 29 dias; já a tríplice viral e a tetraviral iniciam-se apenas aos 12 e 15 meses, respectivamente.",
    "perolaClinica": "Vacinas em atraso aos 9 meses: atualizar Penta, VIP, Meningo C, Pneumo 10 e Influenza; NÃO aplicar Rotavírus após 7m29d nem Tríplice Viral antes dos 12m.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Calendário Nacional de Vacinação da Criança (PNI)",
      "Sociedade Brasileira de Pediatria (SBP) — Calendário de Vacinação"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 19,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "A criança deve receber a segunda dose da vacina contra Rotavírus que encontra-se atrasada.",
        "explanation": "Incorreta: A 2ª dose da vacina contra Rotavírus tem idade máxima limite de 7 meses e 29 dias, não podendo ser administrada aos 9 meses pelo risco de invaginação intestinal.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "As vacinas em atraso não poderão ser realizadas, devendo receber agora as vacinas indicadas para crianças acima de 6 meses.",
        "explanation": "Incorreta: Vacinas de faixas etárias anteriores que estão em atraso devem ser aplicadas para completar a imunização básica (exceto aquelas com limite etário ultrapassado, como Rotavírus).",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "Dentre as vacinas indicadas para ele neste momento, está a primeira dose da tríplice viral.",
        "explanation": "Incorreta: A primeira dose de rotina da tríplice viral (SCR) pelo PNI é aplicada aos 12 meses de idade (salvo situações epidemiológicas especiais de dose zero).",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "Ele pode receber a vacina tetraviral e todas as demais vacinas que estão em atraso no dia da consulta.",
        "explanation": "Incorreta: A vacina tetraviral é indicada apenas aos 15 meses de idade (após dose prévia de tríplice viral), além de nem todas as atrasadas (como Rotavírus) poderem ser feitas.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "Dentre as vacinas que ele deve receber estão a Pentavalente, a vacina Meningocócica, a Pneumocócica (segunda dose), a contra Influenza e a VIP.",
        "explanation": "Correta: Aos 9 meses com esquema incompleto desde os 2 meses, a criança deve receber Pentavalente (1ª dose), Meningocócica C (1ª dose), Pneumocócica 10v (2ª dose), Influenza e VIP (1ª dose).",
        "communityPct": 36.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Recuperação de esquema vacinal em atraso no lactente de 9 meses segundo o PNI.",
      "raciocinioChave": "Aplicar todas as vacinas pendentes compatíveis com a idade (Penta, VIP, Meningo C, Pneumo 10 2ª dose e Influenza), respeitando o teto etário da Rotavírus (7m29d) e a idade mínima da SCR/tetraviral (12–15 meses).",
      "armadilhaBanca": "Indicar a 2ª dose da vacina de Rotavírus aos 9 meses ou antecipar a tríplice/tetraviral fora de campanha."
    },
    "mapaDistratores": {
      "A": "Aos 9 meses já foi ultrapassado o limite máximo de 7 meses e 29 dias para a 2ª dose de Rotavírus.",
      "B": "Não se ignoram vacinas atrasadas; faz-se a atualização oportuna dos esquemas pendentes.",
      "C": "Tríplice viral de rotina inicia-se aos 12 meses de idade no PNI.",
      "D": "Tetraviral é recomendada aos 15 meses de idade e não deve ser aplicada aos 9 meses."
    }
  },
  {
    "id": "q-uepa-2021-088",
    "code": "Q-UEPA21-0088",
    "numeroOriginal": 88,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Puericultura, Crescimento e Nutrição",
    "subtema": "Alimentação Complementar e Carências Nutricionais",
    "temaSlug": "ped-puericultura",
    "subtemaSlug": "ped-puericultura-alimentacao-complementar-e-carencias-nutricionais",
    "tags": [
      "micronutrientes",
      "vitamina-a",
      "suplementacao-infantil",
      "aleitamento-materno"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A infância é um período caracterizado por rápido crescimento e desenvolvimento dos tecidos, incluindo sistema nervoso central, musculoesquelético e visual. Portanto, também é um período de maior vulnerabilidade às consequências da carência de micronutrientes. Acerca desse tema, assinale a alternativa correta.",
    "gabaritoOficial": "E",
    "comentarioGeral": "O leite materno fornece quantidades adequadas de vitamina A durante os primeiros 6 meses de vida em lactentes em aleitamento materno exclusivo (dependendo de reservas maternas adequadas), iniciando-se a suplementação profilática em megadoses pelo Programa Nacional de Suplementação de Vitamina A a partir dos 6 meses de idade nas áreas preconizadas. Por outro lado, o leite materno não supre integralmente a necessidade de vitamina D (exigindo 400 UI/dia desde a primeira semana de vida) nem dispensa a suplementação profilática de ferro segundo idade gestacional, peso de nascimento e fatores de risco.",
    "perolaClinica": "Vitamina D e ferro exigem suplementação precoce mesmo em AME; já a vitamina A é suprida pelo leite materno até os 6 meses, iniciando-se megadose a partir do 6º mês.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Manual de Condutas Gerais do Programa Nacional de Suplementação de Vitamina A",
      "Sociedade Brasileira de Pediatria (SBP) — Consenso sobre Anemia Ferropriva e Deficiência de Vitamina D"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 19,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "O leite materno é um alimento completo e contém as quantidades necessárias de vitamina D para o lactente, sendo desnecessária sua suplementação.",
        "explanation": "Incorreta: O leite materno possui baixo teor de vitamina D, sendo recomendada a suplementação profilática de 400 UI/dia a partir da primeira semana de vida (até 12–24 meses conforme SBP).",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "O ferro deve ser suplementado na dose de 1 mg/kg/dia a partir do terceiro mês de vida para todos os lactentes prematuros, até um ano de idade.",
        "explanation": "Incorreta: Prematuros e recém-nascidos de baixo peso iniciam suplementação de ferro precocemente (aos 30 dias de vida) e com doses maiores (2 a 4 mg/kg/dia conforme peso de nascimento), não 1 mg/kg/dia aos 3 meses.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "A suplementação de vitamina C é essencial para evitar estado de carência, estando preconizada para todos os lactentes.",
        "explanation": "Incorreta: Não há recomendação de suplementação universal de vitamina C para todos os lactentes saudáveis, pois o aleitamento e a alimentação complementar suprem a necessidade.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "Lactentes em aleitamento materno exclusivo não necessitam de suplementação vitamínica, indicada somente a partir dos 6 meses de vida.",
        "explanation": "Incorreta: Mesmo em aleitamento materno exclusivo, o lactente necessita de suplementação de vitamina D desde a primeira semana de vida e de ferro profilático antes dos 6 meses se houver indicação (e a partir de 3–6 meses no termo).",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "Durante o aleitamento materno exclusivo, o bebê recebe doses suficientes de vitamina A, estando indicadas doses de suplementação a partir dos 6 meses.",
        "explanation": "Correta: Durante os primeiros 6 meses, o aleitamento materno exclusivo supre a demanda de vitamina A do lactente, indicando-se a suplementação em megadoses semestrais a partir dos 6 meses de idade.",
        "communityPct": 36.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Suplementação profilática de micronutrientes (vitaminas A, D, C e ferro) na infância.",
      "raciocinioChave": "Ao eliminar vitamina D (suplementar desde a 1ª semana), ferro em prematuros (início aos 30 dias com dose >= 2 mg/kg/dia) e vitamina C (sem indicação universal), confirma-se o protocolo da vitamina A a partir dos 6 meses.",
      "armadilhaBanca": "Achar que o leite materno dispensa suplementação de vitamina D ou que prematuros iniciam ferro apenas aos 3 meses com 1 mg/kg/dia."
    },
    "mapaDistratores": {
      "A": "A concentração de vitamina D no leite materno é insuficiente, exigindo suplementação profilática desde os primeiros dias de vida.",
      "B": "Prematuros iniciam ferro elemental aos 30 dias de vida em dose de 2 a 4 mg/kg/dia conforme o peso ao nascer.",
      "C": "Vitamina C não requer suplementação rotineira universal em lactentes saudáveis.",
      "D": "Lactentes em AME necessitam de suplementação de vitamina D desde a 1ª semana e profilaxia com ferro conforme diretriz vigente."
    }
  },
  {
    "id": "q-uepa-2021-089",
    "code": "Q-UEPA21-0089",
    "numeroOriginal": 89,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Gastroenterologia e Nefrologia Pediátrica",
    "subtema": "ITU e Malformações Urinárias em Pediatria",
    "temaSlug": "ped-gastro-nefro-ped",
    "subtemaSlug": "ped-gastro-nefro-ped-itu-e-malformacoes-urinarias-em-pediatria",
    "tags": [
      "criptorquidia",
      "testiculo-impalpavel",
      "laparoscopia",
      "orquidopexia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Criança de 4 anos de idade é levada para avaliação no posto de saúde devido a mãe ter percebido a ausência de um dos testículos na bolsa escrotal. Ao exame físico, observa-se testículo direito tópico e ausência do testículo esquerdo no canal inguinal e na bolsa escrotal. Nesse contexto é correto afirmar que:",
    "gabaritoOficial": "B",
    "comentarioGeral": "Na criptorquidia unilateral com testículo impalpável tanto na bolsa escrotal quanto no canal inguinal em criança de 4 anos, a videolaparoscopia é o método padrão-ouro, pois permite tanto o diagnóstico anatômico preciso (identificando testículo intra-abdominal, vasos espermáticos em fundo cego ou ausência testicular) quanto o tratamento definitivo no mesmo tempo cirúrgico (orquidopexia laparoscópica). A cirurgia não deve ser postergada após os 6–18 meses de vida, pois a espera prolongada reduz a fertilidade e aumenta o risco de malignização.",
    "perolaClinica": "Testículo impalpável na criptorquidia: videolaparoscopia é o padrão-ouro diagnóstico e terapêutico; a orquidopexia deve ser precoce (idealmente até 12–18 meses).",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) / SBU — Diretrizes de Criptorquidia",
      "Nelson Textbook of Pediatrics — Undescended Testes (Cryptorchidism)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 19,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "deve ser solicitado cariótipo e dosagem hormonal para investigação de estado intersexual.",
        "explanation": "Incorreta: Investigação de distúrbio da diferenciação sexual com cariótipo e dosagens hormonais indica-se diante de testículos impalpáveis bilateralmente ou associação com hipospádia/genitália atípica, não em criptorquidia unilateral isolada.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "a laparoscopia é um valioso exame complementar podendo ser diagnóstica e terapêutica.",
        "explanation": "Correta: Em testículos impalpáveis ao exame físico, a laparoscopia é o exame de eleição por localizar com acurácia o testículo intra-abdominal e possibilitar a orquidopexia terapêutica no mesmo procedimento.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "deve-se aguardar a descida até os 7 anos de idade e a partir dessa idade, há indicação cirúrgica com orquidopexia.",
        "explanation": "Incorreta: A descida espontânea dificilmente ocorre após os 6 meses de idade; recomenda-se orquidopexia idealmente entre 6 e 18 meses, nunca aguardar até os 7 anos.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "exames de imagem são inúteis em determinar a presença e/ou a localização dos testículos ectópicos.",
        "explanation": "Incorreta: Embora tenham sensibilidade limitada para testículo intra-abdominal comparados à laparoscopia, exames de imagem (como USG) podem ajudar na detecção de testículos inguinais em crianças obesas ou de exame difícil.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "a correção cirúrgica não esta mais indicada nessa idade, visto que não altera o risco de malignidade.",
        "explanation": "Incorreta: Mesmo aos 4 anos, a orquidopexia segue formalmente indicada para posicionar o testículo na bolsa escrotal, facilitando o autoexame/vigilância oncológica e preservando função germinativa residual.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Abordagem diagnóstica e terapêutica do testículo impalpável (criptorquidia) na infância.",
      "raciocinioChave": "Testículo esquerdo ausente no escroto e no canal inguinal (impalpável) exige avaliação intra-abdominal por videolaparoscopia, que une acurácia diagnóstica e resolução cirúrgica imediata.",
      "armadilhaBanca": "Solicitar cariótipo para criptorquidia unilateral isolada ou acreditar que ainda se deve aguardar descida espontânea até os 7 anos."
    },
    "mapaDistratores": {
      "A": "Cariótipo e perfil hormonal são obrigatórios na criptorquidia bilateral impalpável ou associada à hipospádia, não na unilateral isolada.",
      "C": "Aguardar até os 7 anos aumenta o dano às células germinativas e retarda o tratamento; o limite ideal é até 12–18 meses.",
      "D": "A afirmação categórica de inutilidade dos exames de imagem não procede, embora a laparoscopia seja superior para testículo impalpável.",
      "E": "A cirurgia continua indicada aos 4 anos para permitir vigilância clínica contra neoplasia testicular e otimizar a espermatogênese possível."
    }
  },
  {
    "id": "q-uepa-2021-090",
    "code": "Q-UEPA21-0090",
    "numeroOriginal": 90,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Infectologia Pediátrica e Exantemáticas",
    "subtema": "Doenças Exantemáticas",
    "temaSlug": "ped-infecto-ped",
    "subtemaSlug": "ped-infecto-ped-doencas-exantematicas",
    "tags": [
      "varicela",
      "doenca-exantematica",
      "imunizacao",
      "vzig"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Dona Joana leva seu filho a consulta médica por apresentar lesões pruriginosas no corpo associadas a febre moderada, há 3 dias. Ao exame físico, o médico observa a presença de máculas, pápulas e vesículas de conteúdo claro, algumas lesões exulceradas e outras com crostas, disseminadas. Mãe nega comorbidades prévias. Levando em consideração a principal hipótese diagnóstica, assinale a alternativa correta.",
    "gabaritoOficial": "D",
    "comentarioGeral": "O quadro de febre moderada associada a exantema pruriginoso com polimorfismo regional (máculas, pápulas, vesículas de conteúdo claro, exulcerações e crostas coexistindo simultaneamente) é típico da varicela (catapora). Em criança imunocompetente sem complicações, o tratamento é sintomático (evitando AAS e corticoides), e a doença é prevenível por imunização ativa (vacina varicela/tetraviral) ou passiva pós-exposição em suscetíveis de alto risco (imunoglobulina humana antivaricela-zóster — VZIG).",
    "perolaClinica": "Varicela cursa com polimorfismo regional das lesões (da mácula à crosta) e é prevenível por imunização ativa (vacina) ou passiva (VZIG).",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Varicela",
      "Ministério da Saúde — Guia de Vigilância em Saúde: Varicela/Herpes-zóster"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 20,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A criança deve afastar-se de suas atividades escolares até a resolução da febre.",
        "explanation": "Incorreta: O paciente permanece infectante até que todas as lesões estejam em fase de crosta, devendo ser afastado da escola até esse momento — e não apenas até o desaparecimento da febre.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Deve ser iniciado tratamento com aciclovir endovenoso durante 7 dias.",
        "explanation": "Incorreta: Aciclovir endovenoso reserva-se a imunodeprimidos, recém-nascidos, gestantes ou complicações graves (como encefalite e pneumonite), não a criança imunocompetente com varicela não complicada.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Está indicado uso de corticoide tópico e anti- histamínicos de segunda geração.",
        "explanation": "Incorreta: Corticoides (tópicos ou sistêmicos) são contraindicados na varicela aguda pelo risco de disseminação viral e infecção bacteriana secundária.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "A doença pode ser evitada com imunização ativa ou passiva.",
        "explanation": "Correta: A varicela pode ser prevenida por imunização ativa (vacina contra varicela ou tetraviral, inclusive como bloqueio até 5 dias pós-exposição) ou passiva (imunoglobulina antivaricela-zóster em grupos de risco até 96 horas).",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "A transmissão se faz de pessoa a pessoa exclusivamente através das vias aéreas.",
        "explanation": "Incorreta: A transmissão ocorre tanto por via respiratória (gotículas/aerossóis) quanto por contato direto com o líquido das vesículas.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico clínico, transmissão, isolamento e profilaxia da varicela na infância.",
      "raciocinioChave": "Polimorfismo regional com vesículas claras e crostas simultâneas identifica varicela; em imunocompetente sem complicações, destaca-se a possibilidade de prevenção por vacina (ativa) e VZIG (passiva).",
      "armadilhaBanca": "Liberar retorno escolar após o término da febre (antes da crostificação total) ou prescrever corticoide tópico para aliviar o prurido."
    },
    "mapaDistratores": {
      "A": "O afastamento escolar deve persistir até que todas as lesões evoluam para crosta.",
      "B": "Aciclovir EV não é indicado em criança hígida sem complicações graves.",
      "C": "Corticoide tópico deve ser evitado na varicela por favorecer infecção secundária e disseminação.",
      "E": "Além das vias aéreas, há transmissão por contato direto com o conteúdo vesicular."
    }
  },
  {
    "id": "q-uepa-2021-091",
    "code": "Q-UEPA21-0091",
    "numeroOriginal": 91,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Cardiologia, Hematologia e Oncologia Pediátrica",
    "subtema": "Doença de Kawasaki e Vasculite por IgA",
    "temaSlug": "ped-cardio-hemato-ped",
    "subtemaSlug": "ped-cardio-hemato-ped-doenca-de-kawasaki-e-vasculite-por-iga",
    "tags": [
      "sim-p",
      "covid-19-pediatrica",
      "criterios-diagnosticos",
      "kawasaki"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Quanto a SIMP (Síndrome Inflamatória Multisistêmica em crianças e adolescentes), é correto afirmar que: I. A idade de acometimento varia de 0-19 anos, podendo ser observada em toda a faixa etária pediátrica. II. Como critério clínico, para diagnóstico, é necessário febre alta e persistente (38- 40°), por mais de 3 dias, exantema de apresentação variada, conjuntivite não purulenta, edema de mãos e pés. III. Deve-se excluir outra causa infecciosa, como: sepse bacteriana, síndrome do choque toxico, infecções associadas a miocardite como enterovírus. IV. Marcadores elevados de inflamação devem estar presentes (VHS, PCR ou procalcitonina). V. Evidência de COVID-19 (Rt-PCR) teste antigênico ou sorologia positiva ou contato com pacientes COVID-19 positivo. A alternativa que contém todas as afirmativas corretas é:",
    "gabaritoOficial": "E",
    "comentarioGeral": "A Síndrome Inflamatória Multissistêmica Pediátrica (SIM-P / MIS-C) associada à COVID-19 é definida pela presença de febre alta e persistente (>= 3 dias) em indivíduos de 0 a 19 anos, associada ao envolvimento multissistêmico (como exantema, conjuntivite não purulenta, edema de extremidades, alterações gastrointestinais, choque ou disfunção miocárdica), elevação acentuada de marcadores inflamatórios (VHS, PCR ou procalcitonina), exclusão de outras causas infecciosas óbvias e evidência de infecção ou contato com SARS-CoV-2.",
    "perolaClinica": "SIM-P (0–19 anos): febre persistente >= 3 dias + manifestações multissistêmicas + marcadores inflamatórios elevados + exclusão de outras infecções + vínculo com SARS-CoV-2.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Nota Técnica nº 16/2020-CGPNI/DEIDT/SVS/MS (Notificação e Critérios de SIM-P)",
      "Sociedade Brasileira de Pediatria (SBP) — Síndrome Inflamatória Multissistêmica em Crianças e Adolescentes (SIM-P)"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 20,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "I, III e V",
        "explanation": "Incorreta: Omite as afirmativas II e IV, que descrevem corretamente os critérios clínicos e a exigência de elevação de marcadores inflamatórios.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "II, III e IV",
        "explanation": "Incorreta: Omite as afirmativas I e V, igualmente verdadeiras quanto à faixa etária (0–19 anos) e à necessidade de evidência laboratorial ou epidemiológica de COVID-19.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "I, II e IV",
        "explanation": "Incorreta: Omite as afirmativas III e V, que são critérios obrigatórios da definição de caso do MS/OMS.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "II e IV",
        "explanation": "Incorreta: Omite as afirmativas I, III e V, também corretas segundo a definição oficial de caso da SIM-P.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "I, II, III, IV e V",
        "explanation": "Correta: Todas as cinco afirmativas (I, II, III, IV e V) reproduzem fielmente os critérios de definição de caso da SIM-P estabelecidos pelo Ministério da Saúde e pela OMS.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Critérios diagnósticos oficiais da Síndrome Inflamatória Multissistêmica Pediátrica (SIM-P).",
      "raciocinioChave": "Cada assertiva corresponde a um pilar da definição de caso de SIM-P (idade 0–19 anos, febre > 3 dias + quadro mucocutâneo/multissistêmico, exclusão de sepse/outras infecções, PCR/VHS/procalcitonina elevados e evidência/contato com COVID-19).",
      "armadilhaBanca": "Assumir que apenas crianças pequenas são acometidas (a definição abrange até 19 anos) ou descartar o diagnóstico na ausência de RT-PCR positivo quando há sorologia ou contato."
    },
    "mapaDistratores": {
      "A": "Deixa de incluir as afirmativas II e IV, ambas verdadeiras na definição da OMS/MS.",
      "B": "Exclui incorretamente a faixa etária de 0–19 anos (I) e a evidência/contato com SARS-CoV-2 (V).",
      "C": "Omite a exclusão de outras etiologias infecciosas (III) e o vínculo com COVID-19 (V).",
      "D": "Considera verdadeiras apenas II e IV, ignorando faixa etária, diagnóstico diferencial e vínculo com SARS-CoV-2."
    }
  },
  {
    "id": "q-uepa-2021-092",
    "code": "Q-UEPA21-0092",
    "numeroOriginal": 92,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Cardiologia, Hematologia e Oncologia Pediátrica",
    "subtema": "Doença de Kawasaki e Vasculite por IgA",
    "temaSlug": "ped-cardio-hemato-ped",
    "subtemaSlug": "ped-cardio-hemato-ped-doenca-de-kawasaki-e-vasculite-por-iga",
    "tags": [
      "sim-p",
      "tratamento-sim-p",
      "gamaglobulina",
      "covid-19-pediatrica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Quanto ao tratamento da Síndrome Inflamatória Multisistêmica em crianças e adolescentes, é correto afirmar que: I. Antibioticoterapia empírica deve ser iniciada de acordo com os protocolos locais de sepse após coleta de hemoculturas. II. Coleta de exames complementares, tais como: hemograma com plaquetas, urina tipo 1, eletrólitos e bioquímica completa, coagulograma completo com fibrinogênio, D-dímero, triglicérides, ferritina, troponina, pró-BNP, CK, sorologias, hemocultura, urocultura, coprocultura e cultura da orofaringe, só devem ser realizados em casos graves. III. Solicitar painel viral respiratório, com pesquisa de SARS-CoV-2 por RT-PCR e sorologia para SARS-CoV-2. IV. Estar alerta para a possibilidade de rápida deterioração e agravamento da inflamação. Assim sendo, observar elevação ou persistência da febre, deterioração cardiorrespiratória, piora dos sintomas gastrintestinais, hepatoesplenomegalia ou linfadenopatia, disseminação do exantema cutâneo, agravamento dos sintomas neurológicos, devendo esses pacientes serem encaminhados a UTI. V. Considerar a infusão de gamaglobulina intravenosa e ácido acetil salicílico nos casos que preencham critérios para síndrome de Kawasaki, além do uso da gamaglobulina intravenosa se forem preenchidos os critérios para a síndrome do choque tóxico. A alternativa que contém todas as afirmativas corretas é:",
    "gabaritoOficial": "B",
    "comentarioGeral": "Na suspeita de SIM-P, a investigação laboratorial ampla (hemograma, eletrólitos, função hepática e renal, coagulograma, D-dímero, ferritina, troponina, pró-BNP, marcadores inflamatórios e culturas) deve ser realizada já na avaliação inicial de todos os casos suspeitos — não apenas nos graves (o que torna II falsa). O manejo inclui antibioticoterapia empírica após culturas diante de possível sepse (I), painel viral/RT-PCR e sorologia para SARS-CoV-2 (III), vigilância rigorosa para rápida deterioração e encaminhamento precoce à UTI (IV) e uso de imunoglobulina humana intravenosa (IVIG) associada ao AAS nos quadros Kawasaki-símile ou de choque tóxico (V).",
    "perolaClinica": "Na suspeita de SIM-P, o painel laboratorial completo (incluindo D-dímero, ferritina, troponina e pró-BNP) deve ser colhido precocemente em TODOS os casos suspeitos, não só nos graves.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Manejo da Síndrome Inflamatória Multissistêmica Pediátrica (SIM-P)",
      "Ministério da Saúde — Orientações sobre Diagnóstico e Tratamento da SIM-P"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 20,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "I, III e IV",
        "explanation": "Incorreta: Omite a afirmativa V, que está correta ao indicar imunoglobulina intravenosa e AAS nos fenótipos Kawasaki-símile e IVIG na síndrome do choque tóxico.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "I, III, IV e V",
        "explanation": "Correta: As afirmativas I, III, IV e V estão de acordo com a diretriz da SBP/MS para SIM-P; apenas a II é falsa por restringir a coleta da bateria laboratorial completa aos casos graves.",
        "communityPct": 36.8
      },
      {
        "letter": "C",
        "text": "I, II e IV",
        "explanation": "Incorreta: Inclui a afirmativa II (incorreta) e omite as afirmativas III e V (corretas).",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "III e V",
        "explanation": "Incorreta: Omite as afirmativas I e IV, que orientam corretamente a antibioticoterapia empírica inicial após hemoculturas e a vigilância para UTI.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "I, II, III, IV e V",
        "explanation": "Incorreta: Inclui a afirmativa II, que erra ao limitar os exames de estratificação inflamatória e miocárdica apenas aos casos graves.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Protocolo de investigação laboratorial, suporte intensivo e imunomodulação na SIM-P.",
      "raciocinioChave": "Como a SIM-P pode evoluir rapidamente para disfunção miocárdica e choque, a bateria laboratorial completa deve ser solicitada desde a suspeita inicial em todos os pacientes (invalidando II), enquanto I, III, IV e V seguem integralmente a recomendação da SBP.",
      "armadilhaBanca": "Aceitar a restrição dos marcadores de gravidade (troponina, pró-BNP, D-dímero, ferritina) somente para pacientes já graves."
    },
    "mapaDistratores": {
      "A": "Desconsidera a afirmativa V correta sobre indicação de IVIG e AAS na SIM-P.",
      "C": "Aceita erroneamente a afirmativa II e deixa de marcar III e V.",
      "D": "Exclui as afirmativas I e IV corretas sobre antibiótico empírico inicial e critérios de transferência à UTI.",
      "E": "Valida erroneamente a afirmativa II sobre coleta restrita a casos graves."
    }
  },
  {
    "id": "q-uepa-2021-093",
    "code": "Q-UEPA21-0093",
    "numeroOriginal": 93,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Cardiologia, Hematologia e Oncologia Pediátrica",
    "subtema": "Cardiopatias Congênitas",
    "temaSlug": "ped-cardio-hemato-ped",
    "subtemaSlug": "ped-cardio-hemato-ped-cardiopatias-congenitas",
    "tags": [
      "coarctacao-da-aorta",
      "cardiopatia-congenita",
      "diferencial-de-pulsos",
      "neonatologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Observe as informações abaixo para responder à questão 93. Recém-nascido com 18 dias de vida vem em consulta para reavaliação, pois a mãe refere cansaço durante as mamadas, sudorese e dificuldade em ganhar peso. Ao exame físico, constata-se: palidez cutaneomucosa, alerta, irritado, hidratado, dispneia leve. Of: ndn Ap: MV + sra, FR: 68 ipm Tiragem intercostal 1+/4+ AC: hiperfonese da 2ª bulha nas áreas aórtica e mitral; estalido proto-sistólico aórtico, principalmente na área mitral; sopro na região do dorso esquerdo. Abd: fígado 3-4 cm RCD SN: reativo; irritado; Fontanela anterior normotensa Pulsos: amplos em membros superiores e diminuição da amplitude dos pulsos arteriais nos membros inferiores. PA membro superiores: 130x80 mmhg PA membros inferiores: 73x40 mmhg\n\nAnte o exposto, o diagnóstico mais provável de acordo com a propedêutica encontrada é:",
    "gabaritoOficial": "D",
    "comentarioGeral": "Recém-nascido com 18 dias de vida apresentando sinais de insuficiência cardíaca (cansaço e sudorese às mamadas, taquipneia, hepatomegalia), sopro no dorso esquerdo, estalido protossistólico aórtico (sugestivo de valva aórtica bicúspide associada), pulsos amplos em membros superiores com redução importante de amplitude em membros inferiores e diferencial pressórico acentuado (130x80 mmHg em MMSS vs 73x40 mmHg em MMII) é o quadro clássico de coarctação da aorta crítica/neonatal após o fechamento do canal arterial.",
    "perolaClinica": "Hipertensão em MMSS + hipotensão e pulsos diminuídos/ausentes em MMII + sopro interescapular esquerdo no RN = coarctação da aorta.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Cardiologia Pediátrica: Coarctação da Aorta",
      "Nelson Textbook of Pediatrics — Coarctation of the Aorta"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 21,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Tetralogia de Fallot",
        "explanation": "Incorreta: A tetralogia de Fallot é uma cardiopatia cianogênica com sopro sistólico ejetivo em foco pulmonar por estenose pulmonar, não causando gradiente pressórico nem discrepância de pulsos entre MMSS e MMII.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Comunicação interatrial",
        "explanation": "Incorreta: A comunicação interatrial costuma ser assintomática no período neonatal, cursando com desdobramento fixo de B2 e sem diferença de pulsos entre membros superiores e inferiores.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Comunicação interventricular",
        "explanation": "Incorreta: A comunicação interventricular provoca sopro holossistólico em borda esternal esquerda baixa e hiperfluxo pulmonar, mas mantém pulsos simétricos entre membros superiores e inferiores.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Coarctação da aorta",
        "explanation": "Correta: A coarctação da aorta explica todos os achados: sobrecarga pressórica pré-coarctação (PA 130x80 mmHg e pulsos amplos em MMSS), hipofluxo pós-coarctação (PA 73x40 mmHg e pulsos reduzidos em MMII), sopro em dorso esquerdo e insuficiência cardíaca ao fechamento do canal arterial.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "Transposição das grandes artérias",
        "explanation": "Incorreta: A transposição das grandes artérias manifesta-se precocemente com cianose intensa refratária ao oxigênio desde as primeiras horas de vida, sem gradiente pressórico clássico entre MMSS e MMII (salvo coarctação associada).",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Reconhecimento clínico da coarctação da aorta no período neonatal pelo diferencial de pulsos e pressão arterial.",
      "raciocinioChave": "O gradiente de pressão sistólica > 20 mmHg entre membros superiores e inferiores associado a pulsos diminuídos em MMII, sopro interescapular esquerdo e IC após duas semanas de vida firma coarctação da aorta.",
      "armadilhaBanca": "Focar apenas nos sinais de insuficiência cardíaca (taquipneia e hepatomegalia) e pensar em CIV, ignorando a discrepância entre MMSS e MMII."
    },
    "mapaDistratores": {
      "A": "Tetralogia de Fallot cursa com cianose e não determina queda de pulsos e PA nos membros inferiores.",
      "B": "CIA raramente gera IC grave aos 18 dias de vida e não provoca gradiente pressórico entre MMSS e MMII.",
      "C": "CIV não produz diferença de amplitude de pulso nem de pressão arterial entre membros superiores e inferiores.",
      "E": "TGA apresenta cianose grave já nas primeiras horas após o nascimento, quadro ausente no caso."
    }
  },
  {
    "id": "q-uepa-2021-094",
    "code": "Q-UEPA21-0094",
    "numeroOriginal": 94,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Infectologia Pediátrica e Exantemáticas",
    "subtema": "Doenças Exantemáticas",
    "temaSlug": "ped-infecto-ped",
    "subtemaSlug": "ped-infecto-ped-doencas-exantematicas",
    "tags": [
      "sindrome-dress",
      "carbamazepina",
      "eosinofilia",
      "farmacodermia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Menino de 7 anos de idade, epiléptico, em uso de carbamazepina há três semanas, evoluindo com quadro de febre, exantema morbiliforme inicialmente em parte superior do tronco, seguido de edema de face e extremidades, linfonodomegalia difusa, icterícia, hepatomegalia 4-5 cm rebordo costal direito, e alterações no hemograma. Não há acometimento de mucosas. Não se evidencia lesões em alvo, nem sinal de Nikolsky positivo. Ao exame laboratorial, apresentou bilirrubina total de 22 mg/dL; aspartato aminotransferase (TGO) 205 U/L; alanina aminotransferase (TGP) 300 U/L; o hemograma revelou 11.390 μL leucócitos, com 2.596 μL eosinófilos. O exame histológico realizado nas extremidades evidenciou infiltrado inflamatório linfocitário maduro na derme e exocitose. Presença de eosinófilos esparsos em meio ao infiltrado inflamatório. Ante o exposto, o diagnostico provável é:",
    "gabaritoOficial": "A",
    "comentarioGeral": "A Síndrome DRESS (Drug Reaction with Eosinophilia and Systemic Symptoms) é uma farmacodermia grave tipicamente desencadeada por anticonvulsivantes aromáticos (como carbamazepina e fenitoína) após latência de 2 a 6 semanas. Cursa caracteristicamente com febre, exantema morbiliforme com edema facial e de extremidades, linfonodomegalia difusa, acometimento visceral (especialmente hepatite colestática/hepatocelular com elevação importante de bilirrubinas e transaminases) e eosinofilia periférica acentuada, sem necrólise epidérmica extensa nem sinal de Nikolsky.",
    "perolaClinica": "Anticonvulsivante aromático há 2–6 semanas + febre + edema facial + linfonodomegalia + hepatite + eosinofilia acentuada (Nikolsky negativo) = Síndrome DRESS.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Farmacodermias Graves na Infância",
      "RegiSCAR Scoring System for DRESS Syndrome"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 21,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Sindrome Dress – (síndrome de hipersensibilidade a drogas com envolvimento sistêmico)",
        "explanation": "Correta: O uso recente de carbamazepina (3 semanas), aliado a febre, exantema morbiliforme com edema facial, linfadenopatia, hepatite grave (BT 22 mg/dL, TGO/TGP elevadas) e eosinofilia expressiva (2.596/µL), fecha o diagnóstico de Síndrome DRESS.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "Urticária",
        "explanation": "Incorreta: A urticária manifesta-se por pápulas/placas eritematoedematosas fugazes (urticas), sem hepatite grave, linfonodomegalia difusa nem eosinofilia sistêmica desse porte.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Sindrome Stevens-Johnson",
        "explanation": "Incorreta: A síndrome de Stevens-Johnson caracteriza-se por acometimento mucoso grave (em >= 2 mucosas), lesões em alvo atípicas e descolamento epidérmico (< 10% SCQ), explicitamente negados no enunciado.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Necrólise epidérmica tóxica",
        "explanation": "Incorreta: A necrólise epidérmica tóxica (NET) apresenta descolamento epidérmico extenso (> 30% SCQ), mucosite severa e sinal de Nikolsky positivo, ausentes no paciente.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Exantema Súbito",
        "explanation": "Incorreta: O exantema súbito ocorre tipicamente em lactentes (6 meses a 2 anos) após desaparecimento da febre, sem relação com carbamazepina, hepatite severa ou eosinofilia.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico diferencial das farmacodermias graves na infância (DRESS vs SSJ/NET).",
      "raciocinioChave": "Latência de 3 semanas de carbamazepina, ausência de lesão mucosa/Nikolsky, edema facial, linfonodomegalia, lesão hepática importante e eosinofilia > 2.500/µL identificam a Síndrome DRESS.",
      "armadilhaBanca": "Confundir DRESS com Stevens-Johnson/NET apenas pela gravidade sistêmica e pela droga desencadeante (carbamazepina)."
    },
    "mapaDistratores": {
      "B": "Urticária é reação cutânea superficial transitória que não explica hepatite colestática grave nem linfadenopatia difusa.",
      "C": "Ausência de lesões mucosas, de lesões em alvo e de Nikolsky positivo afasta Stevens-Johnson.",
      "D": "A NET exige descolamento epidérmico extenso, acometimento mucoso e sinal de Nikolsky positivo.",
      "E": "Exantema súbito acomete lactentes e surge após defervescência, sem eosinofilia marcante ou hepatotoxicidade grave."
    }
  },
  {
    "id": "q-uepa-2021-095",
    "code": "Q-UEPA21-0095",
    "numeroOriginal": 95,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Puericultura, Crescimento e Nutrição",
    "subtema": "Aleitamento Materno e Fórmulas Infantis",
    "temaSlug": "ped-puericultura",
    "subtemaSlug": "ped-puericultura-aleitamento-materno-e-formulas-infantis",
    "tags": [
      "aleitamento-materno",
      "covid-19",
      "alojamento-conjunto",
      "banco-de-leite"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Quanto ao aleitamento materno e COVID-19, analise as afirmativas abaixo. I. Em casos de parturientes assintomáticas e que não tenham contato domiciliar com pessoa com síndrome gripal ou infecção respiratória comprovada por SARS-CoV-2, “... orienta-se a manutenção do clampeamento em tempo oportuno do cordão umbilical ao nascimento, bem como o contato pele a pele e o aleitamento materno na primeira hora de vida. II. Se a parturiente for sintomática ou teve contato domiciliar com pessoa com síndrome gripal ou infecção respiratória comprovada por SARS-CoV-2 os últimos 14 dias, “... o clampeamento oportuno do cordão umbilical deve ser mantido, e o contato pele a pele deve ser suspenso. O recém-nascido pode ser secado com o cordão intacto, não sendo necessário banho. A amamentação deverá ser adiada para momento em que os cuidados de higiene e as medidas de prevenção da contaminação do recém- nascido, como limpeza da parturiente (banho no leito), troca de máscara, touca, camisola e lençóis, tiverem sido adotados. III. Mães com sintomas de síndrome gripal, as recomendações focam “... na manutenção de distância mínima de dois metros entre o leito materno e o berço do recém-nascido (RN), uso de máscara pela mãe sintomática durante o contato para cuidados e durante toda a amamentação, precedida pela higienização adequada das mãos antes e após o contato com a criança. IV. O alojamento conjunto, caso a mãe esteja clinicamente estável e RN assintomático, poderá ser mantido. Se a mãe for COVID-19 suspeita ou confirmada, sugere-se respeitar a distância de dois metros entre o leito da mãe e o berço do RN. O aleitamento materno deverá ser promovido seguindo-se as recomendações de uso de máscaras e lavagem das mãos (antes e após a mamada). V. Já na UTI neonatal, deve-se estimular o contato pele a pele apenas pela mãe assintomática e que não mantenha contato domiciliar com pessoa com síndrome gripal ou infecção respiratória comprovada por SARS-CoV-2, nos últimos 14 dias. Como, até o momento, não existem evidências de transmissão vertical através da amamentação, o leite materno deve ser oferecido. VI. A doação de leite humano deve ser estimulada, uma vez que não há comprovação de transmissão pelo leite materno. A alternativa que contém todas as afirmativas corretas é:",
    "gabaritoOficial": "C",
    "comentarioGeral": "As recomendações da Sociedade Brasileira de Pediatria e do Ministério da Saúde durante a pandemia de COVID-19 mantiveram o estímulo ao aleitamento materno por não haver evidência de transmissão viral pelo leite materno, adotando medidas de barreira conforme o estado clínico materno: em assintomáticas sem contato, mantém-se clampeamento oportuno, contato pele a pele e mamada na 1ª hora (I); em sintomáticas ou contatantes, mantém-se o clampeamento oportuno, suspende-se o pele a pele imediato e realizam-se higiene/banho no leito antes da mamada (II), além de máscara e distância de 2 m entre leito materno e berço no alojamento conjunto (III e IV) e cautela na UTIN (V). Por outro lado, as notas técnicas oficiais de 2020 contraindicavam temporariamente a doação para Bancos de Leite Humano por mulheres sintomáticas ou com COVID-19 suspeita/confirmada (tornando VI falsa no contexto avaliado).",
    "perolaClinica": "Na COVID-19 materna sem descompensação clínica, mantém-se o aleitamento com máscara, higiene das mãos e distância de 2 m do berço, mas suspende-se contato pele a pele imediato e doação a bancos de leite.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Nota Técnica nº 7/2020-DAPES/SAPS/MS (Aleitamento Materno e COVID-19)",
      "Sociedade Brasileira de Pediatria (SBP) — Aleitamento Materno em Tempos de COVID-19"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 21,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "I, II, III, IV, V e VI",
        "explanation": "Incorreta: Inclui a afirmativa VI, que generaliza o estímulo à doação de leite humano em desacordo com as restrições das notas técnicas de 2020 para mães com síndrome gripal ou COVID-19.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "I, III e V",
        "explanation": "Incorreta: Omite as afirmativas II e IV, ambas verdadeiras quanto à suspensão do contato pele a pele em sintomáticas e às regras de alojamento conjunto.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "I, II, III, IV e V",
        "explanation": "Correta: As afirmativas I, II, III, IV e V reproduzem literalmente as diretrizes da SBP/MS de 2020 sobre parto, alojamento conjunto, UTIN e aleitamento materno na pandemia de COVID-19.",
        "communityPct": 36.8
      },
      {
        "letter": "D",
        "text": "I, III, IV, V e VI",
        "explanation": "Incorreta: Omite a afirmativa II (verdadeira) e inclui a afirmativa VI (incorreta segundo as notas técnicas da rBLH/MS de 2020).",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "II, IV e VI",
        "explanation": "Incorreta: Omite I, III e V (verdadeiras) e inclui a afirmativa VI (incorreta no contexto da nota técnica avaliada).",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diretrizes da SBP/MS para manejo do parto, alojamento conjunto e aleitamento materno no contexto da COVID-19.",
      "raciocinioChave": "Os itens I a V transcrevem exatamente as orientações da Nota Técnica do MS/SBP (2020), ao passo que o item VI diverge das restrições à doação de leite humano por mulheres sintomáticas ou suspeitas/confirmadas vigentes no protocolo.",
      "armadilhaBanca": "Assumir que a ausência de transmissão pelo leite materno liberava irrestritamente a doação para bancos de leite durante infecção ou síndrome gripal."
    },
    "mapaDistratores": {
      "A": "Considera verdadeira a afirmativa VI sobre doação de leite humano sem observar as restrições sanitárias da nota técnica vigente.",
      "B": "Deixa de reconhecer como corretas as condutas II (sala de parto em sintomática) e IV (alojamento conjunto).",
      "D": "Exclui a afirmativa II correta e aceita erroneamente a afirmativa VI.",
      "E": "Omite três itens corretos (I, III e V) e marca o item VI incorreto."
    }
  },
  {
    "id": "q-uepa-2021-096",
    "code": "Q-UEPA21-0096",
    "numeroOriginal": 96,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Imunizações",
    "subtema": "Calendário Nacional de Vacinação - PNI",
    "temaSlug": "ped-vacinas",
    "subtemaSlug": "ped-vacinas-calendario-nacional-de-vacinacao-pni",
    "tags": [
      "vacinacao-do-adolescente",
      "hpv",
      "dtpa",
      "sbp"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Segundo calendário vacinal proposto pela Sociedade Brasileira de Pediatria para 2020 é correto afirmar quanto vacinação preconizada para os adolescentes: I. Adolescentes não imunizados para hepatite B, deverão receber as 3 (três) doses de vacina, até os 19 anos. II. HPV: são recomendadas em duas doses com intervalo de 6 meses entre elas para indivíduos entre 9 e 14 anos, e em três doses (0, 1 a 2 e 6 meses) para maiores de 15 anos. A HPV4 é a vacina disponível no PNI. Imunodeprimidos por doença ou tratamento devem receber o esquema de três doses. III. Febre amarela, deverá ser administrada uma dose para adolescentes que não receberam dose prévia aos 9 meses de idade e reforço aos 4 anos de idade. IV. dT/dTpa – Adolescentes com esquema primário de DTP ou DTPa completo devem receber um reforço com dT ou dTpa, preferencialmente com a formulação tríplice acelular, aos 14 anos de idade. Alguns calendários preconizam este reforço aos 10 anos. No caso de esquema primário para tétano incompleto, este deverá ser completado com uma ou duas doses da vacina contendo o componente tetânico, sendo uma delas preferencialmente com a vacina tríplice acelular. V. Vacinação de adultos – A vacinação de adultos contribui para a redução de casos de doenças imunopreveníveis na criança. Levar sempre em conta o histórico vacinal prévio. A alternativa que contém todas as afirmativas corretas é:",
    "gabaritoOficial": "E",
    "comentarioGeral": "Conforme o calendário de vacinação da Sociedade Brasileira de Pediatria (2020) para adolescentes: não imunizados contra hepatite B devem receber 3 doses até os 19 anos (I); a vacina HPV4 do PNI é aplicada em 2 doses (0 e 6 meses) dos 9 aos 14 anos e 3 doses (0, 1–2 e 6 meses) a partir dos 15 anos ou em imunodeprimidos (II); indica-se dose de febre amarela para adolescentes sem vacinação prévia aos 9 meses e reforço aos 4 anos (III); o reforço antitetânico/diftérico na adolescência faz-se com dT ou preferencialmente dTpa (IV); e a imunização de adultos protege indiretamente as crianças (V).",
    "perolaClinica": "Adolescente (SBP/PNI 2020): HPV em 2 doses (9–14 anos) ou 3 doses (>= 15 anos/imunossuprimidos), reforço preferencial com dTpa e atualização de Hep B e Febre Amarela.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Calendário de Vacinação da SBP 2020",
      "Ministério da Saúde — Calendário Nacional de Vacinação do Adolescente"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 22,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "I, III e IV",
        "explanation": "Incorreta: Omite as afirmativas II e V, ambas corretas sobre o esquema da vacina HPV4 e o efeito protetor da vacinação de adultos.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "I, II, IV e V",
        "explanation": "Incorreta: Omite a afirmativa III, que descreve corretamente a indicação de febre amarela para adolescentes sem doses prévias.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "I, III e V",
        "explanation": "Incorreta: Omite as afirmativas II e IV, ambas corretas quanto aos esquemas de HPV e dT/dTpa.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "II, IV e V",
        "explanation": "Incorreta: Omite as afirmativas I e III, ambas corretas segundo o calendário vacinal da SBP.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "I, II, III, IV e V",
        "explanation": "Correta: Todas as cinco afirmativas (I, II, III, IV e V) estão em plena conformidade com o calendário vacinal da Sociedade Brasileira de Pediatria de 2020.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Calendário de vacinação do adolescente segundo a Sociedade Brasileira de Pediatria (2020).",
      "raciocinioChave": "Todas as cinco assertivas refletem fielmente o texto do calendário SBP 2020 para hepatite B, HPV4, febre amarela, dT/dTpa e estratégia casulo/imunização de adultos.",
      "armadilhaBanca": "Duvidar do esquema de 3 doses do HPV para >= 15 anos e imunodeprimidos ou da inclusão de atualização de febre amarela."
    },
    "mapaDistratores": {
      "A": "Exclui incorretamente as afirmativas II (esquema de HPV) e V (vacinação de adultos).",
      "B": "Desconsidera a afirmativa III sobre febre amarela em adolescentes não vacinados previamente.",
      "C": "Omite as regras corretas das vacinas HPV (II) e dT/dTpa (IV).",
      "D": "Deixa de incluir as afirmativas I (hepatite B) e III (febre amarela)."
    }
  },
  {
    "id": "q-uepa-2021-097",
    "code": "Q-UEPA21-0097",
    "numeroOriginal": 97,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Pneumologia Pediátrica",
    "subtema": "Pneumonia Adquirida na Comunidade em Pediatria",
    "temaSlug": "ped-pneumo-ped",
    "subtemaSlug": "ped-pneumo-ped-pneumonia-adquirida-na-comunidade-em-pediatria",
    "tags": [
      "pneumonia-comunitaria",
      "pediatria",
      "taquipneia",
      "radiografia-de-torax"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Quanto à pneumonia comunitária na infância, é correto afirmar que: I. A pneumonia é a principal causa de mortalidade em crianças menores de cinco anos nos países em desenvolvimento. Dados do DataSUS, apontaram a pneumonia como causa mortis de 886 casos de óbitos infantis no Brasil no ano de 2016. II. Na ausência de sibilância, as crianças com taquipneia podem ser diagnosticadas com Pneumonia Adquirida na Comunidade. III. Os vírus são responsáveis pela maioria das PAC, em torno de 90% até um ano de idade e 50% em escolares. Destaca-se o Vírus Sincicial Respiratório, como o de maior incidência. Outros responsáveis em ordem de frequência são: Influenza, Parainfluenza, Adenovírus, Rinovírus, além de Metapneumovírus e Bocavírus, esses últimos associados à Síndrome da Angústia Respiratória (SARS). IV. Os quadros bacterianos são responsáveis por infecções menos graves, com menor comprometimento do estado geral. Desses o Estreptococo pneumoniae é o agente mais frequente, de difícil isolamento em hemoculturas e mais facilmente em culturas de líquido pleural. Outras bactérias causadoras incluem Estreptococos do Grupo A, Estafilococos áureos, Hemófilus influenza e Moraxela catarralis, esse último vem sendo identificado mais recentemente, por reação sorológica. V. A radiografia de tórax não deve ser realizada de rotina para o diagnóstico de pneumonia em crianças sem sinais de gravidade, sem necessidade de tratamento hospitalar, uma vez que não há evidências que altere o resultado clínico. A alternativa que contém todas as afirmativas corretas é:",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na pneumonia adquirida na comunidade (PAC) na infância, destacam-se a elevada carga de mortalidade em menores de 5 anos (I), a taquipneia na ausência de sibilância como critério clínico sensível para suspeita diagnóstica ambulatorial (II), a predominância da etiologia viral em lactentes e pré-escolares, liderada pelo VSR (III), e a recomendação de não solicitar radiografia de tórax de rotina em casos leves tratados ambulatorialmente (V). A afirmativa IV é falsa porque os quadros bacterianos causam infecções geralmente mais graves e com maior comprometimento do estado geral — e não infecções menos graves.",
    "perolaClinica": "PAC ambulatorial leve em pediatria: taquipneia sem sibilância fecha diagnóstico clínico sem necessidade rotineira de RX de tórax; quadros bacterianos têm maior gravidade.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Pneumonia Adquirida na Comunidade na Infância",
      "British Thoracic Society / WHO — Guidelines for the Management of Community Acquired Pneumonia in Children"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 22,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "I, III e IV",
        "explanation": "Incorreta: Inclui a afirmativa IV (falsa ao afirmar que pneumonias bacterianas causam menor comprometimento do estado geral) e omite II e V.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "I, II, IV e V",
        "explanation": "Incorreta: Inclui a afirmativa IV (falsa) e omite a afirmativa III (correta sobre predomínio viral e VSR).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "I, II, III e V",
        "explanation": "Correta: As afirmativas I, II, III e V estão corretas de acordo com as diretrizes da SBP/OMS; apenas IV está errada por inverter a gravidade das pneumonias bacterianas.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "II, IV e V",
        "explanation": "Incorreta: Inclui a afirmativa IV (falsa) e omite as afirmativas I e III (corretas).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "IV",
        "explanation": "Incorreta: Seleciona isoladamente a única afirmativa falsa da questão (IV).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Epidemiologia, diagnóstico clínico e uso racional de radiografia na pneumonia comunitária pediátrica.",
      "raciocinioChave": "I, II, III e V refletem diretrizes clássicas da SBP/AIDPI, enquanto IV contém contradição clínica evidente ao afirmar que quadros bacterianos geram menos comprometimento do estado geral.",
      "armadilhaBanca": "Deixar passar despercebida a inversão de 'mais graves' para 'menos graves' logo no início da longa afirmativa IV."
    },
    "mapaDistratores": {
      "A": "Aceita a afirmativa IV falsa e exclui critérios clínicos (II) e radiológicos (V) corretos.",
      "B": "Inclui a afirmativa IV falsa e desconsidera o predomínio viral em menores de 1 ano (III).",
      "D": "Mantém a afirmativa IV falsa enquanto omite I e III.",
      "E": "Aponta exclusivamente a afirmativa IV, que é justamente a única incorreta."
    }
  },
  {
    "id": "q-uepa-2021-098",
    "code": "Q-UEPA21-0098",
    "numeroOriginal": 98,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Neonatologia",
    "subtema": "Sepse Neonatal e Infecções Congênitas no RN",
    "temaSlug": "ped-neo",
    "subtemaSlug": "ped-neo-sepse-neonatal-e-infeccoes-congenitas-no-rn",
    "tags": [
      "recem-nascido",
      "covid-19",
      "cuidados-neonatais",
      "prevencao"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em tempos de COVID-19, pela disseminação do vírus através das gotículas respiratórias, os seguintes cuidados gerais com o recém-nascido devem ser tomados: I. Lavar as mãos com água e sabão por pelo menos 20 segundos antes e depois de tocar o bebê. II. Usar máscara facial de pano (cobrindo completamente nariz e boca) durante as mamadas e evitar falar ou tossir durante a amamentação. III. Não há necessidade de troca de máscara em caso de tosse ou espirro ou a cada nova mamada. IV. Evitar que o bebê toque o rosto da mãe, especialmente boca, nariz, olhos e cabelos. V. Após a mamada, em caso de mães suspeitas ou confirmadas de COVID-19, os cuidados com o bebê (banhos, sono) devem ser realizados por outra pessoa na casa que não tenha sintomas ou que não seja também confirmado de COVID-19. Em caso de troca de fraldas, o uso de luvas cirúrgicas ou de procedimento descartáveis é recomendado. A alternativa que contém todas as afirmativas corretas é:",
    "gabaritoOficial": "B",
    "comentarioGeral": "Para reduzir a transmissão respiratória ou por contato de SARS-CoV-2 para o recém-nascido, as diretrizes pediátricas orientam lavar as mãos por pelo menos 20 segundos antes e após tocar o bebê (I), utilizar máscara facial cobrindo nariz e boca durante as mamadas evitando falar ou tossir (II), impedir que o bebê toque o rosto ou cabelos da mãe (IV) e delegar banhos/cuidados gerais a cuidador saudável ou usar luvas na troca de fraldas quando a mãe for suspeita/confirmada (V). A afirmativa III é falsa porque a máscara deve ser trocada imediatamente após tosse ou espirro, quando umedecer e a cada nova mamada.",
    "perolaClinica": "Prevenção de transmissão de COVID-19 ao RN: higienização rigorosa das mãos (>= 20s) e uso de máscara, com troca obrigatória após tosse, espirro ou a cada mamada.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Recomendações para Cuidados com o Recém-Nascido em Tempos de COVID-19",
      "Ministério da Saúde — Recomendações para Prevenção de Transmissão de SARS-CoV-2 ao RN"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 22,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "I, III e V",
        "explanation": "Incorreta: Inclui a afirmativa III, que é falsa ao dispensar a troca da máscara após tosse/espirro ou a cada mamada.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "I, II, IV e V",
        "explanation": "Correta: Apenas a afirmativa III está errada; as medidas I, II, IV e V compõem corretamente as precauções de higiene e proteção do recém-nascido durante a pandemia de COVID-19.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "I, III, IV e V",
        "explanation": "Incorreta: Inclui a afirmativa III (falsa) e exclui a afirmativa II (correta sobre uso de máscara durante as mamadas).",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "II, IV e V",
        "explanation": "Incorreta: Omite a afirmativa I, medida básica e obrigatória de higienização das mãos por pelo menos 20 segundos.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "I, II, III, IV e V",
        "explanation": "Incorreta: Valida erroneamente a afirmativa III sobre não necessidade de troca da máscara.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Medidas de controle de infecção e cuidados domiciliares com o recém-nascido diante de suspeita/confirmação de COVID-19.",
      "raciocinioChave": "O item III viola o princípio básico de uso de máscaras (troca obrigatória após tosse, espirro, umidade ou a cada mamada), tornando I, II, IV e V corretas.",
      "armadilhaBanca": "Ler rapidamente a negativa no início do item III ('Não há necessidade de troca...') e marcá-lo como verdadeiro."
    },
    "mapaDistratores": {
      "A": "Aceita a afirmativa III incorreta e omite II e IV.",
      "C": "Inclui o item III falso e deixa de assinalar o item II verdadeiro.",
      "D": "Omite a higienização das mãos (item I), pilar essencial da prevenção.",
      "E": "Inclui o item III falso ao considerar todas corretas."
    }
  },
  {
    "id": "q-uepa-2021-099",
    "code": "Q-UEPA21-0099",
    "numeroOriginal": 99,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Infectologia Pediátrica e Exantemáticas",
    "subtema": "Doenças Exantemáticas",
    "temaSlug": "ped-infecto-ped",
    "subtemaSlug": "ped-infecto-ped-doencas-exantematicas",
    "tags": [
      "doencas-exantematicas",
      "eritema-infeccioso",
      "mao-pe-boca",
      "exantema-subito"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre as doenças exantemáticas em pediatria, analise as afirmativas abaixo. I. Eritema Infeccioso é causado pelo Parvovírus Humano B19 (HPV B19), um DNA vírus que acomete pacientes de qualquer idade, porém é mais comum em pré-escolares. O período de incubação é de 4 a 15 dias. O quadro começa com mal-estar e febre e é seguido por lesões eritematosas nas regiões zigomáticas, poupando a região centrofacial (“face esbofeteada”). Exantema nas extremidades e no tronco, reticulado é característico. II. Exantema Súbito é causado pelo herpes vírus humano HHV-6 (A e B) e HHV-7. O quadro começa com febre alta, em torno de 15 dias, e a seguir surge o exantema geralmente na região cervical e no tronco, efêmero. Enantema oral pode ocorrer. III. Doença Mão-Pé-Boca é uma enterovirose causada pelo Coxsackie A16, A10 e Enterovírus 71, altamente contagiosa, incubação de 4-6 dias. Pródromo frustro, com febre e mal-estar, seguido de enantema oral e a seguir exantema, caracterizado por vesículas em forma de losango - achatadas, em regiões palmoplantares com halo eritematoso. Lesões em área de fraldas são comuns. Pré-escolares e escolares são os mais acometidos, mas pode ocorrer em adolescentes e adultos, IV. Exantema pelo Epstein-Barr Vírus (EBV). O EBV, da família herpesviridae, costuma ser inoculado na orofaringe e a partir daí atinge os linfócitos B. A infecção primária pode ocorrer na infância e em geral é assintomática. No adolescente ou no adulto jovem surgem as manifestações clínicas da mononucleose clássica: febre, fadiga e linfonodomegalia, que podem durar algumas semanas. O exantema difuso, maculopapuloso ocorre em 90 a 100% dos pacientes com infecção pelo EBV, tratados com ampicilina ou amoxicilina. V. Na Síndrome da Pele Escaldada Estafilocócica (SSSS) as lesões decorrem do efeito de toxinas epidermolíticas do S. aureus: ET-A e ET-B. Acomete apenas crianças maiores de cinco anos. Febre de início abrupto, irritabilidade e exantema rapidamente progressivo (escarlatiniforme) são característicos. Auxiliam no diagnóstico o eritema e a descamação periorais, exantema acompanhado de microvesículas em áreas flexurais e a seguir o desprendimento, descamação da pele. A alternativa que contém todas as afirmativas corretas é:",
    "gabaritoOficial": "C",
    "comentarioGeral": "Entre as doenças exantemáticas apresentadas: o eritema infeccioso pelo Parvovírus B19 cursa com face esbofeteada e exantema reticulado (I); a doença mão-pé-boca por enterovírus apresenta enantema oral e vesículas palmoplantares elípticas/em losango frequentemente acompanhadas de lesões na área de fraldas (III); e a mononucleose por EBV desencadeia exantema maculopapular em quase todos os pacientes tratados erroneamente com amoxicilina ou ampicilina (IV). A afirmativa II é falsa porque a febre do exantema súbito (roséola) dura em torno de 3 a 5 dias (e não 15 dias), e a V é falsa porque a Síndrome da Pele Escaldada Estafilocócica (SSSS) acomete sobretudo recém-nascidos e crianças menores de 5 anos.",
    "perolaClinica": "No exantema súbito (HHV-6/7), a febre alta dura 3–4 dias antes do rash; na SSSS estafilocócica, o acometimento predomina em recém-nascidos e menores de 5 anos.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Tratado de Pediatria: Doenças Exantemáticas",
      "Nelson Textbook of Pediatrics — Exanthematous Viral Diseases & Staphylococcal Scalded Skin Syndrome"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 23,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "I, II e IV",
        "explanation": "Incorreta: Inclui a afirmativa II (errada ao atribuir duração de 15 dias de febre ao exantema súbito) e omite a III.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "I, III e V",
        "explanation": "Incorreta: Inclui a afirmativa V (errada ao restringir a SSSS apenas a maiores de 5 anos) e omite a IV.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "I, III e IV",
        "explanation": "Correta: As afirmativas I (eritema infeccioso), III (mão-pé-boca) e IV (EBV) estão corretas; II erra a duração da febre da roséola (3–4 dias, não 15) e V inverte a faixa etária da SSSS (menores de 5 anos).",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "III e V",
        "explanation": "Incorreta: Inclui a afirmativa V (falsa) e omite I e IV (corretas).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "I, II, III, IV e V",
        "explanation": "Incorreta: Aceita como verdadeiras as afirmativas II e V, ambas contendo erros clássicos de duração febril e faixa etária.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico diferencial clínico e epidemiológico das doenças exantemáticas em pediatria.",
      "raciocinioChave": "Identificar os dois erros pontuais inseridos nos textos longos: 15 dias de febre no exantema súbito (II) e acometimento exclusivo acima de 5 anos na SSSS (V).",
      "armadilhaBanca": "Cansar-se com o tamanho dos enunciados e deixar passar detalhes numéricos ('15 dias' em II e 'apenas crianças maiores de cinco anos' em V)."
    },
    "mapaDistratores": {
      "A": "Valida a duração incorreta de 15 dias de febre no exantema súbito (II) e omite a doença mão-pé-boca (III).",
      "B": "Aceita a inversão etária da SSSS (V) e deixa de marcar o exantema por EBV após amoxicilina/ampicilina (IV).",
      "D": "Inclui a afirmativa V falsa e omite I e IV corretas.",
      "E": "Valida incorretamente II e V apesar dos erros conceituais explícitos."
    }
  },
  {
    "id": "q-uepa-2021-100",
    "code": "Q-UEPA21-0100",
    "numeroOriginal": 100,
    "instituicao": "UEPA",
    "banca": "UEPA",
    "estado": "PA",
    "regiao": "Norte",
    "ano": 2021,
    "tipoProva": "Acesso Direto",
    "provaId": "uepa-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Imunizações",
    "subtema": "Calendário Nacional de Vacinação - PNI",
    "temaSlug": "ped-vacinas",
    "subtemaSlug": "ped-vacinas-calendario-nacional-de-vacinacao-pni",
    "tags": [
      "vacina-bcg",
      "calendario-vacinal",
      "imunossupressao",
      "hanseniase"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Quanto ao calendário de vacinação de 2020 proposto pela Sociedade Brasileira de Pediatria, é correto afirmar quanto a BCG: I. Deve ser aplicada em dose única o mais precocemente possível. II. Deve-se revacinar crianças que não apresentem cicatriz no local da aplicação após 6 meses. III. Comunicantes domiciliares de hanseníase, independente da forma clínica, podem receber uma segunda dose da vacina BCG. IV. Em recém-nascidos filhos de mãe que utilizaram imunossupressores na gestação, ou com história familiar de imunossupressão, a vacinação poderá ser adiada ou contraindicada. V. Pode ser aplicada em todo recém-nascido com peso de nascimento acima de 2500g. A alternativa que contém todas as afirmativas corretas é:",
    "gabaritoOficial": "A",
    "comentarioGeral": "Segundo o calendário de vacinação da SBP (2020) alinhado ao PNI: a BCG é aplicada em dose única ao nascer o mais precocemente possível (I); comunicantes domiciliares de hanseníase podem receber dose adicional segundo o protocolo vigente (III); e filhos de mães que usaram imunossupressores na gestação ou com história familiar de imunodeficiência devem ter a BCG adiada ou contraindicada pelo risco de disseminação do bacilo vivo atenuado (IV). A afirmativa II é falsa porque, desde 2019, não se recomenda mais revacinar crianças que não desenvolveram cicatriz vacinal após 6 meses; a V é falsa porque o peso mínimo de nascimento para aplicar a BCG é 2.000 g (e não apenas > 2.500 g).",
    "perolaClinica": "BCG no PNI/SBP: dose única a partir de 2.000 g; NÃO revacinar por ausência de cicatriz após 6 meses (regra desde 2019); adiar/contraindicar em suspeita de imunossupressão.",
    "referencias": [
      "UEPA — Processo Seletivo Unificado de Residência Médica 2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Nota Informativa nº 10/2019-CGPNI/DEVIT/SVS/MS (Não revacinação BCG sem cicatriz)",
      "Sociedade Brasileira de Pediatria (SBP) — Calendário de Vacinação da SBP 2020"
    ],
    "sourceBatch": "batch-10-2026:uepa-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 23,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "I, III e IV",
        "explanation": "Correta: As afirmativas I, III e IV estão corretas; II está errada (não se revacina por ausência de cicatriz vacinal desde 2019) e V está errada (o ponto de corte de peso para BCG é >= 2.000 g).",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "I, II, IV e V",
        "explanation": "Incorreta: Inclui as afirmativas II e V (ambas falsas) e omite a afirmativa III.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "I, III e V",
        "explanation": "Incorreta: Inclui a afirmativa V (erro no ponto de corte de peso: 2.000 g, não 2.500 g) e omite a IV (correta sobre imunossupressão).",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "II, IV e V",
        "explanation": "Incorreta: Inclui as afirmativas II e V (falsas) e omite I e III (corretas).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "I, II, III, IV e V",
        "explanation": "Incorreta: Aceita como verdadeiras II (revacinação obsoleta) e V (peso mínimo incorreto de 2.500 g).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Indicações, contraindicações e atualizações da vacina BCG no calendário pediátrico.",
      "raciocinioChave": "Aplicação precoce (I), dose adicional em comunicantes de hanseníase (III) e cautela diante de imunossupressão materna/familiar (IV) são verdadeiras; já a revacinação por falta de cicatriz (II) foi abolida e o peso mínimo é 2.000 g (V).",
      "armadilhaBanca": "Aplicar o conceito antigo de revacinação aos 6 meses por ausência de cicatriz vacinal ou errar o limite de peso ao nascer (2.000 g vs 2.500 g)."
    },
    "mapaDistratores": {
      "B": "Considera corretas a revacinação obsoleta por falta de cicatriz (II) e o peso de corte errado de 2.500 g (V).",
      "C": "Confunde o peso mínimo de 2.000 g com 2.500 g (V) e ignora a contraindicação na imunossupressão (IV).",
      "D": "Marca II e V falsas e omite I e III corretas.",
      "E": "Inclui as afirmativas desatualizada (II) e incorreta (V)."
    }
  }
];
