import type { MedicalQuestion } from '../types/medical';

/**
 * Prova completa ENARE 2020-2021 — Acesso Direto (100 questões: 91 válidas + 9 anuladas).
 * Extraída deterministicamente com gabarito oficial e enriquecimento offline MedR1.
 */
export const ENARE_2020_2021_QUESTIONS: MedicalQuestion[] = [
  {
    "id": "q-enare-2020-2021-001",
    "code": "Q-ENARE2021-0001",
    "numeroOriginal": 1,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Nefrologia",
    "subtema": "Distúrbios do Sódio",
    "temaSlug": "cm-nefro",
    "subtemaSlug": "cm-nefro-disturbios-do-sodio",
    "tags": [
      "hiponatremia-cronica",
      "siadh",
      "mielinolise-pontina",
      "reposicao-de-potassio"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente com SIADH (Síndrome de Liberação Inadequada de Hormônio Antidiurético) é atendido no Hospital com quadro de hiponatremia moderada crônica. Sobre essa condição e seu tratamento, é correto afirmar que",
    "gabaritoOficial": "D",
    "comentarioGeral": "Na hiponatremia crônica associada à SIADH (duração > 48 horas), os neurônios já sofreram adaptação osmótica com perda de eletrólitos intracelulares (incluindo potássio) e osmólitos orgânicos, de modo que a correção do sódio deve ser rigorosamente lenta — idealmente até 4–6 mEq/L/24h e no máximo 8 mEq/L em 24 horas (e jamais exceder 0,5 mEq/L/h em quadros crônicos moderados) — para evitar a síndrome de desmielinização osmótica (mielinólise pontina central). Além disso, a hiponatremia prolongada frequentemente cursa com depleção concomitante de potássio; como o potássio é osmoticamente ativo e sua reposição promove saída de sódio intracelular e elevação da natremia, sua reposição deve ser considerada no cálculo global da correção do sódio.",
    "perolaClinica": "Na hiponatremia crônica, a correção deve respeitar o teto máximo de 8 mEq/L em 24h (≤ 0,5 mEq/L/h), lembrando que a reposição de potássio também eleva a natremia e aumenta o risco de desmielinização osmótica.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Spasovski G et al. — Clinical practice guideline on diagnosis and treatment of hyponatraemia (Eur J Endocrinol, 2014)",
      "Sabiston — Tratado de Cirurgia (Capítulo de Líquidos e Eletrólitos)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 2,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "o tratamento deve ser realizado com infusão rápida de soro glicosado 5%.",
        "explanation": "Incorreta: A infusão de soro glicosado a 5% fornece água livre, agravando a hiponatremia hipotônica da SIADH; a base do tratamento em casos moderados crônicos é restrição hídrica (e solução salina hipertônica a 3% apenas em sintomas graves).",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "a correção lenta do sódio pode gerar mielinólise pontina central.",
        "explanation": "Incorreta: A mielinólise pontina central (síndrome de desmielinização osmótica) resulta da correção RÁPIDA (e não lenta) do sódio sérico em hiponatremias crônicas.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "o índice de aumento do sódio sérico deve ser de no mínimo 12mEq/kg por dia.",
        "explanation": "Incorreta: O limite de aumento do sódio sérico é um teto MÁXIMO de 8–10 mEq/L por dia (não 'no mínimo 12 mEq/kg/dia', que além de inverter mínimo por máximo usa unidade incorreta).",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "na hiponatremia prolongada, também pode haver depleção de potássio com necessidade de reposição.",
        "explanation": "Correta: Na hiponatremia crônica prolongada há perda adaptativa de osmólitos e potássio intracelular, podendo coexistir depleção de potássio que exige reposição cuidadosa (contabilizando seu impacto aditivo sobre a elevação da natremia).",
        "communityPct": 36.8
      },
      {
        "letter": "E",
        "text": "a taxa de correção do sódio deve ser de pelo menos 0,5 mEq/L por hora para evitar mielinólise pontina.",
        "explanation": "Incorreta: A taxa de 0,5 mEq/L por hora representa o limite MÁXIMO de segurança em contextos agudos/sintomáticos, jamais um patamar mínimo ('pelo menos') para evitar mielinólise pontina.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Manejo da hiponatremia crônica na SIADH, limites seguros de correção da natremia e papel do potássio.",
      "raciocinioChave": "Descartar as quatro alternativas que invertem princípios básicos da correção do sódio (água livre via SG 5%, correção lenta causando mielinólise e mínimos acima dos tetos seguros) e reconhecer a fisiopatologia da depleção associada de potássio na hiponatremia crônica.",
      "armadilhaBanca": "Inverter os termos 'lenta/rápida' e 'mínimo/máximo' nas taxas clássicas de correção (0,5 mEq/L/h e 8–12 mEq/L/24h) para induzir erro de leitura rápida."
    },
    "mapaDistratores": {
      "A": "Propõe infusão rápida de soro glicosado 5%, que aporta água livre e piora a hiponatremia.",
      "B": "Atribui erroneamente a mielinólise pontina à correção lenta, quando ela decorre da hipercorreção rápida.",
      "C": "Troca o teto máximo (8–10 mEq/L/24h) por um mínimo de 12 mEq/kg/dia, errando conceito e unidade.",
      "E": "Transforma o limite máximo tolerável (0,5 mEq/L/h) em taxa mínima obrigatória."
    }
  },
  {
    "id": "q-enare-2020-2021-002",
    "code": "Q-ENARE2021-0002",
    "numeroOriginal": 2,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Perioperatório, Cicatrização e Anestesiologia",
    "subtema": "Hemoterapia, Transfusão Maciça e Reposição Volêmica",
    "temaSlug": "cg-periop",
    "subtemaSlug": "cg-periop-hemoterapia-transfusao-macica-e-reposicao-volemica",
    "tags": [
      "choque-hemorragico",
      "reposicao-volemica",
      "sindrome-compartimental-abdominal",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "Referente ao choque hemorrágico e seu tratamento, assinale a alternativa correta.",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2020-2021. O enunciado aborda princípios gerais do manejo do choque hemorrágico segundo o ATLS e tratados cirúrgicos: além do controle cirúrgico ou endovascular do foco hemorrágico quando indicado (alternativa A), a ressuscitação volêmica vigorosa com cristaloides pode precipitar edema visceral/retroperitoneal e síndrome compartimental abdominal (alternativa C), gerando duplicidade de respostas defensáveis.",
    "perolaClinica": "No choque hemorrágico, o controle precoce do foco de sangramento e a reanimação balanceada (evitando excesso de cristaloides, que favorece coagulopatia dilucional e síndrome compartimental abdominal) são pilares do ATLS.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo — Questão Anulada)",
      "ATLS — Advanced Trauma Life Support (10ª ed., ACS)",
      "Sabiston — Tratado de Cirurgia (Choque e Ressuscitação)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 2,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "Na maioria dos casos, é necessária intervenção cirúrgica imediata.",
        "explanation": "Alternativa preliminarmente apontada pela banca, sustentando que o controle definitivo do sangramento (frequentemente cirúrgico no trauma) é prioritário; contudo, causas não cirúrgicas ou pacientes responsivos podem prescindir de cirurgia imediata.",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "Pacientes adultos com hipotensão, mesmo após reposição de 500mL de solução eletrolítica, precisam de transfusão sanguínea.",
        "explanation": "Pelo ATLS (10ª edição), a prova volêmica inicial no adulto é feita com 1 litro de cristaloide aquecido (Ringer lactato), e não 500 mL, antes de definir resposta transitória ou ausência de resposta para transfusão.",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "O tratamento do choque hemorrágico pode gerar síndrome compartimental abdominal.",
        "explanation": "A ressuscitação volêmica excessiva com cristaloides no tratamento do choque hemorrágico é causa clássica de edema intestinal e síndrome compartimental abdominal secundária, tornando esta assertiva clinicamente verdadeira e motivando a anulação.",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "A reanimação no choque deve ser feita com infusão de coloides em bólus.",
        "explanation": "A reanimação inicial do choque hemorrágico preconiza cristaloides isotônicos aquecidos (preferencialmente Ringer lactato) e hemocomponentes precoces, e não coloides em bólus.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "A coagulopatia é comum nos pacientes que precisam de transfusão maciça, sendo necessária a infusão de anticoagulantes.",
        "explanation": "A coagulopatia induzida pelo trauma/transfusão maciça deve ser tratada com reposição balanceada de hemocomponentes (plasma fresco, plaquetas, crioprecipitado) e ácido tranexâmico, sendo contraindicados anticoagulantes.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2020-2021-003",
    "code": "Q-ENARE2021-0003",
    "numeroOriginal": 3,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Perioperatório, Cicatrização e Anestesiologia",
    "subtema": "Cicatrização de Feridas e Cirurgia Plástica Básica",
    "temaSlug": "cg-periop",
    "subtemaSlug": "cg-periop-cicatrizacao-de-feridas-e-cirurgia-plastica-basica",
    "tags": [
      "cicatrizacao-de-feridas",
      "fase-inflamatoria",
      "quimiotaxia",
      "fibroblastos"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em relação às fases e processos da cicatrização, é correto afirmar que",
    "gabaritoOficial": "A",
    "comentarioGeral": "A cicatrização cutânea divide-se classicamente em três fases sobrepostas: (1) fase inflamatória (hemostasia inicial, degranulação plaquetária com PDGF/TGF-β, secreção de citocinas e recrutamento sequencial de neutrófilos e macrófagos por quimiotaxia); (2) fase proliferativa (angiogênese, formação do tecido de granulação, epitelização e síntese inicial de colágeno tipo III pelos fibroblastos); e (3) fase de maturação/remodelamento (substituição gradual do colágeno tipo III pelo tipo I, formação de ligações cruzadas e reorganização das fibras colágenas).",
    "perolaClinica": "Fases da cicatrização: Inflamatória (citocinas e quimiotaxia de neutrófilos/macrófagos) -> Proliferativa (angiogênese, tecido de granulação e produção de colágeno III) -> Maturação (remodelamento e troca de colágeno III por I).",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia (Capítulo de Cicatrização de Feridas)",
      "Schwartz's Principles of Surgery (Wound Healing)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 2,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "há, na fase inflamatória, secreção de citocinas e migração de células para a ferida por quimiotaxia.",
        "explanation": "Correta: Na fase inflamatória ocorre liberação de mediadores e citocinas (como PDGF, TGF-β, IL-1 e TNF-α) que promovem quimiotaxia de polimorfonucleares e macrófagos para o leito da ferida.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "a adesão das plaquetas ao endotélio é mediada principalmente pelas prostaglandinas.",
        "explanation": "Incorreta: A adesão plaquetária ao colágeno subendotelial exposto é mediada principalmente pelo fator de von Willebrand (vWF) e pela glicoproteína Ib/IX/V (e agregação via GPIIb/IIIa), não pelas prostaglandinas.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "ocorrem, na fase de maturação da ferida, principalmente, a angiogênese e a formação de tecido de granulação.",
        "explanation": "Incorreta: Angiogênese e formação de tecido de granulação são eventos característicos da fase PROLIFERATIVA, e não da fase de maturação.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "a fase de proliferação se inicia após a fase de maturação, com formação de arranjos de colágeno.",
        "explanation": "Incorreta: A fase proliferativa antecede (e não sucede) a fase de maturação/remodelamento, que é a etapa final da cicatrização.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "os fibroblastos começam a produzir colágeno na fase de maturação.",
        "explanation": "Incorreta: Os fibroblastos iniciam a produção de colágeno (predominantemente tipo III) já na fase PROLIFERATIVA, ocorrendo na maturação o remodelamento para colágeno tipo I.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Cronologia e eventos celulares das três fases clássicas da cicatrização de feridas.",
      "raciocinioChave": "Associar citocinas e quimiotaxia à fase inflamatória, diferenciando-a da angiogênese/fibroplasia (fase proliferativa) e do remodelamento do colágeno (fase de maturação).",
      "armadilhaBanca": "Trocar eventos da fase proliferativa (angiogênese, tecido de granulação, síntese inicial de colágeno) atribuindo-os à fase de maturação."
    },
    "mapaDistratores": {
      "B": "Atribui erroneamente às prostaglandinas a mediação da adesão plaquetária ao endotélio/subendotélio.",
      "C": "Desloca a angiogênese e o tecido de granulação da fase proliferativa para a de maturação.",
      "D": "Inverte a ordem cronológica entre a fase proliferativa e a fase de maturação.",
      "E": "Atrasa o início da síntese de colágeno pelos fibroblastos para a fase final de maturação."
    }
  },
  {
    "id": "q-enare-2020-2021-004",
    "code": "Q-ENARE2021-0004",
    "numeroOriginal": 4,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Perioperatório, Cicatrização e Anestesiologia",
    "subtema": "Complicações Pós-Operatórias e Infecção de Sítio Cirúrgico",
    "temaSlug": "cg-periop",
    "subtemaSlug": "cg-periop-complicacoes-pos-operatorias-e-infeccao-de-sitio-cirurgico",
    "tags": [
      "antibioticoprofilaxia",
      "cefazolina",
      "histerectomia",
      "infeccao-de-sitio-cirurgico"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Uma paciente jovem com câncer de colo uterino será submetida a uma histerectomia radical videolaroscópica. Qual seria a profilaxia antimicrobiana mais recomendada?",
    "gabaritoOficial": "B",
    "comentarioGeral": "Na profilaxia antimicrobiana cirúrgica para histerectomia (incluindo abordagem laparoscópica/videolaparoscópica), o antibiótico de primeira escolha pelas diretrizes brasileiras (ANVISA) e internacionais (ASHP/IDSA/ACOG) é a cefazolina (1–2 g EV, ou 3 g se ≥ 120 kg) administrada na indução anestésica (30 a 60 minutos antes da incisão cirúrgica). A cefazolina cobre adequadamente cocos Gram-positivos cutâneos e bacilos Gram-negativos comunitários habituais; esquemas com ceftriaxona ou associação sistemática de metronidazol não são recomendados como rotina.",
    "perolaClinica": "Antibioticoprofilaxia em histerectomia: Cefazolina EV na indução anestésica (até 60 min antes da incisão), garantindo concentração tecidual adequada durante todo o ato operatório.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "ASHP/IDSA/SIS/SHEA Clinical Practice Guidelines for Antimicrobial Prophylaxis in Surgery",
      "ANVISA — Medidas de Prevenção de Infecção Relacionada à Assistência à Saúde (ISC)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 2,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Ceftriaxona 1g e Metronidazol 500mg endovenosos após a incisão cirúrgica.",
        "explanation": "Incorreta: Ceftriaxona tem espectro desnecessariamente ampliado para profilaxia padrão e a administração APÓS a incisão cirúrgica perde a janela ideal de proteção tecidual.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Cefazolina 1-2g endovenosa na indução anestésica.",
        "explanation": "Correta: Cefazolina 1–2 g EV administrada na indução anestésica (30–60 minutos antes da incisão) é a profilaxia antimicrobiana de primeira linha para histerectomia.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "Ciprofloxacino 500mg endovenoso na indução anestésica.",
        "explanation": "Incorreta: Fluoroquinolonas como o ciprofloxacino não são profilaxia padrão de primeira linha em histerectomia devido à menor cobertura estafilocócica e maior pressão seletiva de resistência.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Metronidazol 500mg e Cefazolina 1-2g endovenosos na indução anestésica.",
        "explanation": "Incorreta: A associação rotineira de metronidazol à cefazolina não é recomendada na profilaxia padrão da histerectomia videolaparoscópica.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Cefoxetina 1-2g e Metronidazol 500mg endovenosos na indução anestésica.",
        "explanation": "Incorreta: A cefoxitina já possui atividade antianaeróbica própria (cefalosporina de 2ª geração/cefamicina), sendo redundante associá-la ao metronidazol, além de não ser a primeira opção diante da cefazolina.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Escolha do antimicrobiano e momento correto da antibioticoprofilaxia cirúrgica em histerectomia.",
      "raciocinioChave": "Aplicar a regra geral da antibioticoprofilaxia cirúrgica (cefalosporina de 1ª geração — cefazolina — na indução anestésica, nunca após a incisão) sem adicionar cobertura anaeróbica redundante.",
      "armadilhaBanca": "Induzir a inclusão de metronidazol pelo contato com a cavidade pélvica/vaginal ou confundir o momento da administração (após incisão vs. indução anestésica)."
    },
    "mapaDistratores": {
      "A": "Utiliza ceftriaxona + metronidazol e administra somente após a incisão cirúrgica.",
      "C": "Seleciona quinolona inadequada para cobertura de flora cutânea Gram-positiva.",
      "D": "Associa metronidazol desnecessariamente à cefazolina na via laparoscópica.",
      "E": "Associa redundante e desnecessariamente cefoxitina com metronidazol."
    }
  },
  {
    "id": "q-enare-2020-2021-005",
    "code": "Q-ENARE2021-0005",
    "numeroOriginal": 5,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Perioperatório, Cicatrização e Anestesiologia",
    "subtema": "Cicatrização de Feridas e Cirurgia Plástica Básica",
    "temaSlug": "cg-periop",
    "subtemaSlug": "cg-periop-cicatrizacao-de-feridas-e-cirurgia-plastica-basica",
    "tags": [
      "fios-cirurgicos",
      "sutura",
      "monocryl",
      "tecnica-cirurgica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Considerando os fios cirúrgicos utilizados para sutura, assinale a alternativa correta.",
    "gabaritoOficial": "D",
    "comentarioGeral": "A escolha do fio cirúrgico depende de sua origem (natural vs. sintética), estrutura (monofilamentar vs. multifilamentar), absorbibilidade e perda de força tênsil. O fio de Monocryl (poliglecaprona 25) é sintético, monofilamentar e absorvível, destacando-se pela excelente maleabilidade, passagem suave nos tecidos e reação tecidual mínima (sendo muito utilizado em sutura intradérmica e planos de rápida cicatrização).",
    "perolaClinica": "Fios sintéticos monofilamentares (Monocryl, PDS, Prolene, Nylon) produzem reação tecidual mínima; já o categute (natural) gera intensa reação inflamatória e o Vicryl é multifilamentar absorvível de médio prazo.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia (Princípios de Técnica Cirúrgica e Suturas)",
      "Goffi FS — Técnica Cirúrgica: Bases Anatômicas, Fisiopatológicas e Técnicas da Cirurgia"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 2,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "O fio de PDS é monofilamentar e inabsorvível.",
        "explanation": "Incorreta: O PDS (polidioxanona) é monofilamentar e ABSORVÍVEL (absorção lenta em cerca de 180 dias), e não inabsorvível.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "O fio de categute é um dos que causam menor reação tecidual.",
        "explanation": "Incorreta: O categute é um fio biológico de origem animal (submucosa intestinal ovina/bovina) degradado por enzimas proteolíticas, sendo um dos que provocam MAIOR reação inflamatória tecidual.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "O fio de Vicryl permanece com sua força tênsil em mais de 50% em 5 semanas.",
        "explanation": "Incorreta: O Vicryl (poliglactina 910) perde sua força tênsil relativamente rápido — mantém cerca de 50–75% em 2 semanas, ~25% em 4 semanas e praticamente nenhuma resistência em 5 semanas.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "O fio de Monocryl é monofilamentar e produz reação tecidual mínima.",
        "explanation": "Correta: O Monocryl (poliglecaprona 25) é um fio sintético, monofilamentar e absorvível que desencadeia reação tecidual mínima.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "O fio de Prolene é multifilamentar e absorvível.",
        "explanation": "Incorreta: O Prolene (polipropileno) é um fio sintético MONOFILAMENTAR e INABSORVÍVEL, amplamente usado em suturas vasculares e parede abdominal.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Propriedades físicas, biológicas e tempo de força tênsil dos principais fios de sutura cirúrgica.",
      "raciocinioChave": "Cruzar para cada fio três propriedades: monofilamentar vs. multifilamentar, absorvível vs. inabsorvível e grau de reação tecidual, confirmando o perfil exato do Monocryl.",
      "armadilhaBanca": "Confundir a absorção prolongada do PDS com fio inabsorvível ou superestimar a retenção de força tênsil do Vicryl na 5ª semana."
    },
    "mapaDistratores": {
      "A": "Classifica erroneamente o PDS (absorvível de longa duração) como inabsorvível.",
      "B": "Inverte o perfil inflamatório do categute, que causa reação tecidual intensa.",
      "C": "Superestima a duração da força tênsil do Vicryl (que já se esgota por volta da 4ª–5ª semana).",
      "E": "Inverte completamente as duas características principais do Prolene (monofilamentar e inabsorvível)."
    }
  },
  {
    "id": "q-enare-2020-2021-006",
    "code": "Q-ENARE2021-0006",
    "numeroOriginal": 6,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Perioperatório, Cicatrização e Anestesiologia",
    "subtema": "Anestesiologia Básica e Anestésicos Locais",
    "temaSlug": "cg-periop",
    "subtemaSlug": "cg-periop-anestesiologia-basica-e-anestesicos-locais",
    "tags": [
      "hipertermia-maligna",
      "anestesiologia",
      "dantrolene",
      "farmacogenetica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um paciente com indicação de cirurgia apresentou, logo após a anestesia, taquicardia, temperatura elevada, arritmia e espasmo do músculo masseter. Sobre o provável diagnóstico desse quadro, suas características e manejo, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "A hipertermia maligna é uma síndrome farmacogenética hipermetabólica potencialmente fatal, de herança predominantemente autossômica dominante (frequentemente ligada a mutações no receptor de rianodina RYR1), desencadeada por anestésicos inalatórios halogenados (como sevoflurano, isoflurano, halotano) e/ou bloqueador neuromuscular despolarizante (succinilcolina). Cursa com rigidez do músculo masseter, hipercapnia precoce (aumento do EtCO2), taquicardia, arritmias, acidose mista, rabdomiólise e elevação acentuada da temperatura corporal; o tratamento específico consiste na suspensão imediata dos agentes desencadeantes e administração de dantrolene sódico EV.",
    "perolaClinica": "Hipertermia maligna = herança autossômica dominante (RYR1) desencadeada por halogenados e succinilcolina; apresenta espasmo de masseter, hipercapnia e hipertermia, sendo tratada com suspensão do gatilho + dantrolene.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Miller's Anesthesia (Malignant Hyperthermia)",
      "MHAUS / Sociedade Brasileira de Anestesiologia (SBA) — Protocolo de Hipertermia Maligna"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 3,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Trata-se de choque séptico que deve ser tratado com infusão imediata de antibiótico.",
        "explanation": "Incorreta: O quadro agudo imediatamente após indução anestésica com espasmo do masseter e hipertermia não corresponde a choque séptico, mas a hipertermia maligna.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Trata-se de hipotermia maligna e deve ser administrado Dantrolene.",
        "explanation": "Incorreta: A síndrome denomina-se HIPERTERMIA maligna (com elevação da temperatura), e não 'hipotermia maligna', apesar de citar corretamente o antídoto dantrolene.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Trata-se de hipertermia maligna, condição autossômica dominante.",
        "explanation": "Correta: Trata-se de hipertermia maligna, desordem farmacogenética de transmissão autossômica dominante associada sobretudo a mutações no gene RYR1.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Trata-se de choque séptico refratário e deve ser administrado sevoflurano.",
        "explanation": "Incorreta: Além do diagnóstico incorreto de choque séptico, o sevoflurano é um anestésico halogenado desencadeante da crise de hipertermia maligna.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Trata-se de hipertermia maligna e deve ser administrada succinilcolina.",
        "explanation": "Incorreta: A succinilcolina é um dos principais gatilhos farmacológicos da hipertermia maligna, sendo absolutamente contraindicada; o tratamento específico é o dantrolene.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico, herança genética, gatilhos e tratamento da hipertermia maligna perioperatória.",
      "raciocinioChave": "Reconhecer a tríade clínica após indução anestésica (taquicardia, febre/hipertermia, espasmo de masseter) como hipertermia maligna autossômica dominante e evitar as pegadinhas com 'hipotermia' e agentes gatilhos (sevoflurano/succinilcolina).",
      "armadilhaBanca": "Trocar 'hipertermia' por 'hipotermia' na alternativa B associada ao termo correto 'Dantrolene' para capturar candidatos em leitura apressada."
    },
    "mapaDistratores": {
      "A": "Confunde síndrome hipermetabólica anestésica com choque séptico.",
      "B": "Usa o antídoto correto (dantrolene), mas troca 'hipertermia' por 'hipotermia'.",
      "D": "Erra o diagnóstico e indica um gatilho clássico da crise (sevoflurano).",
      "E": "Acerta o diagnóstico, mas prescreve o agente desencadeante (succinilcolina) como tratamento."
    }
  },
  {
    "id": "q-enare-2020-2021-007",
    "code": "Q-ENARE2021-0007",
    "numeroOriginal": 7,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Trauma e ATLS",
    "subtema": "Trauma Cranioencefálico e Raquimedular",
    "temaSlug": "cg-trauma",
    "subtemaSlug": "cg-trauma-trauma-cranioencefalico-e-raquimedular",
    "tags": [
      "escala-de-coma-de-glasgow",
      "trauma-cranioencefalico",
      "atls",
      "exame-neurologico"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente em escala de coma de Glasgow nível 12, com abertura ocular aos estímulos verbais e obedecendo a ordens em resposta motora, deve apresentar qual das seguintes respostas verbais?",
    "gabaritoOficial": "E",
    "comentarioGeral": "Na Escala de Coma de Glasgow (ECGl), o escore total (3 a 15) resulta da soma de Abertura Ocular (1 a 4), Resposta Verbal (1 a 5) e Resposta Motora (1 a 6). Como o paciente apresenta abertura ocular ao estímulo verbal (3 pontos) e obedece a comandos motores (6 pontos), a soma parcial desses dois componentes é 9 pontos. Para atingir o total de 12 pontos, a resposta verbal equivale necessariamente a 3 pontos (12 - 9 = 3), que na escala corresponde a 'palavras inapropriadas'.",
    "perolaClinica": "ECGl = Ocular (1–4) + Verbal (1–5) + Motora (1–6). Na resposta verbal: 5 = orientada, 4 = confusa, 3 = palavras inapropriadas, 2 = sons incompreensíveis, 1 = ausente.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "ATLS — Advanced Trauma Life Support (10ª ed., ACS)",
      "Teasdale G et al. — Glasgow Coma Scale: 40 years on (Lancet Neurol, 2014)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 3,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Orientada e apropriada.",
        "explanation": "Incorreta: Resposta verbal orientada e apropriada pontua 5 pontos, o que elevaria o Glasgow total para 3 + 5 + 6 = 14 pontos.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Sons incompreensíveis.",
        "explanation": "Incorreta: Sons incompreensíveis pontuam 2 pontos na resposta verbal, totalizando 3 + 2 + 6 = 11 pontos.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Ausente.",
        "explanation": "Incorreta: Resposta verbal ausente pontua 1 ponto, totalizando 3 + 1 + 6 = 10 pontos.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Confusa.",
        "explanation": "Incorreta: Resposta verbal confusa pontua 4 pontos, totalizando 3 + 4 + 6 = 13 pontos.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Palavras inapropriadas.",
        "explanation": "Correta: Palavras inapropriadas pontuam 3 pontos na resposta verbal, completando 3 (ocular ao estímulo verbal) + 3 (verbal) + 6 (obedece a comandos) = 12 pontos.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Pontuação detalhada dos subitens da Escala de Coma de Glasgow.",
      "raciocinioChave": "Converter cada achado clínico em pontos (abertura ocular ao chamado = 3; obedece a comandos = 6), subtrair do escore total (12 - 9 = 3) e identificar o descritor verbal de 3 pontos.",
      "armadilhaBanca": "Confundir 3 pontos (palavras inapropriadas) com 4 pontos (fala confusa) ou 2 pontos (sons incompreensíveis)."
    },
    "mapaDistratores": {
      "A": "Equivale a 5 pontos na resposta verbal (escore total seria 14).",
      "B": "Equivale a 2 pontos na resposta verbal (escore total seria 11).",
      "C": "Equivale a 1 ponto na resposta verbal (escore total seria 10).",
      "D": "Equivale a 4 pontos na resposta verbal (escore total seria 13)."
    }
  },
  {
    "id": "q-enare-2020-2021-008",
    "code": "Q-ENARE2021-0008",
    "numeroOriginal": 8,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Trauma e ATLS",
    "subtema": "Trauma Abdominal e Pélvico",
    "temaSlug": "cg-trauma",
    "subtemaSlug": "cg-trauma-trauma-abdominal-e-pelvico",
    "tags": [
      "trauma-abdominal",
      "trauma-duodenal",
      "hiperamilasemia",
      "aast"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em relação às lesões de órgãos abdominais que podem ocorrer em traumas, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Lesões duodenais e pancreáticas no trauma abdominal contuso são de difícil diagnóstico inicial devido à localização retroperitoneal, muitas vezes apresentando exame físico pobre nas primeiras horas. A elevação da amilase sérica (hiperamilasemia) no contexto de trauma fechado de abdome superior (como golpe por guidão ou cinto de segurança) deve levantar forte suspeita de lesão duodenal ou pancreática, indicando investigação tomográfica contrastada dirigida. Já a classificação da AAST e a epidemiologia dos traumas penetrantes e contusos invalidam as demais alternativas.",
    "perolaClinica": "Hiperamilasemia após trauma abdominal fechado sugere lesão retroperitoneal duodeno-pancreática; na escala AAST para duodeno, laceração > 50% da circunferência (D1/D3/D4) ou de 50–75% em D2 é Grau III.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia (Manejo do Trauma Agudo)",
      "ATLS — Advanced Trauma Life Support (10ª ed., Trauma Abdominal e Pélvico)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 3,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "As lesões gástricas ocorrem predominantemente em traumas fechados.",
        "explanation": "Incorreta: As lesões gástricas ocorrem predominantemente nos traumas PENETRANTES (ferimentos por arma de fogo ou arma branca), sendo incomuns no trauma contuso.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "Laceração maior que 50% da circunferência do duodeno é classificada como grau II.",
        "explanation": "Incorreta: Pela classificação da AAST para trauma duodenal, lacerações envolvendo 50% a 75% da circunferência de D2 ou 50% a 100% de D1/D3/D4 configuram Grau III (Grau II compreende lacerações < 50% da circunferência).",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "A hiperamilasemia deve levantar suspeita de lesão duodenal em trauma fechado.",
        "explanation": "Correta: Em trauma abdominal fechado, a elevação da amilase sérica deve suscitar suspeita de lesão duodenal (além de lesão pancreática) pelo extravasamento de secreções ricas em amilase ou traumatismo direto do arco duodeno-pancreático.",
        "communityPct": 36.8
      },
      {
        "letter": "D",
        "text": "As lesões pancreáticas isoladas são comuns nos traumas fechados e os pacientes precisam ser operados devido à peritonite.",
        "explanation": "Incorreta: Lesões pancreáticas isoladas são incomuns no trauma fechado e nem todas evoluem com peritonite franca nem exigem operação imediata (lesões graus I/II sem rotura ductal podem ter manejo conservador).",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "O intestino delgado é o 4º (quarto) órgão mais atingido no trauma abdominal penetrante.",
        "explanation": "Incorreta: O intestino delgado é o órgão MAIS frequentemente acometido no trauma abdominal penetrante por arma de fogo (e um dos primeiros no penetrante em geral), e não o 4º.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico de lesões retroperitoneais e epidemiologia/estadiamento AAST no trauma abdominal.",
      "raciocinioChave": "Reconhecer a hiperamilasemia como sinal de alerta clássico para lesão duodeno-pancreática no trauma fechado e checar os erros de epidemiologia (estômago/delgado) e graduação AAST duodenal.",
      "armadilhaBanca": "Associar hiperamilasemia exclusivamente ao pâncreas e descartar a alternativa C achando que o duodeno não cursa com elevação de amilase, ou errar o corte de 50% na tabela AAST do duodeno."
    },
    "mapaDistratores": {
      "A": "Inverte o mecanismo predominante das lesões gástricas (penetrante, não fechado).",
      "B": "Subestima o grau AAST para laceração duodenal > 50% da circunferência (Grau III, não II).",
      "D": "Superestima a frequência de lesão pancreática isolada e generaliza indicação cirúrgica por peritonite.",
      "E": "Subestima a incidência de lesão de intestino delgado no trauma abdominal penetrante."
    }
  },
  {
    "id": "q-enare-2020-2021-009",
    "code": "Q-ENARE2021-0009",
    "numeroOriginal": 9,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia do Aparelho Digestivo e Coloproctologia",
    "subtema": "Neoplasia de Esôfago e Distúrbios Motores",
    "temaSlug": "cg-cad",
    "subtemaSlug": "cg-cad-neoplasia-de-esofago-e-disturbios-motores",
    "tags": [
      "anatomia-do-esofago",
      "constricoes-esofagicas",
      "cirurgia-do-aparelho-digestivo"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Assinale a alternativa que corresponde aos 3 locais anatômicos de estreitamento do esôfago.",
    "gabaritoOficial": "B",
    "comentarioGeral": "O esôfago apresenta classicamente três constrições anatômicas ao longo de seu trajeto (relevantes para impactação de corpos estranhos, lesões cáusticas e passagens endoscópicas): (1) constrição cervical ou superior, formada pelo músculo cricofaríngeo (esfíncter esofágico superior, a ~15 cm dos incisivos); (2) constrição torácica média ou broncoaórtica, decorrente da compressão pelo arco aórtico e pelo brônquio principal esquerdo (a ~25 cm); e (3) constrição diafragmática ou inferior, ao atravessar o hiato esofágico do diafragma (a ~40 cm).",
    "perolaClinica": "As 3 constrições anatômicas do esôfago: cricofaríngea (superior, ~15 cm), broncoaórtica (média: arco aórtico + brônquio principal esquerdo, ~25 cm) e diafragmática (inferior: hiato diafragmático, ~40 cm).",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Moore KL, Dalley AF — Anatomia Orientada para a Clínica",
      "Sabiston — Tratado de Cirurgia (Capítulo de Esôfago)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 3,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Constrição pelo músculo milo-hióideo, constrição traqueal e constrição gastroesofágica.",
        "explanation": "Incorreta: O músculo milo-hióideo pertence ao assoalho da boca (não ao esôfago), e a segunda constrição é broncoaórtica, não meramente traqueal.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Constrição pelo músculo cricofaríngeo, constrição broncoaórtica e constrição diafragmática.",
        "explanation": "Correta: Descreve exatamente as três constrições anatômicas clássicas do esôfago (cricofaríngea, broncoaórtica e diafragmática).",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "Constrição pelo músculo omo-hióideo, constrição brônquica e constrição pericárdica.",
        "explanation": "Incorreta: O músculo omo-hióideo é um músculo infra-hióideo sem relação constritora sobre a junção faringoesofágica, e a constrição inferior é diafragmática (hiatal), não pericárdica.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Constrição pelo músculo cricofaríngeo, constrição traqueal e constrição gastroesofágica.",
        "explanation": "Incorreta: Embora cite o músculo cricofaríngeo, substitui a constrição broncoaórtica por 'traqueal' e a diafragmática por 'gastroesofágica'.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Constrição pelo músculo tireofaríngeo, constrição broncoaórtica e constrição gastroesofágica.",
        "explanation": "Incorreta: A constrição superior ocorre pelo músculo cricofaríngeo (porção inferior do constritor inferior da faringe), não pelo músculo tireofaríngeo.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Anatomia cirúrgica das três constrições fisiológicas do esôfago.",
      "raciocinioChave": "Identificar o trio anatômico exato descrito por Moore e Sabiston: cricofaríngeo, arco aórtico/brônquio esquerdo (broncoaórtica) e hiato diafragmático.",
      "armadilhaBanca": "Alternativas D e E misturam um ou dois termos plausíveis ('cricofaríngeo', 'broncoaórtica', 'gastroesofágica') para confundir quem não recorda a tríade literal."
    },
    "mapaDistratores": {
      "A": "Cita músculo milo-hióideo (assoalho bucal) e constrição traqueal inexistentes nessa classificação.",
      "C": "Apresenta três estruturas anatômicas equivocadas (omo-hióideo, brônquica isolada, pericárdica).",
      "D": "Troca a constrição broncoaórtica por 'traqueal' e a diafragmática por 'gastroesofágica'.",
      "E": "Substitui o músculo cricofaríngeo pelo tireofaríngeo e a constrição diafragmática pela gastroesofágica."
    }
  },
  {
    "id": "q-enare-2020-2021-010",
    "code": "Q-ENARE2021-0010",
    "numeroOriginal": 10,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia do Aparelho Digestivo e Coloproctologia",
    "subtema": "Neoplasia de Esôfago e Distúrbios Motores",
    "temaSlug": "cg-cad",
    "subtemaSlug": "cg-cad-neoplasia-de-esofago-e-disturbios-motores",
    "tags": [
      "hernia-de-hiato",
      "hernia-por-deslizamento",
      "drge",
      "refluxo-gastroesofagico"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Assinale a alternativa que corresponde ao tipo de hérnia mais comum que gera sintomas de refluxo gastroesofágico.",
    "gabaritoOficial": "A",
    "comentarioGeral": "A hérnia hiatal por deslizamento (tipo I) representa cerca de 90–95% de todas as hérnias de hiato e caracteriza-se pela migração cranial da junção esofagogástrica (JEG) através do hiato diafragmático para o mediastino posterior. Ao desfazer o mecanismo antirrefluxo da barreira crural e do ângulo de His, associa-se fortemente aos sintomas de doença do refluxo gastroesofágico (DRGE). Já a hérnia paraesofágica (tipo II) mantém a JEG tópica, cursando mais com sintomas obstrutivos e risco de estrangulamento/volvo gástrico.",
    "perolaClinica": "Hérnia hiatal tipo I (por deslizamento) = > 90% dos casos e principal associação com DRGE; tipo II (paraesofágica) = JEG tópica com herniação do fundo gástrico e risco de complicações mecânicas.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia (Doença do Refluxo Gastroesofágico e Hérnias Hiatais)",
      "SAGES Guidelines for the Management of Hiatal Hernia"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 3,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Hérnia hiatal por deslizamento.",
        "explanation": "Correta: A hérnia hiatal por deslizamento (tipo I) é a forma mais prevalente de hérnia diafragmática hiatal e a que mais comumente provoca sintomas de refluxo gastroesofágico.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "Hérnia de Spiegel.",
        "explanation": "Incorreta: A hérnia de Spiegel ocorre na parede abdominal anterolateral através da linha semilunar (borda lateral do reto abdominal), sem relação com DRGE.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Hérnia de Zenker.",
        "explanation": "Incorreta: O divertículo de Zenker é um pseudodivertículo faringoesofágico de pulsão (triângulo de Killian) que causa disfagia alta e regurgitação de alimento não digerido, não sendo uma hérnia causadora de DRGE.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Hérnia epigástrica.",
        "explanation": "Incorreta: A hérnia epigástrica é um defeito da linha alba supraumbilical na parede abdominal anterior.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Hérnia hiatal paraesofágica.",
        "explanation": "Incorreta: A hérnia hiatal paraesofágica (tipo II) é bem menos frequente (~5%) e mantém a junção esofagogástrica abaixo do diafragma, causando menos refluxo típico e mais risco de volvo/estrangulamento.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação das hérnias hiatais e associação da hérnia por deslizamento (tipo I) com DRGE.",
      "raciocinioChave": "Diferenciar hérnia hiatal tipo I (por deslizamento, >90%, JEG deslocada -> DRGE) da tipo II (paraesofágica, JEG tópica) e descartar hérnias da parede abdominal e divertículo faringoesofágico.",
      "armadilhaBanca": "Confundir hérnia hiatal por deslizamento (A) com hérnia hiatal paraesofágica (E)."
    },
    "mapaDistratores": {
      "B": "Hérnia de parede abdominal na linha semilunar, sem relação com o hiato esofágico.",
      "C": "Refere-se ao divertículo faringoesofágico de Zenker, não a uma hérnia hiatal.",
      "D": "Defeito da linha alba na parede abdominal anterior.",
      "E": "Forma rara (~5%) em que o fundo gástrico hernia mantendo a JEG intra-abdominal."
    }
  },
  {
    "id": "q-enare-2020-2021-011",
    "code": "Q-ENARE2021-0011",
    "numeroOriginal": 11,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Hérnias e Parede Abdominal",
    "subtema": "Hérnia Inguinal e Femoral",
    "temaSlug": "cg-hernias",
    "subtemaSlug": "cg-hernias-hernia-inguinal-e-femoral",
    "tags": [
      "canal-inguinal",
      "anatomia-inguinal",
      "hernia-inguinal",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "O canal inguinal é uma referência anatômica importante na identificação e reparo das hérnias inguinais. Assinale a alternativa que apresenta somente estruturas que podem estar contidas no canal inguinal.",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2020-2021. No canal inguinal encontram-se o nervo ilioinguinal, o ramo genital do nervo genitofemoral (nunca o ramo femoral) e o funículo espermático no homem (ducto deferente, vasos testiculares, plexo pampiniforme e músculo cremáster) ou o ligamento redondo do útero na mulher. A alternativa A (gabarito preliminar) listava erroneamente a 'artéria uterina' (estrutura pélvica do ligamento largo, não contida no canal inguinal), enquanto a alternativa D reunia exclusivamente componentes reais do canal inguinal (fibras cremastéricas, ramo genital do genitofemoral e ducto deferente), motivando a anulação.",
    "perolaClinica": "Conteúdo clássico do canal inguinal: nervo ilioinguinal + ramo genital do nervo genitofemoral + funículo espermático (homem) ou ligamento redondo do útero (mulher). O ramo femoral do genitofemoral passa pela bainha femoral, fora do canal inguinal.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo — Questão Anulada)",
      "Moore KL, Dalley AF — Anatomia Orientada para a Clínica (Região Inguinal)",
      "Sabiston — Tratado de Cirurgia (Hérnias)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 3,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "Ligamento redondo do útero, artéria uterina e ramo genital do nervo genitofemoral.",
        "explanation": "Alternativa preliminarmente apontada pela banca, mas anatomicamente imprecisa porque a artéria uterina cursa no ligamento largo/paramétrio pélvico, não integrando o conteúdo do canal inguinal (diferentemente do ligamento redondo e da artéria do ligamento redondo).",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "Fibras do músculo cremastérico, ramo femoral no nervo genitofemoral e vasos testiculares.",
        "explanation": "Anatomicamente incorreta: o ramo femoral do nervo genitofemoral acompanha os vasos femorais sob o ligamento inguinal (bainha femoral), não passando pelo canal inguinal.",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "Ligamento redondo, ramo femoral do nervo genitofemoral e vasos ovarianos.",
        "explanation": "Anatomicamente incorreta: nem o ramo femoral do nervo genitofemoral nem os vasos ovarianos (que cursam no ligamento suspensor do ovário) atravessam o canal inguinal.",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "Fibras do músculo cremastérico, ramo genital no nervo genitofemoral e ducto deferente.",
        "explanation": "Reúne exclusivamente estruturas anatômicas contidas no canal inguinal masculino (fibras do músculo cremáster, ramo genital do nervo genitofemoral e ducto deferente), fato que evidenciou a falha do gabarito preliminar e levou à anulação.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "Fibras do músculo cremastérico, ramo femoral no nervo genitofemoral e vasos testiculares.",
        "explanation": "Anatomicamente incorreta (e repetitiva em relação à B): inclui o ramo femoral do nervo genitofemoral, que é extrínseco ao canal inguinal.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2020-2021-012",
    "code": "Q-ENARE2021-0012",
    "numeroOriginal": 12,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Abdome Agudo",
    "subtema": "Apendicite Aguda",
    "temaSlug": "cg-abdome",
    "subtemaSlug": "cg-abdome-apendicite-aguda",
    "tags": [
      "apendicite-aguda",
      "sinal-de-rovsing",
      "abdome-agudo",
      "semiologia-cirurgica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente jovem, com hiporexia, vômitos e dor súbita de grande intensidade em região de fossa ilíaca direita há 24 horas. Apresenta, ao exame físico, dor em fossa ilíaca direita à compressão do abdome inferior esquerdo. Assinale a alternativa que corresponde ao nome desse sinal no exame físico e ao provável diagnóstico do paciente.",
    "gabaritoOficial": "C",
    "comentarioGeral": "O sinal de Rovsing é pesquisado pela palpação profunda e contínua do quadrante inferior esquerdo (fossa ilíaca esquerda), que desloca o gás colônico retrogradamente até o ceco distendido e irrita o peritônio da fossa ilíaca direita, despertando dor em FID — achado semiológico clássico de apendicite aguda.",
    "perolaClinica": "Sinal de Rovsing = dor referida na fossa ilíaca direita durante compressão da fossa ilíaca esquerda, típico de apendicite aguda.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia (Apendicite Aguda)",
      "Porto CC — Semiologia Médica"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 4,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Sinal de Blumberg – apendicite aguda.",
        "explanation": "Incorreta: O sinal de Blumberg corresponde à dor à descompressão brusca no ponto de McBurney (irritação peritoneal localizada), e não à compressão contralateral.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Sinal de Grey Turner – pancreatite aguda.",
        "explanation": "Incorreta: O sinal de Grey Turner é a equimose em flancos observada em sangramento retroperitoneal/pancreatite aguda grave, sem relação com manobra compressiva em FIE.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Sinal de Rovsing – apendicite aguda.",
        "explanation": "Correta: A dor em fossa ilíaca direita desencadeada pela compressão do quadrante inferior esquerdo define o sinal de Rovsing, associado à apendicite aguda.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Sinal de Murphy – colecistite aguda.",
        "explanation": "Incorreta: O sinal de Murphy é a parada súbita da inspiração por dor à palpação do hipocôndrio direito (ponto cístico), característico de colecistite aguda.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Sinal de McBurney – apendicite aguda.",
        "explanation": "Incorreta: O ponto de McBurney é a referência anatômica no terço lateral da linha entre a espinha ilíaca anterossuperior direita e a cicatriz umbilical, não a manobra de compressão à esquerda.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Semiologia do abdome agudo inflamatório: diferenciação dos epônimos da apendicite aguda.",
      "raciocinioChave": "Relacionar 'dor em FID à compressão do abdome inferior esquerdo' diretamente ao sinal de Rovsing na apendicite aguda.",
      "armadilhaBanca": "Misturar outros sinais clássicos da própria apendicite aguda (Blumberg e McBurney) nas alternativas A e E."
    },
    "mapaDistratores": {
      "A": "Blumberg avalia dor à descompressão súbita em FID, não compressão em FIE.",
      "B": "Grey Turner é equimose em flancos por hemorragia retroperitoneal na pancreatite necro-hemorrágica.",
      "D": "Murphy refere-se à interrupção inspiratória no ponto cístico (colecistite aguda).",
      "E": "McBurney designa o ponto topográfico na FID, não a manobra contralateral."
    }
  },
  {
    "id": "q-enare-2020-2021-013",
    "code": "Q-ENARE2021-0013",
    "numeroOriginal": 13,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Gastroenterologia e Hepatologia",
    "subtema": "Hemorragia Digestiva Alta",
    "temaSlug": "cm-gastro",
    "subtemaSlug": "cm-gastro-hemorragia-digestiva-alta",
    "tags": [
      "hemorragia-digestiva-alta",
      "ulcera-peptica",
      "inibidor-de-bomba-de-protons",
      "endoscopia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre a hemorragia digestiva alta causada por úlcera péptica, suas características e abordagem, assinale a alternativa correta.",
    "gabaritoOficial": "E",
    "comentarioGeral": "A doença ulcerosa péptica é a causa mais comum (~40–50%) de hemorragia digestiva alta (HDA) não varicosa. Após estabilização hemodinâmica inicial, o manejo inclui início precoce de inibidor de bomba de prótons (IBP) endovenoso — que eleva o pH gástrico, estabiliza o coágulo e reduz o risco de ressangramento — e realização de endoscopia digestiva alta (EDA) precoce (idealmente dentro das primeiras 24 horas). A maioria dos casos cessa espontaneamente ou com hemostasia endoscópica, reservando-se a cirurgia/embolização para refratariedade.",
    "perolaClinica": "Na HDA por úlcera péptica (causa mais comum de HDA): estabilização + IBP EV imediato + EDA nas primeiras 24h; úlcera duodenal posterior sangra pela artéria gastroduodenal.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Laine L et al. — ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding (Am J Gastroenterol, 2021)",
      "ESGE Guidelines on Non-variceal Upper Gastrointestinal Bleeding"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 4,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "A úlcera péptica representa a 4ª maior causa de hemorragia digestiva alta.",
        "explanation": "Incorreta: A úlcera péptica é a PRIMEIRA (principal) causa de hemorragia digestiva alta na população geral, e não a 4ª.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Deve-se aguardar 72h após o quadro inicial da hemorragia para ser realizada endoscopia digestiva alta.",
        "explanation": "Incorreta: A EDA deve ser realizada precocemente (em até 24 horas após a admissão/estabilização), jamais postergada por 72 horas.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "A maioria dos casos de hemorragia por úlcera necessita de abordagem cirúrgica.",
        "explanation": "Incorreta: Cerca de 80% ou mais dos sangramentos ulcerosos cessam espontaneamente ou com terapia endoscópica, tornando a cirurgia necessária apenas em casos refratários ou com complicação associada.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Hemorragia mais intensa geralmente ocorre quando a úlcera duodenal penetra ramos da artéria gastroepiploica esquerda.",
        "explanation": "Incorreta: As hemorragias mais graves por úlcera duodenal posterior decorrem da erosão da artéria GASTRODUODENAL (ramo da hepática comum), e não da gastroepiploica esquerda.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Na suspeita ou diagnóstico de úlcera péptica, deve ser iniciada terapia com inibidor de bomba de prótons.",
        "explanation": "Correta: A terapia supressora ácida com inibidor de bomba de prótons deve ser iniciada prontamente na suspeita ou confirmação de HDA por úlcera péptica.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Epidemiologia, anatomia vascular e conduta clínica/endoscópica na HDA por úlcera péptica.",
      "raciocinioChave": "Validar o início precoce de IBP enquanto se descartam erros clássicos sobre etiologia (1ª causa), janela da EDA (<24h), taxa de cirurgia (minoria) e vaso erodido no duodeno (artéria gastroduodenal).",
      "armadilhaBanca": "Trocar a artéria gastroduodenal pela gastroepiploica esquerda na alternativa D."
    },
    "mapaDistratores": {
      "A": "Subestima a úlcera péptica colocando-a como 4ª causa de HDA, quando é a 1ª.",
      "B": "Atrasa a EDA para 72h, contrariando a meta padrão de ≤ 24h.",
      "C": "Superestima a necessidade de cirurgia na HDA ulcerosa (a maioria responde ao manejo clínico-endoscópico).",
      "D": "Substitui a artéria gastroduodenal pela gastroepiploica esquerda na úlcera duodenal sangrante."
    }
  },
  {
    "id": "q-enare-2020-2021-014",
    "code": "Q-ENARE2021-0014",
    "numeroOriginal": 14,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia do Aparelho Digestivo e Coloproctologia",
    "subtema": "Câncer Gástrico e Cirurgia Bariátrica",
    "temaSlug": "cg-cad",
    "subtemaSlug": "cg-cad-cancer-gastrico-e-cirurgia-bariatrica",
    "tags": [
      "cancer-gastrico",
      "anemia-perniciosa",
      "classificacao-de-lauren",
      "borrmann"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em relação ao câncer gástrico assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "O adenocarcinoma gástrico (responsável por ~95% das neoplasias malignas do estômago) apresenta maior incidência em homens (~2:1) e está fortemente associado a fatores ambientais e condições pré-neoplásicas como infecção por Helicobacter pylori, gastrite crônica atrófica, metaplasia intestinal e anemia perniciosa (gastrite autoimune com acloridria e hipergastrinemia). Na classificação histológica de Lauren, divide-se em tipos intestinal (mais comum em idosos e homens, melhor prognóstico) e difuso (mais frequente em jovens, com células em anel de sinete e pior prognóstico); já na classificação macroscópica de Borrmann, a linite plástica corresponde ao tipo IV.",
    "perolaClinica": "Anemia perniciosa (gastrite atrófica autoimune) aumenta o risco de adenocarcinoma gástrico; Borrmann IV = linite plástica (infiltrativo difuso); Lauren = Intestinal vs. Difuso.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia (Estômago e Neoplasias Gástricas)",
      "Consenso Brasileiro de Câncer Gástrico (ABCancerGástrico)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 4,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Há uma maior prevalência geral entre as mulheres.",
        "explanation": "Incorreta: O câncer gástrico é aproximadamente duas vezes mais prevalente no sexo MASCULINO do que no feminino.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Pacientes com anemia perniciosa têm risco aumentado de desenvolver câncer gástrico.",
        "explanation": "Correta: A anemia perniciosa cursa com gastrite crônica atrófica autoimune e hipocloridria/acloridria, elevando significativamente o risco de adenocarcinoma gástrico (além de tumores neuroendócrinos gástricos).",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "A linite plástica é o termo usado para descrever o câncer gástrico tipo 3 de Borrmann.",
        "explanation": "Incorreta: A linite plástica corresponde ao tipo IV (infiltrativo difuso) de Borrmann; o tipo III é a lesão úlcero-infiltrativa.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "O sistema de Lauren classifica o câncer gástrico em tipo intestinal e anaplásico.",
        "explanation": "Incorreta: O sistema histológico de Lauren classifica o adenocarcinoma gástrico em tipo INTESTINAL e tipo DIFUSO (e não 'anaplásico').",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "O câncer gástrico do tipo intestinal de Lauren é mais comum em pacientes jovens.",
        "explanation": "Incorreta: O tipo difuso de Lauren (com células em anel de sinete) predomina em pacientes mais jovens e mulheres; o tipo intestinal é mais comum em pacientes mais velhos e homens.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Epidemiologia, fatores de risco e classificações macroscópica (Borrmann) e histológica (Lauren) do câncer gástrico.",
      "raciocinioChave": "Confirmar a anemia perniciosa como condição pré-neoplásica clássica e eliminar erros específicos nas classificações de Borrmann (IV vs. III) e Lauren (intestinal vs. difuso).",
      "armadilhaBanca": "Trocar Borrmann IV por tipo III na linite plástica ou inverter os perfis etários dos tipos intestinal e difuso de Lauren."
    },
    "mapaDistratores": {
      "A": "Inverte a razão de incidência entre sexos (predomina em homens ~2:1).",
      "C": "Atribui a linite plástica a Borrmann tipo III em vez de tipo IV.",
      "D": "Substitui o subtipo 'difuso' de Lauren por 'anaplásico'.",
      "E": "Atribui ao tipo intestinal a faixa etária jovem que caracteriza o tipo difuso."
    }
  },
  {
    "id": "q-enare-2020-2021-015",
    "code": "Q-ENARE2021-0015",
    "numeroOriginal": 15,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia do Aparelho Digestivo e Coloproctologia",
    "subtema": "Câncer Colorretal e Pólipos",
    "temaSlug": "cg-cad",
    "subtemaSlug": "cg-cad-cancer-colorretal-e-polipos",
    "tags": [
      "vascularizacao-do-colon",
      "arco-de-riolan",
      "arteria-mesenterica",
      "coloproctologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Referente a vascularização do intestino grosso, é correto afirmar que",
    "gabaritoOficial": "A",
    "comentarioGeral": "A irrigação arterial do intestino grosso origina-se da artéria mesentérica superior (AMS — ceco, cólon ascendente e dois terços proximais do cólon transverso via ileocólica, cólica direita e cólica média) e da artéria mesentérica inferior (AMI — terço distal do transverso, cólon descendente, sigmoide e reto proximal via cólica esquerda, sigmoideas e retal superior). A arcada marginal de Drummond e o arco de Riolan (artéria mesentérica sinuosa) estabelecem importante circulação colateral comunicando os territórios da AMS e da AMI na região da flexura esplênica.",
    "perolaClinica": "Arco de Riolan e arcada de Drummond comunicam AMS e AMI; artéria retal média deriva da ilíaca interna e artéria retal inferior deriva da pudenda interna.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Moore KL, Dalley AF — Anatomia Orientada para a Clínica",
      "Sabiston — Tratado de Cirurgia (Cólon e Reto)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 4,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "o arco de Riolan comunica a irrigação da artéria mesentérica superior com a inferior.",
        "explanation": "Correta: O arco de Riolan é uma anastomose colateral central no mesocólon que conecta o sistema da artéria mesentérica superior (cólica média) ao da artéria mesentérica inferior (cólica esquerda).",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "a artéria retal média é um ramo da artéria mesentérica inferior.",
        "explanation": "Incorreta: A artéria retal média é ramo da artéria ILÍACA INTERNA (hipogástrica); apenas a artéria retal superior origina-se da artéria mesentérica inferior.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "a artéria mesentérica superior origina ramos que irrigam principalmente o cólon descendente e sigmoide.",
        "explanation": "Incorreta: O cólon descendente e o sigmoide são irrigados por ramos da artéria mesentérica INFERIOR (cólica esquerda e sigmoideas), e não da superior.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "a artéria retal inferior, na maioria das vezes, tem origem direta da artéria mesentérica inferior.",
        "explanation": "Incorreta: A artéria retal inferior origina-se da artéria PUDENDA INTERNA (ramo da ilíaca interna), e não diretamente da artéria mesentérica inferior.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "a artéria cólica média geralmente se origina da artéria mesentérica inferior.",
        "explanation": "Incorreta: A artéria cólica média é ramo clássico da artéria mesentérica SUPERIOR, irrigando o cólon transverso.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Anatomia arterial do cólon e reto e vias de circulação colateral mesentérica.",
      "raciocinioChave": "Delimitar a transição embriológica na flexura esplênica (AMS vs. AMI), a origem das três artérias retais (superior = AMI; média = ilíaca interna; inferior = pudenda interna) e o papel anastomótico do arco de Riolan.",
      "armadilhaBanca": "Confundir a origem das artérias retais média e inferior com a artéria retal superior (AMI)."
    },
    "mapaDistratores": {
      "B": "Atribui a artéria retal média à AMI, quando ela provém da ilíaca interna.",
      "C": "Atribui a irrigação do cólon esquerdo (descendente e sigmoide) à AMS em vez da AMI.",
      "D": "Atribui a artéria retal inferior diretamente à AMI, em vez da pudenda interna.",
      "E": "Troca a origem da artéria cólica média da AMS para a AMI."
    }
  },
  {
    "id": "q-enare-2020-2021-016",
    "code": "Q-ENARE2021-0016",
    "numeroOriginal": 16,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia do Aparelho Digestivo e Coloproctologia",
    "subtema": "Doenças Orificiais",
    "temaSlug": "cg-cad",
    "subtemaSlug": "cg-cad-doencas-orificiais",
    "tags": [
      "doenca-hemorroidaria",
      "doencas-orificiais",
      "prolapso-hemorroidario",
      "coloproctologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "As hemorroidas são causa de sangramento anal e desconforto para muitos pacientes. Sobre essa patologia, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "As hemorroidas classificam-se anatomicamente em internas (acima da linha pectínea, revestidas por mucosa, geralmente indolores com sangramento vermelho vivo) e externas (abaixo da linha pectínea, recobertas por anodermo somático, associadas a dor intensa quando trombosadas). As hemorroidas internas são graduadas de I a IV segundo Goligher: grau I (sem prolapso), grau II (prolapso às evacuações com redução espontânea), grau III (prolapso que requer redução manual/digital) e grau IV (prolapso irredutível).",
    "perolaClinica": "Classificação de Goligher das hemorroidas internas: I = sem prolapso; II = reduz espontaneamente; III = redução digital; IV = irredutível.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "ASCRS Clinical Practice Guidelines for the Management of Hemorrhoids (2018)",
      "Sabiston — Tratado de Cirurgia (Ânus e Canal Anal)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 4,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "As hemorroidas internas geralmente causam dor e sangramento anal frequentes.",
        "explanation": "Incorreta: As hemorroidas internas localizam-se acima da linha pectínea (inervação visceral), cursando tipicamente com sangramento indolor; dor intensa é típica de trombose hemorroidária externa ou fissura anal.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "As hemorroidas normalmente são classificadas em internas, médias e externas.",
        "explanation": "Incorreta: Classificam-se anatomicamente em internas, externas e mistas (não existe categoria 'médias').",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Hemorroidas com prolapso que precisa ser reduzido digitalmente são classificadas como de terceiro grau.",
        "explanation": "Correta: Segundo a classificação de Goligher, hemorroidas internas que prolapsam durante o esforço evacuatório e necessitam de redução digital são de terceiro grau.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "O tratamento clínico mais eficaz das hemorroidas se baseia, principalmente, em vasodilatadores.",
        "explanation": "Incorreta: O manejo clínico inicial fundamenta-se em dieta rica em fibras, hidratação adequada, banhos de assento e correção do esforço evacuatório, e não em vasodilatadores.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Hemorroidas de primeiro grau, em sua maioria, precisam ser tratadas com hemorroidectomia cirúrgica.",
        "explanation": "Incorreta: Hemorroidas de grau I respondem na grande maioria ao tratamento clínico conservador (e, se refratárias, a procedimentos ambulatoriais como ligadura elástica), raramente exigindo hemorroidectomia.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação anatômica, graduação de Goligher e manejo da doença hemorroidária.",
      "raciocinioChave": "Aplicar diretamente a escala de Goligher (grau III = redução digital) e descartar erros básicos sobre dor visceral vs. somática, terminologia ('médias') e tratamento de grau I.",
      "armadilhaBanca": "Associar dor anal frequente às hemorroidas internas na alternativa A (quando dor sugere trombose externa ou fissura anal)."
    },
    "mapaDistratores": {
      "A": "Atribui dor frequente às hemorroidas internas, que normalmente são indolores por estarem acima da linha pectínea.",
      "B": "Inventa a classificação 'hemorroidas médias' no lugar de mistas.",
      "D": "Propõe vasodilatadores como base clínica em vez de medidas higieno-dietéticas (fibras e líquidos).",
      "E": "Indica cirurgia excisional de rotina para doença grau I, que tem manejo conservador."
    }
  },
  {
    "id": "q-enare-2020-2021-017",
    "code": "Q-ENARE2021-0017",
    "numeroOriginal": 17,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Gastroenterologia e Hepatologia",
    "subtema": "Hepatocarcinoma e Nódulos Hepáticos",
    "temaSlug": "cm-gastro",
    "subtemaSlug": "cm-gastro-hepatocarcinoma-e-nodulos-hepaticos",
    "tags": [
      "adenoma-hepatico",
      "nodulos-hepaticos",
      "anticoncepcional-oral",
      "hepatologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A condição que se apresenta como massa heterogênea hepática, benigna, mais comum em mulheres e que tem caracteristicamente um aumento da incidência com o uso crônico de contraceptivo oral denomina-se",
    "gabaritoOficial": "D",
    "comentarioGeral": "O adenoma hepatocelular (adenoma hepático) é uma neoplasia hepática benigna rara que acomete predominantemente mulheres em idade fértil e apresenta forte relação dose e tempo-dependente com o uso crônico de anticoncepcionais orais combinados (estrógenos), além de anabolizantes androgênicos. Costuma apresentar aspecto heterogêneo nos exames de imagem devido a áreas de necrose, gordura ou hemorragia intratumoral, carregando risco de rotura espontânea (hemoperitônio) e transformação maligna (sobretudo lesões > 5 cm ou subtipo β-catenina mutado).",
    "perolaClinica": "Mulher jovem em uso crônico de anticoncepcional oral + nódulo hepático heterogêneo com risco de sangramento = Adenoma hepático (conduta inicial inclui suspensão do ACO e ressecção se ≥ 5 cm ou em homens).",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "EASL Clinical Practice Guidelines on the management of benign liver tumours (J Hepatol, 2016)",
      "Sabiston — Tratado de Cirurgia (Fígado)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 4,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "linfangioma hepático.",
        "explanation": "Incorreta: O linfangioma hepático é uma malformação linfática muito rara, sem associação epidemiológica clássica com contraceptivos orais.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "adenocarcinoma hepático.",
        "explanation": "Incorreta: O enunciado especifica explicitamente tratar-se de lesão hepática BENIGNA, excluindo neoplasias malignas como adenocarcinoma ou colangiocarcinoma.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "hemangioma hepático.",
        "explanation": "Incorreta: O hemangioma hepático é o tumor benigno mais comum do fígado, porém costuma ser homogêneo com enchimento centrípeto periférico e não apresenta aumento marcante de incidência induzido por contraceptivo oral como o adenoma.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "adenoma hepático.",
        "explanation": "Correta: O adenoma hepático é uma lesão benigna heterogênea predominante em mulheres jovens fortemente associada ao uso prolongado de anticoncepcionais orais.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "abscesso hepático.",
        "explanation": "Incorreta: O abscesso hepático é uma coleção infecciosa (piogênica ou amebiana), sem relação com o uso crônico de contraceptivo oral.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico diferencial dos nódulos hepáticos benignos: adenoma hepático vs. hemangioma.",
      "raciocinioChave": "Combinar os três marcadores clássicos do enunciado — massa benigna + aspecto heterogêneo + associação com anticoncepcional oral crônico — para apontar o adenoma hepático.",
      "armadilhaBanca": "Marcar hemangioma hepático (C) apenas por ser o tumor hepático benigno mais frequente em mulheres."
    },
    "mapaDistratores": {
      "A": "Malformação linfática rara sem ligação com uso de estrogênios exógenos.",
      "B": "Trata-se de neoplasia maligna, incompatível com a descrição de lesão benigna.",
      "C": "Embora comum em mulheres, o hemangioma não tem a relação causal clássica de incidência com ACO crônico nem aspecto tipicamente heterogêneo por necrose/hemorragia.",
      "E": "Processo infeccioso febril, sem associação hormonal."
    }
  },
  {
    "id": "q-enare-2020-2021-018",
    "code": "Q-ENARE2021-0018",
    "numeroOriginal": 18,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Gastroenterologia e Hepatologia",
    "subtema": "Cirrose Hepática e Hipertensão Portal",
    "temaSlug": "cm-gastro",
    "subtemaSlug": "cm-gastro-cirrose-hepatica-e-hipertensao-portal",
    "tags": [
      "tips",
      "hipertensao-portal",
      "cirrose-hepatica",
      "radiologia-intervencionista"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Dentre os tratamentos para hipertensão porta e potenciais consequências da hepatite B e C / cirrose, está a chamada TIPS, um tipo de derivação utilizada para descompressão do sistema porta, sem intervenção cirúrgica, que cria um desvio entre quais das seguintes estruturas?",
    "gabaritoOficial": "E",
    "comentarioGeral": "O TIPS (Transjugular Intrahepatic Portosystemic Shunt — derivação portossistêmica intra-hepática transjugular) é um procedimento endovascular realizado por via transjugular que cria um canal intra-hepático (mantido pérvio por stent metálico) conectando diretamente um ramo da veia porta (sistema portal de alta pressão) a uma veia hepática / veia cava inferior (sistema venoso sistêmico de baixa pressão), reduzindo o gradiente portossistêmico em casos de hemorragia varicosa refratária ou ascite refratária.",
    "perolaClinica": "TIPS = shunt intra-hepático transjugular entre a veia PORTA e a veia HEPÁTICA (tributária da veia cava inferior), tendo como principal complicação a encefalopatia hepática.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Baveno VII Consensus Workshop on Portal Hypertension (J Hepatol, 2022)",
      "Sabiston — Tratado de Cirurgia (Hipertensão Portal)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 5,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Veia porta e artéria hepática comum.",
        "explanation": "Incorreta: Conectar a veia porta à artéria hepática geraria fístula arteriovenosa de alta pressão, agravando a hipertensão portal.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Veia gástrica e veia hepática/veia cava inferior.",
        "explanation": "Incorreta: A veia gástrica esquerda não é o tronco intra-hepático puncionado no trajeto padrão do TIPS.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Veia esplênica e veia hepática.",
        "explanation": "Incorreta: A veia esplênica fica em topografia extra-hepática/pancreática (alvo de derivações cirúrgicas como Warren esplenorrenal distal), não sendo conectada no TIPS.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Veia renal e veia esplênica .",
        "explanation": "Incorreta: A derivação entre veia esplênica e veia renal esquerda corresponde à cirurgia de Warren (derivação esplenorrenal distal), procedimento cirúrgico e não ao TIPS.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Veia porta e veia hepática/veia cava inferior.",
        "explanation": "Correta: O TIPS estabelece comunicação intra-hepática direta entre a veia porta e uma veia hepática que drena para a veia cava inferior.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Anatomia e princípio hemodinâmico do TIPS na hipertensão portal.",
      "raciocinioChave": "Traduzir a sigla 'Portosystemic' (Porto-sistêmico) e 'Intrahepatic' para a conexão anatômica intra-hepática entre ramo da veia porta e veia hepática/veia cava inferior.",
      "armadilhaBanca": "Confundir com a derivação cirúrgica de Warren (veia esplênica -> veia renal, alternativa D)."
    },
    "mapaDistratores": {
      "A": "Propõe conexão com vaso arterial (artéria hepática), fisiopatologicamente absurda para descompressão portal.",
      "B": "Cita tributária extra-hepática (veia gástrica) fora do trajeto intra-hepático do TIPS.",
      "C": "Substitui a veia porta intra-hepática pela veia esplênica.",
      "D": "Descreve a anastomose esplenorrenal distal (cirurgia de Warren), que é intervenção cirúrgica aberta."
    }
  },
  {
    "id": "q-enare-2020-2021-019",
    "code": "Q-ENARE2021-0019",
    "numeroOriginal": 19,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Vias Biliares, Fígado e Pâncreas Cirúrgico",
    "subtema": "Lesões Iatrogênicas de Via Biliar e Cistos",
    "temaSlug": "cg-biliar",
    "subtemaSlug": "cg-biliar-lesoes-iatrogenicas-de-via-biliar-e-cistos",
    "tags": [
      "vias-biliares",
      "colangite-esclerosante-primaria",
      "cisto-de-coledoco",
      "colangiocarcinoma"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em relação às doenças e lesões relacionadas à via biliar, assinale a alternativa INCORRETA.",
    "gabaritoOficial": "B",
    "comentarioGeral": "A questão solicita a alternativa INCORRETA sobre patologias e lesões das vias biliares. A colangite esclerosante primária (CEP) é uma doença colestática crônica imunomediada caracterizada por inflamação e fibrose obliterativa progressiva das vias biliares intra e extra-hepáticas, fortemente associada à doença inflamatória intestinal (sobretudo retocolite ulcerativa); sua evolução crônica é que CONDUZ à cirrose biliar secundária, e não a cirrose que atua como fator de risco para CEP. As demais assertivas descrevem corretamente o reparo primário com dreno de Kehr em lesão lateral pequena, a ressecção cirúrgica dos cistos de colédoco pelo risco de malignização, a abordagem percutânea transepática em estenoses pós-transplante e o tipo IIIA da classificação de Bismuth-Corlette.",
    "perolaClinica": "A colangite esclerosante primária (CEP) associa-se à retocolite ulcerativa e evolui para cirrose biliar secundária (relação de causa, não consequência da cirrose); no Bismuth-Corlette de colangiocarcinoma hilar, IIIA invade o ducto hepático direito e IIIB o esquerdo.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia (Sistema Biliar)",
      "EASL Clinical Practice Guidelines on Sclerosing Cholangitis (J Hepatol, 2022)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 5,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "Lesão parcial, única, pequena e lateral do ducto biliar pode ser tratada com a colocação de tubo em T (Kehr).",
        "explanation": "Incorreta (afirmativa verdadeira): Lesões iatrogênicas parciais, pequenas e laterais do colédoco reconhecidas no intraoperatório podem ser reparadas com sutura simples sobre tubo em T (dreno de Kehr) para descompressão.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "A cirrose é um fator de risco para o desenvolvimento da colangite esclerosante primária.",
        "explanation": "Correta (afirmativa incorreta solicitada no enunciado): A relação causal é inversa — a colangite esclerosante primária é uma colangiopatia fibrosante crônica (ligada à RCU) que provoca cirrose hepática secundária, não sendo a cirrose um fator de risco para o surgimento da CEP.",
        "communityPct": 36.8
      },
      {
        "letter": "C",
        "text": "O cisto de colédoco é uma condição incomum que geralmente necessita de tratamento cirúrgico.",
        "explanation": "Incorreta (afirmativa verdadeira): O cisto de colédoco é uma dilatação congênita rara das vias biliares que requer excisão cirúrgica e derivação biliodigestiva pelo risco significativo de colangiocarcinoma.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "As estenoses biliares, após transplante hepático, podem ser tratadas com stents transepáticos.",
        "explanation": "Incorreta (afirmativa verdadeira): Estenoses biliares após transplante hepático podem ser manejadas por colangiografia endoscópica ou, quando inacessíveis/anastomoses biliodigestivas, por dilatação e stents percutâneos transepáticos.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "O colangiocarcinoma que se estende somente para o ducto intra-hepático direito é do tipo IIIA, conforme a classificação de Bismuth.",
        "explanation": "Incorreta (afirmativa verdadeira): Na classificação de Bismuth-Corlette para tumores de Klatskin, o tipo IIIA estende-se da confluência hilar exclusivamente para o ducto hepático direito (IIIB para o esquerdo e IV para ambos).",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Doenças benignas, iatrogênicas e neoplásicas das vias biliares (CEP, cisto de colédoco, Bismuth e Kehr).",
      "raciocinioChave": "Verificar a veracidade individual das cinco afirmações hepatobiliares até detectar a inversão de causalidade na alternativa B (CEP causando cirrose vs. cirrose causando CEP).",
      "armadilhaBanca": "O comando negativo ('INCORRETA') somado a temas específicos (Bismuth IIIA, estenose pós-transplante, Kehr) faz o candidato duvidar de assertivas cirúrgicas verdadeiras em A, D ou E."
    },
    "mapaDistratores": {
      "A": "Descreve conduta cirúrgica verdadeira para lesão lateral pequena da via biliar.",
      "C": "Afirma corretamente a raridade e necessidade de ressecção do cisto de colédoco.",
      "D": "Descreve opção intervencionista válida (acesso transepático) para estenoses pós-transplante.",
      "E": "Define corretamente o estágio Bismuth IIIA do colangiocarcinoma hilar."
    }
  },
  {
    "id": "q-enare-2020-2021-020",
    "code": "Q-ENARE2021-0020",
    "numeroOriginal": 20,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Gastroenterologia e Hepatologia",
    "subtema": "Pancreatite Aguda e Crônica",
    "temaSlug": "cm-gastro",
    "subtemaSlug": "cm-gastro-pancreatite-aguda-e-cronica",
    "tags": [
      "pancreatite-aguda",
      "criterios-de-ranson",
      "prognostico",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "Um paciente com pancreatite alcoólica é admitido no pronto-atendimento e apresenta, à admissão, LDH de 380 UI/L e glicose de 220mg/100mL. O paciente não apresentou alterações após 48 horas que atribuíssem mais algum ponto nos critérios de Ranson e o plantonista concluiu que ele apresentou pancreatite leve, com 3 critérios presentes na admissão. Qual das seguintes alternativas pode corresponder ao terceiro critério presente nesse paciente à admissão?",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2020-2021. Pelos critérios originais de Ranson na pancreatite aguda não biliar (alcoólica), pontuam na admissão: idade > 55 anos, leucócitos > 16.000/mm³, glicemia > 200 mg/dL, LDH > 350 UI/L e AST (TGO) > 250 U/L. Além de o enunciado dizer que 3 critérios na admissão configurariam 'pancreatite leve' (quando ≥ 3 critérios definem pancreatite grave/alto risco), a alternativa C ('Leucócitos de 17.000') preenche inequivocamente o critério (> 16.000), enquanto a alternativa A trazia AST de 200 U/100mL (abaixo do ponto de corte clássico de > 250 U/L), levando à anulação do item.",
    "perolaClinica": "Critérios de Ranson na admissão (pancreatite não biliar, mnemônico LEGAL): Leucócitos > 16.000, Enzimas AST > 250, Glicemia > 200, Idade > 55 anos, LDH > 350; ≥ 3 critérios indicam gravidade.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo — Questão Anulada)",
      "Ranson JH et al. — Prognostic signs and the role of operative management in acute pancreatitis (Surg Gynecol Obstet, 1974)",
      "Sabiston — Tratado de Cirurgia (Pâncreas)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 5,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "Aspartato transaminase de 200 U/100mL.",
        "explanation": "Alternativa preliminarmente apontada pela banca, porém equivocada: na pancreatite não biliar de Ranson, o ponto de corte de AST é > 250 UI/L (200 UI/L não pontua, além da unidade atípica U/100mL), o que motivou contestação e anulação.",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "Idade de 50 anos.",
        "explanation": "Idade de 50 anos não pontua, pois o critério na admissão exige idade superior a 55 anos (ou > 70 anos na pancreatite biliar).",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "Leucócitos de 17.000.",
        "explanation": "Leucócitos de 17.000/mm³ superam claramente o limiar de > 16.000/mm³ dos critérios de Ranson à admissão, representando o terceiro critério válido que colidiu com a chave preliminar.",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "Cálcio de 9mg/100mL.",
        "explanation": "Cálcio sérico é critério avaliado após 48 horas (e pontua apenas quando < 8,0 mg/dL), não na admissão.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "PaO2 de 80mmHg.",
        "explanation": "PaO2 é critério avaliado em 48 horas (e pontua quando < 60 mmHg), estando 80 mmHg dentro da faixa normal.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2020-2021-021",
    "code": "Q-ENARE2021-0021",
    "numeroOriginal": 21,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Cardiologia",
    "subtema": "Fibrilação Atrial e Taquiarritmias",
    "temaSlug": "cm-cardio",
    "subtemaSlug": "cm-cardio-fibrilacao-atrial-e-taquiarritmias",
    "tags": [
      "flutter-atrial",
      "eletrocardiograma",
      "taquiarritmia",
      "ondas-f"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente masculino, 60 anos, foi admitido na urgência com quadro de taquiarritmia de início recente, sintomática. Foi realizado o eletrocardiograma na admissão, que é apresentado em seguida. Analisando o eletrocardiograma e as alternativas a seguir, qual é o ritmo predominante mais provável que se apresenta?",
    "gabaritoOficial": "C",
    "comentarioGeral": "O eletrocardiograma de 12 derivações apresentado mostra ausência de ondas P sinusais substituídas por ondas F regulares de atividade atrial rápida (~300 bpm) com morfologia clássica em 'dente de serra', particularmente evidentes nas derivações inferiores (II, III e aVF) e na tira de ritmo em DII, com complexos QRS estreitos conduzidos com bloqueio atrioventricular variável (predominantemente 4:1 e 3:1). Esse padrão eletrocardiográfico é patognomônico de flutter atrial.",
    "perolaClinica": "Ondas F regulares com aspecto em 'dente de serra' em DII, DIII e aVF (~300 bpm de frequência atrial) definem flutter atrial.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Diretrizes da Sociedade Brasileira de Cardiologia (SBC) sobre Análise e Emissão de Laudos Eletrocardiográficos",
      "ESC Guidelines for the Management of Supraventricular Tachycardia"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 5,
    "hasPdfFigure": true,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "clinicalImage": {
      "url": "/assets/exams/enare-2020-2021/q021.png",
      "modality": "Eletrocardiograma",
      "caption": "Eletrocardiograma de 12 derivações com traçado de ritmo em DII evidenciando ondas F regulares com morfologia típica em 'dente de serra', nítidas sobretudo nas derivações inferiores (II, III e aVF), e complexos QRS estreitos compatíveis com flutter atrial.",
      "aspectRatio": "4:3"
    },
    "alternativas": [
      {
        "letter": "A",
        "text": "Taquicardia supraventricular de reentrada.",
        "explanation": "Incorreta: Nas taquicardias supraventriculares por reentrada (TRN/TRAV), o traçado é regular sem ondas F em 'dente de serra' na linha de base (ondas P retrógradas costumam estar ocultas no QRS ou logo após).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Taquicardia ventricular.",
        "explanation": "Incorreta: A taquicardia ventricular cursa com complexos QRS alargados (≥ 120 ms) e dissociação atrioventricular, incompatível com os QRS estreitos e ondas F observados no ECG.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Flutter atrial.",
        "explanation": "Correta: O ECG demonstra nitidamente ondas F em 'dente de serra' nas derivações inferiores (II, III, aVF) e na tira de ritmo em DII, caracterizando flutter atrial.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Fibrilação atrial.",
        "explanation": "Incorreta: Na fibrilação atrial há linha de base fibrilatória caótica (ondas f irregulares de baixa amplitude, sem padrão em dente de serra organizado) e intervalos RR totalmente irregulares.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Ritmo juncional.",
        "explanation": "Incorreta: O ritmo juncional não exibe atividade atrial organizada em 300 bpm com ondas em 'dente de serra', apresentando QRS estreito geralmente em baixa frequência ou sem ondas F.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Identificação eletrocardiográfica do flutter atrial típico em paciente com taquiarritmia aguda.",
      "raciocinioChave": "Inspecionar as derivações inferiores (DII, DIII, aVF) e a tira de ritmo para reconhecer as ondas F em 'dente de serra' e os complexos QRS estreitos.",
      "armadilhaBanca": "Confundir flutter atrial com fibrilação atrial (devido à condução AV variável tornando os intervalos RR discretamente irregulares) ou com TSV de reentrada."
    },
    "mapaDistratores": {
      "A": "Descarta a morfologia evidente de ondas F em dente de serra incompatível com TRN/TRAV.",
      "B": "Os complexos QRS no traçado são estreitos, afastando taquicardia ventricular.",
      "D": "A fibrilação atrial não apresenta ondas atriais organizadas em dente de serra como as visíveis em II, III e aVF.",
      "E": "O ritmo juncional não explica a atividade atrial macroreentrante rápida vista na linha de base."
    }
  },
  {
    "id": "q-enare-2020-2021-022",
    "code": "Q-ENARE2021-0022",
    "numeroOriginal": 22,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Pneumologia",
    "subtema": "Doença Pulmonar Obstrutiva Crônica",
    "temaSlug": "cm-pneumo",
    "subtemaSlug": "cm-pneumo-doenca-pulmonar-obstrutiva-cronica",
    "tags": [
      "dpoc",
      "risco-cardiovascular",
      "infarto-agudo-do-miocardio",
      "comorbidades"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A doença pulmonar obstrutiva crônica se caracteriza por limitação crônica ao fluxo aéreo que não é totalmente reversível, sendo frequentemente progressiva e associada à resposta inflamatória pulmonar exacerbada. Podem ocorrer efeitos sistêmicos e os portadores da doença têm risco significativamente aumentado de",
    "gabaritoOficial": "A",
    "comentarioGeral": "A doença pulmonar obstrutiva crônica (DPOC) cursa com inflamação sistêmica crônica de baixo grau, estresse oxidativo, hipoxemia e disfunção endotelial, além de compartilhar o tabagismo como fator etiológico central com a aterosclerose. Por essa razão, as doenças cardiovasculares — especialmente a doença arterial coronariana e o infarto agudo do miocárdio — estão fortemente aumentadas nos portadores de DPOC, constituindo uma das principais causas de morbimortalidade nesses pacientes.",
    "perolaClinica": "Na DPOC, a inflamação sistêmica e o tabagismo elevam expressivamente o risco de infarto agudo do miocárdio e eventos cardiovasculares, principal causa de morte na DPOC leve a moderada.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "GOLD — Global Strategy for the Diagnosis, Management, and Prevention of Chronic Obstructive Pulmonary Disease",
      "SBPT — Diretrizes Brasileiras para Manejo da DPOC"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 6,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "infarto agudo do miocárdio.",
        "explanation": "Correta: Pacientes com DPOC têm risco significativamente elevado de doença coronariana e infarto agudo do miocárdio, impulsionado pela inflamação sistêmica crônica e pelo tabagismo compartilhado.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "hipotireoidismo.",
        "explanation": "Incorreta: O hipotireoidismo não é uma comorbidade sistêmica classicamente atribuída à resposta inflamatória da DPOC em comparação ao risco cardiovascular.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "insuficiência renal.",
        "explanation": "Incorreta: A insuficiência renal crônica não é o desfecho sistêmico caracteristicamente mais elevado pelos mecanismos inflamatórios clássicos da DPOC (diferente de IAM, osteoporose, caquexia e depressão).",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "cirrose.",
        "explanation": "Incorreta: A cirrose hepática não decorre diretamente da fisiopatologia da DPOC (salvo na rara deficiência grave de alfa-1-antitripsina com fenótipo PiZZ).",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "colelitíase.",
        "explanation": "Incorreta: A colelitíase não tem associação fisiopatológica direta significativa com a DPOC.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Efeitos sistêmicos e comorbidades cardiovasculares associadas à DPOC.",
      "raciocinioChave": "Associar a resposta inflamatória sistêmica da DPOC e o tabagismo ao aumento expressivo de eventos coronarianos agudos (infarto agudo do miocárdio).",
      "armadilhaBanca": "Focar apenas nos pulmões e esquecer que a doença cardiovascular (IAM) é comorbidade sistêmica central prevista nas diretrizes GOLD."
    },
    "mapaDistratores": {
      "B": "Disfunção tireoidiana sem ligação fisiopatológica direta com a inflamação da DPOC.",
      "C": "Não figura entre as complicações sistêmicas de maior associação epidemiológica na DPOC.",
      "D": "Embora a deficiência de alfa-1-antitripsina cause ambas, a cirrose não é efeito sistêmico habitual da DPOC.",
      "E": "Condição biliar sem vínculo causal com a limitação crônica ao fluxo aéreo."
    }
  },
  {
    "id": "q-enare-2020-2021-023",
    "code": "Q-ENARE2021-0023",
    "numeroOriginal": 23,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Gastroenterologia e Hepatologia",
    "subtema": "Complicações da Cirrose",
    "temaSlug": "cm-gastro",
    "subtemaSlug": "cm-gastro-complicacoes-da-cirrose",
    "tags": [
      "encefalopatia-hepatica",
      "cirrose-hepatica",
      "amonia",
      "child-pugh"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente masculino, 35 anos, etilista diário de 1 litro de destilado, sem outras comorbidades conhecidas, foi admitido para internamento devido a quadro de confusão mental, rebaixamento do nível de consciência e palidez, sendo todos os sintomas decorrentes de cirrose hepática descompensada. Sobre esse quadro, assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "A encefalopatia hepática é uma complicação neuropsiquiátrica grave da cirrose descompensada cuja fisiopatologia envolve o acúmulo sistêmico de neurotoxinas de origem intestinal — principalmente a amônia — devido à insuficiência hepatocelular (redução do ciclo da ureia) e aos shunts portossistêmicos. O tratamento baseia-se na busca e correção de fatores precipitantes (infecções como PBE, HDA, constipação, distúrbios hidroeletrolíticos) e no uso de dissacarídeos não absorvíveis (lactulose) e/ou rifaximina.",
    "perolaClinica": "Encefalopatia hepática na cirrose decorre do acúmulo de amônia e outras neurotoxinas intestinais; o tratamento exige corrigir precipitantes + lactulose (alvo: 2–3 evacuações pastosas/dia).",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "EASL Clinical Practice Guidelines on Hepatic Encephalopathy (J Hepatol, 2022)",
      "AASLD Practice Guideline on Hepatic Encephalopathy"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 6,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "É indicado que o paciente seja submetido à biópsia hepática imediata para diagnóstico etiológico da hepatopatia.",
        "explanation": "Incorreta: Diante de etilismo pesado crônico e quadro clássico de cirrose descompensada com encefalopatia (além de potencial coagulopatia), a biópsia hepática imediata é desnecessária e arriscada.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "A encefalopatia hepática decorrente da cirrose hepática está relacionada com o metabolismo da amônia.",
        "explanation": "Correta: A encefalopatia hepática está diretamente ligada ao acúmulo de amônia (produzida pela microbiota intestinal e não depurada pelo fígado cirrótico) e seu efeito neurotóxico nos astrócitos.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "A encefalopatia hepática piora o prognóstico da doença somente quando associada a outra complicação, como ascite ou icterícia.",
        "explanation": "Incorreta: O surgimento isolado de encefalopatia hepática já marca descompensação clínica da cirrose e piora substancialmente o prognóstico e a mortalidade.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "O tratamento indicado no momento é plasmaférese.",
        "explanation": "Incorreta: O tratamento padrão da encefalopatia hepática envolve correção de fatores desencadeantes, lactulose e rifaximina, e não plasmaférese.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "O escore de Child-Pugh é a melhor ferramenta de análise do prognóstico do paciente, porém não tem utilidade na indicação do tratamento.",
        "explanation": "Incorreta: Além de o escore MELD ser hoje referência para priorização de transplante hepático, o escore de Child-Pugh auxilia diretamente decisões terapêuticas (como estadiamento cirúrgico, uso de drogas e indicação de transplante/TIPS).",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Fisiopatologia, prognóstico e conduta na encefalopatia hepática da cirrose descompensada.",
      "raciocinioChave": "Reconhecer a centralidade do metabolismo da amônia na encefalopatia hepática e eliminar condutas invasivas/inadequadas (biópsia imediata, plasmaférese) e afirmações falsas sobre prognóstico e Child-Pugh.",
      "armadilhaBanca": "Supervalorizar o Child-Pugh na alternativa E como ferramenta prognóstica sem notar a restrição falsa 'não tem utilidade na indicação do tratamento'."
    },
    "mapaDistratores": {
      "A": "Indica biópsia hepática imediata desnecessária e potencialmente arriscada em hepatopata descompensado com etiologia alcoólica clara.",
      "C": "Minimiza o impacto prognóstico da encefalopatia hepática isolada.",
      "D": "Propõe plasmaférese em vez de lactulose/rifaximina e controle de precipitantes.",
      "E": "Nega equivocadamente a utilidade clínica do escore de Child-Pugh no direcionamento terapêutico."
    }
  },
  {
    "id": "q-enare-2020-2021-024",
    "code": "Q-ENARE2021-0024",
    "numeroOriginal": 24,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Reumatologia",
    "subtema": "Vasculites Sistêmicas",
    "temaSlug": "cm-reumato",
    "subtemaSlug": "cm-reumato-vasculites-sistemicas",
    "tags": [
      "tromboangeite-obliterante",
      "doenca-de-buerger",
      "tabagismo",
      "vasculite"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Dentre as seguintes doenças, assinale aquela que tem mais importante relação com tabagismo, com alta prevalência nos doentes.",
    "gabaritoOficial": "E",
    "comentarioGeral": "A tromboangeíte obliterante (doença de Buerger) é uma vasculite segmentar não aterosclerótica, altamente inflamatória e trombótica, que acomete artérias e veias de pequeno e médio calibre das extremidades (sobretudo em homens jovens tabagistas). Apresenta a mais forte associação etiológica com o tabagismo entre as vasculopatias, estando o hábito de fumar presente em praticamente 95–100% dos acometidos; a cessação absoluta do tabaco é a única medida capaz de deter a progressão e evitar amputações.",
    "perolaClinica": "Tromboangeíte obliterante (doença de Buerger): vasculite distal quase exclusiva de tabagistas (~100% de prevalência de tabagismo), cujo tratamento essencial é a interrupção total do tabaco.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Sabiston — Tratado de Cirurgia (Doenças Arteriais Periféricas e Vasculites)",
      "UpToDate — Thromboangiitis obliterans (Buerger disease)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 6,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Acidente vascular cerebral.",
        "explanation": "Incorreta: Embora o tabagismo seja importante fator de risco para AVC isquêmico e hemorrágico, o AVC ocorre com alta frequência também em não tabagistas por hipertensão, fibrilação atrial e idade avançada.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Infarto agudo do miocárdio.",
        "explanation": "Incorreta: O tabagismo é fator de risco maior para IAM, mas sua prevalência entre infartados é bem menor do que a dependência quase absoluta (>95%) observada na doença de Buerger.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Trombose mesentérica.",
        "explanation": "Incorreta: A trombose mesentérica decorre principalmente de estados pró-trombóticos, aterosclerose avançada ou hipertensão portal/processos intra-abdominais, sem dependência predominante do tabaco.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Trombose de seio cavernoso.",
        "explanation": "Incorreta: A trombose séptica do seio cavernoso resulta tipicamente de infecções contíguas de face, seios paranasais ou órbita, sem vínculo direto expressivo com tabagismo.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Tromboangeíte obliterante.",
        "explanation": "Correta: A tromboangeíte obliterante (doença de Buerger) tem relação etiológica quase exclusiva com a exposição ao tabaco, apresentando prevalência próxima a 100% de tabagistas entre os pacientes.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Associação etiológica patognomônica entre tromboangeíte obliterante (doença de Buerger) e tabagismo.",
      "raciocinioChave": "Comparar eventos cardiovasculares multifatoriais (AVC, IAM) com uma entidade de vínculo causal praticamente absoluto ao tabaco (tromboangeíte obliterante).",
      "armadilhaBanca": "Assinalar infarto agudo do miocárdio (B) por sua grande relevância epidemiológica ligada ao cigarro, ignorando que na doença de Buerger o tabagismo está presente em quase 100% dos doentes."
    },
    "mapaDistratores": {
      "A": "Doença cerebrovascular multifatorial que acomete amplamente não fumantes hipertensos ou cardiopatas.",
      "B": "Evento aterotrombótico em que o tabagismo é apenas um dos vários fatores de risco maiores.",
      "C": "Condição associada sobretudo a trombofilias, aterosclerose mesentérica ou afecções abdominais.",
      "D": "Complicação infecciosa craniofacial sem associação etiológica relevante com o fumo."
    }
  },
  {
    "id": "q-enare-2020-2021-025",
    "code": "Q-ENARE2021-0025",
    "numeroOriginal": 25,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia do Aparelho Digestivo e Coloproctologia",
    "subtema": "Câncer Gástrico e Cirurgia Bariátrica",
    "temaSlug": "cg-cad",
    "subtemaSlug": "cg-cad-cancer-gastrico-e-cirurgia-bariatrica",
    "tags": [
      "cancer-gastrico-precoce",
      "gastrectomia-previa",
      "prognostico",
      "adenocarcinoma-gastrico"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 50 anos, masculino, vai à consulta devido a quadro de dispepsia, sensação de plenitude pós-prandial, perda ponderal de cerca de 10Kg nos últimos 60 dias e dor abdominal esporádica. O paciente tem histórico de ser tabagista e hipertenso, atualmente em uso de hidroclorotiazida e losartan, e faz uso irregular de inibidor de bomba devido à gastrectomia parcial decorrente de úlcera gástrica há 10 anos. Após investigação, o paciente recebeu diagnóstico de neoplasia gástrica. Sobre esse quadro, assinale a alternativa correta.",
    "gabaritoOficial": "E",
    "comentarioGeral": "O adenocarcinoma gástrico responde por cerca de 95% das neoplasias malignas do estômago e tem como fatores de risco consagrados tabagismo, gastrite atrófica crônica, infecção por H. pylori, tipo sanguíneo A, história familiar e gastrectomia parcial prévia (coto gástrico após 10–20 anos por refluxo biliar alcalino e hipocloridria). Quando diagnosticado na fase precoce (câncer gástrico precoce — restrito à mucosa ou submucosa, independentemente de linfonodos), o tratamento curativo (ressecção endoscópica ou gastrectomia com linfadenectomia) proporciona taxas de cura e sobrevida em 5 anos superiores a 90%.",
    "perolaClinica": "Câncer gástrico precoce (restrito à mucosa/submucosa) tem sobrevida/cura > 90%; gastrectomia parcial prévia (> 10–15 anos) e gastrite atrófica são fatores de risco, e não protetores.",
    "referencias": [
      "ENARE 2020-2021 (Gabarito Oficial Definitivo)",
      "Japanese Gastric Cancer Treatment Guidelines (Gastric Cancer)",
      "Sabiston — Tratado de Cirurgia (Neoplasias Gástricas)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 6,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "O diagnóstico mais provável, nesse caso, é linfoma gástrico.",
        "explanation": "Incorreta: O adenocarcinoma gástrico corresponde a ~95% dos tumores malignos gástricos (sendo o linfoma gástrico responsável por apenas 3–5%).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "A presença de massa palpável em fundo gástrico, nódulo axilar e periumbilical é indicação para cirurgia de urgência.",
        "explanation": "Incorreta: Nódulo axilar esquerdo (nódulo de Irish) e nódulo periumbilical (nódulo da Irmã Maria José) traduzem doença metastática avançada à distância, indicando estadiamento e terapia sistêmica/paliativa — jamais cirurgia de urgência.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "No adenocarcinoma, a consanguinidade e o tipo sanguíneo não são fatores de risco para a doença.",
        "explanation": "Incorreta: História familiar/consanguinidade e o grupo sanguíneo A estão associados a maior risco de adenocarcinoma gástrico.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "A presença de gastrite atrófica e a cirurgia de gastrectomia parcial geralmente atrasam o surgimento de neoplasias gástricas.",
        "explanation": "Incorreta: Tanto a gastrite crônica atrófica quanto o coto gástrico pós-gastrectomia parcial (especialmente reconstrução a Billroth II após >10–15 anos) AUMENTAM o risco de neoplasia gástrica, em vez de retardá-la.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Em fases iniciais da doença, o prognóstico de cura é acima de 90%.",
        "explanation": "Correta: O câncer gástrico precoce (invadindo até a submucosa) apresenta prognóstico excelente após ressecção adequada, com taxas de cura superiores a 90%.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Fatores de risco, sinais de doença avançada e prognóstico do câncer gástrico precoce.",
      "raciocinioChave": "Reconhecer a taxa de cura > 90% no câncer gástrico precoce e refutar os erros sobre histologia mais comum (adenocarcinoma), sinais de metástase (Irish/Irmã Maria José) e risco do coto gástrico.",
      "armadilhaBanca": "Inverter o efeito da gastrectomia prévia e gastrite atrófica na alternativa D ou confundir sinais clássicos de doença metastática (nódulos de Irish e Irmã Maria José) com indicação cirúrgica de urgência."
    },
    "mapaDistratores": {
      "A": "Aponta linfoma como diagnóstico mais provável, quando 95% são adenocarcinomas.",
      "B": "Confunde marcadores semiológicos de doença metastática irressecável/avançada (Irish e Irmã Maria José) com indicação de cirurgia de urgência.",
      "C": "Nega fatores genéticos/hereditários e a associação clássica do tipo sanguíneo A com adenocarcinoma gástrico.",
      "D": "Inverte o efeito da gastrite atrófica e da gastrectomia prévia, que são fatores de risco e não de proteção."
    }
  },
  {
    "id": "q-enare-2020-2021-026",
    "code": "Q-ENARE2021-0026",
    "numeroOriginal": 26,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Cardiologia",
    "subtema": "Hipertensão Arterial Sistêmica",
    "temaSlug": "cm-cardio",
    "subtemaSlug": "cm-cardio-hipertensao-arterial-sistemica",
    "tags": [
      "hipertensao-arterial",
      "gota",
      "ieca",
      "diuretico-tiazidico"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente, masculino, 63 anos, obeso e sedentário, vai à consulta de avaliação de rotina pelo programa saúde da família. Durante a anamnese, o paciente se queixa de edema de membros inferiores, poliúria e crises de dor em hálux e tornozelos, com diagnóstico de artrite gotosa. Nega outras doenças ou uso de medicação contínua. Ao exame físico, apresenta-se corado, hidratado, com PA:190/110, FC:88, FR:16, SO2:98% em ar ambiente, com ausculta pulmonar sem alterações, hiperfonese de B2 em foco aórtico e edema de membros inferiores ++/4+. Referente a esse caso, qual é a conduta mais adequada?",
    "gabaritoOficial": "D",
    "comentarioGeral": "O paciente apresenta pressão arterial de 190/110 mmHg (≥ 180/110 mmHg), o que permite firmar o diagnóstico de hipertensão arterial sistêmica (HAS estágio 3) já na primeira consulta, dispensando MAPA/MRPA para confirmação diagnóstica e indicando início imediato de terapia farmacológica associada a mudanças no estilo de vida. Diante do antecedente de artrite gotosa, os diuréticos tiazídicos devem ser evitados por reduzirem a excreção renal de ácido úrico e precipitarem novas crises de gota, tornando o inibidor da enzima conversora de angiotensina (IECA) a escolha mais adequada entre as opções.",
    "perolaClinica": "PA ≥ 180/110 mmHg confirma HAS em consulta única sem exigir MAPA; na escolha do anti-hipertensivo em paciente com gota, evite diuréticos tiazídicos pelo risco de hiperuricemia.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Cardiologia (SBC) — Diretrizes Brasileiras de Hipertensão Arterial"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 7,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Orientar sobre cuidados e hábitos de vida, diagnosticar hipertensão arterial sistêmica e iniciar diurético tiazídico.",
        "explanation": "Incorreta: Apesar de o diagnóstico de HAS estar correto para PA 190/110 mmHg, diuréticos tiazídicos aumentam a reabsorção tubular de ácido úrico e podem desencadear crises agudas de gota.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Diagnosticar síndrome metabólica e iniciar hipoglicemiante biguanida.",
        "explanation": "Incorreta: Não há dosagem glicêmica ou perfil lipídico que autorize iniciar metformina (biguanida) sem confirmação de diabetes mellitus ou pré-diabetes, além de não abordar a HAS estágio 3.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Orientar sobre cuidados e hábitos de vida e solicitar monitorização ambulatorial da pressão arterial sistêmica.",
        "explanation": "Incorreta: A MAPA é indicada para confirmar HAS em níveis limítrofes ou estágio 1/2 sem lesão de órgão-alvo, sendo desnecessária diante de PA ≥ 180/110 mmHg.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Orientar sobre cuidados e hábitos de vida, diagnosticar hipertensão arterial sistêmica e iniciar inibidor de enzima conversora de angiotensina.",
        "explanation": "Correta: PA 190/110 mmHg confirma HAS e exige terapia anti-hipertensiva imediata mais mudanças no estilo de vida, sendo o IECA seguro e benéfico sem agravar a hiperuricemia/gota.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "Orientar sobre cuidados e hábitos de vida e orientar retorno em 3 meses para reavaliação.",
        "explanation": "Incorreta: Postergar o tratamento farmacológico por 3 meses diante de PA 190/110 mmHg e edema de membros inferiores expõe o paciente a risco cardiovascular elevado.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico imediato de HAS estágio 3 e seleção individualizada de anti-hipertensivo frente à comorbidade (gota).",
      "raciocinioChave": "Reconhecer que PA ≥ 180/110 mmHg fecha diagnóstico de HAS em uma única aferição e cruzar com a história de artrite gotosa para contraindicar tiazídico e escolher IECA.",
      "armadilhaBanca": "Assinalar a alternativa A por lembrar que tiazídicos são primeira linha em HAS na APS, esquecendo a interação metabólica desfavorável com a gota, ou escolher MAPA na letra C."
    },
    "mapaDistratores": {
      "A": "Indica corretamente o diagnóstico de HAS e início medicamentoso, porém escolhe diurético tiazídico, que precipita hiperuricemia e crises de gota.",
      "B": "Prescreve metformina sem exames confirmatórios de disglycemia e deixa a HAS grave sem tratamento.",
      "C": "Solicita MAPA desnecessariamente quando a PA já atinge o patamar de estágio 3 (≥ 180/110 mmHg).",
      "E": "Adota conduta expectante por 3 meses apesar de níveis pressóricos gravemente elevados."
    }
  },
  {
    "id": "q-enare-2020-2021-027",
    "code": "Q-ENARE2021-0027",
    "numeroOriginal": 27,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Nefrologia",
    "subtema": "Distúrbios Ácido-Básicos",
    "temaSlug": "cm-nefro",
    "subtemaSlug": "cm-nefro-disturbios-acido-basicos",
    "tags": [
      "acidose-respiratoria",
      "gasometria-arterial",
      "disturbio-acido-basico",
      "choque-septico"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Durante visita à enfermaria, um médico verificou que um paciente internado com quadro de pneumonia evoluiu com piora clínica, sendo constatadas taquidispneia, hipotensão arterial, taquicardia, queda da saturação de oxigênio e oligúria nas últimas 24 horas. Após receber o diagnóstico de choque séptico, o paciente foi encaminhado para a unidade de terapia intensiva. Depois de hidratação vigorosa e suporte com oxigênio, o paciente apresentou melhora e foram feitos exames que mostraram alterações ácido-base. Os exames estão descritos a seguir: (Hematócrito: 35%, leucócitos: 12.800, bastões: 7%, pH: 7,15, PaO2: 95mmHg, pCO2: 54mmHg, HCO3: 27,3mmol/L, lactato: 2,2mmol/dL, albumina: 2,9mg/dl, potássio: 5,1mmol/L, sódio: 146 mmol/L, cálcio: 9,4 mmol/L, Cr: 2,2mg/dL, Ureia: 95 mg/dL). Considerando as informações mencionadas, a respeito do caso clínico apresentado, assinale a alternativa correta.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Na gasometria arterial apresentada, observa-se acidemia significativa (pH 7,15) associada à elevação da pCO2 (54 mmHg, valor de referência 35–45 mmHg) e discreta elevação compensatória do bicarbonato (HCO3 27,3 mmol/L, acima de 26 mmol/L). Esse padrão caracteriza uma acidose respiratória primária parcialmente compensada (uma vez que o HCO3 já respondeu elevando-se, mas o pH permanece ácido). Como o paciente evoluiu com melhora clínica após ressuscitação volêmica e oxigenoterapia, o manejo deve prosseguir integrado ao tratamento do foco séptico pulmonar.",
    "perolaClinica": "pH baixo + pCO2 elevada + HCO3 discretamente elevado traduzem acidose respiratória parcialmente compensada; trate sempre a causa de base e não apenas o número isolado.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Rose BD, Post TW — Clinical Physiology of Acid-Base and Electrolyte Disorders",
      "Surviving Sepsis Campaign — International Guidelines for Management of Sepsis and Septic Shock"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 7,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A acidose é metabólica e o paciente deve ser encaminhado para hemodiálise com urgência.",
        "explanation": "Incorreta: O bicarbonato está elevado (27,3 mmol/L) e não reduzido, excluindo acidose metabólica como distúrbio primário, e não há indicação de hemodiálise de urgência.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "A acidose é respiratória e o tratamento é intubação endotraqueal.",
        "explanation": "Incorreta: Embora o distúrbio seja acidose respiratória, a gasometria isolada em paciente que apresentou melhora clínica com PaO2 95 mmHg não impõe intubação endotraqueal obrigatória imediata.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "O distúrbio ácido-base, nesse caso, é secundário à insuficiência renal do paciente, já que o sistema compensatório do bicarbonato não está adequado.",
        "explanation": "Incorreta: O aumento do bicarbonato (27,3 mmol/L) evidencia resposta compensatória renal/metabólica à hipercapnia, e não acidose metabólica secundária à injúria renal.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Não existe distúrbio ácido-base puro, portanto para o tratamento do quadro séptico deve ser indicado escalonamento de antibioticoterapia para amplo espectro.",
        "explanation": "Incorreta: O paciente já está sob suporte intensivo para choque séptico com melhora clínica; o padrão gasométrico não indica falha terapêutica que exija automaticamente escalonar antibióticos.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "A acidose é respiratória, parcialmente compensada, e deve ser tratada como parte do manejo no quadro séptico.",
        "explanation": "Correta: pH 7,15 com pCO2 54 mmHg e HCO3 27,3 mmol/L configura acidose respiratória parcialmente compensada, cujo manejo deve integrar o tratamento da pneumonia e do choque séptico.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Interpretação sistemática da gasometria arterial e correlação clínica na sepse pulmonar.",
      "raciocinioChave": "Identificar o eixo primário do distúrbio (pH 7,15 + pCO2 54 mmHg = acidose respiratória), notar o HCO3 > 26 mmol/L como compensação parcial e evitar condutas invasivas automáticas diante da melhora clínica.",
      "armadilhaBanca": "Marcar intubação imediata (B) pelo valor de pH 7,15 sem considerar a melhora clínica descrita no enunciado, ou confundir acidemia com acidose metabólica (A)."
    },
    "mapaDistratores": {
      "A": "Erra a classificação do distúrbio (HCO3 está alto, não baixo) e propõe diálise sem critério de urgência.",
      "B": "Associa mecanicamente acidose respiratória à intubação endotraqueal obrigatória, ignorando a melhora clínica descrita.",
      "C": "Atribui erroneamente o quadro à insuficiência renal e à falha de compensação do bicarbonato.",
      "D": "Propõe escalonamento antimicrobiano baseado apenas na persistência de alteração gasométrica em paciente em melhora."
    }
  },
  {
    "id": "q-enare-2020-2021-028",
    "code": "Q-ENARE2021-0028",
    "numeroOriginal": 28,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Nefrologia",
    "subtema": "Síndrome Nefrítica e Glomerulonefrites",
    "temaSlug": "cm-nefro",
    "subtemaSlug": "cm-nefro-sindrome-nefritica-e-glomerulonefrites",
    "tags": [
      "sindrome-nefritica",
      "glomerulonefrite",
      "endocardite",
      "hematuria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Síndrome caracterizada por edema, hipertensão, hematúria e graus variáveis de insuficiência renal, além de proteinúria pouco intensa. A apresentação clássica é a glomerulonefrite difusa aguda pós- estreptocócica em crianças. Com base na descrição apresentada, assinale, dentre as seguintes alternativas, aquela que corresponde à síndrome descrita e apresenta uma possível etiologia dessa síndrome.",
    "gabaritoOficial": "C",
    "comentarioGeral": "A combinação de edema, hipertensão arterial, hematúria (frequentemente dismórfica ou com cilindros hemáticos), redução variável da taxa de filtração glomerular e proteinúria subnefrótica (< 3,5 g/dia) define a síndrome nefrítica. Além da glomerulonefrite difusa aguda pós-estreptocócica (GNPE), outras infecções bacterianas podem desencadear glomerulonefrite por imunocomplexos e consumo de complemento, sendo a endocardite infecciosa uma etiologia clássica em adultos.",
    "perolaClinica": "Síndrome nefrítica = hematúria + edema + HAS + proteinúria subnefrótica; além da GNPE, pense em endocardite infecciosa, abscesso visceral e LES.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "KDIGO Clinical Practice Guideline for Glomerular Diseases",
      "Sociedade Brasileira de Nefrologia (SBN) — Tratado de Nefrologia"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 8,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Síndrome nefrótica – uso de inibidor da enzima de conversão da angiotensina.",
        "explanation": "Incorreta: A síndrome nefrótica cursa com proteinúria maciça (> 3,5 g/dia), hipoalbuminemia e edema intenso, não sendo esse o quadro descrito; além disso, IECA não causa síndrome nefrótica.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Síndrome nefrótica – púrpura trombocitopênica idiopática.",
        "explanation": "Incorreta: A descrição clínica corresponde à síndrome nefrítica, e não à síndrome nefrótica nem à púrpura trombocitopênica idiopática.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Síndrome nefrítica – endocardite.",
        "explanation": "Correta: A tríade clássica de hematúria, hipertensão e edema com proteinúria discreta define a síndrome nefrítica, que pode ser causada por glomerulonefrite associada à endocardite infecciosa.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Síndrome nefrítica – doença de depósito de cadeia leve.",
        "explanation": "Incorreta: A doença de depósito de cadeia leve manifesta-se tipicamente com síndrome nefrótica ou injúria renal progressiva associada a discrasias plasmocitárias, não sendo causa clássica dessa síndrome nefrítica aguda.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Acidose tubular renal tipo I – uso de corticoide.",
        "explanation": "Incorreta: A acidose tubular renal tipo I cursa com acidose metabólica hiperclorêmica, hipocalemia e nefrocalcinose, sem síndrome nefrítica.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Caracterização clínica da síndrome nefrítica e suas etiologias infecciosas não estreptocócicas.",
      "raciocinioChave": "Reconhecer os achados cardinais da síndrome nefrítica no enunciado (edema + HAS + hematúria + proteinúria leve) e identificar a endocardite infecciosa como causa reconhecida de glomerulonefrite pós-infecciosa.",
      "armadilhaBanca": "Trocar síndrome nefrítica por nefrótica ou ignorar que infecções além do estreptococo (como endocardite) cursam com síndrome nefrítica."
    },
    "mapaDistratores": {
      "A": "Confunde síndrome nefrítica com síndrome nefrótica e cita IECA como causa.",
      "B": "Mistura síndrome nefrótica com púrpura trombocitopênica imune.",
      "D": "Associa síndrome nefrítica à doença de depósito de cadeia leve (que tipicamente causa proteinúria nefrótica/DRC).",
      "E": "Confunde síndrome glomerular inflamatória com tubulopatia acidificante (ATR tipo I)."
    }
  },
  {
    "id": "q-enare-2020-2021-029",
    "code": "Q-ENARE2021-0029",
    "numeroOriginal": 29,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Reumatologia",
    "subtema": "Gota e Artropatias por Cristais",
    "temaSlug": "cm-reumato",
    "subtemaSlug": "cm-reumato-gota-e-artropatias-por-cristais",
    "tags": [
      "gota",
      "artrite-gotosa",
      "acido-urico",
      "podagra"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre a artrite gotosa, é correto afirmar que",
    "gabaritoOficial": "D",
    "comentarioGeral": "A artrite gotosa resulta da deposição articular de cristais de monourato de sódio em indivíduos com hiperuricemia. Na fase inicial (crises agudas monoarticulares), acomete predominantemente articulações periféricas e distais dos membros inferiores — com destaque para a 1ª metatarsofalângica (podagra), tarso, tornozelo e joelho — poupando tipicamente as articulações do esqueleto axial (coluna vertebral e sacroilíacas), que só raramente são envolvidas em doença tofácea crônica avançada.",
    "perolaClinica": "A gota aguda inicial é tipicamente periférica e monoarticular (podagra, tornozelo, joelho), poupando o esqueleto axial; o tratamento hipouricemiante crônico previne tofos e erosões ósseas.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "ACR Guideline for the Management of Gout (2020)",
      "Sociedade Brasileira de Reumatologia (SBR) — Gota"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 8,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "é mais comum em mulheres, na faixa de 30- 40 anos.",
        "explanation": "Incorreta: A gota é significativamente mais prevalente em homens de meia-idade (40–60 anos); nas mulheres, costuma surgir apenas após a menopausa pela perda do efeito uricosúrico dos estrogênios.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "a alimentação rica em leguminosas deve ser estimulada devido ao perfil de melhora da doença com esse tipo de alimento.",
        "explanation": "Incorreta: Embora purinas de origem vegetal tenham menor impacto que carnes vermelhas e frutos do mar, dietas ricas em leguminosas não são prescritas como medida terapêutica modificadora de doença.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "alimentos ricos em cadeias longas de carbono com ligação insaturada devem ser estimulados.",
        "explanation": "Incorreta: A diretriz dietética na gota foca na redução de álcool (sobretudo cerveja), frutose e purinas animais (vísceras, carnes, frutos do mar), e não em estímulo específico a ácidos graxos insaturados de cadeia longa como terapia antigotosa.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "a doença na fase inicial normalmente poupa articulações do eixo central.",
        "explanation": "Correta: Em sua apresentação inicial, a artrite gotosa acomete articulações periféricas (especialmente hálux/podagra) e habitualmente poupa as articulações do eixo central.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "o tratamento crônico visa diminuir os episódios de crises álgicas, sem interferir na evolução natural da doença.",
        "explanation": "Incorreta: A terapia hipouricemiante crônica (ex.: alopurinol) reduz o pool de ácido úrico, promove reabsorção de tofos, evita artropatia erosiva deformante e protege contra nefrolitíase, alterando a história natural da doença.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Epidemiologia, padrão de acometimento articular e manejo crônico da artrite gotosa.",
      "raciocinioChave": "Contrastando os distratores epidemiológicos e terapêuticos (sexo masculino, papel modificador do hipouricemiante), confirmar que a gota inicial poupa classicamente o esqueleto axial.",
      "armadilhaBanca": "Acreditar que o tratamento crônico com alopurinol é meramente sintomático (E) ou superestimar o papel dietético de ácidos graxos insaturados (C)."
    },
    "mapaDistratores": {
      "A": "Inverte a epidemiologia clássica da gota (homens 40–60 anos, mulheres apenas pós-menopausa).",
      "B": "Atribui propriedade terapêutica específica ao aumento de leguminosas na dieta.",
      "C": "Extrapola benefício metabólico geral de gorduras insaturadas como conduta específica para gota.",
      "E": "Subestima o impacto modificador de doença do controle sustentado da uricemia."
    }
  },
  {
    "id": "q-enare-2020-2021-030",
    "code": "Q-ENARE2021-0030",
    "numeroOriginal": 30,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Endocrinologia e Metabologia",
    "subtema": "Hipertireoidismo e Tireoidites",
    "temaSlug": "cm-endocrino",
    "subtemaSlug": "cm-endocrino-hipertireoidismo-e-tireoidites",
    "tags": [
      "tireoidite-de-quervain",
      "tireoidite-subaguda",
      "tireoidites",
      "endocrinologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em relação às tireoidites, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "A tireoidite subaguda granulomatosa (de De Quervain) é um processo inflamatório da glândula tireoide mais frequente em mulheres de meia-idade, classicamente desencadeado por infecção viral prévia das vias aéreas superiores (ou quadro pós-viral). Cursa com dor cervical anterior intensa, bócio doloroso, VHS muito elevado e evolução tipicamente trifásica e autolimitada (tireotoxicose transitória seguida de hipotireoidismo transitório e recuperação do eutireoidismo).",
    "perolaClinica": "Tireoidite de De Quervain = dor cervical pós-IVAS + VHS elevado + captação baixa de iodo + curso autolimitado.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "American Thyroid Association (ATA) — Diagnosis and Management of Hyperthyroidism and Other Causes of Thyrotoxicosis",
      "Sociedade Brasileira de Endocrinologia e Metabologia (SBEM)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 8,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A tireoidite de Hashimoto é a forma mais comum, acometendo mais mulheres, entre 3-40 anos, sendo o evento laboratorial mais comum a presença de anticorpos antitireoglobulina.",
        "explanation": "Incorreta: Na tireoidite de Hashimoto, o marcador laboratorial mais frequente e sensível é o anticorpo antiperoxidase tireoidiana (anti-TPO, positivo em > 90% dos casos), e não o antitireoglobulina; além disso, o pico etário é entre 30 e 50 anos.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "A tireoidite pós-parto é um quadro raro que ocorre nos primeiros dias pós-parto, de curta duração, autolimitado, sem necessidade de tratamento específico.",
        "explanation": "Incorreta: A tireoidite pós-parto não é rara (acomete ~5–10% das gestações) e surge tipicamente entre 1 e 6 meses (até 12 meses) após o parto, e não nos primeiros dias.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "A tireoidite de Quervain é um quadro inflamatório e autoimune da tireoide, geralmente autolimitado, mais frequente em mulheres, presumivelmente causado por infecção viral ou pós-infecção viral.",
        "explanation": "Correta: A tireoidite subaguda de De Quervain é uma condição inflamatória geralmente autolimitada, predominante no sexo feminino e associada a gatilho viral ou pós-viral.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "A tireoidite mais comum é de forma infecciosa, causada por bactérias grampositivas, comum em pacientes previamente hígidos e com bom prognóstico.",
        "explanation": "Incorreta: A forma mais comum de tireoidite na população é a crônica autoimune (Hashimoto); a tireoidite aguda supurativa bacteriana é rara e associa-se a anomalias congênitas (como fístula do seio piriforme) ou imunossupressão.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "A tireoidite induzida por radiação é um quadro de ocorrência exclusiva de pacientes com terapia actínica para controle de tireotoxicose prévia e se manifesta como coma mixedematoso por perda aguda da função tireoideana.",
        "explanation": "Incorreta: A tireoidite actínica pode ocorrer após radioterapia cervical externa (por exemplo, para linfomas) e geralmente evolui de forma gradual para hipotireoidismo, e não exclusivamente após radioiodo com coma mixedematoso agudo.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação, epidemiologia e fisiopatologia das principais tireoidites.",
      "raciocinioChave": "Correlacionar cada entidade à sua característica típica: Hashimoto (anti-TPO), pós-parto (meses após parto), supurativa (rara), De Quervain (pós-viral, mulheres, autolimitada).",
      "armadilhaBanca": "Assinalar a letra A sem perceber a troca do marcador principal (anti-TPO vs. antitireoglobulina) e o erro na faixa etária."
    },
    "mapaDistratores": {
      "A": "Troca o anti-TPO pelo antitireoglobulina como achado mais comum da tireoidite de Hashimoto.",
      "B": "Erra a frequência e a janela temporal de início da tireoidite pós-parto.",
      "D": "Confunde a prevalência de tireoidite autoimune (mais comum) com tireoidite bacteriana aguda (rara).",
      "E": "Restringe indevidamente a tireoidite actínica ao pós-radioiodo e associa-a obrigatoriamente ao coma mixedematoso."
    }
  },
  {
    "id": "q-enare-2020-2021-031",
    "code": "Q-ENARE2021-0031",
    "numeroOriginal": 31,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Medicina Intensiva e Toxicologia",
    "subtema": "Choque e Monitorização Hemodinâmica",
    "temaSlug": "cm-uti",
    "subtemaSlug": "cm-uti-choque-e-monitorizacao-hemodinamica",
    "tags": [
      "choque-septico",
      "terapia-guiada-por-objetivos",
      "dobutamina",
      "svco2"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente, 70 anos, masculino, previamente hígido, foi admitido no pronto atendimento devido a quadro de pneumonia bacteriana comunitária, com sintomas de início há 2 dias. Evoluiu com hipotensão severa, insuficiência respiratória e necessidade de intubação endotraqueal. Apresentava PA: 80/40mmHg, FC: 115bpm, FR: 30ipm, SO2: 90% com máscara de alto fluxo de O2, sendo iniciados antibiótico de amplo espectro e medidas de ressuscitação volêmica. O paciente foi encaminhado para a UTI, onde fez exames dentro das primeiras 6h de admissão que estão listados a seguir. (Hemoglobina: 12,6mg/dL, hematócrito: 35,9%, bastões: 18%, ureia: 80 mg/dL, creatinina: 1,5mg/dL, sódio: 138mEq/dL, cloro: 108mEq/dL, potássio: 4,7mEq/dL, ph:7,18, pCO2: 50mmHg, pO2: 86mmHg, HCO3: 23mmol/L, BE:-3, lactato: 1,2mmol/dL, depuração de lactato: 8%, SvcO2:45). Sobre o caso apresentado, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na avaliação hemodinâmica precoce (primeiras 6 horas) do paciente em choque séptico já ressuscitado com volume e sob ventilação mecânica com PaO2 adequada (86 mmHg) e hematócrito acima de 30% (35,9%; Hb 12,6 g/dL), chama atenção a saturação venosa central de oxigênio criticamente reduzida (SvcO2 = 45%, meta ≥ 70%), acompanhada de baixa depuração de lactato (8%). Na estratégia clássica guiada por objetivos (EGDT), esse perfil indica extração tecidual aumentada por baixo débito cardíaco (disfunção miocárdica séptica), podendo-se considerar a adição de inotrópico como a dobutamina.",
    "perolaClinica": "Choque séptico com SvcO2 < 70% apesar de volemia otimizada, PaO2 adequada e hematócrito ≥ 30% sugere baixo débito cardíaco e aponta para considerar dobutamina.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Rivers E et al. — Early Goal-Directed Therapy in the Treatment of Severe Sepsis and Septic Shock (NEJM, 2001)",
      "Surviving Sepsis Campaign — International Guidelines for Management of Sepsis and Septic Shock"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 9,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "O tratamento do quadro, após análise dos exames, é iniciar bicarbonato de sódio.",
        "explanation": "Incorreta: O pH de 7,18 decorre principalmente de acidose respiratória (pCO2 50 mmHg, HCO3 23 mmol/L); não há acidemia metabólica grave (pH < 7,15 com bicarbonato muito reduzido) que justifique bicarbonato de sódio.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "Deve-se realizar ajuste dos parâmetros ventilatórios do paciente para aumentar a oferta de oxigênio.",
        "explanation": "Incorreta: A PaO2 já está adequada (86 mmHg) e o hematócrito é de 35,9%; a queda da SvcO2 para 45% reflete déficit de débito cardíaco/perfusão tecidual, e não hipoxemia refratária.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "Na estratégia guiada por objetivos, pode-se considerar o uso de dobutamina.",
        "explanation": "Correta: Com SvcO2 de 45% (< 70%), hematócrito ≥ 30% e volemia já abordada nas primeiras 6 horas, a terapia guiada por objetivos contempla considerar dobutamina para otimizar o débito cardíaco e a oferta de oxigênio.",
        "communityPct": 36.8
      },
      {
        "letter": "D",
        "text": "A acidose metabólica do paciente é sinal de disfunção de múltiplos órgãos.",
        "explanation": "Incorreta: A gasometria evidencia acidose respiratória aguda (pCO2 50 mmHg, HCO3 23 mmol/L, BE -3), e não acidose metabólica grave como marcador de falência orgânica múltipla.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "Deve-se suspender a hidratação, já que os exames mostram provável acidose hiperclorêmica decorrente da hiper- hidratação.",
        "explanation": "Incorreta: Cloro de 108 mEq/L, HCO3 de 23 mmol/L e BE de -3 não caracterizam acidose metabólica hiperclorêmica nem indicam suspensão da hidratação por hiper-hidratação.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Monitorização da SvcO2 e indicação de inotrópico (dobutamina) na ressuscitação guiada por objetivos no choque séptico.",
      "raciocinioChave": "Notar SvcO2 45% (< 70%) com Hb 12,6 g/dL (Ht 35,9% > 30%) e PaO2 86 mmHg -> descartar hipoxemia ou anemia grave -> identificar componente de baixo débito -> considerar dobutamina; paralelamente reconhecer acidose respiratória (pCO2 50).",
      "armadilhaBanca": "Focar apenas no pH 7,18 para prescrever bicarbonato (A) ou tentar corrigir SvcO2 baixa aumentando FiO2/ventilação quando a PaO2 já está em 86 mmHg (B)."
    },
    "mapaDistratores": {
      "A": "Propõe bicarbonato de sódio para um distúrbio predominantemente respiratório (pCO2 50 mmHg, HCO3 23 mmol/L).",
      "B": "Atribui a SvcO2 baixa à oferta ventilatória de O2 apesar de PaO2 já satisfatória (86 mmHg).",
      "D": "Interpreta erroneamente o distúrbio ácido-base como acidose metabólica.",
      "E": "Rotula incorretamente o quadro como acidose hiperclorêmica por sobrecarga hídrica com Cl 108 mEq/L."
    }
  },
  {
    "id": "q-enare-2020-2021-032",
    "code": "Q-ENARE2021-0032",
    "numeroOriginal": 32,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Cardiologia",
    "subtema": "Hipertensão Arterial Sistêmica",
    "temaSlug": "cm-cardio",
    "subtemaSlug": "cm-cardio-hipertensao-arterial-sistemica",
    "tags": [
      "encefalopatia-hipertensiva",
      "emergencia-hipertensiva",
      "crise-hipertensiva",
      "pressao-arterial"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente, 65 anos, masculino, previamente hipertenso, em uso regular da medicação, é admitido no setor de urgência com quadro de aumento pressórico de forma rápida, associado à cefaleia holocraniana, vômitos e confusão mental. Nega demais sintomas associados, como febre. Na admissão, está com PA: 210/130mmHg, FC:60bpm, FR:14ipm, SO2:96% em ar ambiente. A respeito desse o quadro, é correto afirmar que",
    "gabaritoOficial": "A",
    "comentarioGeral": "A elevação aguda e acentuada da pressão arterial (PA 210/130 mmHg) acompanhada de sinais de disfunção neurológica aguda (cefaleia holocraniana, vômitos e confusão mental) caracteriza uma emergência hipertensiva do tipo encefalopatia hipertensiva. O manejo exige anti-hipertensivo intravenoso titulável em ambiente monitorizado, com meta de redução da pressão arterial média (PAM) em cerca de 10% a 15% na primeira hora e até 25% nas primeiras 24 horas, evitando quedas abruptas pelo risco de hipoperfusão cerebral.",
    "perolaClinica": "Na encefalopatia hipertensiva (emergência hipertensiva neurológica), reduza a PAM em 10–15% na 1ª hora e até 25% em 24 horas com droga intravenosa, nunca de forma brusca.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Cardiologia (SBC) — Diretrizes Brasileiras de Hipertensão Arterial"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 9,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "deve-se considerar o diagnóstico de crise hipertensiva, com encefalopatia hipertensiva, e a meta é redução da PA média em 10 a 15% na primeira hora e até 25% no primeiro dia de tratamento.",
        "explanation": "Correta: A associação de PA gravemente elevada com confusão mental, cefaleia e vômitos define encefalopatia hipertensiva, cuja meta pressórica inicial é redução gradual da PAM de 10–15% na 1ª hora e até 25% no 1º dia.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "o diagnóstico é crise de migrânea, sendo o tratamento a analgesia forte e hidratação.",
        "explanation": "Incorreta: Confusão mental com PA 210/130 mmHg não deve ser reduzida a uma crise de migrânea tratada apenas com analgesia e hidratação.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "o diagnóstico é hipertensão intracraniana e deve ser feita imediata punção de líquido cefalorraquidiano.",
        "explanation": "Incorreta: Realizar punção liquórica imediata sem exame de neuroimagem prévio diante de hipertensão intracraniana suspeita é perigoso pelo risco de herniação cerebral.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "devem ser feitos controle com medicação anti-hipertensiva via oral e solicitação de exames para análise de possível lesão de órgão-alvo.",
        "explanation": "Incorreta: Medicação anti-hipertensiva por via oral é conduta de urgência hipertensiva (sem lesão aguda de órgão-alvo), não de emergência hipertensiva com sintomas neurológicos.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "um dos diagnósticos diferenciais do quadro neurológico é hipertensão maligna e, nesse caso, deve ser feita ressonância para diferenciar etiologias.",
        "explanation": "Incorreta: Embora a neuroimagem (TC de crânio inicial para excluir AVC) faça parte da avaliação diferencial, não é obrigatória a ressonância imediata para diferenciar hipertensão maligna de encefalopatia antes de iniciar o manejo.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico e metas de redução pressórica na encefalopatia hipertensiva.",
      "raciocinioChave": "Associar PA 210/130 mmHg + sintomas neurológicos agudos (cefaleia, vômitos, confusão) à emergência hipertensiva neurológica e aplicar a meta segura de redução da PAM (10–15% na 1ª hora; até 25% em 24h).",
      "armadilhaBanca": "Indicar anti-hipertensivo oral (D), conduta reservada para urgências hipertensivas sem lesão aguda de órgão-alvo."
    },
    "mapaDistratores": {
      "B": "Minimiza uma emergência hipertensiva neurológica tratando-a como migrânea.",
      "C": "Indica punção lombar intempestiva sem neuroimagem prévia diante de suspeita de hipertensão intracraniana.",
      "D": "Emprega terapia oral própria de urgência hipertensiva em vez de terapia parenteral de emergência.",
      "E": "Exige ressonância magnética para diferenciar etiologias antes do controle pressórico emergencial."
    }
  },
  {
    "id": "q-enare-2020-2021-033",
    "code": "Q-ENARE2021-0033",
    "numeroOriginal": 33,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia Vascular",
    "subtema": "Aneurisma e Dissecação de Aorta",
    "temaSlug": "cg-vascular",
    "subtemaSlug": "cg-vascular-aneurisma-e-dissecacao-de-aorta",
    "tags": [
      "disseccao-de-aorta",
      "betabloqueador",
      "emergencia-hipertensiva",
      "controle-de-frequencia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente masculino, 70 anos, hipertenso, diabético e obeso, dá entrada no pronto atendimento com quadro de dor torácica de início súbito há cerca de 2 horas, de forte intensidade, com irradiação para região dorsal. Na admissão, está com PA:200/110, FC:95bpm, FR:16ipm, SO2:95%, com ausculta cardíaca mostrando sopro aórtico sistólico +++/IV, pulsos periféricos assimétricos, finos e palidez cutânea com pele fria. Foi realizada tomografia da aorta com contraste com diagnóstico de dissecção aguda de aorta. Sobre esse quadro, assinale a alternativa correta.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Na dissecção aguda de aorta, o tratamento clínico inicial imediato (terapia anti-impulso) visa reduzir a força de cisalhamento sobre a parede aórtica (dP/dt) e prevenir a progressão da delaminação ou rotura. Por isso, a primeira medicação a ser iniciada deve ser um betabloqueador intravenoso (como esmolol, metoprolol ou labetalol), visando reduzir inicialmente a frequência cardíaca (meta ≤ 60 bpm) e a pressão arterial sistólica (meta 100–120 mmHg); vasodilatadores como o nitroprussiato de sódio só devem ser associados após o betabloqueio efetivo.",
    "perolaClinica": "Dissecção aguda de aorta: SEMPRE inicie betabloqueador IV antes do nitroprussiato (alvo FC ≤ 60 bpm e PAS 100–120 mmHg) para evitar taquicardia reflexa e piora do dP/dt.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease",
      "Sociedade Brasileira de Cardiologia (SBC) — Diretrizes sobre Emergências Hipertensivas"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 10,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "O controle da dor do paciente deve ser feito com anti-inflamatório não esteroidal, como dipirona.",
        "explanation": "Incorreta: O controle álgico na dissecção de aorta requer analgésicos potentes como opioides intravenosos (morfina), pois a dor intensa ativa o tônus simpático; ademais, dipirona não é AINE clássico nem suficiente.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "O uso de nitroprussiato de sódio deve ser iniciado imediatamente para controle pressórico em monoterapia.",
        "explanation": "Incorreta: O nitroprussiato de sódio em monoterapia sem betabloqueio prévio provoca taquicardia reflexa e aumenta a velocidade de ejeção ventricular (dP/dt), agravando a dissecção.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Deve-se iniciar anticoagulação do paciente.",
        "explanation": "Incorreta: A anticoagulação é formalmente contraindicada na dissecção aguda de aorta pelo risco catastrófico de progressão hemorrágica, tamponamento cardíaco e rotura.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Deve-se ter como alvo o betabloqueio efetivo do paciente, com a FC oscilando entre 60 e 75.",
        "explanation": "Incorreta: A meta rigorosa de frequência cardíaca na dissecção aguda de aorta é ≤ 60 bpm (idealmente 55–60 bpm), e não entre 60 e 75 bpm.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "O tratamento inicial deve ser com administração de betabloqueadores por via endovenosa, visando diminuir a frequência cardíaca e a pressão arterial.",
        "explanation": "Correta: A administração intravenosa de betabloqueador é o passo inicial obrigatório na terapia anti-impulso da dissecção aórtica para reduzir frequência cardíaca, contratilidade e pressão arterial.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Terapia anti-impulso inicial na dissecção aguda de aorta.",
      "raciocinioChave": "Aplicar a sequência terapêutica clássica: betabloqueador IV primeiro (reduzir FC e dP/dt para alvo ≤ 60 bpm), para somente depois associar nitroprussiato se a PAS permanecer acima de 100–120 mmHg.",
      "armadilhaBanca": "Assinalar nitroprussiato isolado de imediato (B) por lembrar que é emergência hipertensiva, ou aceitar o alvo frouxo de FC 60–75 bpm (D)."
    },
    "mapaDistratores": {
      "A": "Indica dipirona rotulando-a como AINE em vez de analgesia opioide IV para controle simpático da dor.",
      "B": "Usa vasodilatador puro antes do betabloqueador, desencadeando taquicardia reflexa deletéria.",
      "C": "Prescreve anticoagulação, conduta contraindicada pelo risco de rotura e hemopericárdio.",
      "D": "Apresenta faixa de frequência cardíaca alvo superior ao recomendado (≤ 60 bpm)."
    }
  },
  {
    "id": "q-enare-2020-2021-034",
    "code": "Q-ENARE2021-0034",
    "numeroOriginal": 34,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Cardiologia",
    "subtema": "Dislipidemia e Prevenção Cardiovascular",
    "temaSlug": "cm-cardio",
    "subtemaSlug": "cm-cardio-dislipidemia-e-prevencao-cardiovascular",
    "tags": [
      "estatinas",
      "dislipidemia",
      "prevencao-cardiovascular",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "Referente às estatinas, é correto afirmar que",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2020-2021. As estatinas constituem a terapia de primeira linha na prevenção cardiovascular primária e secundária pela inibição da HMG-CoA redutase e redução robusta do LDL-c (além de redução modesta de triglicerídeos). A anulação decorreu de inconsistências entre as alternativas apresentadas: não há evidência clínica consensual de que estatinas reduzam a taxa de crescimento de aneurisma de aorta abdominal (opção A), e elevações leves/assintomáticas de transaminases (< 3x o limite superior da normalidade) não contraindicam o uso.",
    "perolaClinica": "Estatinas reduzem LDL-c e eventos cardiovasculares, além de reduzirem moderadamente triglicerídeos; apenas elevação de transaminases ≥ 3x LSN ou miopatia grave justificam suspensão.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Cardiologia (SBC) — Atualização da Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose",
      "AHA/ACC Guideline on the Management of Blood Cholesterol"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 10,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "reduzem a taxa de crescimento de aneurisma de aorta abdominal.",
        "explanation": "Questão anulada pela banca: estudos e ensaios clínicos não comprovaram redução consistente da taxa de expansão do aneurisma de aorta abdominal com uso de estatinas, embora sejam indicadas para redução do risco cardiovascular global nesses pacientes.",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "devem ser suspensas em pacientes com insuficiência renal aguda.",
        "explanation": "Na injúria renal aguda, não há obrigatoriedade universal de suspender todas as estatinas, embora doses elevadas de rosuvastatina/sinvastatina devam ser ajustadas ou avaliadas diante de risco de rabdomiólise.",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "a síndrome muscular relacionada à estatina ocorre em até 2% dos pacientes e o diagnóstico é clínico, com a elevação da creatinofosfoquinase no máximo em até 7 vezes o limite superior da normalidade.",
        "explanation": "Sintomas musculares associados às estatinas (SAMS) ocorrem em torno de 5–10% na prática clínica (com mialgia frequentemente sem elevação de CK), não havendo teto diagnóstico arbitrário de 7x LSN.",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "a terapia com estatina continua como terapia primária para prevenção cardiovascular, apesar de não ter efeito sobre redução de toda linha de lipídios, como os triglicerídeos.",
        "explanation": "As estatinas promovem redução modesta dos níveis de triglicerídeos (cerca de 10–30%, proporcional à potência e aos valores basais), além de sua ação principal sobre o LDL-c.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "a elevação das transaminases após 4 semanas do início da terapia é uma contraindicação ao seu uso.",
        "explanation": "Elevações discretas e assintomáticas de transaminases (< 3x o limite superior da normalidade) não constituem contraindicação à manutenção da estatina; suspende-se apenas se > 3x LSN persistente ou hepatite clínica.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2020-2021-035",
    "code": "Q-ENARE2021-0035",
    "numeroOriginal": 35,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Nefrologia",
    "subtema": "Injúria Renal Aguda",
    "temaSlug": "cm-nefro",
    "subtemaSlug": "cm-nefro-injuria-renal-aguda",
    "tags": [
      "injuria-renal-aguda",
      "pericardite-uremica",
      "hemodialise-de-urgencia",
      "uremia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 55 anos é admitido na UTI devido a quadro de choque séptico decorrente de infecção de trato urinário. Na admissão, o paciente está com hipotensão (PA:100/60mmHg) e bradicardia (FC:50bpm), com necessidade de uso de droga vasoativa. Ao exame físico, constatam-se palidez cutânea, ausculta pulmonar sem alterações e cardíaca com som de atrito. Foi realizada tomografia de abdome com laudo de abcesso em rim direito. O ecocardiograma mostrou sinais de pericardite. Os exames de laboratório demonstraram alteração de função renal e são apresentados a seguir: (Hemoglobina: 12,6mg/dL, hematócrito: 35,9%, bastões: 18%, uréia: 180 mg/dL, creatinina: 2,8mg/dL, sódio: 138mEq/dL, potássio: 4,7mEq/dL, ph:7,38, pCO2: 40mmHg, pO2: 86mmHg, HCO3: 20mmol/L, BE:-3, lactato: 1,2mMol/dL, SvcO2:50). Sobre esse quadro, assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "O paciente apresenta injúria renal aguda com uremia importante (ureia 180 mg/dL, creatinina 2,8 mg/dL) associada a atrito pericárdico ao exame físico e sinais ecocardiográficos de pericardite. A pericardite urêmica constitui uma indicação clássica e absoluta de terapia renal substitutiva (hemodiálise) de urgência, pelo risco de evolução para derrame pericárdico volumoso e tamponamento cardíaco, independentemente da ausência de hipercalemia grave ou acidemia refratária.",
    "perolaClinica": "Indicações clássicas de diálise de urgência (AEIOU): Acidose refratária, Eletrólitos (hipercalemia refratária), Intoxicações dialisáveis, Overload (hipervolemia refratária) e Uremia sintomática (pericardite/encefalopatia).",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "KDIGO Clinical Practice Guideline for Acute Kidney Injury",
      "Sociedade Brasileira de Nefrologia (SBN) — Injúria Renal Aguda"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 10,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "O uso de droga vasoativa deve ter provocado a insuficiência renal por mecanismo de vasoconstrição de arteríola eferente.",
        "explanation": "Incorreta: Catecolaminas vasopressoras podem contribuir para vasoconstrição renal aferente, mas a etiologia principal neste caso envolve sepse urinária e abscesso renal, e não vasoconstrição eferente isolada.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "A avaliação da nefrologia deve indicar diálise devido à presença de pericardite.",
        "explanation": "Correta: A presença de pericardite urêmica (atrito pericárdico + achado ecocardiográfico + ureia 180 mg/dL) é indicação formal de diálise de urgência.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "A ausência de acidose, a hipercalcemia e a hipercalemia contraindicam hemodiálise no momento.",
        "explanation": "Incorreta: Mesmo com potássio normal (4,7 mEq/L) e pH compensado (7,38), a pericardite urêmica indica isoladamente terapia dialítica imediata.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "O choque séptico é o protótipo do choque distributivo e tem evolução inexorável para insuficiência renal, por isso a conduta é expectante.",
        "explanation": "Incorreta: Nem todo choque séptico evolui inexoravelmente para falência renal irreversível, e o tratamento ativo (controle de foco infeccioso/abscesso, suporte hemodinâmico e diálise quando indicada) é mandatório.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "A avaliação nefrológica deve indicar hemodiálise como depuração dos fatores inflamatórios decorrentes do choque.",
        "explanation": "Incorreta: A hemodiálise intermitente convencional não é indicada para remoção rotineira de mediadores inflamatórios da sepse na ausência de critérios clínicos ou metabólicos de terapia substitutiva.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Indicações absolutas de terapia renal substitutiva (diálise) de urgência na injúria renal aguda.",
      "raciocinioChave": "Identificar o achado de pericardite (atrito pericárdico + ecocardiograma) em paciente com ureia de 180 mg/dL como manifestação urêmica grave (U do mnemônico AEIOU), indicando hemodiálise imediata mesmo sem hipercalemia ou acidose.",
      "armadilhaBanca": "Descartar diálise ao olhar apenas K+ 4,7 mEq/L e pH 7,38 (distrator C) ou confundir a indicação renal com depuração de citocinas inflamatórias do choque (E)."
    },
    "mapaDistratores": {
      "A": "Atribui mecanismo fisiopatológico incorreto (vasoconstrição eferente por vasopressor) ignorando o foco séptico/abscesso renal.",
      "C": "Subordina erroneamente a necessidade de diálise apenas à presença de hipercalemia ou acidose grave.",
      "D": "Assume niilismo terapêutico incompatível com o manejo ativo da LRA séptica e drenagem do abscesso.",
      "E": "Justifica a diálise pelo clareamento de citocinas do choque, e não pela complicação urêmica (pericardite)."
    }
  },
  {
    "id": "q-enare-2020-2021-036",
    "code": "Q-ENARE2021-0036",
    "numeroOriginal": 36,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Gastroenterologia e Hepatologia",
    "subtema": "Síndrome Disabsortiva e Doença Celíaca",
    "temaSlug": "cm-gastro",
    "subtemaSlug": "cm-gastro-sindrome-disabsortiva-e-doenca-celiaca",
    "tags": [
      "desnutricao",
      "metabolismo",
      "albumina",
      "sistema-renina-angiotensina"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em relação à desnutrição, é correto afirmar que",
    "gabaritoOficial": "D",
    "comentarioGeral": "Na fisiopatologia da desnutrição energético-proteica, a redução da massa circulante efetiva e a hipoalbuminemia desencadeiam adaptações neuro-hormonais caracterizadas por aumento do cortisol, redução de T3 e insulina, além de ativação normal ou aumentada do sistema renina-angiotensina-aldosterona (SRAA), promovendo retenção de sódio e água (mecanismo central na formação do edema da desnutrição). Em contraste, a deficiência proteica crônica provoca atrofia de órgãos linfoides (timo, baço e linfonodos), depleção muscular e redução da massa miocárdica com queda do volume sistólico e do débito cardíaco.",
    "perolaClinica": "Na desnutrição, albumina e transferrina são proteínas negativas de fase aguda (caem no estresse agudo), os órgãos linfoides sofrem atrofia, e o SRAA fica ativado retendo sódio e água.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Goldman-Cecil Medicine — Nutritional Assessment and Malnutrition",
      "Harrison's Principles of Internal Medicine — Malnutrition"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 11,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "a aguda é usualmente ligada a situações que ameaçam a vida, como trauma e infecções, e o laboratório é caracteristicamente de albumina e transferrina alta, com leucocitose.",
        "explanation": "Incorreta: Na resposta inflamatória aguda a traumas e infecções, albumina e transferrina comportam-se como reagentes negativos de fase aguda, apresentando níveis SÉRICOS BAIXOS (e não altos).",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "na crônica, normalmente, o paciente mantém massa muscular total.",
        "explanation": "Incorreta: Na desnutrição crônica ocorre catabolismo progressivo com perda acentuada da massa muscular esquelética e do tecido adiposo.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "a deficiência proteica leva cronicamente à hipertrofia de órgãos linfoides, timo e baço.",
        "explanation": "Incorreta: A deficiência proteica crônica acarreta ATROFIA (e não hipertrofia) acentuada do timo, baço e tecidos linfoides, levando à imunossupressão celular.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "a resposta hormonal normalmente cursa com atividade do sistema reninaangiotensina-aldosterona normal ou aumentada, com aumento da retenção hídrica e de sódio.",
        "explanation": "Correta: A adaptação hormonal da desnutrição mantém ou eleva a atividade do sistema renina-angiotensina-aldosterona, favorecendo retenção hidrossalina e edema.",
        "communityPct": 36.8
      },
      {
        "letter": "E",
        "text": "a perda de massa cardíaca leva a aumento do volume diastólico, com aumento reflexo do débito cardíaco.",
        "explanation": "Incorreta: A atrofia da musculatura cardíaca reduz a massa ventricular e o volume sistólico, resultando em diminuição (e não aumento) do débito cardíaco.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Alterações laboratoriais, imunológicas, cardiovasculares e endócrinas da desnutrição.",
      "raciocinioChave": "Eliminar as inversões fisiopatológicas clássicas (albumina/transferrina altas na fase aguda, manutenção de massa muscular na crônica, hipertrofia linfoide e aumento do débito cardíaco) para confirmar a ativação do SRAA com retenção hidrossalina.",
      "armadilhaBanca": "Confundir a resposta inflamatória aguda (onde leucocitose existe, mas albumina e transferrina caem) na letra A, ou desconhecer o papel do SRAA no edema da desnutrição."
    },
    "mapaDistratores": {
      "A": "Inverte o comportamento da albumina e da transferrina na fase aguda (são reagentes negativos, logo diminuem).",
      "B": "Ignora a sarcopenia/consumo muscular característico da desnutrição energético-proteica crônica.",
      "C": "Troca atrofia linfoide por hipertrofia de timo e baço.",
      "E": "Inverte o efeito hemodinâmico da atrofia miocárdica (que reduz, e não eleva, o débito cardíaco)."
    }
  },
  {
    "id": "q-enare-2020-2021-037",
    "code": "Q-ENARE2021-0037",
    "numeroOriginal": 37,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Endocrinologia e Metabologia",
    "subtema": "Nódulos e Câncer de Tireoide",
    "temaSlug": "cm-endocrino",
    "subtemaSlug": "cm-endocrino-nodulos-e-cancer-de-tireoide",
    "tags": [
      "cancer-de-tireoide",
      "carcinoma-papilifero",
      "disseminacao-linfonodal",
      "endocrinologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O tipo histológico mais comum de neoplasia de tireoide e seu padrão de disseminação são, respectivamente:",
    "gabaritoOficial": "D",
    "comentarioGeral": "O carcinoma papilífero é a neoplasia maligna mais frequente da tireoide, respondendo por cerca de 80% a 85% dos casos, com excelente prognóstico na maioria dos pacientes. Seu padrão clássico de disseminação metastática ocorre por via linfática (linfonodos cervicais). Em contrapartida, o carcinoma folicular é o segundo tipo mais comum (~10–15%) e dissemina-se preferencialmente por via hematogênica (pulmões e ossos).",
    "perolaClinica": "Papilífero = mais comum (~85%) e disseminação Linfonodal; Folicular = disseminação Hematogênica (pulmão e osso).",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "American Thyroid Association (ATA) — Management Guidelines for Adult Patients with Thyroid Nodules and Differentiated Thyroid Cancer",
      "Sociedade Brasileira de Endocrinologia e Metabologia (SBEM)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 11,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "carcinoma folicular, padrão linfonodal.",
        "explanation": "Incorreta: O carcinoma folicular não é o mais comum (representa ~10–15%) e sua disseminação predominante é hematogênica, não linfonodal.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "carcinoma folicular, padrão hematogênico.",
        "explanation": "Incorreta: Embora o carcinoma folicular tenha disseminação hematogênica, o tipo histológico mais comum é o carcinoma papilífero.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "carcinoma papilífero, padrão hematogênico.",
        "explanation": "Incorreta: O carcinoma papilífero é de fato o mais prevalente, porém sua via principal de disseminação é linfonodal, e não hematogênica.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "carcinoma papilífero, padrão linfonodal.",
        "explanation": "Correta: O carcinoma papilífero é o subtipo histológico mais frequente de câncer de tireoide e apresenta disseminação predominantemente linfonodal.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "carcinoma medular, padrão linfonodal.",
        "explanation": "Incorreta: O carcinoma medular origina-se das células parafoliculares C produtoras de calcitonina e corresponde a apenas ~3–5% dos cânceres de tireoide.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Epidemiologia e via de disseminação das neoplasias malignas da tireoide.",
      "raciocinioChave": "Associar diretamente os dois pares clássicos: papilífero (mais comum + linfática) versus folicular (hematogênica).",
      "armadilhaBanca": "Inverter os padrões de disseminação entre papilífero e folicular nas alternativas B e C."
    },
    "mapaDistratores": {
      "A": "Erra tanto o tipo mais prevalente (folicular) quanto sua via preferencial (atribui linfonodal).",
      "B": "Acerta a via hematogênica do folicular, mas falha ao apontá-lo como o mais comum.",
      "C": "Identifica o papilífero como mais comum, porém troca sua via linfática pela hematogênica.",
      "E": "Aponta o carcinoma medular, neoplasia rara associada à NEM2."
    }
  },
  {
    "id": "q-enare-2020-2021-038",
    "code": "Q-ENARE2021-0038",
    "numeroOriginal": 38,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "cirurgia_geral",
    "grandeArea": "Cirurgia Geral",
    "tema": "Cirurgia Pediátrica e Especialidades Cirúrgicas",
    "subtema": "Otorrinolaringologia e Cabeça e Pescoço",
    "temaSlug": "cg-espec",
    "subtemaSlug": "cg-espec-otorrinolaringologia-e-cabeca-e-pescoco",
    "tags": [
      "rinite-alergica",
      "classificacao-aria",
      "corticoide-intranasal",
      "otorrinolaringologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre as rinites, é correto afirmar que",
    "gabaritoOficial": "E",
    "comentarioGeral": "Segundo o consenso ARIA (Allergic Rhinitis and its Impact on Asthma), a rinite alérgica é classificada pela duração em intermitente (< 4 dias/semana OU < 4 semanas consecutivas) e persistente (≥ 4 dias/semana E ≥ 4 semanas consecutivas), e pela gravidade em leve (sem comprometimento do sono ou atividades diárias) ou moderada/grave (com prejuízo do sono, trabalho/escola ou sintomas incômodos). Os corticosteroides intranasais são a medicação mais eficaz para o controle inflamatório e representam o tratamento de primeira escolha nas formas intermitentes moderadas/graves e em todas as formas persistentes.",
    "perolaClinica": "ARIA: rinite persistente = ≥ 4 dias/sem E ≥ 4 semanas; corticoide intranasal é primeira linha na intermitente moderada/grave e em toda rinite persistente.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "ARIA (Allergic Rhinitis and its Impact on Asthma) Guidelines",
      "IV Consenso Brasileiro sobre Rinites (ABPM / ASBAI / ABORL-CCF)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 11,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "a forma intermitente se caracteriza por sintomas presentes em menos de 1 dia por semana.",
        "explanation": "Incorreta: Pela classificação ARIA, rinite intermitente define-se por sintomas em menos de 4 dias por semana ou por menos de 4 semanas consecutivas (e não < 1 dia por semana).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "a forma persistente se caracteriza por sintomas diários, sem prejuízo das atividades diárias.",
        "explanation": "Incorreta: A forma persistente exige sintomas ≥ 4 dias/semana e ≥ 4 semanas, podendo ser leve (sem prejuízo das atividades) ou moderada/grave (com prejuízo do sono e atividades).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "a doença não faz alteração do sono e, quando isso ocorre, deve-se buscar diagnósticos diferenciais.",
        "explanation": "Incorreta: A obstrução nasal da rinite alérgica frequentemente prejudica a qualidade do sono, sendo justamente um dos critérios para classificar a doença como moderada a grave.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "o diagnóstico é feito na concordância entre história típica de sintomas e exames complementares que comprovem a participação da IgA no processo.",
        "explanation": "Incorreta: A rinite alérgica é uma reação de hipersensibilidade tipo I mediada por imunoglobulina E (IgE), e não por IgA.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "o tratamento de escolha para a forma intermitente moderada/grave e todas as formas persistentes é com corticosteroides intranasais.",
        "explanation": "Correta: Corticosteroides tópicos intranasais constituem a terapia de escolha para rinite alérgica intermitente moderada/grave e para todos os casos de rinite persistente.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação ARIA, fisiopatologia (IgE) e terapia de primeira linha na rinite alérgica.",
      "raciocinioChave": "Aplicar os pontos de corte da classificação ARIA (4 dias/semana e 4 semanas; impacto no sono) e a mediação por IgE para descartar A–D e confirmar o papel central do corticoide intranasal em E.",
      "armadilhaBanca": "Trocar IgE por IgA na letra D ou confundir o limiar de 4 dias/semana da classificação ARIA na letra A."
    },
    "mapaDistratores": {
      "A": "Reduz erroneamente o critério temporal da rinite intermitente de < 4 dias/semana para < 1 dia/semana.",
      "B": "Restringe a forma persistente a sintomas diários e exclui qualquer prejuízo às atividades diárias.",
      "C": "Nega a alteração do sono, que é critério clássico de gravidade moderada/grave no ARIA.",
      "D": "Substitui IgE (mediadora da atopia) por IgA nos testes complementares."
    }
  },
  {
    "id": "q-enare-2020-2021-039",
    "code": "Q-ENARE2021-0039",
    "numeroOriginal": 39,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Neurologia",
    "subtema": "Demências e Delirium",
    "temaSlug": "cm-neuro",
    "subtemaSlug": "cm-neuro-demencias-e-delirium",
    "tags": [
      "demencia-vascular",
      "doenca-de-binswanger",
      "demencias-secundarias",
      "hidrocefalia-de-pressao-normal"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A respeito das demências secundárias, ou aquelas que têm lesão estrutural do sistema nervoso central, assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "Entre as demências secundárias (ou associadas a lesão estrutural/vascular do sistema nervoso central), a demência vascular figura como a forma mais comum, sendo a segunda causa global de demência após a doença de Alzheimer. Um de seus subtipos clássicos é a encefalopatia arteriosclerótica subcortical (doença de Binswanger), caracterizada por arteriosclerose hialina das pequenas artérias perfurantes e leucoaraiose/infartos lacunares na substância branca periventricular, frequentemente associada à hipertensão arterial crônica.",
    "perolaClinica": "Doença de Binswanger = demência vascular subcortical por doença de pequenos vasos na substância branca; na hidrocefalia de pressão normal (tríade de Hakim-Adams), o tap test positivo traz melhora clínica.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Academia Brasileira de Neurologia (ABN) — Recomendações para Diagnóstico e Tratamento das Demências",
      "Harrison's Principles of Internal Medicine"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 11,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A infecção pelo HIV é a causa mais comum.",
        "explanation": "Incorreta: Embora o HIV possa causar transtorno neurocognitivo associado ao HIV, a demência vascular é muito mais prevalente como demência secundária estrutural.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "A demência vascular é uma forma secundária comum, e a forma de doença de Binswanger é relacionada à arteriosclerose das artérias da substância branca.",
        "explanation": "Correta: A demência vascular é uma etiologia secundária comum e inclui a doença de Binswanger (encefalopatia arteriosclerótica subcortical), ligada à doença de pequenas artérias da substância branca.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "A Hipertensão Intracraniana com Pressão Normal (HICPN) é uma causa importante e, para seu diagnóstico, observa-se a tríade de alteração da marcha com características apráxicas, deterioração cognitiva e incontinência urinária. O teste de punções repetidas de líquido cefalorraquidiano normalmente é negativo para melhora do quadro.",
        "explanation": "Incorreta: Na hidrocefalia de pressão normal (tríade de Hakim-Adams: apraxia de marcha, demência e incontinência urinária), o teste de punção lombar de alívio (tap test) é positivo quando promove melhora da marcha/sintomas, não negativo.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "A doença priônica é uma causa comum em idosos.",
        "explanation": "Incorreta: As doenças priônicas (como Creutzfeldt-Jakob) são causas raras de demência rapidamente progressiva.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "As síndromes neuroinfecciosas devem ter diagnóstico por líquido cefalorraquidiano, sendo os exames de neuroimagem descartados nesse caso.",
        "explanation": "Incorreta: Nas síndromes neuroinfecciosas com déficit cognitivo, exames de neuroimagem (TC ou RM) são essenciais antes da punção lombar e para caracterização de lesões parenquimatosas ou meníngeas.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Etiologia, subtipos e propedêutica das demências secundárias (vascular e hidrocefalia de pressão normal).",
      "raciocinioChave": "Identificar a demência vascular e a doença de Binswanger como associação correta, detectando a contradição sobre o tap test negativo na alternativa C e a inversão epidemiológica em A e D.",
      "armadilhaBanca": "Ler rapidamente a tríade correta da hidrocefalia de pressão normal na letra C e não notar a frase final errada afirmando que o teste de punções liquóricas é negativo para melhora."
    },
    "mapaDistratores": {
      "A": "Superestima a prevalência da demência associada ao HIV frente à demência vascular.",
      "C": "Descreve a tríade de Hakim-Adams, mas inverte o resultado esperado do tap test (melhora clínica após retirada de LCR).",
      "D": "Classifica erroneamente a doença priônica como causa comum em idosos.",
      "E": "Descarta indevidamente a neuroimagem na investigação de neuroinfecções."
    }
  },
  {
    "id": "q-enare-2020-2021-040",
    "code": "Q-ENARE2021-0040",
    "numeroOriginal": 40,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Cardiologia",
    "subtema": "Pericardite e Tamponamento Cardíaco",
    "temaSlug": "cm-cardio",
    "subtemaSlug": "cm-cardio-pericardite-e-tamponamento-cardiaco",
    "tags": [
      "pericardite",
      "sindrome-de-dressler",
      "citomegalovirus",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "A pericardite é uma doença inflamatória de etiologia autoimune ou infecciosa que acomete o pericárdio e faz parte do diagnóstico diferencial de dor torácica. Atualmente, cerca de 1% dos casos de infarto agudo do miocárdio que têm elevação do segmento ST são, na verdade, pericardite. Sobre esse tema, é correto afirmar que",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2020-2021. A pericardite aguda infecciosa tem origem viral (ou idiopática) na maioria dos casos, enquanto causas bacterianas são incomuns. A questão foi anulada por ambiguidade entre as assertivas B e D: o citomegalovírus pode acometer imunodeprimidos/PVHA (opção B), e a pericardite tardia pós-IAM — síndrome de Dressler, de mecanismo autoimune — manifesta-se tipicamente semanas após o evento isquêmico (classicamente entre 2 e 10 semanas pós-IAM, opção D).",
    "perolaClinica": "Pericardite infecciosa mais comum = viral/idiopática; pós-IAM precoce (1–3 dias) é fibrinosa por necrose transmural, enquanto a síndrome de Dressler (autoimune) surge após 2–3 semanas.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "ESC Guidelines for the Diagnosis and Management of Pericardial Diseases",
      "Sociedade Brasileira de Cardiologia (SBC) — Diretriz de Miocardites e Pericardites"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "a pericardite bacteriana é a forma infecciosa mais comum.",
        "explanation": "A etiologia infecciosa mais comum da pericardite é viral (enterovírus, coxsackie, echovírus), e não bacteriana.",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "o citomegalovírus é um agente comum em imunodeprimidos e soropositivos.",
        "explanation": "O citomegalovírus é reconhecidamente um agente oportunista capaz de causar pericardite em indivíduos gravemente imunossuprimidos (incluindo pacientes vivendo com HIV em fase avançada), o que gerou conflito com a alternativa D.",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "A síndrome de Marfan é uma causa autoimune comum.",
        "explanation": "A síndrome de Marfan é uma doença hereditária do tecido conjuntivo (mutação do gene FBN1), e não uma doença autoimune causadora de pericardite.",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "a forma que ocorre pós-infarto do miocárdio deve ser aventada em sintomas que ocorrem após 3 semanas do evento.",
        "explanation": "A pericardite pós-IAM tardia (síndrome de Dressler) tem natureza autoimune e ocorre tipicamente a partir de 2 a 3 semanas (até meses) após o infarto, apresentando respaldo clínico que motivou a anulação.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "a dosagem de BNP e NT-proBNP deve ser rotineira porque indica o prognóstico da doença.",
        "explanation": "A dosagem rotineira de BNP/NT-proBNP não define prognóstico na pericardite aguda; utiliza-se troponina para rastrear miopericardite associada e PCR/VHS para monitorar atividade inflamatória.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2020-2021-041",
    "code": "Q-ENARE2021-0041",
    "numeroOriginal": 41,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Puericultura, Crescimento e Nutrição",
    "subtema": "Obesidade Infantil e Desnutrição Grave",
    "temaSlug": "ped-puericultura",
    "subtemaSlug": "ped-puericultura-obesidade-infantil-e-desnutricao-grave",
    "tags": [
      "sindrome-metabolica",
      "obesidade-infantil",
      "adrenarca-precoce",
      "resistencia-insulinica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A síndrome metabólica é uma condição clínica para a qual o pediatra deve estar atento na sua rotina clínica. Sobre essa condição, é correto afirmar que",
    "gabaritoOficial": "D",
    "comentarioGeral": "Na faixa etária pediátrica, a síndrome metabólica reúne obesidade central, dislipidemia (triglicerídeos elevados e HDL baixo), hipertensão arterial e alteração do metabolismo glicídico, tendo forte associação com risco cardiovascular futuro e diabetes tipo 2. Além da obesidade e do sobrepeso, manifestações endócrinas ligadas à resistência insulínica — como a adrenarca precoce (e posteriormente síndrome dos ovários policísticos em meninas) — correlacionam-se estreitamente ao desenvolvimento de síndrome metabólica.",
    "perolaClinica": "Na pediatria, adrenarca precoce e acantose nigricans são marcadores clínicos de resistência insulínica e maior risco de síndrome metabólica; o critério glicêmico da IDF usa glicemia de jejum (≥ 100 mg/dL).",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Obesidade na Infância e Adolescência: Manual de Orientação",
      "International Diabetes Federation (IDF) — Consensus Definition of Metabolic Syndrome in Children and Adolescents"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "é composta por anormalidades antropométricas, fisiológicas e bioquímicas que predispõem os indivíduos afetados ao desenvolvimento de obesidade e diabetes tipo 2, mas tem fraca relação com doença cardiovascular.",
        "explanation": "Incorreta: A síndrome metabólica na infância e adolescência tem forte relação com aterosclerose subclínica e doença cardiovascular precoce na vida adulta.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "a obesidade é um fator de risco para seu desenvolvimento, mas o sobrepeso não.",
        "explanation": "Incorreta: Tanto a obesidade quanto o sobrepeso elevam o risco de resistência insulínica e componentes da síndrome metabólica.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "o estilo de vida saudável, com reeducação alimentar e estímulo à atividade física são ineficientes na prática clínica.",
        "explanation": "Incorreta: Mudanças no estilo de vida (reeducação alimentar, redução de tempo de tela e estímulo à atividade física) constituem a pedra angular e intervenção mais eficaz do manejo pediátrico.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "a adrenarca precoce está relacionada com a síndrome metabólica.",
        "explanation": "Correta: A adrenarca precoce associa-se à hiperinsulinemia/resistência insulínica e maior risco de evoluir com síndrome metabólica e síndrome dos ovários policísticos.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "a glicemia de jejum não pode ser usada como critério diagnóstico, devendo ser substituída pela hemoglobina glicada.",
        "explanation": "Incorreta: Os critérios diagnósticos pediátricos (como os da International Diabetes Federation — IDF) utilizam exatamente a glicemia de jejum (≥ 100 mg/dL), e não a hemoglobina glicada em substituição.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Fatores associados, critérios diagnósticos e manejo da síndrome metabólica em pediatria.",
      "raciocinioChave": "Descartar afirmações claramente falsas sobre risco cardiovascular (A), papel do sobrepeso (B), eficácia do estilo de vida (C) e critérios de glicemia de jejum (E) para reconhecer a relação entre adrenarca precoce e síndrome metabólica.",
      "armadilhaBanca": "Não reconhecer o elo fisiopatológico entre resistência insulínica, adrenarca precoce e síndrome metabólica na infância."
    },
    "mapaDistratores": {
      "A": "Subestima a forte associação da síndrome metabólica pediátrica com doença cardiovascular.",
      "B": "Exclui o sobrepeso como condição de risco metabólico.",
      "C": "Nega a eficácia da mudança de estilo de vida, que é a primeira linha terapêutica.",
      "E": "Afirma equivocadamente que a glicemia de jejum foi substituída pela HbA1c nos critérios diagnósticos."
    }
  },
  {
    "id": "q-enare-2020-2021-042",
    "code": "Q-ENARE2021-0042",
    "numeroOriginal": 42,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Gastroenterologia e Nefrologia Pediátrica",
    "subtema": "ITU e Malformações Urinárias em Pediatria",
    "temaSlug": "ped-gastro-nefro-ped",
    "subtemaSlug": "ped-gastro-nefro-ped-itu-e-malformacoes-urinarias-em-pediatria",
    "tags": [
      "criptorquidia",
      "puericultura",
      "prematuridade",
      "testiculo-nao-descido"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 6 meses é levado à consulta de puericultura. Apresenta bom ganho de peso e desenvolvimento normal, em aleitamento exclusivo e com vacinação atualizada. Ao examinar o paciente, o pediatra nota que o seu testículo esquerdo não está na bolsa testicular. Assinale a alternativa correta em relação ao caso clínico.",
    "gabaritoOficial": "D",
    "comentarioGeral": "A criptorquidia (ausência de um ou ambos os testículos na bolsa escrotal) ocorre com muito maior frequência em recém-nascidos prematuros (~30% vs. ~3% em nascidos a termo), pois a descida testicular para o escroto completa-se no terceiro trimestre da gestação. Na maioria dos lactentes, ocorre descida espontânea nos primeiros meses de vida (sobretudo até 6–12 meses); caso o testículo não desça até essa janela, indica-se orquidopexia (idealmente entre 6 e 18 meses) para reduzir riscos de infertilidade e malignização.",
    "perolaClinica": "Criptorquidia é mais comum em prematuros e costuma descer espontaneamente no 1º ano de vida; se persistir após 6–12 meses, indica-se orquidopexia.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Tratado de Pediatria",
      "American Urological Association (AUA) — Evaluation and Treatment of Cryptorchidism"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Se ao examinar o pediatra conseguir localizar e levar o testículo até a bolsa testicular, não se pode dizer que o paciente tem criptorquidia, mesmo que o testículo não permaneça ali.",
        "explanation": "Incorreta: Se o testículo é tracionado até a bolsa, mas retorna imediatamente para o canal inguinal ao ser solto (não permanecendo na bolsa), trata-se de criptorquidia verdadeira (ou testículo retrátil somente se permanecer na bolsa após abolição do reflexo cremastérico).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Com o exame físico detalhado, o pediatra pode afirmar que se trata de anorquia.",
        "explanation": "Incorreta: O exame físico isolado de testículo não palpável não diferencia anorquia de testículo intra-abdominal, canalicular alto ou atrófico, sendo necessária investigação adicional (como laparoscopia).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "A criptorquidia não está associada à morbidade para o paciente.",
        "explanation": "Incorreta: A criptorquidia associa-se a maior risco de infertilidade (especialmente se bilateral ou não tratada precocemente), neoplasia testicular (seminoma), torção e trauma.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Essa condição é mais comum em prematuros e, na maioria, os testículos se posicionarão de maneira correta no primeiro ano de vida.",
        "explanation": "Correta: A prevalência de criptorquidia é significativamente maior em prematuros e grande parte dos testículos completa a descida espontaneamente durante o primeiro ano de vida.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "A hérnia inguinal está presente na maioria dos casos unilaterais, mas não ocorre nos casos bilaterais.",
        "explanation": "Incorreta: A persistência do conduto peritoniovaginal e a hérnia inguinal associada ocorrem tanto na criptorquidia unilateral quanto na bilateral.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Epidemiologia, exame físico diferencial e história natural da criptorquidia na puericultura.",
      "raciocinioChave": "Lembrar que a migração testicular ocorre no 3º trimestre (logo mais comum em prematuros) e que há alta taxa de descida espontânea no 1º ano de vida, diferenciando-a do testículo retrátil e da anorquia.",
      "armadilhaBanca": "Assinalar a letra A por confundir testículo retrátil (que permanece na bolsa após relaxar o músculo cremáster) com criptorquidia verdadeira (que volta imediatamente ao soltar)."
    },
    "mapaDistratores": {
      "A": "Confunde a definição de testículo retrátil com criptorquidia quando o testículo não permanece no escroto.",
      "B": "Assume erroneamente que testículo não palpável ao exame clínico confirma ausência anatômica (anorquia).",
      "C": "Nega as morbidades clássicas da criptorquidia (subfertilidade e risco de câncer testicular).",
      "E": "Restringe arbitrariamente a associação com hérnia inguinal apenas aos casos unilaterais."
    }
  },
  {
    "id": "q-enare-2020-2021-043",
    "code": "Q-ENARE2021-0043",
    "numeroOriginal": 43,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Gastroenterologia e Nefrologia Pediátrica",
    "subtema": "ITU e Malformações Urinárias em Pediatria",
    "temaSlug": "ped-gastro-nefro-ped",
    "subtemaSlug": "ped-gastro-nefro-ped-itu-e-malformacoes-urinarias-em-pediatria",
    "tags": [
      "refluxo-vesicoureteral",
      "nefropatia-do-refluxo",
      "doenca-renal-cronica",
      "cistouretrografia-miccional"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O refluxo vesicoureteral é a entidade clínica em que ocorre o fluxo retrógrado de urina da bexiga em direção aos ureteres e rins. Referente ao tema, assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "O refluxo vesicoureteral (RVU) predispõe a criança a pielonefrites recorrentes e à formação de cicatrizes renais parenquimatosas (nefropatia do refluxo), constituindo uma das principais causas evitáveis de hipertensão arterial secundária e doença renal crônica na infância e adolescência. Casos de baixo grau (graus I–III) frequentemente evoluem com resolução espontânea com o alongamento do trajeto intramural do ureter durante o crescimento.",
    "perolaClinica": "RVU de baixo grau costuma resolver espontaneamente, mas pielonefrites de repetição podem gerar cicatrizes (nefropatia do refluxo) e evoluir para hipertensão e doença renal crônica.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Infecção do Trato Urinário em Pediatria",
      "AAP Clinical Practice Guideline — Urinary Tract Infection"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 12,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Poucos pacientes apresentarão resolução espontânea.",
        "explanation": "Incorreta: O RVU primário de graus leves a moderados (I a III) apresenta alta taxa de resolução espontânea ao longo dos primeiros anos de vida.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Pode evoluir para insuficiência renal crônica.",
        "explanation": "Correta: Cicatrizes renais secundárias a infecções urinárias febris recorrentes associadas ao RVU (nefropatia do refluxo) podem progredir para doença renal crônica e insuficiência renal terminal.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "O tratamento é bem estabelecido e exige, sempre, profilaxia com antibiótico de longo prazo.",
        "explanation": "Incorreta: A indicação de antibioticoprofilaxia contínua é individualizada conforme grau do refluxo, idade, sexo, recorrência de ITU febril e presença de disfunção vesical/intestinal, não sendo obrigatória em todos os casos.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "A cistouretrografia miccional permite o diagnóstico e a classificação, mas não avalia a anatomia do trato urinário inferior.",
        "explanation": "Incorreta: A cistouretrografia miccional (UCM) avalia tanto a presença e o grau do RVU quanto a anatomia vesical e uretral (como válvula de uretra posterior em meninos).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Pacientes com diagnóstico antenatal de hidronefrose têm indicação mandatória de cistouretrografia miccional, independente do grau do refluxo, ainda no período neonatal.",
        "explanation": "Incorreta: A maioria das hidronefroses antenatais leves é acompanhada inicialmente por ultrassonografia pós-natal, reservando-se a UCM para quadros moderados/graves, bilaterais, dilatação ureteral ou pós-ITU.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "História natural, diagnóstico por imagem e complicações renais crônicas do refluxo vesicoureteral.",
      "raciocinioChave": "Reconhecer que RVU pode levar à nefropatia do refluxo e DRC (B), enquanto baixa resolução espontânea (A), profilaxia universal obrigatória (C), incapacidade da UCM de ver uretra/bexiga (D) e UCM neonatal universal na hidronefrose (E) são falsas.",
      "armadilhaBanca": "Assinalar que todo RVU exige antibioticoprofilaxia de longo prazo (C) ou que hidronefrose antenatal impõe UCM obrigatória em qualquer grau (E)."
    },
    "mapaDistratores": {
      "A": "Inverte a história natural benigna dos graus baixos de RVU, que frequentemente se resolvem espontaneamente.",
      "C": "Generaliza a antibioticoprofilaxia para todos os casos de RVU sem estratificação de risco.",
      "D": "Ignora o papel fundamental da UCM na avaliação anatômica da bexiga e da uretra.",
      "E": "Indica UCM invasiva universal no período neonatal independentemente da gravidade da hidronefrose."
    }
  },
  {
    "id": "q-enare-2020-2021-044",
    "code": "Q-ENARE2021-0044",
    "numeroOriginal": 44,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Pneumologia Pediátrica",
    "subtema": "Asma na Infância e Fibrose Cística",
    "temaSlug": "ped-pneumo-ped",
    "subtemaSlug": "ped-pneumo-ped-asma-na-infancia-e-fibrose-cistica",
    "tags": [
      "asma",
      "salbutamol",
      "gina",
      "broncodilatador-de-resgate"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre o uso de salbutamol como resgate na asma, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "A diretriz da Global Initiative for Asthma (GINA) destaca os riscos da dependência de beta-2-agonistas de curta duração (SABA, como salbutamol) isolados: o uso regular ou frequente reduz a responsividade dos receptores beta-2 e mascara a inflamação brônquica subjacente. O uso de 3 ou mais dispositivos (canisters) de SABA por ano associa-se a maior risco de exacerbações e atendimentos de emergência, enquanto o uso de mais de 1 canister por mês relaciona-se a aumento significativo do risco de morte por asma.",
    "perolaClinica": "Dados GINA: ≥ 3 canisters de SABA/ano = maior risco de exacerbações; > 1 canister/mês = maior risco de mortalidade por asma.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Global Initiative for Asthma (GINA) — Global Strategy for Asthma Management and Prevention",
      "Sociedade Brasileira de Pneumologia e Tisiologia (SBPT)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Se o uso for por demanda, isoladamente, está indicado nos pacientes sem indicação de profilaxia fixa.",
        "explanation": "Incorreta: Desde a atualização GINA 2019, o uso isolado de SABA sob demanda não é mais recomendado na Etapa 1 pelo risco de exacerbações graves sem cobertura anti-inflamatória.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "É eficaz no alívio imediato dos sintomas e na prevenção, em curto prazo, dos sintomas induzidos por exercício, sendo a melhor opção para tratamento de exacerbações, sem necessidade de corticoide oral ou inalatório associados.",
        "explanation": "Incorreta: Exacerbações moderadas/graves de asma requerem associação precoce de corticoide sistêmico (e otimização de corticoide inalatório), não devendo ser manejadas apenas com SABA.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "O uso excessivo de salbutamol (> 3 canisters/ano) está associado a um maior risco de exacerbações, e o uso de mais de 1 canister/mês está associado a um maior risco de morte por asma.",
        "explanation": "Correta: Evidências incorporadas pela GINA demonstram associação direta entre consumo excessivo de salbutamol (> 3 canisters/ano) e risco de exacerbações, bem como > 1 canister/mês com mortalidade por asma.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "Em pacientes em uso contínuo de corticoide inalatório associado a broncodilatador de longa duração, o salbutamol deixou de ser, recentemente, uma opção de medicação de resgate.",
        "explanation": "Incorreta: Na Via 2 da GINA (quando o paciente usa CI + LABA diferente de formoterol como manutenção, ex. salmeterol/vilanterol), o SABA continua sendo utilizado como medicação de alívio.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "A combinação de corticoide inalatório com salbutamol, em uma só apresentação, não está disponível no Brasil.",
        "explanation": "Incorreta: A associação de corticoide inalatório com salbutamol (como beclometasona + salbutamol) existe comercialmente no Brasil.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Riscos do uso excessivo de SABA de resgate e mudança de paradigma da diretriz GINA.",
      "raciocinioChave": "Lembrar os pontos de corte quantitativos de alerta da GINA para consumo de SABA (> 3 canisters/ano para exacerbações; > 1 canister/mês para mortalidade) e rejeitar o uso de SABA isolado na Etapa 1.",
      "armadilhaBanca": "Assinalar a letra A (conduta clássica antiga pré-2019 de SABA isolado na asma intermitente) ou achar que SABA deixou de existir como resgate em qualquer esquema de manutenção (D)."
    },
    "mapaDistratores": {
      "A": "Reproduz a recomendação obsoleta pré-GINA 2019 de SABA isolado em pacientes leves.",
      "B": "Ignora a necessidade indispensável de corticoterapia sistêmica/inalatória no manejo das exacerbações.",
      "D": "Generaliza a Via 1 (CI-formoterol) esquecendo que a Via 2 mantém SABA como resgate.",
      "E": "Afirma incorretamente a inexistência de associação combinada de CI + salbutamol no mercado brasileiro."
    }
  },
  {
    "id": "q-enare-2020-2021-045",
    "code": "Q-ENARE2021-0045",
    "numeroOriginal": 45,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Pneumologia Pediátrica",
    "subtema": "Asma na Infância e Fibrose Cística",
    "temaSlug": "ped-pneumo-ped",
    "subtemaSlug": "ped-pneumo-ped-asma-na-infancia-e-fibrose-cistica",
    "tags": [
      "asma",
      "fisiopatologia-da-asma",
      "gina",
      "hiperresponsividade-bronquica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre a definição de asma, é correto afirmar que",
    "gabaritoOficial": "E",
    "comentarioGeral": "Pela definição da GINA, a asma é uma doença inflamatória crônica e heterogênea das vias aéreas, caracterizada por história de sintomas respiratórios (sibilância, dispneia, aperto no peito e tosse) que variam ao longo do tempo e em intensidade, associados à limitação variável ao fluxo aéreo expiratório. Mesmo nos intervalos em que o paciente permanece assintomático por longos períodos, a inflamação crônica e a hiper-responsividade brônquica persistem.",
    "perolaClinica": "Asma = inflamação crônica persistente + limitação variável ao fluxo aéreo + sintomas respiratórios flutuantes no tempo e intensidade (podendo haver longos períodos assintomáticos).",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Global Initiative for Asthma (GINA) — Global Strategy for Asthma Management and Prevention",
      "Sociedade Brasileira de Pediatria (SBP)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "é uma doença de base exclusivamente genética, caracterizada por espessamento brônquico.",
        "explanation": "Incorreta: A asma é uma condição multifatorial que resulta da interação entre predisposição genética e múltiplos fatores ambientais (alérgenos, infecções virais, poluição, tabagismo).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "a inflamação das vias aéreas está presente apenas no momento da exacerbação, quando há produção de muco espesso, como consequência.",
        "explanation": "Incorreta: A inflamação das vias aéreas inferiores é crônica e persiste mesmo fora das crises, razão pela qual o tratamento anti-inflamatório com corticoide inalatório é central.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "é definida pela história de sintomas respiratórios, tais como produção crônica de muco, tosse isolada, dispneia associada à tontura e dor torácica.",
        "explanation": "Incorreta: Os sintomas cardinais da asma são sibilância, falta de ar, aperto torácico e tosse; produção crônica isolada de muco ou tontura não definem o quadro típico.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "a limitação variável do fluxo aéreo está ausente nos quadros de asma intermitente.",
        "explanation": "Incorreta: A limitação variável ao fluxo aéreo expiratório (reversível espontaneamente ou após broncodilatador) é elemento definidor da asma em todos os níveis de gravidade.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "os sintomas variam em tempo e intensidade, podendo o paciente permanecer assintomático por longos períodos.",
        "explanation": "Correta: Uma marca registrada da asma é justamente a variabilidade temporal e de intensidade dos sintomas, permitindo inclusive longos intervalos sem manifestações clínicas.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Definição clínica e fisiopatológica da asma segundo a GINA.",
      "raciocinioChave": "Identificar o conceito central de variabilidade temporal e intensidade dos sintomas respiratórios na asma (E), afastando noções erradas de causa exclusivamente genética, inflamação restrita às crises ou ausência de limitação variável.",
      "armadilhaBanca": "Acreditar que um paciente assintomático por meses não tenha mais inflamação ou que quadros intermitentes não possuam limitação variável ao fluxo aéreo."
    },
    "mapaDistratores": {
      "A": "Desconsidera os determinantes ambientais na etiologia multifatorial da asma.",
      "B": "Reduz a inflamação brônquica crônica apenas aos episódios agudos de exacerbação.",
      "C": "Substitui os sintomas respiratórios típicos da asma por manifestações inespecíficas como tontura e muco crônico.",
      "D": "Nega a característica diagnóstica fundamental da asma (limitação variável ao fluxo aéreo)."
    }
  },
  {
    "id": "q-enare-2020-2021-046",
    "code": "Q-ENARE2021-0046",
    "numeroOriginal": 46,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Neonatologia",
    "subtema": "Reanimação Neonatal",
    "temaSlug": "ped-neo",
    "subtemaSlug": "ped-neo-reanimacao-neonatal",
    "tags": [
      "reanimacao-neonatal",
      "clampeamento-tardio-de-cordao",
      "sala-de-parto",
      "sbp"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em qual das seguintes situações está autorizado o clampeamento tardio do cordão umbilical, no atendimento em sala de parto?",
    "gabaritoOficial": "A",
    "comentarioGeral": "Segundo as diretrizes de Reanimação Neonatal da Sociedade Brasileira de Pediatria (SBP), o clampeamento tardio do cordão umbilical (após 30–60 segundos em prematuros < 34 semanas ou 1–3 minutos no recém-nascido ≥ 34 semanas) está indicado sempre que o RN apresenta boa vitalidade ao nascimento (respiração/choro e tônus muscular adequado em flexão) e não há contraindicações maternas/placentárias. Condições que comprometem a integridade da circulação placentária (como descolamento prematuro de placenta, prolapso ou nó verdadeiro de cordão) ou RN com hipotonia/ausência de respiração regular exigem clampeamento imediato.",
    "perolaClinica": "Clampeamento tardio do cordão exige boa vitalidade neonatal E circulação placentária íntegra (contraindicado em DPP, placenta prévia sangrante, rotura/prolapso/nó verdadeiro de cordão e RN hipotônico ou apneico).",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Diretrizes de Reanimação do Prematuro e do Recém-Nascido ≥ 34 semanas em Sala de Parto"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Prematuro de 34 semanas.",
        "explanation": "Correta: Recém-nascido prematuro de 34 semanas com boa vitalidade e sem intercorrência placentária pode e deve receber clampeamento tardio do cordão umbilical, beneficiando-se de maiores reservas de ferro e menor risco de hemorragia peri-intraventricular.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "Descolamento prematuro de placenta.",
        "explanation": "Incorreta: O descolamento prematuro de placenta compromete a perfusão materno-fetal e causa risco de hipovolemia/asfixia, exigindo clampeamento imediato.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Prolapso de cordão.",
        "explanation": "Incorreta: O prolapso de cordão umbilical interrompe o fluxo placentário e contraindica o clampeamento tardio.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Nó verdadeiro de cordão.",
        "explanation": "Incorreta: Pelas diretrizes da SBP, nó verdadeiro, avulsão ou rotura de cordão comprometem a circulação placentária, contraindicando o clampeamento oportuno/tardio.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Prematuro de 36 semanas, com tônus fraco.",
        "explanation": "Incorreta: Prematuro com tônus fraco não apresenta boa vitalidade ao nascer, devendo ter o cordão clampeado imediatamente para condução à mesa de reanimação.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Critérios e contraindicações ao clampeamento tardio do cordão umbilical na sala de parto.",
      "raciocinioChave": "Verificar o binômio vitalidade neonatal + integridade da circulação placentária: excluir DPP, prolapso, nó verdadeiro e hipotonia/tônus fraco, restando o prematuro de 34 semanas sem contraindicação.",
      "armadilhaBanca": "Achar que prematuridade de 34 semanas por si só contraindica o clampeamento tardio ou desconhecer que nó verdadeiro de cordão está na lista clássica de contraindicações placentárias da SBP."
    },
    "mapaDistratores": {
      "B": "Desconsidera que o descolamento prematuro de placenta compromete a circulação placentária e exige clampeamento imediato.",
      "C": "Ignora a compressão/interrupção vascular do prolapso de cordão.",
      "D": "Não reconhece que o nó verdadeiro de cordão figura entre as alterações placentárias/funiculares que contraindicam o clampeamento tardio na SBP.",
      "E": "Ignora que tônus fraco indica ausência de boa vitalidade, exigindo reanimação imediata."
    }
  },
  {
    "id": "q-enare-2020-2021-047",
    "code": "Q-ENARE2021-0047",
    "numeroOriginal": 47,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Ética Médica, Bioética e Medicina Legal",
    "subtema": "Código de Ética Médica e Sigilo Profissional",
    "temaSlug": "mp-etica",
    "subtemaSlug": "mp-etica-codigo-de-etica-medica-e-sigilo-profissional",
    "tags": [
      "sigilo-medico",
      "codigo-de-etica-medica",
      "adolescente",
      "hebiatria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O atendimento especializado ao adolescente é feito pelo pediatra ou hebiatra. Um tema de grande discussão é o sigilo médico para esses pacientes. Nesse sentido, analise a seguinte afirmação: É vedado ao médico revelar segredo profissional referente ao paciente menor de idade, inclusive a seus pais ou responsáveis legais, desde que o menor tenha capacidade de avaliar seu problema e de conduzir-se por seus próprios meios para solucioná-lo; salvo quando a não revelação possa acarretar danos ao paciente. Todos os jovens têm direito à privacidade. Essa afirmação está",
    "gabaritoOficial": "A",
    "comentarioGeral": "O enunciado reproduz diretamente o artigo 74 do Código de Ética Médica (Resolução CFM nº 2.217/2018), que assegura ao adolescente o direito à privacidade e ao sigilo profissional — inclusive perante os pais ou responsáveis legais — desde que possua capacidade de avaliar seu problema e conduzir-se por seus próprios meios para solucioná-lo. A quebra de sigilo só é eticamente admitida e obrigatória quando a não revelação puder acarretar danos ao próprio paciente ou a terceiros (como risco de suicídio, violência sexual ou abuso).",
    "perolaClinica": "Art. 74 do CEM: o sigilo médico do adolescente vale inclusive frente aos pais, salvo falta de discernimento ou risco de dano ao próprio paciente ou a terceiros.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Conselho Federal de Medicina (CFM) — Código de Ética Médica (Resolução CFM nº 2.217/2018, Art. 74)",
      "Sociedade Brasileira de Pediatria (SBP) — Departamento Científico de Adolescência"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 13,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "correta.",
        "explanation": "Correta: A afirmação transcreve fielmente a norma ética do artigo 74 do Código de Ética Médica e os preceitos da hebiatria sobre privacidade e exceção por risco de dano ao adolescente.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "incorreta, pois, no caso de paciente menor de idade, os pais/responsáveis devem saber de tudo o que é conversado na consulta.",
        "explanation": "Incorreta: Os pais ou responsáveis não têm direito automático a todas as informações da consulta de um adolescente com discernimento preservado e sem risco de dano.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "incorreta, pois os adolescentes não têm capacidade de avaliação de seus problemas.",
        "explanation": "Incorreta: Adolescentes têm desenvolvimento cognitivo progressivo e podem apresentar plena capacidade de avaliar suas questões de saúde e aderir ao cuidado.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "incorreta, pois o segredo só pode ser contado quando puder acarretar danos a terceiros.",
        "explanation": "Incorreta: A exceção ao sigilo aplica-se tanto ao risco de dano ao próprio paciente (ex.: ideação suicida, violência) quanto a terceiros.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "incorreta, pois o risco de dano ao paciente não supera a obrigação médica quanto ao sigilo.",
        "explanation": "Incorreta: A proteção à vida e à integridade do adolescente (risco de dano ao paciente) prevalece sobre o dever de sigilo, impondo a comunicação protetora aos responsáveis ou autoridades.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Sigilo profissional no atendimento ao adolescente segundo o Art. 74 do Código de Ética Médica.",
      "raciocinioChave": "Reconhecer os dois requisitos cumulativos da preservação do sigilo ao menor (capacidade de avaliação/condução + ausência de risco de dano ao paciente) e confirmar a exatidão do enunciado.",
      "armadilhaBanca": "Assinalar a letra D acreditando erroneamente que apenas o risco a terceiros (e não ao próprio paciente) justifica a quebra de sigilo."
    },
    "mapaDistratores": {
      "B": "Desrespeita a autonomia progressiva e o direito à privacidade do adolescente previstos no CEM e no ECA.",
      "C": "Generaliza a incapacidade de discernimento para toda a faixa etária adolescente.",
      "D": "Omite o risco de dano ao próprio paciente como justa causa para quebra do sigilo.",
      "E": "Coloca o sigilo absoluto acima da segurança e proteção do menor em situação de risco."
    }
  },
  {
    "id": "q-enare-2020-2021-048",
    "code": "Q-ENARE2021-0048",
    "numeroOriginal": 48,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Pneumologia Pediátrica",
    "subtema": "Infecções de Vias Aéreas Superiores",
    "temaSlug": "ped-pneumo-ped",
    "subtemaSlug": "ped-pneumo-ped-infeccoes-de-vias-aereas-superiores",
    "tags": [
      "crupe-viral",
      "laringotraqueobronquite",
      "epinefrina-inalatoria",
      "estridor"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Uma das opções terapêuticas para obstrução respiratória por crupe viral é o uso de epinefrina inalatória. Assinale a alternativa correta sobre seu uso.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na laringotraqueobronquite aguda (crupe viral), a epinefrina (adrenalina) inalatória atua via receptores alfa-adrenérgicos promovendo vasoconstrição arteriolar na mucosa subglótica, reduzindo rapidamente o edema (início em 10–30 minutos). Contudo, seu efeito é transitório (dura cerca de 2 horas), podendo ocorrer retorno do estridor e do desconforto respiratório após o término de sua ação; por isso, associa-se sempre corticoide sistêmico (como dexametasona) e mantém-se a criança em observação por no mínimo 2 a 4 horas antes de definir alta.",
    "perolaClinica": "Epinefrina inalatória no crupe moderado/grave age rápido (10–30 min) por ação alfa-adrenérgica, mas dura ~2h — sempre associe dexametasona e observe o paciente após a nebulização pelo risco de retorno dos sintomas.",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Pediatria (SBP) — Laringotraqueobronquite Viral Aguda",
      "UpToDate — Croup: Approach to Management"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 14,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Seu mecanismo de ação é por meio de estímulo aos receptores dopaminérgicos, com consequente dilatação de capilares arteriolares.",
        "explanation": "Incorreta: O mecanismo é a vasoconstrição mediada por receptores alfa-adrenérgicos (e não vasodilatação dopaminérgica), diminuindo o edema subglótico.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Diminui os sintomas de falência respiratória e o estridor após 1 a 2 horas de seu uso.",
        "explanation": "Incorreta: O início de ação da epinefrina nebulizada é rápido, ocorrendo entre 10 e 30 minutos (e não apenas após 1 a 2 horas, que corresponde ao tempo em que seu efeito já começa a declinar).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Como o efeito da medicação é breve, o paciente pode voltar ao estado de desconforto respiratório inicial após o final da ação dessa droga.",
        "explanation": "Correta: Por ter duração breve (~2 horas), o paciente pode apresentar retorno dos sintomas obstrutivos após o término do efeito da epinefrina, exigindo associação de corticoide e observação clínica.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "As indicações incluem crupe leve, moderado ou grave, o mais precocemente possível.",
        "explanation": "Incorreta: A epinefrina inalatória é indicada no crupe moderado a grave (presença de estridor em repouso ou desconforto respiratório significativo); no crupe leve, recomenda-se apenas corticoterapia (dexametasona).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "O uso de nebulização com solução fisiológica tem eficácia comprovada, devendo ser usada em pacientes com quadro leve a moderado, mesmo que haja agitação e choro pela sua utilização.",
        "explanation": "Incorreta: A nebulização simples com solução fisiológica ou névoa úmida não possui eficácia comprovada no crupe, e causar agitação ou choro agrava o fluxo turbulento e a obstrução dinâmica da via aérea.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Farmacodinâmica, indicações e necessidade de observação pós-nebulização com epinefrina no crupe viral.",
      "raciocinioChave": "Diferenciar o início rápido (10–30 min) da duração curta (~2 horas), o que fundamenta a observação obrigatória pelo risco de recorrência do desconforto respiratório, além de restringir o uso aos casos moderados/graves.",
      "armadilhaBanca": "Confundir o tempo de duração/reavaliação (1–2h) com o início de ação na alternativa B, ou indicar epinefrina também para o crupe leve na alternativa D."
    },
    "mapaDistratores": {
      "A": "Atribui mecanismo dopaminérgico e vasodilatador oposto ao efeito alfa-adrenérgico vasoconstritor.",
      "B": "Troca o início rápido (10–30 min) por um início tardio de 1 a 2 horas.",
      "D": "Amplia indevidamente a indicação da epinefrina inalatória para casos de crupe leve.",
      "E": "Defende nebulização salina sem comprovação de eficácia mesmo diante de agitação e choro da criança."
    }
  },
  {
    "id": "q-enare-2020-2021-049",
    "code": "Q-ENARE2021-0049",
    "numeroOriginal": 49,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Emergências Pediátricas e Proteção Infantil",
    "subtema": "Suporte Avançado de Vida em Pediatria - PALS",
    "temaSlug": "ped-emerg-ped",
    "subtemaSlug": "ped-emerg-ped-suporte-avancado-de-vida-em-pediatria-pals",
    "tags": [
      "pcr-pediatrica",
      "pals",
      "bradicardia",
      "assistolia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre as causas de parada cardiorrespiratória (PCR) na faixa etária pediátrica, assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "Diferentemente dos adultos (nos quais a PCR súbita de origem cardíaca e ritmos chocáveis como fibrilação ventricular são mais frequentes), na faixa etária pediátrica a parada cardiorrespiratória resulta habitualmente da progressão de insuficiência respiratória ou choque (hipoxemia e acidose). Consequentemente, os ritmos cardíacos mais comumente observados na PCR pediátrica são os ritmos não chocáveis: bradicardia sintomática evoluindo para assistolia e atividade elétrica sem pulso (AESP).",
    "perolaClinica": "Na PCR pediátrica (PALS), a causa mais comum é hipóxia/choque (evolução progressiva, não súbita) e os ritmos predominantes são bradicardia e assistolia/AESP (não chocáveis).",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "American Heart Association (AHA) — Pediatric Advanced Life Support (PALS) Guidelines",
      "Sociedade Brasileira de Pediatria (SBP)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 14,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Geralmente é um evento subido.",
        "explanation": "Incorreta: Em crianças, a PCR raramente é um evento súbito isolado; geralmente decorre de deterioração clínica progressiva por hipoxemia ou choque.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Os ritmos cardíacos mais frequentes são a bradicardia e a assistolia.",
        "explanation": "Correta: Em razão da etiologia predominantemente hipóxica e circulatória progressiva, a bradicardia grave e a assistolia (além da AESP) são os ritmos mais frequentes na PCR pediátrica.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "As arritmias ventriculares são muito comuns, principalmente em PCR extra-hospitalar.",
        "explanation": "Incorreta: As arritmias ventriculares chocáveis (FV/TV sem pulso) respondem pela minoria das PCRs pediátricas (~5–15%), tanto intra quanto extra-hospitalares.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Costuma ser de origem cardíaca, sendo a fibrilação ventricular o ritmo mais comum.",
        "explanation": "Incorreta: A etiologia primariamente cardíaca com fibrilação ventricular predomina em adultos, não em crianças.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "No ambiente hospitalar, as causas mais comuns são infarto agudo do miocárdio e miocardite.",
        "explanation": "Incorreta: No ambiente hospitalar pediátrico, as causas principais continuam sendo insuficiência respiratória, sepse/choque e cardiopatias congênitas, e não infarto agudo do miocárdio.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Etiologia e ritmos predominantes na parada cardiorrespiratória pediátrica (PALS).",
      "raciocinioChave": "Contrastando a PCR do adulto (cardíaca/súbita/FV) com a pediátrica (respiratória-choque/progressiva/bradicardia-assistolia), selecionar diretamente a alternativa B.",
      "armadilhaBanca": "Transpor automaticamente os dados epidemiológicos da PCR em adultos (evento súbito cardíaco com FV) para a população pediátrica."
    },
    "mapaDistratores": {
      "A": "Descreve o padrão súbito típico de arritmia primária do adulto.",
      "C": "Superestima a frequência de FV/TV sem pulso na PCR pediátrica extra-hospitalar.",
      "D": "Atribui à criança a etiologia isquêmica/arrítmica e o ritmo chocável típicos do adulto.",
      "E": "Cita infarto agudo do miocárdio como causa hospitalar comum em pediatria."
    }
  },
  {
    "id": "q-enare-2020-2021-050",
    "code": "Q-ENARE2021-0050",
    "numeroOriginal": 50,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Gastroenterologia e Nefrologia Pediátrica",
    "subtema": "Diarreia Aguda e Desidratação",
    "temaSlug": "ped-gastro-nefro-ped",
    "subtemaSlug": "ped-gastro-nefro-ped-diarreia-aguda-e-desidratacao",
    "tags": [
      "desidratacao-aguda",
      "diarreia-aguda",
      "gastroenterite",
      "pediatria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Qual é a principal causa de desidratação aguda no nosso meio?",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na prática pediátrica e em saúde pública no Brasil, a doença diarreica aguda (gastroenterite aguda infecciosa, predominantemente de etiologia viral como rotavírus/norovírus ou bacteriana) representa a principal causa de desidratação aguda na infância devido às perdas rápidas de água e eletrólitos pelas fezes, frequentemente agravadas por vômitos concomitantes.",
    "perolaClinica": "A diarreia aguda é a principal causa de desidratação aguda na pediatria, exigindo avaliação imediata do estado de hidratação (Planos A, B e C do Ministério da Saúde).",
    "referencias": [
      "ENARE — Processo Seletivo Unificado 2020-2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Manejo do Paciente com Diarreia (Planos A, B e C)",
      "Sociedade Brasileira de Pediatria (SBP) — Diarreia Aguda Infecciosa"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 14,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Baixa ingesta hídrica.",
        "explanation": "Incorreta: A baixa ingesta hídrica isolada pode agravar quadros febris ou estomatites, mas é menos frequente como causa primária de desidratação aguda grave do que as perdas gastrintestinais por diarreia aguda.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Diabete tipo 1.",
        "explanation": "Incorreta: O diabetes mellitus tipo 1 pode causar desidratação na cetoacidose diabética por diurese osmótica, porém possui incidência muito inferior à da gastroenterite aguda.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Diarreia aguda.",
        "explanation": "Correta: A diarreia aguda é, disparadamente, a etiologia mais prevalente de desidratação aguda em crianças no nosso meio.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Parasitoses.",
        "explanation": "Incorreta: Parasitoses intestinais costumam cursar de forma assintomática ou com manifestações crônicas/subagudas, raramente sendo a principal causa de desidratação aguda.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Síndromes inflamatórias intestinais.",
        "explanation": "Incorreta: As doenças inflamatórias intestinais são crônicas e incomuns em comparação às diarreias infecciosas agudas.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Epidemiologia da desidratação aguda na infância.",
      "raciocinioChave": "Questão direta de epidemiologia pediátrica: identificar a diarreia aguda como principal causa de perdas hidroeletrolíticas agudas na infância.",
      "armadilhaBanca": "Dúvida mínima entre baixa ingesta hídrica associada e o fator etiológico principal (diarreia aguda)."
    },
    "mapaDistratores": {
      "A": "Aponta fator contributivo secundário de menor magnitude epidemiológica que a perda diarreica.",
      "B": "Cita causa endócrina grave (CAD), porém muito menos prevalente.",
      "D": "Atribui desidratação aguda frequente a infecções parasitárias tipicamente crônicas.",
      "E": "Cita entidades crônicas e de baixa prevalência relativa na população pediátrica."
    }
  },
  {
    "id": "q-enare-2020-2021-051",
    "code": "Q-ENARE2021-0051",
    "numeroOriginal": 51,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Emergências Pediátricas e Proteção Infantil",
    "subtema": "Convulsão Febril e Emergências Neurológicas",
    "temaSlug": "ped-emerg-ped",
    "subtemaSlug": "ped-emerg-ped-convulsao-febril-e-emergencias-neurologicas",
    "tags": [
      "crise-convulsiva",
      "crise-nao-epileptica",
      "semiologia-neurologica",
      "adolescente"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um paciente de 14 anos é levado ao hospital por quadro ao qual os pais chamaram de convulsão. Segundo a anamnese, o paciente apresentou movimentos generalizados, versão ocular e perda de consciência, com duração de 1 minuto, seguida por sonolência. Enquanto examina o paciente, o pediatra faz a anamnese mais detalhada. Das seguintes características, qual deve fazer o pediatra pensar em um diagnóstico alternativo?",
    "gabaritoOficial": "E",
    "comentarioGeral": "Na avaliação de um adolescente com episódio paroxístico descrito como convulsão, a diferenciação entre crise epiléptica verdadeira (como tônico-clônica generalizada) e diagnósticos alternativos — especialmente crises não epilépticas psicogênicas (CNEP) ou síncope — baseia-se na semiologia detalhada. Durante uma crise epiléptica generalizada com perda real da consciência, há abolimento das respostas motoras propositadas; portanto, a presença de localização de estímulo doloroso durante o evento indica preservação de percepção/resposta cortical organizada e aponta fortemente para diagnóstico alternativo.",
    "perolaClinica": "Resposta motora direcionada (como localizar estímulo doloroso) durante um suposto episódio generalizado exclui comprometimento epiléptico típico da consciência e sugere crise não epiléptica psicogênica.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "SBP — Tratado de Pediatria (5ª ed.): Crises Epilépticas e Eventos Paroxísticos Não Epilépticos",
      "Nelson Textbook of Pediatrics (21st ed.): Seizures in Childhood and Nonepileptic Paroxysmal Events"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 14,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Perda do controle esfinctérico.",
        "explanation": "Incorreta: A perda do controle esfincteriano pode ocorrer em crises epilépticas tônico-clônicas generalizadas (embora também possa aparecer raramente em síncopes graves), não sendo sinal que afaste convulsão.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Movimentos tônicos.",
        "explanation": "Incorreta: Movimentos tônicos fazem parte da semiologia clássica das crises epilépticas motoras generalizadas.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Cianose central.",
        "explanation": "Incorreta: A cianose central decorre da contração sustentada da musculatura respiratória e apneia transitória na fase tônica de uma crise convulsiva verdadeira.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Confusão mental após cessar o episódio.",
        "explanation": "Incorreta: Confusão mental e sonolência pós-ictais são manifestações características após uma crise tônico-clônica generalizada verdadeira.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Localização de estímulo doloroso durante o episódio.",
        "explanation": "Correta: A localização de estímulo doloroso durante o episódio demonstra resposta cortical intencional incompatível com crise tônico-clônica generalizada com perda real da consciência, devendo levantar suspeita de crise não epiléptica ou simulação.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico diferencial entre crise epiléptica generalizada verdadeira e eventos paroxísticos não epilépticos na adolescência.",
      "raciocinioChave": "Identificar quais achados compõem a semiologia clássica de uma crise tônico-clônica generalizada (fase tônica, cianose, relaxamento esfincteriano, confusão pós-ictal) e isolar o sinal incompatível com inconsciência epiléptica (localização de dor durante o evento).",
      "armadilhaBanca": "Assinalar 'perda do controle esfincteriano' ou 'cianose central' por lembrar que podem faltar em algumas crises ou ocorrer em síncopes, sem perceber que resposta propositada à dor durante a crise invalida a hipótese de perda epiléptica da consciência."
    },
    "mapaDistratores": {
      "A": "Achado compatível com crise epiléptica generalizada verdadeira, embora não patognomônico.",
      "B": "Elemento motor típico da fase tônica de crises convulsivas generalizadas.",
      "C": "Alteração esperada pela apneia/contração muscular tônica na crise epiléptica.",
      "D": "Estado pós-ictal clássico após crise convulsiva generalizada."
    }
  },
  {
    "id": "q-enare-2020-2021-052",
    "code": "Q-ENARE2021-0052",
    "numeroOriginal": 52,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Puericultura, Crescimento e Nutrição",
    "subtema": "Aleitamento Materno e Fórmulas Infantis",
    "temaSlug": "ped-puericultura",
    "subtemaSlug": "ped-puericultura-aleitamento-materno-e-formulas-infantis",
    "tags": [
      "aleitamento-materno",
      "farmacocinetica",
      "lactacao",
      "seguranca-medicamentosa"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre as características farmacológicas das substâncias e seu uso por lactantes, assinale a alternativa correta.",
    "gabaritoOficial": "E",
    "comentarioGeral": "A passagem de fármacos maternos para o leite humano ocorre principalmente por difusão passiva da fração livre (não ligada a proteínas) e depende de propriedades físico-químicas e farmacocinéticas. Fármacos com baixo peso molecular, alta lipossolubilidade, baixa ligação a proteínas plasmáticas e pKa básico concentram-se mais no leite. Contudo, do ponto de vista clínico para o lactente, fármacos com baixa biodisponibilidade oral apresentam excelente perfil de segurança durante a lactação, pois mesmo quando atingem o leite materno são pouco ou nada absorvidos pelo trato gastrointestinal do bebê.",
    "perolaClinica": "Fármacos de baixa biodisponibilidade oral (como aminoglicosídeos, heparina e corticoides inalatórios) são seguros na lactação porque praticamente não são absorvidos pelo intestino do lactente.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Amamentação e Uso de Medicamentos e Outras Substâncias (2ª ed.)",
      "SBP — Departamento Científico de Aleitamento Materno: Uso de Medicamentos Durante a Lactação"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 14,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Fármacos com alto peso molecular atingem mais facilmente o leite materno que aqueles com peso molecular menor.",
        "explanation": "Incorreta: Quanto menor o peso molecular (< 200 Da, em geral), mais facilmente o fármaco atravessa as junções celulares para o leite materno; moléculas de alto peso molecular têm passagem limitada.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Fármacos com alta afinidade a proteínas plasmáticas apresentam maior facilidade para atingir o compartimento lácteo, uma vez que os fármacos passam para o leite materno ligados às proteínas plasmáticas.",
        "explanation": "Incorreta: Apenas a fração livre (não ligada às proteínas plasmáticas maternas) atravessa para o compartimento lácteo; alta ligação proteica reduz a transferência para o leite.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Fármacos lipossolúveis apresentam mais dificuldade para atingir o compartimento lácteo.",
        "explanation": "Incorreta: Fármacos lipossolúveis atravessam com maior facilidade as membranas lipídicas do epitélio alveolar mamário e atingem maiores concentrações no leite.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Fármacos de ação longa mantêm níveis circulantes por maior tempo no sangue materno, mas, por terem efeito mais duradouro e lento, não passam para o leite materno.",
        "explanation": "Incorreta: Fármacos de meia-vida longa mantêm níveis séricos elevados por mais tempo e tendem a se acumular no organismo do lactente, sendo preferíveis drogas de ação curta.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Fármacos com baixa biodisponibilidade são ideais para uso durante a lactação porque, mesmo quando presentes no leite, são pouco ou nada absorvidos pelo lactente.",
        "explanation": "Correta: Fármacos com baixa biodisponibilidade oral oferecem mínima exposição sistêmica ao lactente, pois sofrem pouca ou nenhuma absorção intestinal após a ingestão do leite materno.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Propriedades farmacocinéticas que determinam a transferência de fármacos para o leite materno e a absorção pelo lactente.",
      "raciocinioChave": "Distinguir os fatores que aumentam a passagem para o leite (baixo peso molecular, baixa ligação proteica, lipossolubilidade, meia-vida longa/acúmulo) da proteção conferida pela baixa biodisponibilidade oral no lactente.",
      "armadilhaBanca": "Inverter a regra da ligação às proteínas plasmáticas ou confundir baixa biodisponibilidade oral com baixa eficácia materna."
    },
    "mapaDistratores": {
      "A": "Inverte o efeito do peso molecular: moléculas pequenas passam mais facilmente que macromoléculas.",
      "B": "Inverte o papel da ligação proteica: alta afinidade a proteínas plasmáticas retém o fármaco no sangue materno.",
      "C": "Inverte a relação da lipossolubilidade: substâncias lipofílicas difundem-se mais facilmente para o leite.",
      "D": "Ignora que fármacos de ação longa cruzam para o leite e têm maior risco de acúmulo no lactente."
    }
  },
  {
    "id": "q-enare-2020-2021-053",
    "code": "Q-ENARE2021-0053",
    "numeroOriginal": 53,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Cardiologia, Hematologia e Oncologia Pediátrica",
    "subtema": "Cardiopatias Congênitas",
    "temaSlug": "ped-cardio-hemato-ped",
    "subtemaSlug": "ped-cardio-hemato-ped-cardiopatias-congenitas",
    "tags": [
      "cardiopatia-congenita-cianotica",
      "transposicao-grandes-arterias",
      "recem-nascido",
      "neonatologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Qual é a cardiopatia cianótica mais comum em recém-nascidos?",
    "gabaritoOficial": "A",
    "comentarioGeral": "A transposição das grandes artérias (TGA) é a cardiopatia congênita cianótica mais comum no período neonatal (primeira semana de vida), respondendo por cerca de 5% a 7% de todas as cardiopatias congênitas. Nela, a aorta origina-se do ventrículo direito e a artéria pulmonar do ventrículo esquerdo, formando duas circulações em paralelo cuja sobrevida inicial depende da persistência de comunicações (forame oval/CIA, canal arterial ou CIV). Já a tetralogia de Fallot é a cardiopatia cianótica mais frequente após o período neonatal (na infância em geral), enquanto a comunicação interventricular (CIV) é a cardiopatia congênita acianótica mais comum.",
    "perolaClinica": "Cardiopatia cianótica mais comum no recém-nascido = Transposição das Grandes Artérias (TGA); na infância após o período neonatal = Tetralogia de Fallot; cardiopatia congênita mais comum no geral = CIV (acianótica).",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "SBP — Tratado de Pediatria (5ª ed.): Cardiopatias Congênitas Cianóticas",
      "Nelson Textbook of Pediatrics (21st ed.): Cyanotic Congenital Heart Lesions"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 15,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Transposição de grandes artérias.",
        "explanation": "Correta: A transposição das grandes artérias é classicamente a cardiopatia congênita cianótica de apresentação mais frequente no período neonatal (recém-nascidos).",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "Dupla via de saída do ventrículo direito.",
        "explanation": "Incorreta: A dupla via de saída do ventrículo direito é uma anomalia conotruncal rara e bem menos prevalente que a TGA no recém-nascido.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Drenagem anômala total das veias pulmonares.",
        "explanation": "Incorreta: A drenagem anômala total de veias pulmonares corresponde a cerca de 1% a 3% das cardiopatias congênitas, sendo muito menos comum que a TGA.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Comunicação interventricular.",
        "explanation": "Incorreta: A comunicação interventricular (CIV) é a cardiopatia congênita mais comum em números absolutos, porém é uma cardiopatia ACIANÓTICA (shunt esquerda-direita).",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Defeito do septo atrioventricular total.",
        "explanation": "Incorreta: O defeito do septo atrioventricular total é inicialmente uma cardiopatia acianótica de hiperfluxo pulmonar (classicamentemente associada à trissomia do 21).",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Epidemiologia das cardiopatias congênitas cianóticas no recém-nascido.",
      "raciocinioChave": "Diferenciar recorte etário (recém-nascido → TGA vs. infância geral → Fallot) e classificação hemodinâmica (cianótica vs. acianótica → CIV).",
      "armadilhaBanca": "Assinalar comunicação interventricular (CIV) por ser a cardiopatia congênita mais comum globalmente, ignorando o critério 'cianótica' no enunciado."
    },
    "mapaDistratores": {
      "B": "Cardiopatia conotruncal complexa de baixa incidência comparada à TGA.",
      "C": "Cardiopatia cianótica bem menos frequente (~1–3% dos casos) no período neonatal.",
      "D": "Cardiopatia congênita mais comum no geral, mas acianótica.",
      "E": "Cardiopatia acianótica de hiperfluxo pulmonar associada à síndrome de Down."
    }
  },
  {
    "id": "q-enare-2020-2021-054",
    "code": "Q-ENARE2021-0054",
    "numeroOriginal": 54,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Cardiologia, Hematologia e Oncologia Pediátrica",
    "subtema": "Cardiopatias Congênitas",
    "temaSlug": "ped-cardio-hemato-ped",
    "subtemaSlug": "ped-cardio-hemato-ped-cardiopatias-congenitas",
    "tags": [
      "miocardiopatia-hipertrofica",
      "morte-subita",
      "cardiologia-pediatrica",
      "cdi"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A miocardiopatia hipertrófica é a doença genética cardiovascular mais comum. Assinale a alternativa INCORRETA sobre o tema.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Na miocardiopatia hipertrófica (MCH) — doença genética cardiovascular mais frequente — a estratégia mais eficaz para prevenção primária ou secundária de morte súbita cardíaca em pacientes de alto risco é o implante de cardiodesfibrilador implantável (CDI), e não o uso isolado e contínuo de antiarrítmicos (como amiodarona). Além disso, a ablação septal com álcool apresenta risco elevado de bloqueio atrioventricular total, cicatriz arritmogênica e ausência de dados de segurança a longo prazo na faixa etária pediátrica, sendo contraindicada/desaconselhada em crianças, nas quais a miectomia septal cirúrgica é o procedimento de escolha quando há obstrução refratária.",
    "perolaClinica": "Na miocardiopatia hipertrófica, a prevenção eficaz de morte súbita faz-se com CDI (não com antiarrítmicos), e a ablação septal alcoólica não é recomendada em pacientes pediátricos.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "AHA/ACC Guideline for the Diagnosis and Treatment of Patients With Hypertrophic Cardiomyopathy (2020)",
      "Nelson Textbook of Pediatrics (21st ed.): Hypertrophic Cardiomyopathy"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 15,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "É de grande importância por ser uma das principais causas de morte súbita nos jovens e, como o exercício físico é um dos principais desencadeantes da morte súbita, há contraindicação absoluta para participação em atividades esportivas competitivas.",
        "explanation": "Incorreta: A alternativa reproduz a orientação clássica das diretrizes da época em provas pediátricas de restrição a esportes competitivos na MCH por ser causa líder de morte súbita em jovens atletas.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Muitos indivíduos que carregam o defeito genético só vão expressar clinicamente a doença em idade mais avançada. Durante a aceleração do crescimento corporal na adolescência, ocorre um remodelamento do ventrículo esquerdo com aparecimento da hipertrofia, sendo que, em geral, o pico da expressão morfológica da doença instala-se entre 17 e 21 anos de idade.",
        "explanation": "Incorreta: A penetrância é dependente da idade, com remodelamento e manifestação morfológica da hipertrofia frequentemente emergindo durante o estirão puberal e adolescência (pico entre 17 e 21 anos).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "A ecocardiografia detecta a hipertrofia ventricular esquerda na ausência de doenças sistêmicas ou de outras anomalias cardíacas. O eletrocardiograma é anormal na maioria dos pacientes, com padrão variável, mostrando fraca correlação com a intensidade da hipertrofia vista ao ecocardiograma.",
        "explanation": "Incorreta: O ecocardiograma confirma a hipertrofia ventricular esquerda inexplicada e o ECG é alterado na grande maioria dos casos, sem correlação linear estrita com a espessura parietal ecocardiográfica.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Fortes fatores de risco para morte súbita incluem: história de parada cardíaca ou de taquicardia ventricular sustentada, história familiar de morte súbita, síncope, principalmente quando recorrente ou relacionada com exercício, hipotensão arterial em resposta ao exercício.",
        "explanation": "Incorreta: Parada cardíaca/TV sustentada prévia, história familiar de morte súbita, síncope inexplicada/aos esforços e resposta pressórica hipotensiva ao exercício são marcadores maiores de risco para morte súbita.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Para prevenção de morte súbita, o tratamento que tem se mostrado mais eficaz é o uso contínuo de antiarrítmicos. A ablação com álcool é uma alternativa boa para os pacientes pediátricos que não toleram a medicação.",
        "explanation": "Correta (afirmativa INCORRETA solicitada): Antiarrítmicos contínuos não previnem morte súbita de modo confiável (o CDI é a terapia eficaz), e a ablação septal alcoólica não é recomendada como boa alternativa para pacientes pediátricos.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Estratificação de risco, prevenção de morte súbita e terapia invasiva na miocardiopatia hipertrófica em jovens e crianças.",
      "raciocinioChave": "Reconhecer que o comando pede a alternativa INCORRETA e identificar dois erros graves na opção E: atribuir eficácia principal aos antiarrítmicos na prevenção de morte súbita (papel do CDI) e recomendar ablação alcoólica em crianças.",
      "armadilhaBanca": "Ficar em dúvida sobre a restrição absoluta a esportes competitivos na alternativa A (que evoluiu para decisão compartilhada em diretrizes recentes de adultos, mas permanecia como assertiva verdadeira no referencial clássico do Nelson/SBP em 2020)."
    },
    "mapaDistratores": {
      "A": "Assertiva alinhada ao referencial clássico da prova sobre prevenção de morte súbita em atletas jovens com MCH.",
      "B": "Descreve corretamente o surgimento tardio da hipertrofia durante a adolescência e início da vida adulta.",
      "C": "Descreve corretamente o papel diagnóstico do ecocardiograma e as alterações frequentes no ECG.",
      "D": "Enumera corretamente os principais fatores de risco clínicos para morte súbita na MCH."
    }
  },
  {
    "id": "q-enare-2020-2021-055",
    "code": "Q-ENARE2021-0055",
    "numeroOriginal": 55,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "clinica_medica",
    "grandeArea": "Clínica Médica",
    "tema": "Dermatologia",
    "subtema": "Dermatoses Eczematosas e Psoríase",
    "temaSlug": "cm-dermato",
    "subtemaSlug": "cm-dermato-dermatoses-eczematosas-e-psoriase",
    "tags": [
      "dermatite-atopica",
      "hidratantes",
      "barreira-cutanea",
      "oclusivos"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Na dermatite atópica, a hidratação da pele é o tratamento de primeira linha. Os hidratantes são compostos por combinações variáveis de emolientes, umectantes e substâncias oclusivas e podem ser produzidos em loções, cremes e pomadas. Assinale a alternativa correta sobre os tipos de hidratantes.",
    "gabaritoOficial": "D",
    "comentarioGeral": "A restauração da barreira cutânea com hidratantes é a base do manejo da dermatite atópica, combinando três classes funcionais: (1) substâncias oclusivas (ex.: petrolato/vaselina, óleo mineral, lanolina), que criam uma película hidrofóbica sobre a epiderme reduzindo a perda transepidérmica de água e a penetração de irritantes; (2) umectantes (ex.: glicerina, ureia, propilenoglicol), que atraem água para o estrato córneo; e (3) emolientes (ex.: ceramidas, ácidos graxos), que preenchem os espaços intercelulares entre os corneócitos amaciando a pele. Quanto aos veículos, loções têm maior teor de água e evaporam mais rapidamente, enquanto pomadas são mais oclusivas.",
    "perolaClinica": "Oclusivos formam filme hidrofóbico contra evaporação; umectantes atraem água para a camada córnea; emolientes preenchem os espaços entre corneócitos.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "SBP / ASBAI — Guia Prático de Atualização em Dermatite Atópica",
      "SBD — Consenso Brasileiro sobre Tratamento da Dermatite Atópica"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 15,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "Os emolientes aumentam a hidratação da camada córnea, preservando sua estrutura.",
        "explanation": "Incorreta: A descrição de atrair/aumentar a hidratação da camada córnea refere-se aos umectantes; os emolientes atuam preenchendo as fissuras entre os corneócitos.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "Os umectantes preenchem os espaços entre os corneócitos, mantendo a hidratação.",
        "explanation": "Incorreta: Quem preenche os espaços entre os corneócitos são os emolientes (lipídios/ceramidas), e não os umectantes (substâncias higroscópicas que retêm água).",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "As loções são uma emulsão bifásica de água em óleo ou óleo em água.",
        "explanation": "Incorreta: As emulsões bifásicas de água em óleo (A/O) ou óleo em água (O/A) definem os cremes (e não as loções aquosas ou suspensões líquidas de alta fluidez).",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "As substâncias oclusivas formam um filme hidrofóbico sobre a epiderme, que retarda a evaporação da água e a penetração de agentes irritantes.",
        "explanation": "Correta: As substâncias oclusivas formam um filme hidrofóbico superficial na epiderme que diminui a perda transepidérmica de água e protege contra irritantes externos.",
        "communityPct": 36.8
      },
      {
        "letter": "E",
        "text": "Os cremes têm alto teor de água, o que permite maior tolerância e evaporação.",
        "explanation": "Incorreta: As loções (não os cremes) possuem o maior teor aquoso e maior evaporação, podendo até causar ardor ou ressecamento na pele fissurada se aplicadas isoladamente.",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Mecanismo de ação dos componentes dos hidratantes (emolientes, umectantes, oclusivos) e veículos tópicos na dermatite atópica.",
      "raciocinioChave": "Separar as definições trocadas nas alternativas A/B (emolientes vs. umectantes) e C/E (cremes vs. loções) para confirmar a definição exata das substâncias oclusivas em D.",
      "armadilhaBanca": "Confundir 'emoliente' com o termo genérico para 'hidratante', deixando passar a inversão entre emolientes, umectantes e oclusivos."
    },
    "mapaDistratores": {
      "A": "Atribui aos emolientes a função higroscópica típica dos umectantes.",
      "B": "Atribui aos umectantes o preenchimento intercorneocitário próprio dos emolientes.",
      "C": "Descreve a definição farmacotécnica dos cremes atribuindo-a às loções.",
      "E": "Atribui aos cremes a característica de alto teor aquoso e rápida evaporação típica das loções."
    }
  },
  {
    "id": "q-enare-2020-2021-056",
    "code": "Q-ENARE2021-0056",
    "numeroOriginal": 56,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Neonatologia",
    "subtema": "Sepse Neonatal e Infecções Congênitas no RN",
    "temaSlug": "ped-neo",
    "subtemaSlug": "ped-neo-sepse-neonatal-e-infeccoes-congenitas-no-rn",
    "tags": [
      "hiv-pediatrico",
      "transmissao-vertical",
      "antirretrovirais",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "Em relação às características da infecção pelo vírus da imunodeficiência humana (HIV), em crianças, assinale a alternativa correta.",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2020-2021. Na história natural do HIV pediátrico por transmissão vertical sem terapia antirretroviral (TARV), o curso clínico é significativamente mais rápido que no adulto (com pico precoce de progressão e mortalidade nos primeiros 1–2 anos de vida), tornando incorreta a alternativa A (que constou no gabarito preliminar). Por outro lado, a alternativa B descreve corretamente que adolescentes infectados por transmissão vertical em uso crônico de TARV apresentam maior risco de dislipidemia, lipodistrofia e complicações não infecciosas relacionadas à inflamação crônica, além de falha tipográfica na alternativa D ('TCD+'), motivando a anulação oficial.",
    "perolaClinica": "Sem tratamento, a infecção pelo HIV progride mais rapidamente em crianças (especialmente lactentes) do que em adultos; o uso precoce e contínuo de TARV muda o prognóstico, mas exige vigilância metabólica na adolescência.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo — Questão Anulada)",
      "Ministério da Saúde — PCDT para Manejo da Infecção pelo HIV em Crianças e Adolescentes",
      "SBP — Tratado de Pediatria (5ª ed.): Infecção pelo HIV na Infância"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 16,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "Sem tratamento, o curso clínico da infecção pelo HIV é mais lento na criança em relação ao adulto.",
        "explanation": "Questão anulada pela banca: sem TARV, a progressão clínica do HIV em crianças é mais rápida (e não mais lenta) que em adultos, devido à imaturidade imunológica e à alta carga viral inicial.",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "Os adolescentes que se infectaram por transmissão vertical, pelo uso crônico de regimes antirretrovirais, apresentam mais efeitos adversos como dislipidemia e lipodistrofia, além das complicações não infecciosas decorrentes da inflamação crônica causada pelo HIV.",
        "explanation": "Representa conceito clinicamente verdadeiro: adolescentes com HIV de transmissão vertical sob uso prolongado de TARV desenvolvem com maior frequência alterações metabólicas (dislipidemia, resistência insulínica, lipodistrofia) e comorbidades associadas à ativação imune crônica.",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "A infecção é, em geral, assintomática no período neonatal e o risco de progressão é diretamente correlacionado à idade da criança, ou seja, os mais jovens estão sob menor risco de progressão rápida.",
        "explanation": "Inverte a relação etária: embora o RN seja frequentemente assintomático ao nascer, quanto menor a idade da criança, maior é o risco de progressão rápida para aids e óbito sem tratamento.",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "Em maiores de 5 anos, a progressão da doença e infecções oportunistas podem ocorrer mesmo quando apresentam contagens normais de células TCD+.",
        "explanation": "Além do erro gráfico ('TCD+'), é em lactentes menores de 1 ano (e não em maiores de 5 anos) que infecções oportunistas como pneumocistose podem ocorrer mesmo com contagens absolutas aparentemente normais de linfócitos T CD4+.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "O padrão de progressão lenta ocorre em grande parte das crianças infectadas no período perinatal, com progressão mínima ou nula da doença até o início da vida adulta.",
        "explanation": "A maioria das crianças infectadas no período perinatal sem TARV apresenta progressão rápida ou intermediária nos primeiros anos de vida; apenas uma pequena minoria comporta-se como progressora lenta.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2020-2021-057",
    "code": "Q-ENARE2021-0057",
    "numeroOriginal": 57,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Infectologia Pediátrica e Exantemáticas",
    "subtema": "Parasitoses Intestinais",
    "temaSlug": "ped-infecto-ped",
    "subtemaSlug": "ped-infecto-ped-parasitoses-intestinais",
    "tags": [
      "parasitoses-intestinais",
      "tricuriase",
      "estrongiloidiase",
      "sindrome-de-loeffler"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "As parasitoses intestinais costumam ser oligossintomáticas ou, até mesmo, sintomáticas. Entretanto há sinais clínicos mais específicos que ajudam a direcionar para um ou outro agente etiológico. Referente ao tema, informe se é verdadeiro (V) ou falso (F) o que se afirma a seguir e assinale a alternativa com a sequência correta. ( ) Tricuríase está relacionada com prolapso retal. ( ) Anemia importante por expoliação aumenta a suspeita para estrongiloidíase e tricuríase. ( ) Em pacientes imunossuprimidos, pode haver disseminação séptica da estrongiloidíase. ( ) Teníases, em geral, estão relacionadas com o sintoma de tenesmo. ( ) Síndrome de Loeffler ocorre mais comumente na tricuríase.",
    "gabaritoOficial": "A",
    "comentarioGeral": "Na avaliação das helmintíases intestinais: (I) Verdadeira — a infecção maciça por Trichuris trichiura causa colite crônica, disenteria e tenesmo com risco clássico de prolapso retal em crianças; (II) Falsa — anemia ferropriva importante por espoliação sanguínea direciona a suspeita para ancilostomíase (Ancylostoma duodenale / Necator americanus) e tricuríase maciça, e não para estrongiloidíase; (III) Verdadeira — em imunossuprimidos (especialmente corticoterapia ou coinfecção por HTLV-1), Strongyloides stercoralis pode causar hiperinfecção e disseminação com sepse por bacilos Gram-negativos intestinais; (IV) Verdadeira pelo gabarito oficial — a banca considera que teníases podem cursar com sintomas gastrointestinais incluindo tenesmo; (V) Falsa — T. trichiura não realiza ciclo pulmonar (Ciclo de Loss), ao contrário de Ascaris, Strongyloides e ancilostomídeos, que causam síndrome de Loeffler.",
    "perolaClinica": "Prolapso retal → tricuríase; anemia espoliativa grave → ancilostomíase; sepse/hiperinfecção em imunossuprimido → estrongiloidíase; Síndrome de Loeffler → SANTA (Strongyloides, Ancylostoma, Necator, Toxocara, Ascaris), nunca Trichuris.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "SBP — Tratado de Pediatria (5ª ed.): Parasitoses Intestinais",
      "Ministério da Saúde — Doenças Infecciosas e Parasitárias: Guia de Bolso"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 16,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "V – F – V – V – F.",
        "explanation": "Correta: A sequência V – F – V – V – F corresponde ao gabarito oficial definitivo (tricuríase ligada a prolapso retal; anemia espoliativa aponta ancilostomíase e não estrongiloidíase; disseminação séptica na estrongiloidíase em imunossuprimidos; teníase assinalada como verdadeira pela banca; Loeffler não ocorre na tricuríase por ausência de ciclo pulmonar).",
        "communityPct": 36.8
      },
      {
        "letter": "B",
        "text": "V – V – F – V – V.",
        "explanation": "Incorreta: Classifica como verdadeira a 2ª assertiva (estrongiloidíase não é causa clássica de anemia espoliativa importante), como falsa a 3ª (ignora a síndrome de hiperinfecção séptica por Strongyloides) e como verdadeira a 5ª (tricuríase não faz ciclo de Loss/Loeffler).",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "V – F – V – F – F.",
        "explanation": "Incorreta: Embora coincida nas assertivas I, II, III e V, diverge na 4ª afirmação em relação ao gabarito oficial da banca.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "F – V – V – F – F.",
        "explanation": "Incorreta: Nega a clássica associação entre tricuríase maciça e prolapso retal (1ª assertiva) e atribui erroneamente anemia espoliativa importante à estrongiloidíase (2ª assertiva).",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "F – F – F – F – V.",
        "explanation": "Incorreta: Inverte praticamente todas as afirmativas verdadeiras e atribui erroneamente síndrome de Loeffler à tricuríase (5ª assertiva).",
        "communityPct": 15.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Correlação clínico-parasitológica das principais helmintíases intestinais (prolapso retal, anemia espoliativa, hiperinfecção e ciclo pulmonar).",
      "raciocinioChave": "Confirmar os marcos clássicos incontestáveis: prolapso retal na tricuríase (V), ausência de anemia espoliativa marcante na estrongiloidíase (F), sepse na estrongiloidíase em imunossuprimidos (V) e ausência de síndrome de Loeffler na tricuríase (F).",
      "armadilhaBanca": "Ficar em dúvida na 4ª afirmativa sobre tenesmo na teníase, embora a combinação das outras quatro afirmativas (V-F-V-...-F) já restrinja a escolha entre A e C."
    },
    "mapaDistratores": {
      "B": "Erra simultaneamente anemia na estrongiloidíase, hiperinfecção séptica e síndrome de Loeffler na tricuríase.",
      "C": "Marca como falsa a 4ª assertiva, divergindo da chave V–F–V–V–F adotada pelo gabarito oficial.",
      "D": "Erra o prolapso retal na tricuríase e a anemia na estrongiloidíase.",
      "E": "Atribui síndrome de Loeffler à tricuríase e nega todas as manifestações corretas anteriores."
    }
  },
  {
    "id": "q-enare-2020-2021-058",
    "code": "Q-ENARE2021-0058",
    "numeroOriginal": 58,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Gastroenterologia e Nefrologia Pediátrica",
    "subtema": "DRGE e Constipação na Infância",
    "temaSlug": "ped-gastro-nefro-ped",
    "subtemaSlug": "ped-gastro-nefro-ped-drge-e-constipacao-na-infancia",
    "tags": [
      "constipacao-intestinal",
      "oleo-mineral",
      "lactente",
      "pneumonia-lipoide"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Considerando as medidas terapêuticas da constipação intestinal funcional, assinale a alternativa INCORRETA.",
    "gabaritoOficial": "B",
    "comentarioGeral": "No tratamento da constipação intestinal funcional na infância, a primeira etapa quando há impactação fecal é sempre a desimpactação (com polietilenoglicol — PEG — via oral ou enemas retais por 3 a 5 dias), seguida de manutenção com laxante oral diário e medidas comportamentais (aproveitar o reflexo gastrocólico pós-prandial). Contudo, o óleo mineral (parafina líquida) é CONTRAINDICADO em lactentes (< 1 ano) e em crianças com disfagia ou risco de broncoaspiração, pois sua aspiração provoca pneumonia lipoide grave.",
    "perolaClinica": "Óleo mineral é contraindicado em lactentes (< 1 ano) e neuropatas/disfágicos pelo risco de pneumonia lipoide por aspiração; prefira PEG 3350 ou lactulose.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "ESPGHAN/NASPGHAN — Guidelines for Evaluation and Treatment of Functional Constipation in Infants and Children",
      "SBP — Departamento Científico de Gastroenterologia: Constipação Intestinal Crônica Funcional"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 17,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Educação e orientação sobre a necessidade de atender o desejo de evacuar, evitando atitudes protelatórias, aproveitando o reflexo gastrocólico e tentando evacuar uma vez ao dia, após uma das refeições principais.",
        "explanation": "Incorreta: A orientação comportamental aproveitando o reflexo gastrocólico após as principais refeições e combatendo a retenção é medida correta de primeira linha.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Para a manutenção, quando indicada, deve ser utilizado um laxante por via oral, diariamente, na dose individualizada para obter regularização do hábito intestinal. Para lactentes, uma opção segura é o óleo mineral.",
        "explanation": "Correta (afirmativa INCORRETA solicitada): O óleo mineral NÃO é seguro para lactentes (< 1 ano de idade), sendo contraindicado nessa faixa etária pelo risco de aspiração e pneumonia lipoide.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "Incontinência fecal por retenção, massa fecal palpável e reto preenchido com fezes são manifestações clínicas indicativas de impactação fecal. Nesses casos, o esvaziamento constitui a primeira e imprescindível etapa.",
        "explanation": "Incorreta: Escape fecal por retenção (soiling/encoprese), fecaloma palpável e reto repleto indicam impactação fecal, cujo esvaziamento prévio é etapa obrigatória antes da manutenção.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "A desimpactação pode ser realizada com enemas por via retal ou por via oral, e são necessários, em geral, 3 a 5 dias para se obter plena desimpactação.",
        "explanation": "Incorreta: A desimpactação pode ser feita por via oral (preferencialmente PEG em dose elevada) ou retal (enemas), levando tipicamente de 3 a 5 dias.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Em geral, os enemas são realizados com solução fosfatada a partir dos 2 anos de idade. Em lactentes, podem ser usados minienemas com sorbitol. No ambiente hospitalar, a solução de glicerina constitui uma alternativa para o enema fosfatado.",
        "explanation": "Incorreta: Enemas com solução fosfatada devem ser evitados abaixo de 2 anos (risco de hiperfosfatemia e hipocalcemia graves), utilizando-se minienemas de sorbitol ou solução glicerinada em lactentes.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Segurança farmacológica dos laxantes e protocolo de desimpactação/manutenção na constipação funcional pediátrica.",
      "raciocinioChave": "Identificar o erro clássico na segunda frase da alternativa B ao recomendar óleo mineral para lactentes, apesar de a primeira frase sobre laxante oral de manutenção estar correta.",
      "armadilhaBanca": "Ler apenas o início verdadeiro da alternativa B ('Para a manutenção... laxante por via oral diariamente') e deixar passar a contraindicação do óleo mineral em lactentes no final da frase."
    },
    "mapaDistratores": {
      "A": "Descreve corretamente a terapia comportamental baseada no reflexo gastrocólico.",
      "C": "Descreve corretamente o reconhecimento da impactação fecal e a necessidade de desimpactação inicial.",
      "D": "Descreve corretamente as vias e a duração habitual (3 a 5 dias) da desimpactação.",
      "E": "Descreve corretamente a restrição etária do enema fosfatado (< 2 anos) e as alternativas seguras em lactentes."
    }
  },
  {
    "id": "q-enare-2020-2021-059",
    "code": "Q-ENARE2021-0059",
    "numeroOriginal": 59,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Neonatologia",
    "subtema": "Sepse Neonatal e Infecções Congênitas no RN",
    "temaSlug": "ped-neo",
    "subtemaSlug": "ped-neo-sepse-neonatal-e-infeccoes-congenitas-no-rn",
    "tags": [
      "estreptococo-grupo-b",
      "sepse-neonatal",
      "profilaxia-intraparto",
      "prematuridade"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O pediatra de plantão é chamado para atender a sala de parto. Ele conversa com a mãe e o acompanhante, checa a carteirinha de pré-natal e revisa os equipamentos da sala. Durante a revisão do prontuário, ele percebe que a mãe está recebendo antibiótico profilático. Qual, das seguinte alternativas, é a indicação mais correta para a profilaxia da doença neonatal pelo estreptococo do grupo B?",
    "gabaritoOficial": "D",
    "comentarioGeral": "A antibioticoprofilaxia intraparto para prevenção da doença neonatal precoce pelo estreptococo do grupo B (EGB / Streptococcus agalactiae) é indicada quando há: (1) cultura vaginal/retal positiva para EGB na gestação atual (realizada entre 36–37 semanas) em trabalho de parto ou rotura de membranas; (2) bacteriúria por EGB em qualquer título na gestação atual; (3) filho anterior com doença invasiva neonatal por EGB; ou (4) status de colonização desconhecido/não realizado associado a fator de risco intraparto (parto prematuro < 37 semanas, bolsa rota ≥ 18 horas ou febre intraparto ≥ 38 °C). Cesariana eletiva com bolsa íntegra e ausência de trabalho de parto não requer profilaxia mesmo com cultura positiva.",
    "perolaClinica": "Cultura de EGB não realizada + parto prematuro (< 37 semanas) = indicação absoluta de profilaxia intraparto; cesariana eletiva com bolsa íntegra e cultura negativa recente (< 5 semanas) não indicam.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "ACOG Committee Opinion No. 797 — Prevention of Group B Streptococcal Early-Onset Disease in Newborns",
      "SBP — Prevenção da Doença Neonatal pelo Estreptococo do Grupo B"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 17,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Cultura positiva na gestação atual, paciente em cesariana eletiva.",
        "explanation": "Incorreta: Na cesariana eletiva realizada antes do início do trabalho de parto e com membranas íntegras, não há indicação de profilaxia para EGB mesmo que a cultura da gestação atual seja positiva.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Cultura positiva na gestação anterior e negativa na gestação atual.",
        "explanation": "Incorreta: Colonização em gestação anterior (sem história de sepse neonatal por EGB no recém-nascido prévio) não indica profilaxia quando a cultura na gestação atual é negativa.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Cultura negativa no final da gestação atual, mas parto prematuro de 34 semanas.",
        "explanation": "Incorreta: Se a gestante possui resultado negativo recente (válido por até 5 semanas), não há indicação de profilaxia intraparto para EGB mesmo diante de parto prematuro.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Cultura não realizada, parto prematuro de 36 semanas.",
        "explanation": "Correta: Diante de cultura não realizada (status desconhecido) associada a trabalho de parto prematuro (< 37 semanas, aqui 36 semanas), a profilaxia intraparto com penicilina cristalina ou ampicilina está formalmente indicada.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "Bacteriúria positiva na gestação anterior.",
        "explanation": "Incorreta: Apenas a bacteriúria por EGB na GESTAÇÃO ATUAL indica profilaxia intraparto; bacteriúria em gestação anterior (sem doença invasiva neonatal prévia) não é indicação.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Critérios de indicação da antibioticoprofilaxia intraparto contra Streptococcus agalactiae (EGB).",
      "raciocinioChave": "Aplicar o fluxograma CDC/ACOG/SBP: cultura desconhecida + parto < 37 semanas indica profilaxia, enquanto cesariana eletiva sem bolsa rota/trabalho de parto e cultura negativa recente dispensam.",
      "armadilhaBanca": "Marcar C por associar prematuridade automaticamente à profilaxia mesmo havendo cultura negativa válida, ou marcar A por focar apenas na 'cultura positiva na gestação atual' esquecendo a exceção da cesariana eletiva."
    },
    "mapaDistratores": {
      "A": "Ignora que a cesariana eletiva com bolsa íntegra fora de trabalho de parto é exceção à profilaxia.",
      "B": "Confunde história de colonização prévia com história de doença neonatal invasiva prévia pelo EGB.",
      "C": "Desconsidera que cultura negativa recente afasta a necessidade de profilaxia mesmo no pré-termo.",
      "E": "Transfere erroneamente para a gestação anterior um critério que só vale para a gestação atual."
    }
  },
  {
    "id": "q-enare-2020-2021-060",
    "code": "Q-ENARE2021-0060",
    "numeroOriginal": 60,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "pediatria",
    "grandeArea": "Pediatria",
    "tema": "Cardiologia, Hematologia e Oncologia Pediátrica",
    "subtema": "Neoplasias Pediátricas",
    "temaSlug": "ped-cardio-hemato-ped",
    "subtemaSlug": "ped-cardio-hemato-ped-neoplasias-pediatricas",
    "tags": [
      "linfoma-nao-hodgkin",
      "desidrogenase-latica",
      "estadiamento-oncologico",
      "oncologia-pediatrica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Os exames laboratoriais são fundamentais no diagnóstico e no estadiamento dos linfomas não Hodgkin. Em relação ao tema, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na avaliação laboratorial e no estadiamento dos linfomas não Hodgkin (LNH) — terceiro grupo neoplásico mais comum na infância — a desidrogenase lática (DHL) sérica correlaciona-se diretamente com a carga tumoral, a taxa de proliferação e a intensidade da morte/apoptose celular (sendo marcador de risco para síndrome de lise tumoral e fator prognóstico adverso quando muito elevada). Em contrapartida, o hemograma pode estar normal se não houver infiltração medular expressiva, o VHS é inespecífico, a biópsia/mielograma de medula óssea frequentemente requer avaliação bilateral com citometria de fluxo/citogenética, e a imunofenotipagem é indispensável na maioria dos casos.",
    "perolaClinica": "Nos linfomas não Hodgkin, o DHL sérico reflete diretamente a carga tumoral e o turnover/apoptose celular: quanto mais elevado, maior o risco de lise tumoral e pior o prognóstico.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "SBP — Tratado de Pediatria (5ª ed.): Linfomas na Infância e Adolescência",
      "INCA / St Jude — Estadiamento de Murphy e Marcadores Prognósticos em LNH Pediátrico"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 17,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "O hemograma está sempre alterado.",
        "explanation": "Incorreta: O hemograma não está sempre alterado no LNH; muitos pacientes apresentam hemograma normal ao diagnóstico quando não há comprometimento medular significativo.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "A velocidade de hemossedimentação, muito específica, costuma estar aumentada.",
        "explanation": "Incorreta: A velocidade de hemossedimentação (VHS) é um marcador inflamatório altamente inespecífico e não define diagnóstico nem especificidade no LNH.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "A desidrogenase lática está tão mais elevada quanto a quantidade de células tumorais e a intensidade de apoptose e, quanto mais elevada, pior o prognóstico.",
        "explanation": "Correta: A desidrogenase lática (DHL) eleva-se proporcionalmente à massa tumoral e à lise/apoptose celular, funcionando como importante marcador prognóstico e de risco de síndrome de lise tumoral.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "Mielograma, para avaliar a infiltração medular, deve ser feito em um único ponto e deve ser avaliado somente através do exame microscópico direto.",
        "explanation": "Incorreta: A avaliação da medula óssea no estadiamento dos LNH (especialmente na oncologia pediátrica) frequentemente emprega punções/biópsias bilaterais em cristas ilíacas e exige imunofenotipagem e citogenética além da microscopia.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "A imunofenotipagem não está indicada para a maioria dos pacientes.",
        "explanation": "Incorreta: A imunofenotipagem (por imuno-histoquímica ou citometria de fluxo) é essencial na grande maioria dos pacientes para definir a linhagem B/T e o subtipo histológico do LNH.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Propedêutica laboratorial, imunofenotipagem e valor prognóstico do DHL nos linfomas não Hodgkin.",
      "raciocinioChave": "Descartar afirmações absolutas/restritivas falsas ('sempre alterado', 'VHS muito específica', 'único ponto e somente microscopia', 'imunofenotipagem não indicada') e reconhecer o papel clássico do DHL como marcador de carga tumoral e prognóstico.",
      "armadilhaBanca": "Assinalar B por lembrar que o VHS pode estar elevado em linfomas (especialmente Hodgkin), sem notar a afirmação falsa de que seria 'muito específico'."
    },
    "mapaDistratores": {
      "A": "Generaliza indevidamente a alteração do hemograma, que pode estar normal na ausência de infiltração medular.",
      "B": "Atribui especificidade inexistente à velocidade de hemossedimentação (VHS).",
      "D": "Restringe erroneamente o estudo medular a punção única e microscopia direta isolada.",
      "E": "Nega a necessidade rotineira da imunofenotipagem, que é pilar diagnóstico dos linfomas."
    }
  },
  {
    "id": "q-enare-2020-2021-061",
    "code": "Q-ENARE2021-0061",
    "numeroOriginal": 61,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Sangramentos da Gestação",
    "subtema": "Abortamento e Incompetência Istmocervical",
    "temaSlug": "go-sangramento",
    "subtemaSlug": "go-sangramento-abortamento-e-incompetencia-istmocervical",
    "tags": [
      "ameaca-de-abortamento",
      "hematoma-subcorionico",
      "primeiro-trimestre",
      "conduta-expectante"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente, 20 anos, primigesta, idade gestacional com 8 semanas, vem ao prontoatendimento queixando-se de sangramento vaginal de pequena quantidade com início há 1 dia. O exame físico evidencia sangue em fundo de saco e toque vaginal com colo impérvio. Ultrassom mostra embrião único, vivo e hematoma pós-descolamento de cerca de 20% do saco gestacional. A conduta diante do caso clínico é",
    "gabaritoOficial": "A",
    "comentarioGeral": "Primigesta com 8 semanas apresentando pequeno sangramento vaginal, colo uterino impérvio ao toque e ultrassonografia evidenciando embrião único vivo com hematoma retrocoriônico/pós-descolamento pequeno (~20% do saco gestacional) configura quadro clássico de ameaça de abortamento. Como o embrião está vivo e o colo fechado, o tratamento é conservador com conduta expectante e orientação sobre sinais de alarme (aumento do sangramento, dor intensa, eliminação de restos ou febre). Repouso absoluto, internação hospitalar, curetagem (contraindicada com embrião vivo) e uso rotineiro de progesterona em gestação única sem abortamento recorrente não têm indicação baseada em evidências.",
    "perolaClinica": "Ameaça de abortamento (sangramento leve + colo impérvio + embrião vivo) = conduta expectante ambulatorial; repouso absoluto e progesterona rotineira em primigesta sem perdas recorrentes não alteram o desfecho.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "FEBRASGO — Tratado de Obstetrícia (2018): Sangramento da Primeira Metade da Gestação",
      "Ministério da Saúde — Gestação de Alto Risco: Manual Técnico (Ameaça de Abortamento)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 17,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "conduta expectante.",
        "explanation": "Correta: Diante de ameaça de abortamento com vitalidade embrionária preservada, colo fechado e sangramento discreto, indica-se conduta expectante com seguimento ambulatorial e orientação de sinais de alerta.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "repouso domiciliar absoluto.",
        "explanation": "Incorreta: O repouso absoluto no leito não reduz a taxa de abortamento em relação à atividade habitual leve e ainda aumenta o risco de tromboembolismo venoso na gestante.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "progesterona via vaginal.",
        "explanation": "Incorreta: Segundo diretrizes obstétricas tradicionais (FEBRASGO/ACOG/NICE), a progesterona vaginal não é indicada rotineiramente em primigesta sem histórico de abortamento recorrente ou insuficiência lútea documentada (embora protocolos mais recentes discutam subgrupos com sangramento + perdas prévias).",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "curetagem uterina.",
        "explanation": "Incorreta: A curetagem uterina é formalmente contraindicada porque o embrião está vivo e não há abortamento inevitável ou incompleto.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "internação hospitalar e repouso.",
        "explanation": "Incorreta: Não há instabilidade hemodinâmica, sangramento vultoso ou infecção que justifique internação hospitalar.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Manejo baseado em evidências da ameaça de abortamento com hematoma subcoriônico pequeno.",
      "raciocinioChave": "Reconhecer os critérios diagnósticos de ameaça de abortamento (colo fechado + embrião vivo) e descartar intervenções sem benefício (repouso absoluto, internação, progesterona empírica rotineira) ou iatrogênicas (curetagem).",
      "armadilhaBanca": "Prescrever repouso absoluto (B) ou progesterona vaginal (C) por conduta empírica frequente na prática, contrariando a conduta expectante preconizada pelas diretrizes."
    },
    "mapaDistratores": {
      "B": "Conduta tradicional sem benefício comprovado na prevenção do abortamento e com risco trombótico.",
      "C": "Uso rotineiro de progesterona sem histórico de abortamento de repetição ou insuficiência lútea.",
      "D": "Intervenção invasiva contraindicada diante de embrião vivo e colo impérvio.",
      "E": "Hospitalização desnecessária em paciente estável com sangramento discreto."
    }
  },
  {
    "id": "q-enare-2020-2021-062",
    "code": "Q-ENARE2021-0062",
    "numeroOriginal": 62,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Pré-Natal e Fisiologia Obstétrica",
    "subtema": "Assistência Pré-Natal de Baixo Risco",
    "temaSlug": "go-prenatal",
    "subtemaSlug": "go-prenatal-assistencia-pre-natal-de-baixo-risco",
    "tags": [
      "pre-natal-alto-risco",
      "estratificacao-de-risco",
      "atencao-basica",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "Qual das seguintes alternativas NÃO configura uma condição para encaminhamento ou acompanhamento de pré-natal de alto risco?",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2020-2021. Na estratificação de risco gestacional do Ministério da Saúde (Cadernos de Atenção Básica nº 32 — Atenção ao Pré-Natal de Baixo Risco), fatores como intervalo interpartal menor que 2 anos, idade < 15 anos e ganho ponderal inadequado figuram entre os fatores de risco que podem permitir manutenção do acompanhamento na Atenção Básica com vigilância ampliada quando isolados, enquanto nefropatias configuram indicação inequívoca de pré-natal de alto risco. A sobreposição conceitual entre 'fatores que permitem acompanhamento na UBS' versus 'indicação formal de encaminhamento ao alto risco' (além do hematoma de saco gestacional pequeno/assintomático) motivou a anulação da questão.",
    "perolaClinica": "No manual do MS, fatores isolados como intervalo interpartal < 2 anos ou ganho de peso inadequado exigem vigilância ampliada na APS, ao passo que comorbidades graves (como nefropatia) exigem referência ao pré-natal de alto risco.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo — Questão Anulada)",
      "Ministério da Saúde — Cadernos de Atenção Básica nº 32: Atenção ao Pré-Natal de Baixo Risco",
      "Ministério da Saúde — Manual de Gestação de Alto Risco"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 17,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "Intervalo interpartal menor que 2 anos.",
        "explanation": "Questão anulada pela banca: o intervalo interpartal menor que 2 anos consta no Caderno nº 32 do MS como fator de risco relacionado às características individuais/história reprodutiva que, isoladamente, pode ser acompanhado na Atenção Básica.",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "Nefropatia.",
        "explanation": "A nefropatia materna prévia ou gestacional é critério clássico e inequívoco de encaminhamento ao pré-natal de alto risco.",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "Hematoma de saco gestacional.",
        "explanation": "Um pequeno hematoma retrocoriônico/subcoriônico com embrião vivo tem seguimento expectante e, isoladamente sem sangramento persistente ou repercussão, gerou controvérsia quanto ao critério de alto risco.",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "Ganho de peso excessivo.",
        "explanation": "O ganho ponderal excessivo/inadequado é citado no manual do MS entre os fatores nutricionais que demandam intervenção na APS, não configurando por si só encaminhamento obrigatório em todas as situações.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "Idade menor que 15 anos.",
        "explanation": "A gestação em idade menor que 15 anos integra os fatores relacionados às características individuais que elevam o risco obstétrico e perinatal, justificando atenção diferenciada ou encaminhamento conforme rede local.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2020-2021-063",
    "code": "Q-ENARE2021-0063",
    "numeroOriginal": 63,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Intercorrências Clínicas e Infecciosas na Gestação",
    "subtema": "Infecções Congênitas na Gestação",
    "temaSlug": "go-intercorrencias",
    "subtemaSlug": "go-intercorrencias-infeccoes-congenitas-na-gestacao",
    "tags": [
      "sifilis-na-gestacao",
      "vdrl",
      "penicilina-benzatina",
      "pre-natal"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Gestante com 12 semanas apresenta teste VDRL positivo nos exames de pré-natal. Paciente não refere história clínica de úlcera genital e desconhece sorologia do parceiro. A prescrição do tratamento dessa gestante deve ocorrer",
    "gabaritoOficial": "A",
    "comentarioGeral": "Segundo o Protocolo Clínico e Diretrizes Terapêuticas (PCDT) para Prevenção da Transmissão Vertical de HIV, Sífilis e Hepatites Virais do Ministério da Saúde, diante de uma gestante com apenas um teste reagente para sífilis (seja não treponêmico como VDRL ou treponêmico como teste rápido) e sem histórico documentado de tratamento adequado prévio, o tratamento com benzilpenicilina benzatina deve ser iniciado IMEDIATAMENTE no momento da consulta, sem aguardar o resultado do segundo teste (confirmatório) nem do parceiro sexual, visando evitar o atraso terapêutico e a transmissão vertical.",
    "perolaClinica": "Na gestante, 1 teste reagente para sífilis (VDRL ou teste rápido) = tratar IMEDIATAMENTE na consulta com penicilina benzatina, mesmo antes do exame confirmatório ou testagem do parceiro.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com Infecções Sexualmente Transmissíveis (IST)",
      "FEBRASGO — Sífilis na Gestação"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 18,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "no momento da consulta.",
        "explanation": "Correta: A benzilpenicilina benzatina deve ser prescrita imediatamente no momento da consulta diante de um teste reagente na gestante, antes mesmo do confirmatório ou da avaliação do parceiro.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "se houver elevação da titulação de VDRL.",
        "explanation": "Incorreta: Aguardar nova coleta e eventual elevação de titulação do VDRL retarda o tratamento materno e expõe o feto ao risco de sífilis congênita.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "após resultado de teste treponêmico.",
        "explanation": "Incorreta: Embora o teste treponêmico confirmatório deva ser solicitado para completar a investigação diagnóstica, não se deve esperar seu resultado para iniciar a penicilina na gestante.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "após resultado de teste do parceiro.",
        "explanation": "Incorreta: A testagem e o tratamento simultâneo do parceiro são fundamentais para evitar reinfecção, mas não condicionam o início imediato do tratamento da gestante.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "após resultado do teste no recém-nascido.",
        "explanation": "Incorreta: Aguardar o nascimento do recém-nascido perde a janela de prevenção da transmissão vertical e do tratamento intrauterino eficaz.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Conduta imediata frente a teste reagente único para sífilis na gestação (PCDT/MS).",
      "raciocinioChave": "Aplicar a regra de ouro da vigilância pré-natal: na gestante, não se aguarda teste confirmatório nem parceiro para iniciar penicilina benzatina diante de VDRL positivo sem tratamento prévio comprovado.",
      "armadilhaBanca": "Assinalar C aplicando o fluxograma de adultos não gestantes (que permite aguardar confirmação antes de tratar casos assintomáticos)."
    },
    "mapaDistratores": {
      "B": "Conduta expectante perigosa para seguimento sorológico que atrasa o tratamento fetal.",
      "C": "Aplica regra de adulto não gestante ao pré-natal, atrasando a penicilina até o teste treponêmico.",
      "D": "Subordina o início da terapia materna ao comparecimento/resultado do parceiro.",
      "E": "Deixa ocorrer toda a gestação sem tratar sífilis ativa, levando à sífilis congênita."
    }
  },
  {
    "id": "q-enare-2020-2021-064",
    "code": "Q-ENARE2021-0064",
    "numeroOriginal": 64,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Pré-Natal e Fisiologia Obstétrica",
    "subtema": "Avaliação da Vitalidade Fetal",
    "temaSlug": "go-prenatal",
    "subtemaSlug": "go-prenatal-avaliacao-da-vitalidade-fetal",
    "tags": [
      "perfil-biofisico-fetal",
      "hipoxia-fetal",
      "vitalidade-fetal",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "Dos parâmetros do PBF (Perfil Biofísico Fetal), o primeiro a se alterar nos casos de hipóxia é",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2020-2021. No Perfil Biofísico Fetal (PBF de Manning), os cinco parâmetros avaliados são: reatividade da frequência cardíaca fetal na cardiotocografia (CTG), movimentos respiratórios fetais, movimentos corpóreos fetais, tônus fetal e volume de líquido amniótico. A hipoxemia aguda compromete os centros do SNC na ordem inversa da maturação embriológica: primeiro desaparece a reatividade cardíaca na CTG (e em seguida os movimentos respiratórios), depois os movimentos fetais e, por último, o tônus fetal; já o índice de pulsatilidade da artéria cerebral média pertence à dopplervelocimetria, e não ao PBF. A presença de imprecisão entre CTG/BCF e o gabarito preliminar errado ('A') levou à anulação.",
    "perolaClinica": "Na hipóxia aguda, o Perfil Biofísico Fetal altera-se na ordem inversa da maturação neural: 1º reatividade cardíaca (CTG), 2º movimentos respiratórios, 3º movimentos fetais, 4º tônus; o líquido amniótico reflete hipóxia crônica.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo — Questão Anulada)",
      "FEBRASGO — Tratado de Obstetrícia: Avaliação da Vitalidade Fetal",
      "Williams Obstetrics (25th ed.): Antepartum Fetal Surveillance — Biophysical Profile"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 18,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "a pulsatilidade da artéria cerebral média.",
        "explanation": "Questão anulada pela banca: o índice de pulsatilidade da artéria cerebral média é parâmetro da dopplervelocimetria obstétrica (centralização fetal), e não um dos cinco componentes do Perfil Biofísico Fetal (PBF).",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "os batimentos cardíacos fetais.",
        "explanation": "A frequência cardíaca fetal basal isolada não traduz o primeiro parâmetro do PBF; o parâmetro avaliado é a reatividade cardíaca (acelerações transitórias) obtida na cardiotocografia.",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "a cardiotocografia.",
        "explanation": "A cardiotocografia (reatividade dos batimentos cardíacos fetais) é classicamente o primeiro parâmetro do PBF a se alterar na hipoxemia aguda (junto/imediatamente antes dos movimentos respiratórios, dependendo da referência).",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "os movimentos respiratórios.",
        "explanation": "Os movimentos respiratórios fetais alteram-se precocemente logo após (ou concomitantemente à perda de reatividade na) cardiotocografia, sendo ambos mais sensíveis que movimentos corpóreos e tônus.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "o tônus fetal.",
        "explanation": "O tônus fetal é o último parâmetro agudo a se perder na sequência hipóxica do PBF (correspondendo ao centro cortical/subcortical de maturação mais precoce).",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2020-2021-065",
    "code": "Q-ENARE2021-0065",
    "numeroOriginal": 65,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Intercorrências Clínicas e Infecciosas na Gestação",
    "subtema": "Gestação Gemelar e Restrição de Crescimento Fetal",
    "temaSlug": "go-intercorrencias",
    "subtemaSlug": "go-intercorrencias-gestacao-gemelar-e-restricao-de-crescimento-fetal",
    "tags": [
      "gestacao-gemelar",
      "dicorionica",
      "zigosidade",
      "sinal-do-lambda"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Após ultrassom de primeiro trimestre, uma gestante tem como diagnóstico uma gestação múltipla dicoriônica e diamniótica. Diante dessa situação, é correto afirmar que",
    "gabaritoOficial": "E",
    "comentarioGeral": "Na gestação gemelar, a corionicidade é determinada pela zigosidade e pelo momento da clivagem embrionária. Todas as gestações dizigóticas (cerca de 70% dos gêmeos) são dicoriônicas e diamnióticas (DC/DA). Contudo, gestações monozigóticas também podem ser DC/DA (cerca de 25%–30% dos casos) quando a divisão do embrião ocorre precocemente, nos primeiros 3 dias após a fecundação (antes da diferenciação do córion). Complicações vasculares placentárias como síndrome da transfusão feto-fetal (STFF) e sequência TRAP (gêmeo acárdico) são características das gestações monocoriônicas, e o sinal ultrassonográfico do lambda indica dicorionicidade.",
    "perolaClinica": "Gestação dicoriônica e diamniótica pode ser dizigótica (sempre DC/DA) OU monozigótica (clivagem precoce até o 3º dia); já STFF, gêmeo acárdico e sinal do T pertencem às monocoriônicas.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "FEBRASGO — Gestação Múltipla (Protocolos Febrasgo — Obstetrícia)",
      "Williams Obstetrics (25th ed.): Multifetal Pregnancy"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 18,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "gêmeo arcádico é uma complicação possível.",
        "explanation": "Incorreta: O gêmeo acárdico (sequência TRAP — perfusão arterial reversa) ocorre em gestações MONOCORIÔNICAS devido a anastomoses arterioarteriais placentárias.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "o risco de malformação é sempre o mesmo para os fetos.",
        "explanation": "Incorreta: O risco de malformações não é obrigatoriamente igual entre os dois fetos, sobretudo em gêmeos dizigóticos (geneticamente distintos), e mesmo nos monozigóticos a concordância para malformações é parcial.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "o sinal do lambda é observado somente na gestação monocoriônica.",
        "explanation": "Incorreta: O sinal do lambda (ou 'twin peak') traduz projeção de tecido coriônico entre os âmnios e é típico da gestação DICORIÔNICA; a monocoriônica apresenta o sinal do T.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "pode ter como complicação a síndrome da transfusão feto-fetal.",
        "explanation": "Incorreta: A síndrome da transfusão feto-fetal (STFF) decorre de anastomoses vasculares placentárias profundas desequilibradas, sendo complicação de gestações MONOCORIÔNICAS.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "pode ser monozigótica ou dizigótica.",
        "explanation": "Correta: Gestações dicoriônicas e diamnióticas correspondem a todas as gestações dizigóticas e também às gestações monozigóticas cuja divisão ocorreu precocemente (até o 3º dia pós-fecundação).",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Correlação entre zigosidade, corionicidade, sinais ultrassonográficos e complicações da gestação gemelar.",
      "raciocinioChave": "Descartar os achados típicos de gestações monocoriônicas (gêmeo acárdico, STFF) e a inversão do sinal do lambda, confirmando que dicorionicidade não equivale exclusivamente a dizigoticidade.",
      "armadilhaBanca": "Acreditar que toda gestação dicoriônica é necessariamente dizigótica, esquecendo a clivagem precoce (≤ 3 dias) dos gêmeos monozigóticos."
    },
    "mapaDistratores": {
      "A": "Atribui à gestação dicoriônica uma complicação exclusiva da monocorionicidade (sequência TRAP).",
      "B": "Pressupõe concordância obrigatória de malformações em gêmeos dicoriônicos.",
      "C": "Inverte o sinal do lambda (dicoriônica) com o sinal do T (monocoriônica).",
      "D": "Atribui à gestação dicoriônica a síndrome da transfusão feto-fetal, própria das monocoriônicas."
    }
  },
  {
    "id": "q-enare-2020-2021-066",
    "code": "Q-ENARE2021-0066",
    "numeroOriginal": 66,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Parto, Prematuridade e Puerpério",
    "subtema": "Hemorragia Pós-Parto",
    "temaSlug": "go-parto",
    "subtemaSlug": "go-parto-hemorragia-pos-parto",
    "tags": [
      "hemorragia-pos-parto",
      "atonia-uterina",
      "ocitocina",
      "uterotonico"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Nos casos de hemorragia pós-parto, a medicação de primeira linha no tratamento da atonia uterina é",
    "gabaritoOficial": "D",
    "comentarioGeral": "A atonia uterina é a principal causa de hemorragia pós-parto (HPP, ~70–80% dos casos). Tanto na profilaxia ativa do terceiro período quanto no tratamento medicamentoso inicial da atonia uterina instalada, a ocitocina (por via intravenosa/intramuscular) é o uterotônico de primeira escolha, devido ao rápido início de ação, elevada eficácia e excelente perfil de segurança. Metilergometrina e misoprostol funcionam como opções de segunda linha (ou adjuvantes), o ácido tranexâmico é um antifibrinolítico adjuvante, e a terbutalina é um tocolítico.",
    "perolaClinica": "Ocitocina é o uterotônico de primeira linha na profilaxia e no tratamento da atonia uterina na HPP; ácido tranexâmico entra precocemente como adjuvante antifibrinolítico (< 3 horas).",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "OPAS / Ministério da Saúde — Recomendações Assistenciais para Prevenção, Diagnóstico e Tratamento da Hemorragia Obstétrica (Estratégia Zero Morte Materna por Hemorragia)",
      "FEBRASGO — Hemorragia Pós-Parto"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 18,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "ácido tranexâmico.",
        "explanation": "Incorreta: O ácido tranexâmico é um agente antifibrinolítico adjuvante na HPP (idealmente administrado nas primeiras 3 horas), mas não possui ação uterotônica nem substitui a ocitocina na atonia.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "metilergometrina.",
        "explanation": "Incorreta: A metilergometrina é uterotônico de segunda linha na atonia uterina, contraindicada em pacientes com hipertensão arterial ou pré-eclâmpsia.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "misoprostol.",
        "explanation": "Incorreta: O misoprostol (prostaglandina E1) é opção de segunda/terceira linha quando a ocitocina falha ou não está disponível.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "ocitocina.",
        "explanation": "Correta: A ocitocina é o medicamento uterotônico de primeira linha no manejo inicial da atonia uterina na hemorragia pós-parto.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "terbutalina.",
        "explanation": "Incorreta: A terbutalina é um agonista beta-adrenérgico com efeito tocolítico (relaxamento uterino), agravando a atonia uterina.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Terapêutica farmacológica de primeira linha na hemorragia pós-parto por atonia uterina.",
      "raciocinioChave": "Distinguir uterotônico de 1ª escolha (ocitocina) de uterotônicos de 2ª linha (metilergometrina, misoprostol), adjuvante antifibrinolítico (ácido tranexâmico) e tocolítico (terbutalina).",
      "armadilhaBanca": "Escolher ácido tranexâmico pela ampla divulgação do estudo WOMAN, esquecendo que ele é antifibrinolítico adjuvante e não o uterotônico de 1ª linha da atonia."
    },
    "mapaDistratores": {
      "A": "Antifibrinolítico adjuvante na HPP, sem efeito contrátil sobre o miométrio atônico.",
      "B": "Uterotônico de segunda linha, limitado por contraindicação em hipertensas.",
      "C": "Prostaglandina utilizada como segunda ou terceira linha terapêutica.",
      "E": "Betamimético tocolítico que promove relaxamento uterino (efeito oposto)."
    }
  },
  {
    "id": "q-enare-2020-2021-067",
    "code": "Q-ENARE2021-0067",
    "numeroOriginal": 67,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Intercorrências Clínicas e Infecciosas na Gestação",
    "subtema": "ITU, Tromboembolismo e Intercorrências Clínicas",
    "temaSlug": "go-intercorrencias",
    "subtemaSlug": "go-intercorrencias-itu-tromboembolismo-e-intercorrencias-clinicas",
    "tags": [
      "itu-na-gestacao",
      "cistite",
      "nitrofurantoina",
      "antibioticoterapia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Gestante de 17 semanas, queixa-se de sintomas urinários durante um atendimento do pré-natal. O diagnóstico realizado foi de uma infecção do trato urinário (ITU) não complicada. Sobre as ITU na gestação, é correto afirmar que",
    "gabaritoOficial": "C",
    "comentarioGeral": "Toda infecção do trato urinário (inclusive bacteriúria assintomática) na gestante requer tratamento antibiótico pelo risco elevado de progressão para pielonefrite, sepse materna e trabalho de parto prematuro. Na cistite não complicada, inicia-se terapia empírica por via oral logo após a coleta de urocultura (usando-se fosfomicina, cefuroxima, amoxicilina-clavulanato ou nitrofurantoína). Entretanto, a nitrofurantoína deve ser evitada no final do terceiro trimestre (particularmente próximo ao termo / após 37–38 semanas) pelo risco de anemia hemolítica no feto/recém-nascido com imaturidade enzimática ou deficiência de G6PD.",
    "perolaClinica": "Na gestante, cistite trata-se empiricamente via oral após colher urocultura; nitrofurantoína é segura no 1º/2º trimestres, mas deve ser evitada no final do 3º trimestre pelo risco de hemólise neonatal (G6PD).",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "FEBRASGO — Infecção do Trato Urinário na Gestação",
      "Ministério da Saúde — Gestação de Alto Risco: Manual Técnico (Infecções Urinárias)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 18,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "a conduta expectante com analgesia e hidratação é a primeira linha de tratamento.",
        "explanation": "Incorreta: Conduta expectante é contraindicada na gestante com ITU pelo alto risco de evolução para pielonefrite aguda e complicações obstétricas.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "a ITU sintomática deve ser tratada somente após resultado da urocultura.",
        "explanation": "Incorreta: Na ITU sintomática, colhe-se a urocultura e inicia-se o antibiótico empírico imediatamente, ajustando-o depois conforme o antibiograma se necessário.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "a nitrofurantoína deve ser evitada em ITU de terceiro trimestre por risco de hemólise em fetos com possível deficiência de G6PD.",
        "explanation": "Correta: A nitrofurantoína deve ser evitada no final do terceiro trimestre (próximo ao parto) devido ao risco de anemia hemolítica no recém-nascido por deficiência de G6PD ou imaturidade dos sistemas enzimáticos eritrocitários.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "quinolonas são opções de primeira linha para o tratamento de cistite não complicada.",
        "explanation": "Incorreta: As fluoroquinolonas (ciprofloxacino, levofloxacino) são contraindicadas na gestação pelo risco potencial de toxicidade à cartilagem articular fetal.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "tratando-se de uma gestante, a internação com medicamento endovenoso é mandatória.",
        "explanation": "Incorreta: A cistite não complicada na gestante é tratada ambulatorialmente com antibiótico oral; internação e terapia endovenosa reservam-se à pielonefrite ou sepse.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Escolha antimicrobiana e restrições gestacionais no tratamento da cistite na gravidez.",
      "raciocinioChave": "Aplicar os princípios de segurança fetal dos antimicrobianos: evitar quinolonas em qualquer trimestre, iniciar tratamento empírico imediato em ITU sintomática, tratar cistite ambulatorialmente e evitar nitrofurantoína no final do 3º trimestre.",
      "armadilhaBanca": "Achar que nitrofurantoína é sempre proibida na gestação inteira ou, inversamente, acreditar que deve-se esperar o resultado da urocultura antes de medicar uma gestante sintomática."
    },
    "mapaDistratores": {
      "A": "Conduta expectante expõe a gestante a alto risco de pielonefrite e parto pré-termo.",
      "B": "Atrasar o tratamento da cistite sintomática à espera da urocultura eleva risco de complicações.",
      "D": "Quinolonas são contraindicadas durante toda a gestação.",
      "E": "Confunde o manejo ambulatorial da cistite com o manejo hospitalar da pielonefrite."
    }
  },
  {
    "id": "q-enare-2020-2021-068",
    "code": "Q-ENARE2021-0068",
    "numeroOriginal": 68,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Sangramentos da Gestação",
    "subtema": "Doença Hemolítica Perinatal",
    "temaSlug": "go-sangramento",
    "subtemaSlug": "go-sangramento-doenca-hemolitica-perinatal",
    "tags": [
      "aloimunizacao-rh",
      "imunoglobulina-anti-d",
      "coombs-indireto",
      "doenca-hemolitica-perinatal"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Assinale a alternativa que tem orientação do uso de imunoglobulina anti-D na profilaxia da aloimunização.",
    "gabaritoOficial": "A",
    "comentarioGeral": "A profilaxia da aloimunização RhD com imunoglobulina humana anti-D destina-se exclusivamente a gestantes ou puérperas RhD negativo NÃO sensibilizadas — ou seja, aquelas que apresentam teste de Coombs indireto negativo — expostas a potencial sensibilização por hemácias fetais RhD positivo (rotina às 28 semanas, pós-parto de RN Rh+, abortamento, gestação ectópica, sangramentos ou procedimentos invasivos). Quando o Coombs indireto já é positivo, a sensibilização materna já ocorreu e a imunoglobulina é ineficaz.",
    "perolaClinica": "Imunoglobulina anti-D indica-se apenas para mulher Rh negativo COM Coombs indireto negativo (não sensibilizada); se Coombs indireto positivo, já há aloimunização.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "FEBRASGO — Aloimunização Materno-Fetal (Protocolos Febrasgo — Obstetrícia)",
      "Ministério da Saúde — Atenção ao Pré-Natal de Baixo Risco (Caderno nº 32)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 18,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Mulher Rh negativo, com teste de Coombs indireto negativo.",
        "explanation": "Correta: Mulher Rh negativo com teste de Coombs indireto negativo ainda não foi sensibilizada e tem indicação de imunoprofilaxia anti-D nas situações de risco ou rotina pré-natal/pós-parto.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "Mulher Rh negativo, com teste de Coombs indireto positivo.",
        "explanation": "Incorreta: O teste de Coombs indireto positivo indica que a paciente já produziu anticorpos anti-Rh (já está aloimunizada), não havendo benefício na administração de imunoglobulina anti-D.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Mulher Rh positivo, com teste de Coombs indireto negativo.",
        "explanation": "Incorreta: Mulher Rh positivo possui o antígeno D eritrocitário e não desenvolve aloimunização anti-D.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Mulher Rh positivo, com teste de Coombs indireto positivo.",
        "explanation": "Incorreta: Mulher Rh positivo não é candidata à profilaxia com imunoglobulina anti-D.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Parceiro Rh negativo ou com tipagem indeterminada.",
        "explanation": "Incorreta: Quando o parceiro biológico também é Rh negativo, o feto será obrigatoriamente Rh negativo, dispensando a profilaxia; além disso, a tipagem isolada do parceiro não define indicação sem o status materno Rh negativo e Coombs negativo.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Critério sorológico materno para indicação da imunoglobulina anti-D.",
      "raciocinioChave": "Combinar duas condições maternas indispensáveis para profilaxia: fator Rh negativo + ausência de sensibilização prévia (Coombs indireto negativo).",
      "armadilhaBanca": "Confundir Coombs indireto positivo com 'maior necessidade' de imunoglobulina anti-D."
    },
    "mapaDistratores": {
      "B": "Coombs indireto positivo significa aloimunização já instalada, contraindicação à eficácia da profilaxia.",
      "C": "Paciente Rh positivo não sofre sensibilização ao antígeno D.",
      "D": "Paciente Rh positivo não tem indicação de profilaxia anti-D.",
      "E": "Com parceiro Rh negativo não há incompatibilidade Rh fetal; faltam os critérios maternos."
    }
  },
  {
    "id": "q-enare-2020-2021-069",
    "code": "Q-ENARE2021-0069",
    "numeroOriginal": 69,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Pré-Natal e Fisiologia Obstétrica",
    "subtema": "Diagnóstico de Gravidez e Modificações Fisiológicas",
    "temaSlug": "go-prenatal",
    "subtemaSlug": "go-prenatal-diagnostico-de-gravidez-e-modificacoes-fisiologicas",
    "tags": [
      "diagnostico-de-gravidez",
      "sinais-de-probabilidade",
      "sinais-de-certeza",
      "semiologia-obstetrica"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "NÃO configura sinal de probabilidade de gravidez",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na semiologia obstétrica para o diagnóstico clínico de gestação, os sinais dividem-se em presunção (manifestações sistêmicas maternas como atraso menstrual, náuseas, mastalgia), probabilidade (alterações pélvicas e uterinas como aumento do volume uterino, sinal de Hegar — amolecimento do istmo —, sinal de Nobile-Budin — preenchimento dos fundos de saco laterais — e sinal de Piskacek) e certeza (evidência direta do feto: ausculta dos batimentos cardíacos fetais, percepção objetiva de movimentos fetais pelo examinador e sinal de Puzos/rechaço fetal intrauterino). Assim, a ausculta do BCF é sinal de certeza, e não de probabilidade.",
    "perolaClinica": "Sinais de certeza da gravidez = BCF, movimentação fetal sentida pelo examinador e sinal de Puzos; Hegar, Nobile-Budin, Goodell, Chadwick e aumento uterino são sinais de probabilidade.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "Rezende J, Montenegro CAB — Obstetrícia Fundamental (14ª ed.): Diagnóstico de Gravidez",
      "FEBRASGO — Tratado de Obstetrícia: Diagnóstico da Gravidez"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 18,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "sinal de Nobile-Budin.",
        "explanation": "Incorreta: O sinal de Nobile-Budin (percepção ao toque do preenchimento dos fundos de saco vaginais laterais pelo útero globoso) é um clássico sinal de probabilidade de gravidez.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "sinal de Hegar.",
        "explanation": "Incorreta: O sinal de Hegar (amolecimento do istmo uterino ao toque bimanual) é um clássico sinal de probabilidade de gravidez.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "ausculta do batimento cardíaco fetal.",
        "explanation": "Correta (exceção solicitada no enunciado): A ausculta do batimento cardíaco fetal (BCF) confirma diretamente a presença fetal, configurando sinal de CERTEZA de gravidez.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "aumento do volume uterino.",
        "explanation": "Incorreta: O aumento do volume uterino percebido ao exame físico pélvico/abdominal integra os sinais de probabilidade de gravidez.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "atraso menstrual.",
        "explanation": "Incorreta: Embora na divisão mais estrita da escola brasileira o atraso menstrual figure entre os sinais de presunção (e em algumas classificações junto à probabilidade inicial), é a ausculta do BCF que inequivocamente representa sinal de certeza.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação semiológica dos sinais de presunção, probabilidade e certeza da gravidez.",
      "raciocinioChave": "Perceber o comando negativo ('NÃO configura sinal de probabilidade') e identificar imediatamente a ausculta do BCF como sinal inequívoco de certeza fetal.",
      "armadilhaBanca": "Considerar 'atraso menstrual' como exceção (por ser sinal de presunção em alguns livros), quando há um sinal indubitável de certeza fetal listado na alternativa C."
    },
    "mapaDistratores": {
      "A": "Sinal genital clássico de probabilidade (preenchimento dos fórnices laterais).",
      "B": "Sinal genital clássico de probabilidade (amolecimento ístmico).",
      "D": "Modificação uterina objetiva classificada como sinal de probabilidade.",
      "E": "Manifestação clínica inicial frequentemente citada junto às alterações precoces (sinal de presunção)."
    }
  },
  {
    "id": "q-enare-2020-2021-070",
    "code": "Q-ENARE2021-0070",
    "numeroOriginal": 70,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Pré-Natal e Fisiologia Obstétrica",
    "subtema": "Assistência Pré-Natal de Baixo Risco",
    "temaSlug": "go-prenatal",
    "subtemaSlug": "go-prenatal-assistencia-pre-natal-de-baixo-risco",
    "tags": [
      "regra-de-naegele",
      "data-provavel-do-parto",
      "calculo-obstetrico",
      "pre-natal"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "G4 PN3 vem para consulta de pré-natal na Unidade Básica de Saúde e relata data da última menstruação (DUM) em 15/11/2020. Apresenta ciclos menstruais regulares. Segundo a regra de Naegele, a data provável do parto (DPP) será em",
    "gabaritoOficial": "D",
    "comentarioGeral": "Pela regra de Naegele, para estimar a data provável do parto (DPP) a partir do primeiro dia da última menstruação (DUM = 15/11/2020) em mulheres com ciclos regulares, soma-se 7 dias ao dia (15 + 7 = 22) e subtrai-se 3 meses ao mês (novembro, mês 11 − 3 = mês 8, agosto), acrescentando-se 1 ao ano quando a DUM ocorre entre abril e dezembro (2020 + 1 = 2021). Portanto, a DPP é 22/08/2021.",
    "perolaClinica": "Regra de Naegele (para meses de abril a dezembro): Dia + 7, Mês − 3, Ano + 1 (DUM 15/11/2020 → DPP 22/08/2021).",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Cadernos de Atenção Básica nº 32: Atenção ao Pré-Natal de Baixo Risco",
      "Rezende J, Montenegro CAB — Obstetrícia Fundamental"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 19,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "22/12/2021.",
        "explanation": "Incorreta: Soma 1 ao mês (11 + 1 = 12) em vez de subtrair 3 meses, resultando em dezembro em vez de agosto.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "12/12/2021.",
        "explanation": "Incorreta: Subtrai dias e altera incorretamente o mês da DUM para dezembro.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "12/08/2021.",
        "explanation": "Incorreta: Embora chegue corretamente ao mês de agosto (08/2021), erra a soma dos dias (15 + 7 = 22, e não 12).",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "22/08/2021.",
        "explanation": "Correta: Aplicando a regra de Naegele à DUM 15/11/2020 (15 + 7 = 22; 11 − 3 = 08; 2020 + 1 = 2021), obtém-se 22/08/2021.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "22/07/2021.",
        "explanation": "Incorreta: Subtrai 4 meses em vez de 3 meses (11 − 4 = 07, julho).",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Cálculo da Data Provável do Parto (DPP) pela regra de Naegele.",
      "raciocinioChave": "Executar a operação aritmética padrão da regra de Naegele para DUM em novembro (somar 7 ao dia, subtrair 3 do mês e somar 1 ao ano).",
      "armadilhaBanca": "Errar o sinal da operação no mês (subtrair 4 meses chegando a julho, ou somar 1 chegando a dezembro)."
    },
    "mapaDistratores": {
      "A": "Erro no cálculo do mês (indica dezembro em vez de agosto).",
      "B": "Erro simultâneo na contagem dos dias e do mês.",
      "C": "Erro aritmético no dia (12 em vez de 22).",
      "E": "Subtraí 4 meses em vez de 3 meses, deslocando a DPP para julho."
    }
  },
  {
    "id": "q-enare-2020-2021-071",
    "code": "Q-ENARE2021-0071",
    "numeroOriginal": 71,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Endócrina e Reprodutiva",
    "subtema": "Fisiologia do Ciclo Menstrual e Amenorreias",
    "temaSlug": "go-gineco-endocrino",
    "subtemaSlug": "go-gineco-endocrino-fisiologia-do-ciclo-menstrual-e-amenorreias",
    "tags": [
      "ciclo-menstrual",
      "progesterona",
      "endometrio-secretor",
      "fisiologia-reprodutiva"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Durante o ciclo menstrual, ocorrem modificações hormonais que permitem a fecundação e a gestação. Dentre essas alterações, assinale a alternativa que condiz com a fisiologia do ciclo.",
    "gabaritoOficial": "A",
    "comentarioGeral": "Durante a fase folicular, o estradiol promove proliferação glandular e estromal do endométrio. Após o pico sustentado de estradiol (que desencadeia o pico de LH e a ovulação ~10–12h após o pico ou 24–36h após o início da elevação do LH), forma-se o corpo lúteo, passando a predominar a progesterona na fase lútea. A progesterona exerce efeito antiproliferativo sobre o endométrio (reduz receptores estrogênicos e induz diferenciação secretora/decidual), limitando o crescimento endometrial induzido pelo estrogênio. Caso ocorra fecundação, o hCG mantém o corpo lúteo principalmente para sustentar a produção de progesterona.",
    "perolaClinica": "No endométrio, o estrogênio é proliferativo e a progesterona é antiproliferativa/secretora (protegendo contra hiperplasia); após a ovulação, predomina a progesterona.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "FEBRASGO — Tratado de Ginecologia: Fisiologia do Ciclo Menstrual",
      "Speroff's Clinical Gynecologic Endocrinology and Infertility (9th ed.)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 19,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A progesterona tem efeito antiproliferativo no endométrio.",
        "explanation": "Correta: A progesterona atua antagonizando o estímulo mitótico estrogênico no endométrio, exercendo efeito antiproliferativo e induzindo a transformação secretora.",
        "communityPct": 58.4
      },
      {
        "letter": "B",
        "text": "A ovulação ocorre após 24 horas do pico de FSH.",
        "explanation": "Incorreta: A ovulação ocorre cerca de 24 a 36 horas após o início da ascensão do LH (e ~10 a 12 horas após o pico máximo de LH), e não após pico isolado de FSH.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Na fase ovulatória, há predominância da progesterona sobre o estrogênio.",
        "explanation": "Incorreta: No período periovulatório (final da fase folicular), há pico e predominância absoluta do estrogênio (estradiol), responsável pelo feedback positivo para o pico de LH.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Após a ovulação, o estrogênio predomina sobre a progesterona.",
        "explanation": "Incorreta: Após a ovulação (fase lútea), quem predomina é a PROGESTERONA secretada pelo corpo lúteo, e não o estrogênio.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Após a fecundação, o corpo lúteo será nutrido pelo HCG para manter a produção de estrogênio, impedindo a menstruação.",
        "explanation": "Incorreta: Após a fecundação, o hCG trofoblástico resgata o corpo lúteo para manter sobretudo a produção contínua de PROGESTERONA (essencial para sustentar a decídua e impedir a descamação menstrual).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Regulação hormonal do eixo hipotálamo-hipófise-ovário-endométrio no ciclo menstrual normal.",
      "raciocinioChave": "Contrastando os papéis opostos de estrogênio (proliferativo, pico pré-ovulatório, gatilho de LH) e progesterona (antiproliferativa/secretora, predominante na fase lútea e mantida pelo hCG), confirmar A.",
      "armadilhaBanca": "Marcar E por lembrar que o hCG nutre o corpo lúteo na gestação inicial, sem notar que o enunciado cita apenas 'manter a produção de estrogênio' omitindo a progesterona, hormônio principal que impede a menstruação."
    },
    "mapaDistratores": {
      "B": "Troca o hormônio gatilho da ovulação (LH) pelo FSH.",
      "C": "Inverte o predomínio hormonal na fase ovulatória (predomina estradiol, não progesterona).",
      "D": "Inverte o predomínio hormonal da fase lútea (predomina progesterona, não estrogênio).",
      "E": "Atribui ao estrogênio (e não à progesterona) o papel principal do corpo lúteo gravídico mantido pelo hCG."
    }
  },
  {
    "id": "q-enare-2020-2021-072",
    "code": "Q-ENARE2021-0072",
    "numeroOriginal": 72,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Endócrina e Reprodutiva",
    "subtema": "Planejamento Familiar e Anticoncepção",
    "temaSlug": "go-gineco-endocrino",
    "subtemaSlug": "go-gineco-endocrino-planejamento-familiar-e-anticoncepcao",
    "tags": [
      "anticoncepcao",
      "criterios-de-elegibilidade-oms",
      "hipertensao-pulmonar",
      "categoria-4"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Segundo os critérios de elegibilidade para uso de métodos contraceptivos, considera-se categoria 4 para o uso de anticoncepcional combinado",
    "gabaritoOficial": "B",
    "comentarioGeral": "Pelos Critérios Médicos de Elegibilidade da OMS (WHO MEC) para uso de anticoncepcionais hormonais combinados (AHC), condições com risco trombótico ou cardiovascular inaceitável são classificadas como Categoria 4 (contraindicação absoluta). Embora a hipertensão pulmonar não figure isoladamente em uma linha própria simplificada de alguns resumos, na clínica obstétrica/ginecológica e nas provas baseadas na OMS/FEBRASGO ela configura cardiopatia grave com alto risco tromboembólico e hemodinâmico (Categoria 4 para estrogênios). Por outro lado, cefaleia não enxaquecosa (Cat 1/2), antecedente familiar de câncer de mama (Cat 1), tabagismo em menores de 35 anos (Cat 2) e varizes simples (Cat 1) não contraindicam AHC.",
    "perolaClinica": "Nos critérios da OMS para anticoncepcional combinado: enxaqueca COM aura, tabagismo ≥ 35 anos (≥ 15 cig/dia), câncer de mama atual e hipertensão pulmonar/TEV são Categoria 4; história familiar de câncer de mama e varizes são Categoria 1.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "WHO — Medical Eligibility Criteria for Contraceptive Use (5th ed., 2015)",
      "FEBRASGO — Manual de Anticoncepção"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 19,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "cefaleia não enxaquecosa.",
        "explanation": "Incorreta: A cefaleia não enxaquecosa é Categoria 1 para início (e 2 para continuação) de AHC; a contraindicação absoluta (Categoria 4) aplica-se à enxaqueca COM aura em qualquer idade.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "hipertensão pulmonar.",
        "explanation": "Correta: A hipertensão pulmonar (cardiopatia pulmonar/vascular grave com alto risco tromboembólico e de descompensação) é considerada condição de risco inaceitável (Categoria 4) para uso de estrogênios combinados.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "história de mãe com câncer de mama.",
        "explanation": "Incorreta: A história familiar (mãe ou parente de 1º grau) de câncer de mama é Categoria 1 na OMS; apenas o câncer de mama pessoal atual é Categoria 4.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "tabagismo com menos de 35 anos.",
        "explanation": "Incorreta: O tabagismo em mulheres com menos de 35 anos é Categoria 2 (benefícios superam os riscos); torna-se Categoria 4 apenas a partir dos 35 anos em tabagistas pesadas (≥ 15 cigarros/dia).",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "veias varicosas (varizes).",
        "explanation": "Incorreta: Veias varicosas simples são Categoria 1 para anticoncepcionais combinados (diferente de trombose venosa profunda ou tromboflebite superficial aguda).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Critérios Médicos de Elegibilidade da OMS para anticoncepcionais hormonais combinados (Categoria 4).",
      "raciocinioChave": "Aplicar os pontos de corte exatos da OMS: cefaleia sem aura (Cat 1/2), história familiar de Ca de mama (Cat 1), tabagismo < 35 anos (Cat 2) e varizes (Cat 1) deixam apenas hipertensão pulmonar como condição de alto risco cardiovascular/trombótico (Cat 4).",
      "armadilhaBanca": "Assinalar 'história de mãe com câncer de mama' ou 'tabagismo < 35 anos' confundindo história familiar com pessoal ou o corte etário de 35 anos."
    },
    "mapaDistratores": {
      "A": "Cefaleia não enxaquecosa é Categoria 1/2; apenas enxaqueca com aura é Categoria 4.",
      "C": "História familiar de câncer de mama é Categoria 1 (só câncer pessoal é Categoria 3/4).",
      "D": "Tabagismo abaixo dos 35 anos é Categoria 2 (só ≥ 35 anos e ≥ 15 cig/dia é Categoria 4).",
      "E": "Varizes dos membros inferiores sem trombose são Categoria 1."
    }
  },
  {
    "id": "q-enare-2020-2021-073",
    "code": "Q-ENARE2021-0073",
    "numeroOriginal": 73,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Geral e Uroginecologia",
    "subtema": "Endometriose e Adenomiose",
    "temaSlug": "go-gineco-geral",
    "subtemaSlug": "go-gineco-geral-endometriose-e-adenomiose",
    "tags": [
      "endometriose",
      "amenorreia-terapeutica",
      "tratamento-hormonal",
      "ca-125"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A endometriose frequentemente compromete a qualidade de vida da paciente. São comuns os atrasos no diagnóstico devido a diversas possibilidades de patologias com o mesmo sintoma. Em relação a essa patologia, assinale a alternativa correta.",
    "gabaritoOficial": "D",
    "comentarioGeral": "A endometriose é doença estrogênio-dependente cujo tratamento clínico de primeira linha visa suprimir a função ovariana e induzir amenorreia (com progestagênios isolados, contraceptivos hormonais combinados em regime contínuo, SIU de levonorgestrel ou análogos de GnRH), reduzindo o sangramento retrógrado, a inflamação pélvica e a dor. O padrão-ouro diagnóstico clássico permanece sendo a visualização direta com confirmação histológica na videolaparoscopia (embora USG com preparo intestinal e RNM tenham excelente acurácia pré-operatória), não há correlação linear entre extensão anatômica dos focos e intensidade da dor, o CA-125 não mede gravidade e endometriomas não constituem indicação cirúrgica absoluta.",
    "perolaClinica": "Na endometriose: (1) extensão dos focos não se correlaciona com a dor; (2) CA-125 não serve para estadiamento ou rastreamento; (3) tratamento clínico busca suprimir o ciclo induzindo amenorreia.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "FEBRASGO — Endometriose (Protocolos Febrasgo — Ginecologia)",
      "ESHRE Guideline: Endometriosis"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 19,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A ressonância magnética de pelve é considerada padrão-ouro de diagnóstico.",
        "explanation": "Incorreta: Embora a ressonância magnética e a ultrassonografia transvaginal com preparo intestinal sejam excelentes métodos não invasivos de mapeamento, o padrão-ouro diagnóstico clássico é a videolaparoscopia com biópsia.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Há correlação entre a quantidade de focos e a dor da paciente.",
        "explanation": "Incorreta: Não há correlação direta entre o número/estágio dos implantes endometrióticos e a intensidade da dor pélvica referida pela paciente.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "O marcador CA-125 elevado indica a gravidade do caso.",
        "explanation": "Incorreta: O marcador CA-125 tem baixa sensibilidade e especificidade para endometriose e seus níveis séricos não servem para graduar a gravidade clínica do caso.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "O tratamento pode ser realizado promovendo a amenorreia da paciente.",
        "explanation": "Correta: O tratamento clínico da endometriose fundamenta-se no bloqueio hormonal e na indução de amenorreia para suprimir o estímulo estrogênico sobre os implantes e controlar a dor.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "É indicação absoluta para cirurgia a presença de endometrioma.",
        "explanation": "Incorreta: A presença de endometrioma não é indicação absoluta de cirurgia; lesões pequenas, assintomáticas ou em pacientes com baixa reserva ovariana podem ser manejadas clinicamente.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico, correlação anatomoclínica e princípios do tratamento clínico da endometriose.",
      "raciocinioChave": "Desmistificar dogmas frequentes (RNM como padrão-ouro, correlação entre número de focos e dor, CA-125 como marcador de gravidade, cirurgia obrigatória para endometrioma) para identificar a estratégia terapêutica hormonal correta (indução de amenorreia).",
      "armadilhaBanca": "Assinalar A diante da crescente importância da RNM pélvica no diagnóstico não invasivo atual, esquecendo que o padrão-ouro histológico/clássico em prova permanece a laparoscopia."
    },
    "mapaDistratores": {
      "A": "Confunde método de alta acurácia para mapeamento não invasivo (RNM) com o padrão-ouro clássico (videolaparoscopia).",
      "B": "Afirma uma correlação direta inexistente entre carga de implantes e intensidade álgica.",
      "C": "Superestima o valor do CA-125, que é inespecífico e não define gravidade.",
      "E": "Impõe cirurgia obrigatória para todo endometrioma, ignorando o manejo clínico e a preservação da reserva ovariana."
    }
  },
  {
    "id": "q-enare-2020-2021-074",
    "code": "Q-ENARE2021-0074",
    "numeroOriginal": 74,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Geral e Uroginecologia",
    "subtema": "Miomatose Uterina e Pólipos",
    "temaSlug": "go-gineco-geral",
    "subtemaSlug": "go-gineco-geral-miomatose-uterina-e-polipos",
    "tags": [
      "miomatose-uterina",
      "mioma-subseroso",
      "conduta-expectante",
      "ginecologia-geral"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 33 anos, nuligesta, relata, durante a consulta de rotina ginecológica, ciclos menstruais regulares, fluxo dentro do padrão normal, sem queixas álgicas. Apresenta um ultrassom endovaginal com mioma uterino subseroso de 1 cm. A proposta terapêutica nesse caso clínico é",
    "gabaritoOficial": "E",
    "comentarioGeral": "Leiomiomas uterinos são tumores benignos extremamente prevalentes em mulheres na menacme. Quando pequenos (como um mioma subseroso de 1 cm), assintomáticos (ciclos regulares, fluxo normal e ausência de dor pélvica ou sintomas compressivos) e sem suspeita de malignidade ou distorção da cavidade uterina relacionada a infertilidade, a conduta padrão é exclusivamente expectante, com acompanhamento clínico rotineiro. Não há indicação de terapia hormonal supressora, miomectomia nem histerectomia.",
    "perolaClinica": "Mioma uterino assintomático (especialmente subseroso pequeno) não se opera e não se trata com hormônio: a conduta é expectante.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "FEBRASGO — Leiomioma Uterino (Protocolos Febrasgo — Ginecologia)",
      "Berek & Novak's Gynecology (16th ed.): Uterine Leiomyomas"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 19,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "tratamento com progesterona isolada.",
        "explanation": "Incorreta: Progestagênios isolados são empregados no controle do sangramento uterino anormal em miomas sintomáticos, sem indicação em paciente assintomática.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "tratamento com anticoncepcional hormonal combinado oral.",
        "explanation": "Incorreta: Anticoncepcionais combinados não são necessários para tratar um mioma subseroso pequeno e assintomático com ciclos normais.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "indicação de miomectomia para estudo histopatológico.",
        "explanation": "Incorreta: A miomectomia cirúrgica em mioma subseroso de 1 cm assintomático expõe a nuligesta a riscos cirúrgicos e cicatriz uterina sem qualquer benefício.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "indicação de histerectomia devido ao risco de degeneração maligna.",
        "explanation": "Incorreta: O risco de degeneração sarcomatosa em leiomioma típico assintomático é raríssimo (< 0,3%), não justificando histerectomia nem mesmo em mulheres com prole constituída, muito menos em nuligesta de 33 anos.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "conduta expectante.",
        "explanation": "Correta: Em paciente assintomática com mioma subseroso pequeno (1 cm) e ciclos menstruais normais, preconiza-se conduta expectante.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Conduta no mioma uterino pequeno e assintomático.",
      "raciocinioChave": "Aplicar a regra de que o tratamento dos miomas (clínico ou cirúrgico) é guiado pelos sintomas (sangramento, dor, compressão) ou impacto reprodutivo; na ausência destes, a conduta é expectante.",
      "armadilhaBanca": "Indicar tratamento hormonal ou biópsia/miomectomia apenas pelo achado incidental ultrassonográfico em uma nuligesta."
    },
    "mapaDistratores": {
      "A": "Medicalização desnecessária de achado ultrassonográfico assintomático.",
      "B": "Indicação hormonal sem queixa de sangramento ou necessidade contraceptiva descrita.",
      "C": "Cirurgia desnecessária com risco de aderências pélvicas em nuligesta assintomática.",
      "D": "Conduta radical desproporcional baseada em risco infundado de malignização."
    }
  },
  {
    "id": "q-enare-2020-2021-075",
    "code": "Q-ENARE2021-0075",
    "numeroOriginal": 75,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Oncologia Ginecológica e Mastologia",
    "subtema": "Doenças Benignas da Mama",
    "temaSlug": "go-onco-go",
    "subtemaSlug": "go-onco-go-doencas-benignas-da-mama",
    "tags": [
      "mastalgia",
      "doenca-benigna-da-mama",
      "vitamina-e",
      "mastologia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A mastalgia é uma queixa muito comum nos consultórios médicos devido ao medo de câncer. O ginecologista deve saber lidar com as patologias benignas da mama devido a sua frequência e impacto na vida da mulher. Considerando esses casos, assinale a alternativa INCORRETA.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Na abordagem da mastalgia benigna, a orientação verbal tranquilizadora (afastando câncer de mama após exame clínico/imagem pertinente) e medidas não farmacológicas (uso de sutiã esportivo de boa sustentação, exercício físico) resolvem a maioria dos casos. Deve-se pesquisar dor extramamária (mialgia peitoral, costocondrite, bursite, DRGE) e causas medicamentosas (clomifeno, ISRS como sertralina, espironolactona, etc.). Casos graves e refratários podem receber modulação hormonal (tamoxifeno ou danazol). Contudo, ensaios clínicos controlados demonstram que a vitamina E (assim como óleo de prímula e restrição isolada de metilxantinas) NÃO possui eficácia comprovada superior ao placebo.",
    "perolaClinica": "Na mastalgia, orientação tranquilizadora e sutiã de sustentação são 1ª linha; tamoxifeno reserva-se a casos refratários; vitamina E e óleo de prímula NÃO têm eficácia comprovada superior ao placebo.",
    "referencias": [
      "ENARE 2020-2021 — Processo Seletivo Nacional (Gabarito Oficial Definitivo)",
      "FEBRASGO — Mastalgia (Protocolos Febrasgo — Ginecologia / Mastologia)",
      "SBM (Sociedade Brasileira de Mastologia) — Conduta na Mastalgia"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 20,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Bursite, dor muscular e refluxo podem ser causas de dor extramamária.",
        "explanation": "Incorreta: Bursite subacromial/torácica, mialgia peitoral, costocondrite (síndrome de Tietze) e doença do refluxo gastroesofágico são causas reconhecidas de dor torácica referida à mama (mastalgia extramamária).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Clomifeno e alguns antidepressivos, como a sertralina, podem causar mastalgia.",
        "explanation": "Incorreta: Fármacos como citrato de clomifeno, antidepressivos ISRS (como sertralina e fluoxetina), digoxina e espironolactona podem desencadear mastalgia.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Faz parte do tratamento não farmacológico: uso de sutiã esportivo e exercício físico.",
        "explanation": "Incorreta: Medidas não farmacológicas como o uso de sutiã esportivo de sustentação adequada e atividade física regular compõem a primeira linha de manejo da mastalgia.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Nos casos refratários, pode ser realizado bloqueio hormonal.",
        "explanation": "Incorreta: Em quadros intensos e refratários às medidas conservadoras por mais de 6 meses, pode-se empregar bloqueio/modulação hormonal com tamoxifeno ou danazol.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Vitamina E, comprovadamente, pode tratar a patologia.",
        "explanation": "Correta (afirmativa INCORRETA solicitada): Estudos clínicos randomizados e diretrizes de mastologia comprovam que a vitamina E não apresenta eficácia superior ao placebo no tratamento da mastalgia.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Etiologia, diagnóstico diferencial e terapia baseada em evidências da mastalgia.",
      "raciocinioChave": "Identificar o comando negativo ('INCORRETA') e reconhecer o mito clássico da prescrição de vitamina E na mastalgia, cuja falta de eficácia científica é amplamente cobrada em provas de Ginecologia/Mastologia.",
      "armadilhaBanca": "Assinalar D por receio do termo 'bloqueio hormonal' (tamoxifeno), ignorando que é realmente utilizado nos casos graves refratários, enquanto a vitamina E é classicamente ineficaz."
    },
    "mapaDistratores": {
      "A": "Descreve corretamente causas musculoesqueléticas e digestivas de dor extramamária.",
      "B": "Descreve corretamente medicações associadas à mastalgia secundária.",
      "C": "Descreve corretamente medidas não farmacológicas de primeira linha.",
      "D": "Descreve corretamente a terapia hormonal de reserva para casos refratários."
    }
  },
  {
    "id": "q-enare-2020-2021-076",
    "code": "Q-ENARE2021-0076",
    "numeroOriginal": 76,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Geral e Uroginecologia",
    "subtema": "Vulvovaginites e Corrimentos Genitais",
    "temaSlug": "go-gineco-geral",
    "subtemaSlug": "go-gineco-geral-vulvovaginites-e-corrimentos-genitais",
    "tags": [
      "tricomoniase",
      "vulvovaginites",
      "corrimento-vaginal",
      "ist"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente de 37 anos procura consultório com queixa de corrimento vaginal associado à ardência, prurido e dispareunia. O exame especular mostra corrimento amareloesverdeado bolhoso e hiperemia de mucosa, sugestivo de colpite. A principal hipótese diagnóstica é",
    "gabaritoOficial": "C",
    "comentarioGeral": "A tricomoníase, causada pelo protozoário flagelado Trichomonas vaginalis, é uma infecção sexualmente transmissível (IST) não viral que cursa tipicamente com corrimento vaginal amarelo-esverdeado, abundante, fétido e bolhoso, associado a prurido, ardência, dispareunia e sinais inflamatórios exuberantes (hiperemia de mucosa vaginal e colo com aspecto 'em framboesa' pela colpite). O tratamento de primeira linha consiste em metronidazol 2 g via oral em dose única (ou 500 mg VO 12/12h por 7 dias), com tratamento simultâneo das parcerias sexuais.",
    "perolaClinica": "Corrimento vaginal amarelo-esverdeado bolhoso + sinais intensos de colpite (hiperemia, dispareunia, colo em framboesa) = tricomoníase.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Protocolo Clínico e Diretrizes Terapêuticas (PCDT) para Atenção Integral às Pessoas com Infecções Sexualmente Transmissíveis (IST)",
      "FEBRASGO — Tratado de Ginecologia"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 20,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "candidíase vaginal.",
        "explanation": "Incorreta: A candidíase vulvovaginal manifesta-se com prurido intenso e corrimento branco, espesso e grumoso ('em nata' ou leite coalhado), sem aspecto bolhoso amarelo-esverdeado.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "corpo estranho.",
        "explanation": "Incorreta: Corpo estranho vaginal costuma causar corrimento fétido purulento ou sanguinolento, sendo mais comum na infância ou associado a tampão/preservativo retido, sem o quadro bolhoso típico de colpite por protozoário.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "tricomoníase.",
        "explanation": "Correta: A associação de corrimento amarelo-esverdeado bolhoso, ardência, prurido, dispareunia e hiperemia de mucosa (colpite) é a apresentação clínica clássica da tricomoníase.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "vaginose bacteriana.",
        "explanation": "Incorreta: A vaginose bacteriana caracteriza-se por corrimento branco-acinzentado homogêneo e fino, com odor fétido ('peixe podre'), sem inflamação ou colpite significativa na mucosa.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "vaginose citolítica.",
        "explanation": "Incorreta: A vaginose citolítica decorre de hiperproliferação de lactobacilos e lise epitelial, provocando corrimento esbranquiçado e prurido cíclico pré-menstrual em pH muito ácido (< 4,0), sem aspecto bolhoso ou colpite intensa.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diagnóstico sindrômico e etiológico diferencial das vulvovaginites na atenção ginecológica.",
      "raciocinioChave": "Associar os achados clássicos do exame especular — corrimento amarelo-esverdeado bolhoso e colpite (hiperemia de mucosa) — diretamente ao Trichomonas vaginalis.",
      "armadilhaBanca": "Confundir a presença de prurido com candidíase ou o mau odor implícito com vaginose bacteriana, ignorando o caráter bolhoso e inflamatório (colpite)."
    },
    "mapaDistratores": {
      "A": "Candidíase cursa com placas esbranquiçadas aderidas e corrimento grumoso, não amarelo-esverdeado bolhoso.",
      "B": "Corpo estranho não apresenta quadro epidemiológico nem secreção bolhosa típica de tricomoníase em adulta de 37 anos sem relato de objeto retido.",
      "D": "Vaginose bacteriana apresenta corrimento acinzentado fluido e ausência de inflamação/colpite.",
      "E": "Vaginose citolítica simula candidíase com corrimento branco em fase lútea, sem secreção amarelo-esverdeada bolhosa."
    }
  },
  {
    "id": "q-enare-2020-2021-077",
    "code": "Q-ENARE2021-0077",
    "numeroOriginal": 77,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Oncologia Ginecológica e Mastologia",
    "subtema": "Rastreamento e Câncer de Mama",
    "temaSlug": "go-onco-go",
    "subtemaSlug": "go-onco-go-rastreamento-e-cancer-de-mama",
    "tags": [
      "cancer-de-mama",
      "epidemiologia-oncologica",
      "vigilancia-do-cancer",
      "saude-da-mulher"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "As ações de vigilância do câncer constituem um componente estratégico para o planejamento eficiente e efetivo dos programas de prevenção e controle de câncer. No Brasil, o câncer com maior incidência em mulheres (conforme localização primária do tumor) é o de",
    "gabaritoOficial": "B",
    "comentarioGeral": "De acordo com as estimativas epidemiológicas do Instituto Nacional de Câncer (INCA) para o Brasil, excluindo-se os tumores de pele não melanoma, o câncer de mama é a neoplasia maligna de maior incidência e a principal causa de morte por câncer na população feminina brasileira, correspondendo a cerca de 29% a 30% dos casos novos anuais em mulheres, seguido pelo câncer de cólon e reto e pelo câncer do colo do útero.",
    "perolaClinica": "No Brasil (exceto pele não melanoma), o câncer de mama ocupa o 1º lugar em incidência e mortalidade oncológica feminina.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "INCA / Ministério da Saúde — Estimativa: Incidência de Câncer no Brasil"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 20,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "ovário.",
        "explanation": "Incorreta: O câncer de ovário possui incidência bem menor que mama, cólon/reto e colo do útero, embora apresente elevada letalidade por diagnóstico frequentemente tardio.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "mama.",
        "explanation": "Correta: O câncer de mama é a neoplasia maligna mais incidente em mulheres no Brasil (excluindo tumores de pele não melanoma) segundo os registros de vigilância do INCA.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "corpo do útero.",
        "explanation": "Incorreta: O câncer de corpo do útero (endométrio) é mais frequente em países desenvolvidos e apresenta incidência inferior à dos cânceres de mama, cólon/reto e colo uterino no Brasil.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "cólon e reto.",
        "explanation": "Incorreta: O câncer de cólon e reto figura como o segundo mais incidente em mulheres no Brasil (excluindo pele não melanoma), abaixo do câncer de mama.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "colo do útero.",
        "explanation": "Incorreta: O câncer do colo do útero ocupa a terceira posição em incidência entre mulheres no Brasil (excluindo pele não melanoma), atrás de mama e cólon/reto, apesar de ainda liderar em algumas áreas da região Norte.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Perfil epidemiológico e vigilância da incidência dos cânceres femininos no Brasil (INCA).",
      "raciocinioChave": "Identificar o câncer de mama como a localização primária de maior incidência entre as mulheres brasileiras (excetuando-se pele não melanoma).",
      "armadilhaBanca": "Marcar câncer de colo do útero por associá-lo ao rastreamento intenso na Atenção Primária, confundindo prioridades regionais da região Norte com o perfil nacional."
    },
    "mapaDistratores": {
      "A": "Neoplasia ovariana é menos incidente, destacando-se mais pela letalidade em estágios avançados.",
      "C": "Câncer de corpo do útero não lidera a incidência oncológica feminina no Brasil.",
      "D": "Câncer colorretal é o segundo colocado em incidência feminina nacional, atrás da mama.",
      "E": "Câncer de colo uterino ocupa o terceiro lugar nacional entre mulheres, atrás de mama e cólon/reto."
    }
  },
  {
    "id": "q-enare-2020-2021-078",
    "code": "Q-ENARE2021-0078",
    "numeroOriginal": 78,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Oncologia Ginecológica e Mastologia",
    "subtema": "Câncer de Endométrio",
    "temaSlug": "go-onco-go",
    "subtemaSlug": "go-onco-go-cancer-de-endometrio",
    "tags": [
      "cancer-de-endometrio",
      "fatores-de-risco",
      "obesidade",
      "anovulacao"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O câncer do corpo do útero pode ter origem em diferentes partes do órgão. O tipo mais comum se origina no endométrio e o menos comum é o que se origina na musculatura e no tecido de sustentação do órgão. Em relação ao câncer de endométrio, assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "O adenocarcinoma endometrioide (tipo I, cerca de 80% dos casos de câncer de endométrio) está fortemente associado à estimulação estrogênica crônica sem oposição adequada da progesterona. Por isso, obesidade (conversão periférica de androstenediona em estrona pela aromatase no tecido adiposo), diabetes mellitus, hipertensão arterial, nuliparidade, menarca precoce, menopausa tardia e ciclos anovulatórios crônicos (como na SOP) constituem fatores de risco clássicos.",
    "perolaClinica": "Obesidade, diabetes mellitus e anovulação crônica aumentam o estrogênio sem oposição progestagênica e são fatores de risco clássicos para câncer de endométrio; já a principal causa de sangramento pós-menopausa é a atrofia endometrial.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Tratado de Ginecologia: Câncer de Endométrio",
      "NCCN Clinical Practice Guidelines in Oncology — Uterine Neoplasms"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 20,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A curetagem uterina é o padrão-ouro para diagnóstico.",
        "explanation": "Incorreta: O padrão-ouro diagnóstico para avaliação da cavidade uterina e obtenção de amostra dirigida é a histeroscopia com biópsia endometrial (e não a curetagem uterina às cegas).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Tem como fatores de risco obesidade, diabetes e ciclos anovulatórios.",
        "explanation": "Correta: Obesidade, diabetes mellitus e ciclos anovulatórios elevam a exposição endometrial ao estrogênio sem oposição progestagênica, constituindo fatores de risco bem estabelecidos para câncer de endométrio.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "É a principal causa de sangramento na pós-menopausa.",
        "explanation": "Incorreta: Embora todo sangramento pós-menopausa exija investigação para afastar neoplasia, a causa mais frequente desse sintoma é a atrofia endometrial (cerca de 60% dos casos), seguida por pólipos e terapia hormonal.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Pacientes com fator de risco para câncer do endométrio não devem ser rastreadas se assintomáticas.",
        "explanation": "Incorreta: Embora não exista rastreamento populacional para mulheres assintomáticas de risco habitual ou apenas obesas, pacientes portadoras de síndrome de Lynch (alto risco hereditário) possuem indicação de vigilância endometrial mesmo assintomáticas.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "A tomografia computadorizada pode ser útil no rastreamento de pacientes obesas.",
        "explanation": "Incorreta: A tomografia computadorizada não é exame de rastreamento para câncer de endométrio (a avaliação inicial diante de sangramento utiliza ultrassonografia transvaginal, e o estadiamento cirúrgico/RM pélvica define invasão).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Fisiopatologia estrogênica, fatores de risco e propedêutica do câncer de endométrio.",
      "raciocinioChave": "Reconhecer a tríade metabólica/hormonal clássica de risco (obesidade, diabetes, anovulação) e descartar afirmações incorretas sobre curetagem como padrão-ouro e neoplasia como causa mais comum de sangramento pós-menopausa.",
      "armadilhaBanca": "Assinalar a alternativa C por lembrar que o câncer de endométrio é o principal diagnóstico diferencial a excluir no sangramento pós-menopausa, esquecendo que a causa estatisticamente mais comum é a atrofia endometrial."
    },
    "mapaDistratores": {
      "A": "Confunde a curetagem uterina fracionada com o atual padrão-ouro diagnóstico (histeroscopia com biópsia dirigida).",
      "C": "Confunde a principal causa benigna de sangramento pós-menopausa (atrofia endometrial) com o câncer de endométrio.",
      "D": "Generaliza a ausência de rastreamento para todos os fatores de risco, desconsiderando a vigilância em síndromes hereditárias como Lynch.",
      "E": "Propõe tomografia computadorizada como ferramenta de rastreamento em obesas, conduta sem respaldo nas diretrizes."
    }
  },
  {
    "id": "q-enare-2020-2021-079",
    "code": "Q-ENARE2021-0079",
    "numeroOriginal": 79,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Oncologia Ginecológica e Mastologia",
    "subtema": "Rastreamento e Lesões Precursoras do Colo Uterino",
    "temaSlug": "go-onco-go",
    "subtemaSlug": "go-onco-go-rastreamento-e-lesoes-precursoras-do-colo-uterino",
    "tags": [
      "cancer-de-colo-uterino",
      "rastreamento",
      "colpocitologia-oncotica",
      "inca"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre o rastreio do câncer de colo de útero, assinale a alternativa que condiz com as diretrizes atuais.",
    "gabaritoOficial": "D",
    "comentarioGeral": "Pelas Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero (INCA/Ministério da Saúde), o exame citopatológico (Papanicolau) deve ser iniciado aos 25 anos nas mulheres que já tiveram atividade sexual e mantido até os 64 anos. Após dois exames anuais consecutivos negativos, a periodicidade passa a ser trienal. Mulheres vacinadas contra o HPV devem manter o rastreio normalmente, e a exclusão após histerectomia restringe-se aos casos de histerectomia total por doença benigna sem história prévia de lesão precursora de alto grau ou neoplasia.",
    "perolaClinica": "Diretriz INCA/MS: colpocitologia oncótica dos 25 aos 64 anos em mulheres com vida sexual prévia ou atual (anual nos 2 primeiros exames; se negativos, trienal).",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "INCA / Ministério da Saúde — Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero (2ª ed., 2016)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 20,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "A captura híbrida apresenta índices superiores em relação à citologia.",
        "explanation": "Incorreta: Nas diretrizes vigentes no SUS avaliadas pela banca, o método preconizado é a colpocitologia oncótica; ademais, testes moleculares de HPV têm menor especificidade em mulheres jovens (< 30 anos), não exibindo superioridade diagnóstica irrestrita.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "É um exame com alto valor preditivo negativo.",
        "explanation": "Incorreta: A alternativa não define o teste e a citologia oncótica isolada apresenta sensibilidade moderada por coleta (cerca de 50% a 70%), dependendo justamente da repetição periódica para alcançar alta efetividade.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Podem ser excluídas do rastreamento pacientes histerectomizadas.",
        "explanation": "Incorreta: Apenas mulheres submetidas à histerectomia total por patologia benigna e sem antecedentes de NIC 2/3 ou câncer invasor podem sair do rastreamento; na histerectomia subtotal o colo uterino permanece e o rastreio continua indicado.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "É recomendado a partir de 25 anos para mulheres com atividade sexual.",
        "explanation": "Correta: As diretrizes do INCA/MS preconizam o início do rastreamento do câncer de colo uterino aos 25 anos para mulheres que já iniciaram atividade sexual.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "Com a introdução das vacinas, o rastreio tende a diminuir.",
        "explanation": "Incorreta: Mesmo com a vacinação contra o HPV, o rastreamento deve ser mantido integralmente, pois as vacinas não cobrem todos os subtipos oncogênicos de HPV.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Diretrizes Brasileiras (INCA/MS) para o rastreamento do câncer do colo do útero.",
      "raciocinioChave": "Aplicar diretamente a faixa etária de início recomendada pelo INCA (25 anos com atividade sexual) e identificar restrições omitidas nas demais alternativas (histerectomia total sem lesão prévia, manutenção do rastreio após vacina).",
      "armadilhaBanca": "Assinalar a alternativa C sem notar a falta da distinção fundamental entre histerectomia total por doença benigna e histerectomia subtotal ou por lesão neoplásica."
    },
    "mapaDistratores": {
      "A": "Generaliza superioridade de todos os índices para captura híbrida, ignorando a menor especificidade em jovens e o protocolo citológico do INCA.",
      "B": "Atribui alto valor preditivo negativo genérico sem especificar o método, omitindo a limitação de sensibilidade da citologia em coleta única.",
      "C": "Exclui indistintamente todas as histerectomizadas, ignorando a permanência do colo na histerectomia subtotal e histórico de NIC 2/3.",
      "E": "Supõe erroneamente que a vacinação contra HPV reduz ou dispensa a rotina de rastreamento."
    }
  },
  {
    "id": "q-enare-2020-2021-080",
    "code": "Q-ENARE2021-0080",
    "numeroOriginal": 80,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "ginecologia_obstetricia",
    "grandeArea": "Ginecologia e Obstetrícia",
    "tema": "Ginecologia Endócrina e Reprodutiva",
    "subtema": "Climatério e Terapia Hormonal",
    "temaSlug": "go-gineco-endocrino",
    "subtemaSlug": "go-gineco-endocrino-climaterio-e-terapia-hormonal",
    "tags": [
      "climaterio",
      "terapia-hormonal",
      "contraindicacoes",
      "porfiria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Paciente menopausada de 60 anos apresenta queixa de fogachos intensos, com repercussão social e emocional. Após avaliação ginecológica, a paciente solicita prescrição de terapia hormonal (TH), entretanto apresenta diversas comorbidades, listadas nas alternativas. O médico contraindicou a TH devido à",
    "gabaritoOficial": "E",
    "comentarioGeral": "Na avaliação para Terapia Hormonal (TH) da menopausa em pacientes com sintomas vasomotores intensos (fogachos), devem ser pesquisadas rigorosamente as contraindicações absolutas ao uso de estrogênios/progestagênios: câncer de mama ou de endométrio conhecido/suspeito, sangramento genital não diagnosticado, doença hepática aguda ou grave descompensada, tromboembolismo venoso/arterial agudo ou prévio (dependendo da via), lúpus eritematoso sistêmico com alto risco trombótico e porfiria (especialmente porfiria cutânea tarda e porfirias hepáticas agudas, pois hormônios esteroides podem precipitar crises).",
    "perolaClinica": "Contraindicações clássicas à TH no climatério: neoplasia hormônio-dependente (mama/endométrio), sangramento genital sem diagnóstico, hepatopatia grave descompensada, TEV/AVE/IAM e porfiria.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "FEBRASGO — Consenso Brasileiro de Terapêutica Hormonal do Climatério",
      "SOBRAC / NAMS — Hormone Therapy Position Statement"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 20,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "diabetes melito controlada.",
        "explanation": "Incorreta: Diabetes mellitus controlado não contraindica a terapia hormonal da menopausa (preferindo-se a via transdérmica quando há maior risco metabólico ou cardiovascular).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "hepatite C crônica.",
        "explanation": "Incorreta: Hepatite C crônica compensada (sem insuficiência hepática aguda ou cirrose descompensada) não constitui contraindicação absoluta à TH, podendo-se optar pela via transdérmica para evitar primeira passagem hepática.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "hipertensão arterial controlada.",
        "explanation": "Incorreta: Hipertensão arterial sistêmica controlada não contraindica a TH, sendo inclusive a via transdérmica neutra sobre o sistema renina-angiotensina-aldosterona.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "osteoporose.",
        "explanation": "Incorreta: A osteoporose não contraindica a TH; ao contrário, a prevenção de perda óssea e fraturas em mulheres climatéricas sintomáticas com risco aumentado é um benefício reconhecido da reposição estrogênica.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "porfiria.",
        "explanation": "Correta: A porfiria (notadamente a porfiria cutânea tarda e porfirias hepáticas) é uma contraindicação clássica à terapia hormonal estrogênica, pelo risco de exacerbação metabólica da doença.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Contraindicações absolutas à terapia hormonal no climatério.",
      "raciocinioChave": "Diferenciar condições clínicas controladas ou até beneficiadas pela TH (HAS controlada, DM controlada, osteoporose, hepatite crônica compensada) de uma contraindicação formal clássica de provas (porfiria).",
      "armadilhaBanca": "Selecionar hepatite C crônica por associar hepatopatia à contraindicação de TH, esquecendo que apenas insuficiência hepática grave/aguda ou tumores hepáticos contraindicam a reposição."
    },
    "mapaDistratores": {
      "A": "DM compensado permite TH, preferencialmente por via transdérmica.",
      "B": "Hepatite C crônica sem descompensação hepática não é contraindicação absoluta; via transdérmica contorna o metabolismo de primeira passagem.",
      "C": "HAS controlada não impede a prescrição de TH.",
      "D": "Osteoporose é indicação ou benefício adicional da TH, jamais contraindicação."
    }
  },
  {
    "id": "q-enare-2020-2021-081",
    "code": "Q-ENARE2021-0081",
    "numeroOriginal": 81,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Epidemiologia e Bioestatística",
    "subtema": "Testes Diagnósticos e Tabela 2x2",
    "temaSlug": "mp-epidemio",
    "subtemaSlug": "mp-epidemio-testes-diagnosticos-e-tabela-2x2",
    "tags": [
      "testes-diagnosticos",
      "valor-preditivo-positivo",
      "prevalencia",
      "atencao-primaria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "No cenário da Atenção Primária à Saúde (APS), na qual em geral temos uma população com baixa prevalência de doenças, a probabilidade de um exame cujo resultado indique qualquer alteração de fato representar alguma doença será menor que a probabilidade em um cenário de alta prevalência de doenças, como hospitais secundários e terciários. Esse conceito refere-se a qual característica dos testes diagnósticos?",
    "gabaritoOficial": "C",
    "comentarioGeral": "O Valor Preditivo Positivo (VPP) expressa a probabilidade de um indivíduo com resultado positivo no teste realmente apresentar a doença (VP / [VP + FP]). Ao contrário da sensibilidade e da especificidade — que são propriedades intrínsecas do teste —, os valores preditivos dependem diretamente da prevalência da doença na população avaliada. Em cenários de baixa prevalência como a Atenção Primária à Saúde (APS), mesmo testes com boa especificidade geram maior proporção de falsos-positivos, reduzindo o VPP em comparação a hospitais terciários.",
    "perolaClinica": "Sensibilidade e especificidade são propriedades intrínsecas do teste; já VPP e VPN variam com a prevalência: quanto menor a prevalência (ex.: APS), menor o VPP.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Fletcher RH, Fletcher SW — Epidemiologia Clínica: Elementos Essenciais",
      "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 21,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Sensibilidade.",
        "explanation": "Incorreta: A sensibilidade é a capacidade do teste de identificar corretamente os doentes (VP / [VP + FN]) e é uma característica intrínseca que não se reduz pela baixa prevalência da APS.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Especificidade.",
        "explanation": "Incorreta: A especificidade mede a capacidade de identificar corretamente os não doentes (VN / [VN + FP]) e também independe da prevalência populacional.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Valor preditivo positivo.",
        "explanation": "Correta: O Valor Preditivo Positivo (VPP) traduz a probabilidade pós-teste de doença diante de um resultado alterado e diminui proporcionalmente quando a prevalência na população é baixa (como na APS).",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Acurácia.",
        "explanation": "Incorreta: A acurácia representa a proporção global de acertos ([VP + VN] / Total) e não define especificamente a probabilidade de um resultado alterado representar doença.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Prevalência.",
        "explanation": "Incorreta: A prevalência é a frequência da doença na população (que determina o comportamento do VPP), e não uma característica métrica do teste diagnóstico.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Influência da prevalência sobre o Valor Preditivo Positivo (teorema de Bayes na APS vs. atenção terciária).",
      "raciocinioChave": "Identificar na descrição ('probabilidade de um exame cujo resultado indique alteração de fato representar doença') a definição exata de VPP e sua dependência da probabilidade pré-teste (prevalência).",
      "armadilhaBanca": "Confundir a causa do fenômeno ('prevalência', alternativa E) com a propriedade do teste diagnóstico questionada no enunciado ('valor preditivo positivo')."
    },
    "mapaDistratores": {
      "A": "Sensibilidade não varia com a prevalência e avalia doentes que testam positivo.",
      "B": "Especificidade é propriedade intrínseca do teste, independente da prevalência.",
      "D": "Acurácia mede acertos totais (verdadeiros positivos e negativos), não probabilidade pós-teste de resultado alterado.",
      "E": "Prevalência é atributo epidemiológico da população, não uma propriedade do teste diagnóstico."
    }
  },
  {
    "id": "q-enare-2020-2021-082",
    "code": "Q-ENARE2021-0082",
    "numeroOriginal": 82,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Ética Médica, Bioética e Medicina Legal",
    "subtema": "Princípios da Bioética e Terminalidade",
    "temaSlug": "mp-etica",
    "subtemaSlug": "mp-etica-principios-da-bioetica-e-terminalidade",
    "tags": [
      "bioetica",
      "principialismo",
      "autonomia",
      "beneficencia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Assinale a alternativa que representa corretamente os quatro princípios que orientam a ética médica.",
    "gabaritoOficial": "A",
    "comentarioGeral": "A corrente principialista da bioética, sistematizada por Tom Beauchamp e James Childress (Princípios da Ética Biomédica), estabelece quatro princípios éticos cardeais que orientam a prática clínica: (1) Beneficência (agir em benefício do paciente), (2) Não maleficência (primum non nocere, evitar causar dano), (3) Autonomia (respeito às decisões livres e esclarecidas do indivíduo) e (4) Justiça (equidade na distribuição de recursos, deveres e cuidados).",
    "perolaClinica": "Os 4 princípios da bioética principialista (Beauchamp & Childress): Beneficência, Não maleficência, Autonomia e Justiça.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Beauchamp TL, Childress JF — Princípios de Ética Biomédica",
      "Conselho Federal de Medicina — Código de Ética Médica"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 21,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Beneficência, Não maleficência, Autonomia e Justiça.",
        "explanation": "Correta: Beneficência, Não maleficência, Autonomia e Justiça formam exatamente a tétrade clássica da bioética principialista.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "Beneficência, Não maleficência, Coordenação e Acesso.",
        "explanation": "Incorreta: Coordenação e Acesso (primeiro contato) são atributos essenciais da Atenção Primária à Saúde descritos por Barbara Starfield, e não princípios da bioética.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Acesso, Longitudinalidade, Coordenação e Autonomia.",
        "explanation": "Incorreta: Acesso, Longitudinalidade e Coordenação são atributos essenciais da APS (Starfield), apenas Autonomia pertence aos quatro princípios bioéticos.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Longitudinalidade, Integralidade, Coordenação e Acesso.",
        "explanation": "Incorreta: Longitudinalidade, Integralidade, Coordenação e Acesso correspondem aos quatro atributos essenciais da Atenção Primária à Saúde (Starfield).",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Beneficência, Integralidade, Autonomia e Longitudinalidade.",
        "explanation": "Incorreta: Integralidade e Longitudinalidade são atributos da APS (e princípios/atributos do SUS), não integrando os quatro princípios clássicos da bioética principialista.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Princípios da Bioética Principialista versus atributos essenciais da Atenção Primária à Saúde.",
      "raciocinioChave": "Separar os quatro pilares da bioética (Beneficência, Não maleficência, Autonomia e Justiça) dos quatro atributos essenciais da APS de Starfield usados como distratores.",
      "armadilhaBanca": "Misturar atributos muito familiares da MFC/APS (integralidade, longitudinalidade, coordenação, acesso) com os princípios éticos."
    },
    "mapaDistratores": {
      "B": "Substitui Autonomia e Justiça por atributos da APS (Coordenação e Acesso).",
      "C": "Mistura três atributos essenciais da APS com Autonomia.",
      "D": "Lista exclusivamente os quatro atributos essenciais da APS de Barbara Starfield.",
      "E": "Troca Não maleficência e Justiça por Integralidade e Longitudinalidade."
    }
  },
  {
    "id": "q-enare-2020-2021-083",
    "code": "Q-ENARE2021-0083",
    "numeroOriginal": 83,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Medicina de Família e Comunidade",
    "subtema": "Ferramentas de Abordagem Familiar e Comunitária",
    "temaSlug": "mp-mfc",
    "subtemaSlug": "mp-mfc-ferramentas-de-abordagem-familiar-e-comunitaria",
    "tags": [
      "abordagem-familiar",
      "medicina-de-familia",
      "cuidado-sistemico",
      "atencao-primaria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Assinale a alternativa correta sobre a abordagem familiar.",
    "gabaritoOficial": "D",
    "comentarioGeral": "Na Medicina de Família e Comunidade, a abordagem familiar sistêmica compreende o indivíduo inserido em sua rede de relações e dinâmica familiar (utilizando ferramentas como genograma, ecomapa, FIRO, PRACTICE e APGAR familiar). Compreender o funcionamento, os ciclos de vida e os recursos da família qualifica o plano de prevenção, a investigação diagnóstica e a adesão terapêutica tanto em demandas simples quanto em situações clínicas complexas.",
    "perolaClinica": "A abordagem familiar sistêmica na MFC integra contexto relacional, ciclos de vida e rede de apoio ao plano preventivo, diagnóstico e terapêutico, respeitando sigilo e eventuais contraindicações à consulta conjunta.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade (2ª ed.)",
      "Ministério da Saúde — Cadernos de Atenção Básica: Abordagem Familiar"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 21,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A abordagem familiar consiste em confirmar as informações trazidas pelo paciente no ambiente da consulta com outros familiares, visto que tais informações podem ser imprecisas ou inverídicas, aumentando a certeza do histórico do paciente.",
        "explanation": "Incorreta: O objetivo da abordagem familiar não é auditar ou checar a veracidade do relato do paciente com terceiros — o que fere o vínculo e a confidencialidade —, e sim compreender o contexto e a dinâmica relacional.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "A abordagem familiar consiste em levantar o histórico completo das doenças presentes na família, visando identificar os riscos à saúde do indivíduo e selecionar os exames e orientações que são importantes para ele.",
        "explanation": "Incorreta: Reduz a abordagem familiar à anamnese de antecedentes patológicos hereditários, ignorando as dimensões relacionais, psicossociais e estruturais da família.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "A abordagem familiar consiste em triagem de doenças genéticas, em que os indivíduos de uma mesma família realizam exames em busca de genes que causem ou aumentem o risco de doenças diversas.",
        "explanation": "Incorreta: Confunde abordagem familiar sistêmica com aconselhamento ou rastreamento genético laboratorial.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "A compreensão da abordagem familiar sistêmica contribui no plano de prevenção, investigação clínica e do tratamento de casos simples e complexos.",
        "explanation": "Correta: A compreensão sistêmica da família contribui diretamente para o planejamento preventivo, a investigação clínica e o tratamento em casos simples e complexos na APS.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "Não há contraindicações em convidar a família e realizar a consulta em conjunto, tendo em vista a grande importância que o ambiente familiar exerce no processo de adoecimento e suporte no tratamento e recuperação dos indivíduos doentes.",
        "explanation": "Incorreta: Existem contraindicações importantes para consultas conjuntas com familiares, como situações de violência doméstica, abuso, segredo médico ou recusa explícita do paciente.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Fundamentos, finalidade e limites éticos da abordagem familiar na Atenção Primária à Saúde.",
      "raciocinioChave": "Identificar o caráter sistêmico e transversal da abordagem familiar (prevenção, diagnóstico e tratamento) e descartar visões reducionistas (genética/hereditariedade) ou eticamente problemáticas (checar veracidade ou ignorar contraindicações à entrevista conjunta).",
      "armadilhaBanca": "Assinalar B (histórico familiar de doenças) ou E (ausência de contraindicações para consulta familiar conjunta) por superestimar a participação da família sem ressalvar sigilo e violência."
    },
    "mapaDistratores": {
      "A": "Desvirtua o propósito terapêutico da entrevista familiar para uma postura policialesca de confirmação de relato.",
      "B": "Confunde abordagem familiar sistêmica com coleta biomédica de história patológica familiar.",
      "C": "Reduz o conceito a triagem genética molecular.",
      "E": "Ignora contraindicações formais à consulta conjunta, como sigilo profissional e violência intrafamiliar."
    }
  },
  {
    "id": "q-enare-2020-2021-084",
    "code": "Q-ENARE2021-0084",
    "numeroOriginal": 84,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Atenção Primária à Saúde e ESF",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-atencao-primaria-a-saude-e-esf",
    "tags": [
      "atencao-primaria",
      "atributos-da-aps",
      "starfield",
      "esf"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em relação à Atenção Primária à Saúde (APS), assinale a alternativa INCORRETA.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Conforme a concepção de Barbara Starfield e a Política Nacional de Atenção Básica (PNAB), a Atenção Primária à Saúde (APS) caracteriza-se pelos quatro atributos essenciais — acesso de primeiro contato, longitudinalidade (continuidade do cuidado na saúde e na doença), integralidade e coordenação do cuidado — e pelos atributos derivados (orientação familiar, orientação comunitária e competência cultural). Trata-se de cuidado de alta complexidade clínica e densidade tecnológica leve/leve-dura, capaz de resolver cerca de 80% a 85% dos problemas de saúde, e jamais uma 'medicina simplificada' para pobres ou condições banais.",
    "perolaClinica": "A APS NÃO é medicina simplificada de baixa complexidade: é a coordenadora do cuidado e porta de entrada preferencial, com alta resolutividade (80–85% dos problemas).",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Starfield B — Atenção Primária: Equilíbrio entre Necessidades de Saúde, Serviços e Tecnologia (UNESCO / MS)",
      "Ministério da Saúde — Política Nacional de Atenção Básica (PNAB, Portaria nº 2.436/2017)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 21,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "É um tipo altamente personalizado de prestação de cuidado.",
        "explanation": "Incorreta (afirmativa verdadeira sobre a APS): A APS presta cuidado altamente personalizado, centrado na pessoa e em seu contexto singular ao longo da vida.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Inclui a continuidade, pelo fato de cuidar de pessoas na doença e na saúde ao longo de um período.",
        "explanation": "Incorreta (afirmativa verdadeira sobre a APS): A longitudinalidade garante vínculo e acompanhamento contínuo tanto no adoecimento quanto na promoção/manutenção da saúde.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "É o cuidado de primeiro contato, servindo como ponto de entrada de uma pessoa com o serviço de saúde.",
        "explanation": "Incorreta (afirmativa verdadeira sobre a APS): O acesso de primeiro contato define a APS como porta de entrada preferencial e acessível da Rede de Atenção à Saúde.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Tem a função de servir e coordenar todas as necessidades de saúde da pessoa.",
        "explanation": "Incorreta (afirmativa verdadeira sobre a APS): A coordenação do cuidado integra e articula os diferentes pontos de atenção para atender às necessidades de saúde da pessoa.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "A APS é uma medicina simplificada, atendendo apenas condições mais básicas de saúde.",
        "explanation": "Correta (afirmativa incorreta solicitada no enunciado): É falso definir a APS como uma 'medicina simplificada' restrita a condições básicas; ela exige ampla competência clínica generalista e manejo de problemas complexos, multimorbidades e coordenação em rede.",
        "communityPct": 76.5
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Atributos essenciais da Atenção Primária à Saúde (Starfield) vs. concepção equivocada de APS seletiva/simplificada.",
      "raciocinioChave": "Reconhecer nas letras A–D os atributos essenciais da APS (cuidado personalizado, longitudinalidade, primeiro contato e coordenação) e isolar na letra E o estereótipo incorreto de 'medicina simplificada'.",
      "armadilhaBanca": "O comando negativo ('INCORRETA') exige atenção para não marcar um atributo verdadeiro da APS por leitura apressada."
    },
    "mapaDistratores": {
      "A": "Descreve corretamente a personalização e centralidade na pessoa próprias da APS.",
      "B": "Traduz corretamente o atributo essencial da longitudinalidade.",
      "C": "Define corretamente o atributo essencial de acesso de primeiro contato.",
      "D": "Descreve corretamente o atributo essencial da coordenação do cuidado."
    }
  },
  {
    "id": "q-enare-2020-2021-085",
    "code": "Q-ENARE2021-0085",
    "numeroOriginal": 85,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Medicina de Família e Comunidade",
    "subtema": "Prevenção Quaternária e Rastreamento Populacional",
    "temaSlug": "mp-mfc",
    "subtemaSlug": "mp-mfc-prevencao-quaternaria-e-rastreamento-populacional",
    "tags": [
      "rastreamento",
      "prevencao-secundaria",
      "niveis-de-prevencao",
      "medicina-preventiva"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A definição de rastreamento é a realização de aplicação de testes em pessoas assintomáticas com o objetivo de selecionar indivíduos para intervenções cujo benefício potencial seja maior que o dano potencial. Tendo em mente tal conceito, em qual nível de prevenção podemos inserir o rastreamento?",
    "gabaritoOficial": "B",
    "comentarioGeral": "No modelo da História Natural da Doença (Leavell e Clark), os níveis de prevenção organizam-se conforme o momento evolutivo: prevenção primária (período pré-patogênico: promoção da saúde e proteção específica antes do adoecimento), prevenção secundária (período patogênico precoce/assintomático: diagnóstico precoce por rastreamento e tratamento imediato) e prevenção terciária (limitação de incapacidades e reabilitação). Posteriormente, Marc Jamoulle adicionou a prevenção quaternária para evitar iatrogenia e sobremedicalização.",
    "perolaClinica": "Rastreamento em indivíduos assintomáticos = diagnóstico precoce na fase pré-clínica = Prevenção Secundária.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Leavell HR, Clark EG — Medicina Preventiva",
      "Ministério da Saúde — Cadernos de Atenção Primária nº 29: Rastreamento"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 22,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Prevenção primária.",
        "explanation": "Incorreta: A prevenção primária atua antes da instalação da doença (período pré-patogênico), por meio de promoção da saúde e proteção específica como vacinação e saneamento.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Prevenção secundária.",
        "explanation": "Correta: O rastreamento aplica testes em indivíduos assintomáticos para detectar agravos em fase pré-clínica/inicial e intervir precocemente, caracterizando a prevenção secundária.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "Prevenção terciária.",
        "explanation": "Incorreta: A prevenção terciária busca reduzir incapacidades, sequelas e complicações crônicas em doenças já estabelecidas, incluindo reabilitação.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Prevenção quaternária.",
        "explanation": "Incorreta: A prevenção quaternária visa proteger indivíduos em risco de supermedicalização e intervenções excessivas ou iatrogênicas — inclusive evitando rastreamentos sem benefício líquido.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Em nenhum nível, tendo em vista que o rastreamento é incapaz de produzir redução de morbimortalidade.",
        "explanation": "Incorreta: Programas de rastreamento validados (como colo do útero, mama e colorretal) demonstram redução comprovada de morbimortalidade específica.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Classificação do rastreamento nos níveis de prevenção de Leavell & Clark / Jamoulle.",
      "raciocinioChave": "Associar a definição clássica de rastreamento ('testes em pessoas assintomáticas' com benefício > dano) ao diagnóstico precoce da prevenção secundária.",
      "armadilhaBanca": "Confundir rastreamento em assintomáticos com prevenção primária (por ainda não haver sintomas) ou com prevenção quaternária (por a frase citar o balanço entre benefício e dano potencial)."
    },
    "mapaDistratores": {
      "A": "Confunde ausência de sintomas com período pré-patogênico; no rastreamento, busca-se doença já instalada em fase subclínica.",
      "C": "Refere-se à reabilitação de sequelas em fase tardia da doença.",
      "D": "A prevenção quaternária regula excessos diagnósticos, não sendo o nível que define a prática do rastreamento em si.",
      "E": "Nega erroneamente a eficácia comprovada de rastreamentos bem indicados na redução de morbimortalidade."
    }
  },
  {
    "id": "q-enare-2020-2021-086",
    "code": "Q-ENARE2021-0086",
    "numeroOriginal": 86,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Atenção Primária à Saúde e ESF",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-atencao-primaria-a-saude-e-esf",
    "tags": [
      "saude-da-crianca",
      "atencao-primaria",
      "mortalidade-infantil",
      "puericultura"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Referente à Saúde da Criança, informe se é verdadeiro (V) ou falso (F) o que se afirma a seguir e assinale a alternativa com a sequência correta. ( ) A mortalidade infantil diminuiu muito nas últimas décadas, tendo maior queda a mortalidade pós-neonatal. ( ) A obesidade infantil e a má qualidade da alimentação superaram a desnutrição como problema de saúde das crianças. ( ) As primeiras consultas devem ser feitas preferencialmente pelo médico, mas as demais podem ser feitas exclusivamente por enfermeiros para crianças de baixo risco. ( ) Crianças de alto risco não devem ser acompanhadas na atenção primária, ficando seu acompanhamento restrito aos ambulatórios de especialidades.",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na vigilância e organização da Saúde da Criança na Atenção Primária à Saúde (Caderno de Atenção Básica nº 33 / PNAISC), observa-se expressiva queda da mortalidade infantil nas últimas décadas no Brasil, impulsionada sobretudo pela redução do componente pós-neonatal (saneamento, terapia de reidratação oral, vacinação e APS), tornando o componente neonatal o mais representativo hoje (I: V). Além disso, a transição nutricional substituiu a desnutrição pelo excesso de peso/má qualidade alimentar como principal agravo nutricional infantil (II: V). Por outro lado, o seguimento de puericultura em crianças de baixo risco deve ser intercalado/compartilhado entre médico e enfermeiro (não exclusivo do enfermeiro, III: F), e crianças de alto risco devem manter acompanhamento compartilhado na APS (coordenadora do cuidado), sem restrição exclusiva aos ambulatórios especializados (IV: F).",
    "perolaClinica": "Na Saúde da Criança na APS: queda histórica maior na mortalidade pós-neonatal; puericultura de baixo risco é intercalada entre médico e enfermeiro; e crianças de alto risco mantêm vínculo na APS em cuidado compartilhado.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Cadernos de Atenção Básica nº 33: Saúde da Criança: Crescimento e Desenvolvimento (2012)",
      "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 22,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "F — V — V — F.",
        "explanation": "Incorreta: Erra a primeira assertiva (que é verdadeira: a mortalidade pós-neonatal caiu mais intensamente) e valida a terceira assertiva (que é falsa, pois a puericultura de baixo risco deve ser intercalada entre médico e enfermeiro, não exclusiva do enfermeiro).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "F — F — F — V.",
        "explanation": "Incorreta: Inverte praticamente toda a sequência ao considerar falsas as três primeiras assertivas e verdadeira a quarta (crianças de alto risco continuam acompanhadas na APS de forma compartilhada).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "V — V — F — F.",
        "explanation": "Correta: A sequência V — V — F — F confirma a queda acentuada da mortalidade pós-neonatal e a transição nutricional para obesidade/má alimentação, rejeitando a exclusividade de enfermeiros após as primeiras consultas e a exclusão da APS no seguimento de crianças de alto risco.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "V — V — V — F.",
        "explanation": "Incorreta: Considera verdadeira a terceira assertiva, mas o acompanhamento de puericultura de baixo risco preconizado pelo Ministério da Saúde alterna consultas médicas e de enfermagem, não excluindo o médico das consultas subsequentes.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "F — F — V — V.",
        "explanation": "Incorreta: Erra todas as quatro assertivas ao negar as tendências epidemiológicas verdadeiras (I e II) e validar as restrições assistenciais falsas (III e IV).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Transição epidemiológica/nutricional infantil e organização do cuidado em puericultura na Atenção Primária à Saúde (CAB nº 33).",
      "raciocinioChave": "Validar os dois fatos epidemiológicos (queda maior do componente pós-neonatal; ascensão da obesidade sobre a desnutrição) e rejeitar os dois erros de processo de trabalho na APS (exclusividade de consultas e perda de vínculo na APS para crianças de alto risco).",
      "armadilhaBanca": "Acreditar que crianças de baixo risco passam a ser atendidas exclusivamente pelo enfermeiro na UBS (item III) ou que crianças de alto risco deixam a APS rumo apenas ao ambulatório de especialidades (item IV)."
    },
    "mapaDistratores": {
      "A": "Inverte I e III, desconhecendo o papel predominante da redução pós-neonatal e a agenda intercalada médico-enfermeiro.",
      "B": "Valida a exclusão da APS no alto risco (IV) e nega os dados epidemiológicos consolidados.",
      "D": "Aceita erroneamente que consultas subsequentes de puericultura de baixo risco cabem exclusivamente à enfermagem.",
      "E": "Apresenta inversão completa das assertivas epidemiológicas e organizacionais."
    }
  },
  {
    "id": "q-enare-2020-2021-087",
    "code": "Q-ENARE2021-0087",
    "numeroOriginal": 87,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Atenção Primária à Saúde e ESF",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-atencao-primaria-a-saude-e-esf",
    "tags": [
      "puericultura",
      "estratificacao-de-risco",
      "determinantes-sociais",
      "atencao-primaria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Durante o acompanhamento de puericultura, é possível identificar critérios que classifiquem a criança como de alto risco, podendo ser ao nascimento ou adquirido. Embora esses critérios possam variar, qual dos seguintes NÃO representa um fator de risco para essa classificação?",
    "gabaritoOficial": "B",
    "comentarioGeral": "Na puericultura realizada na Atenção Primária à Saúde, a estratificação de risco infantil (Caderno de Atenção Básica nº 33 / Ministério da Saúde e protocolos estaduais de Saúde da Criança) combina critérios biológicos ao nascer (como baixo peso < 2.500 g, prematuridade, Apgar baixo, internação em UTI neonatal) e critérios sociais/familiares adquiridos ou contextuais (mãe adolescente ou com baixa escolaridade/analfabetismo, chefe de família sem fonte de renda, gravidez ou criança manifestamente indesejada, óbito de irmão < 5 anos). O uso de plano de saúde suplementar não constitui fator de risco clínico ou social.",
    "perolaClinica": "Na estratificação de risco em puericultura na APS, pesam critérios biológicos (< 2.500 g) e vulnerabilidades sociofamiliares (analfabetismo materno, ausência de renda, rejeição/criança indesejada) — nunca o acesso à saúde suplementar.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Cadernos de Atenção Básica nº 33: Saúde da Criança: Crescimento e Desenvolvimento (2012)",
      "Ministério da Saúde — Agenda de Compromissos para a Saúde Integral da Criança e Redução da Mortalidade Infantil"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 22,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Peso ao nascer abaixo de 2500 g.",
        "explanation": "Incorreta (fator de risco real): O baixo peso ao nascer (< 2.500 g) é um dos principais critérios biológicos clássicos para classificar o recém-nascido como de alto risco.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Utilização da saúde suplementar.",
        "explanation": "Correta (exceção solicitada no enunciado): A utilização da saúde suplementar (plano de saúde privado) não configura vulnerabilidade biológica ou social nem critério para classificação de criança de alto risco na puericultura.",
        "communityPct": 76.5
      },
      {
        "letter": "C",
        "text": "Mãe analfabeta.",
        "explanation": "Incorreta (fator de risco real): O analfabetismo ou baixíssima escolaridade materna integra os critérios sociais clássicos de risco infantil pela maior vulnerabilidade nos cuidados e compreensão de orientações.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Chefe de família sem fonte de renda.",
        "explanation": "Incorreta (fator de risco real): A ausência de fonte de renda pelo chefe de família traduz vulnerabilidade socioeconômica grave e risco nutricional/social para a criança.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Criança manifestadamente indesejada.",
        "explanation": "Incorreta (fator de risco real): Criança manifestamente indesejada é critério clássico de risco relacional e de negligência/maus-tratos na puericultura.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Critérios biológicos e sociofamiliares de classificação da criança de alto risco na puericultura da APS.",
      "raciocinioChave": "Reconhecer os marcadores clássicos de risco infantil do Ministério da Saúde (baixo peso, analfabetismo materno, ausência de renda familiar, rejeição/criança indesejada) para isolar a exceção ('utilização da saúde suplementar').",
      "armadilhaBanca": "Comando negativo ('NÃO representa') em meio a critérios predominantemente sociais pouco lembrados fora da rotina de puericultura na APS."
    },
    "mapaDistratores": {
      "A": "Criterio biológico universal de risco neonatal e infantil (< 2.500 g).",
      "C": "Critério social clássico listado nos protocolos de risco infantil do MS.",
      "D": "Critério socioeconômico de vulnerabilidade familiar grave.",
      "E": "Critério psicoafetivo de risco para vínculo e cuidados infantis."
    }
  },
  {
    "id": "q-enare-2020-2021-088",
    "code": "Q-ENARE2021-0088",
    "numeroOriginal": 88,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Medicina de Família e Comunidade",
    "subtema": "Prevenção Quaternária e Rastreamento Populacional",
    "temaSlug": "mp-mfc",
    "subtemaSlug": "mp-mfc-prevencao-quaternaria-e-rastreamento-populacional",
    "tags": [
      "rastreamento",
      "saude-da-mulher",
      "prevencao-quaternaria",
      "questao-anulada"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": true,
    "desatualizada": false,
    "enunciado": "Uma mulher de 28 anos, assintomática, com histórico familiar de câncer de mama da avó materna aos 65 anos, procura a unidade de saúde para realizar “exames preventivos”. Ao exame físico, não apresenta qualquer alteração. Qual dos seguintes exames é mais indicado no momento, tendo em vista suas características e o programa de saúde da mulher?",
    "gabaritoOficial": "A",
    "comentarioGeral": "Questão ANULADA pela banca ENARE 2020/2021. Clinicamente, em mulher assintomática de 28 anos com antecedente familiar apenas de avó materna com câncer de mama aos 65 anos (sem risco hereditário alto), não há indicação de mamografia ou ultrassonografia mamária de rastreamento, tampouco de rastreamento de câncer de ovário com CA-125 ou USTV. Contudo, para indicar corretamente a colpocitologia oncótica (Papanicolau) aos 28 anos pelas diretrizes do INCA/MS, seria indispensável informar o histórico de atividade sexual (sexarca) e a data/resultado do último exame preventivo, lacuna que motivou a anulação.",
    "perolaClinica": "O rastreamento do câncer de colo uterino (25–64 anos) exige início prévio da vida sexual e observância do intervalo (anual/trienal); já história de avó com câncer de mama aos 65 anos não antecipa rastreamento mamográfico.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo — Questão Anulada)",
      "INCA / Ministério da Saúde — Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero e do Câncer de Mama",
      "Ministério da Saúde — Cadernos de Atenção Primária nº 29: Rastreamento"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 22,
    "hasPdfFigure": false,
    "taxaAcertoBase": 0.0,
    "taxaAcertoGlobal": 0.0,
    "alternativas": [
      {
        "letter": "A",
        "text": "Papanicolau.",
        "explanation": "Alternativa apontada no gabarito preliminar: A colpocitologia oncótica (Papanicolau) está recomendada entre 25 e 64 anos para mulheres que já iniciaram atividade sexual, mas o enunciado omitiu se a paciente já teve atividade sexual e quando realizou o exame anterior, justificando a anulação.",
        "communityPct": 20.0
      },
      {
        "letter": "B",
        "text": "Mamografia.",
        "explanation": "Não indicada nessa situação: Pelas diretrizes do INCA/MS a mamografia de rastreamento inicia-se aos 50 anos (ou 40 anos pela FEBRASGO/SBM), e ter apenas avó materna acometida aos 65 anos não caracteriza alto risco familiar.",
        "communityPct": 20.0
      },
      {
        "letter": "C",
        "text": "Ultrassom de mamas.",
        "explanation": "Não indicada nessa situação: A ultrassonografia das mamas não é método de rastreamento populacional em mulher assintomática de 28 anos com exame físico normal.",
        "communityPct": 20.0
      },
      {
        "letter": "D",
        "text": "CA-125.",
        "explanation": "Não indicada nessa situação: O CA-125 não deve ser utilizado para rastreamento de câncer de ovário em mulheres assintomáticas de risco habitual por baixa sensibilidade precoce e excesso de falsos-positivos.",
        "communityPct": 20.0
      },
      {
        "letter": "E",
        "text": "Ultrassonografia transvaginal.",
        "explanation": "Não indicada nessa situação: A ultrassonografia transvaginal de rotina em mulher assintomática não reduz mortalidade por câncer de ovário ou endométrio e gera sobrediagnóstico/iatrogenia.",
        "communityPct": 20.0
      }
    ],
    "totalRespostasComunidade": 0
  },
  {
    "id": "q-enare-2020-2021-089",
    "code": "Q-ENARE2021-0089",
    "numeroOriginal": 89,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Medicina de Família e Comunidade",
    "subtema": "Prevenção Quaternária e Rastreamento Populacional",
    "temaSlug": "mp-mfc",
    "subtemaSlug": "mp-mfc-prevencao-quaternaria-e-rastreamento-populacional",
    "tags": [
      "quedas-em-idosos",
      "hipertensao-arterial",
      "iatrogenia",
      "prevencao-quaternaria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Uma mulher de 83 anos, hipertensa, sem outras comorbidades, comparece à unidade de saúde para verificação da pressão arterial de rotina. Está assintomática no momento. Utiliza apenas um comprimido de losartana 50 mg. No momento do exame, sua pressão arterial é de 90x60 mmHg. A paciente refere que eventualmente tem sentido tonturas, porém nega outras manifestações. Tendo em vista suas características e o histórico apresentado, qual dos seguintes agravos representa um maior risco à saúde dessa paciente nesse contexto?",
    "gabaritoOficial": "C",
    "comentarioGeral": "Em idosos longevos (≥ 80 anos), o controle pressórico excessivamente intensivo eleva o risco de hipotensão postural, hipoperfusão cerebral transitória (tonturas, pré-síncope) e quedas com fraturas graves. Diante de uma mulher de 83 anos com PA de 90x60 mmHg e relato de tonturas eventuais em uso de losartana 50 mg, o risco imediato mais relevante nesse contexto é a queda, impondo revisão terapêutica e desprescrição/redução da dose anti-hipertensiva (prevenção quaternária).",
    "perolaClinica": "Idoso longevo com PA baixa (90x60 mmHg) e tonturas em uso de anti-hipertensivo apresenta risco iminente de queda — ajuste a meta pressórica e evite iatrogenia.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Sociedade Brasileira de Cardiologia — Diretrizes Brasileiras de Hipertensão Arterial (metas pressóricas em idosos frágeis/longevos)",
      "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 22,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Câncer de mama.",
        "explanation": "Incorreta: O rastreamento e a incidência de câncer de mama não têm relação causal imediata com hipotensão arterial (90x60 mmHg) e tonturas por anti-hipertensivo aos 83 anos.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Infecção urinária.",
        "explanation": "Incorreta: Embora infecções urinárias possam ocorrer em idosas, o quadro de PA 90x60 mmHg associada a tonturas aponta risco direto de instabilidade postural e eventos traumáticos, não de ITU.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Queda.",
        "explanation": "Correta: A hipotensão medicamentosa com tontura em paciente de 83 anos aumenta expressivamente o risco de quedas, principal agravo imediato associado a morbimortalidade e perda de funcionalidade nesse cenário.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "Demência vascular.",
        "explanation": "Incorreta: Demência vascular relaciona-se a doença cerebrovascular crônica e múltiplos infartos ou lesão de substância branca, não sendo o risco agudo imediato característico da tontura por hipotensão isolada.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Depressão.",
        "explanation": "Incorreta: Não há elementos clínicos na vinheta que sugiram síndrome depressiva ou que a vinculem diretamente à PA de 90x60 mmHg com tonturas.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Segurança medicamentosa, prevenção de iatrogenia e risco de quedas em idosos longevos hipertensos na APS.",
      "raciocinioChave": "Correlacionar diretamente os dados da vinheta — idade avançada (83 anos) + PA 90x60 mmHg em uso de losartana + tonturas eventuais — ao risco imediato de queda.",
      "armadilhaBanca": "Não há pegadinha complexa; o distrator demência vascular tenta atrair candidatos que associam hipoperfusão crônica em idosos à cognição, ignorando o perigo agudo de queda."
    },
    "mapaDistratores": {
      "A": "Sem nexo clínico com os achados de hipotensão e tonturas apresentados.",
      "B": "Sem sintomas urinários ou correlação com hipertratamento anti-hipertensivo.",
      "D": "Confunde complicação crônica da hipertensão/aterosclerose com o risco imediato de hipotensão sintomática.",
      "E": "Ausência de sintomas afetivos na vinheta clínica."
    }
  },
  {
    "id": "q-enare-2020-2021-090",
    "code": "Q-ENARE2021-0090",
    "numeroOriginal": 90,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Medicina de Família e Comunidade",
    "subtema": "Prevenção Quaternária e Rastreamento Populacional",
    "temaSlug": "mp-mfc",
    "subtemaSlug": "mp-mfc-prevencao-quaternaria-e-rastreamento-populacional",
    "tags": [
      "rastreamento",
      "prevencao-quaternaria",
      "causas-externas",
      "check-up"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Um homem de 41 anos procura a unidade de saúde para atendimento de rotina. Deseja realizar exames médicos “para saber se está tudo bem”. Ao exame físico, o paciente apresenta: peso 90 kg, estatura: 1,80 m, PA: 140x90 mmHg nos dois braços. Ausculta cardíaca, pulmonar e exame abdominal normais. Pulsos periféricos simétricos e cheios. Sem outros achados. Qual alternativa melhor indica os exames necessários no momento e qual é a maior causa de mortalidade geral nessa faixa etária, respectivamente?",
    "gabaritoOficial": "C",
    "comentarioGeral": "Na consulta de rotina ('check-up') de um homem assintomático de 41 anos com sobrepeso (IMC = 90 / 1,80² = 27,8 kg/m²) e PA limítrofe/elevada em aferição isolada (140x90 mmHg), os exames de rastreamento cardiovascular e metabólico justificáveis incluem glicemia de jejum (rastreio de DM2 indicado por sobrepeso + fator de risco cardiovascular) e perfil lipídico (estratificação de risco cardiovascular). Solicitar hemograma completo, creatinina, potássio ou PSA de rotina sem indicação clínica específica gera sobrediagnóstico e desperdício (prevenção quaternária). Epidemiologicamente, na população masculina adulta jovem/de meia-idade inicial (faixa dos 20 aos 40–44 anos no Brasil), a principal causa de mortalidade geral são as causas externas (acidentes e violências).",
    "perolaClinica": "Check-up racional em homem de 41 anos com sobrepeso e PA 140x90 mmHg: glicemia de jejum e lipidograma (sem PSA ou hemograma indiscriminados); e até a faixa dos 40–44 anos no Brasil, causas externas lideram a mortalidade masculina.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Cadernos de Atenção Primária nº 29: Rastreamento",
      "DATASUS / SIM — Mortalidade Geral por Faixa Etária e Sexo no Brasil"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 23,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Glicemia de jejum e lipidograma. Doenças cardiovasculares.",
        "explanation": "Incorreta: Acerta os exames indicados (glicemia de jejum e lipidograma), mas erra a principal causa de mortalidade geral aos 41 anos, pois as causas externas ainda superam as doenças cardiovasculares nessa faixa etária masculina.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Hemograma completo, creatinina, potássio, glicemia, lipidograma e PSA. Doenças cardiovasculares.",
        "explanation": "Incorreta: Inclui exames sem indicação de rastreamento rotineiro em assintomático sem diagnóstico confirmado de HAS (hemograma e PSA aos 41 anos sem fatores de alto risco) e erra a principal causa de mortalidade nessa idade.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Glicemia de jejum e lipidograma. Causas externas.",
        "explanation": "Correta: Glicemia de jejum e lipidograma atendem ao rastreamento cardiometabólico racional diante de sobrepeso (IMC 27,8 kg/m²) e PA 140x90 mmHg, enquanto as causas externas representam a principal causa de mortalidade geral masculina nessa faixa etária.",
        "communityPct": 58.4
      },
      {
        "letter": "D",
        "text": "Hemograma completo, creatinina, potássio, glicemia, lipidograma e PSA. Causas externas.",
        "explanation": "Incorreta: Acerta as causas externas como maior mortalidade geral nessa idade, porém inclui hemograma, creatinina, potássio e PSA de forma indiscriminada em consulta de rotina sem diagnóstico firmado de HAS nem faixa etária para rastreamento prostático.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Nenhum exame está indicado. Doenças cardiovasculares.",
        "explanation": "Incorreta: Há indicação de rastreio de diabetes e dislipidemia pelo sobrepeso e PA elevada (além da reavaliação pressórica), e a maior causa de morte aos 41 anos não são as doenças cardiovasculares.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Rastreamento cardiometabólico racional (prevenção quaternária) e perfil de mortalidade masculina por faixa etária.",
      "raciocinioChave": "Calcular o IMC (27,8 kg/m² = sobrepeso) + notar PA 140x90 mmHg para indicar glicemia e lipidograma (rejeitando PSA aos 41 anos e hemograma/eletrólitos de rotina), e lembrar que causas externas lideram a mortalidade masculina jovem/adulta até ~44 anos.",
      "armadilhaBanca": "Assinalar A achando que doenças cardiovasculares já lideram a mortalidade aos 41 anos, ou marcar D por incluir creatinina/potássio assumindo diagnóstico definitivo de HAS a partir de uma única aferição."
    },
    "mapaDistratores": {
      "A": "Atribui incorretamente às doenças cardiovasculares a liderança da mortalidade geral masculina aos 41 anos.",
      "B": "Peca tanto pelo excesso de exames (hemograma e PSA sem indicação) quanto pelo erro epidemiológico sobre mortalidade.",
      "D": "Indica pacote excessivo de exames (incluindo PSA aos 41 anos e creatinina/potássio sem HAS confirmada).",
      "E": "Ignora a indicação de rastreio metabólico em adulto com sobrepeso e PA alterada e erra a principal causa de óbito."
    }
  },
  {
    "id": "q-enare-2020-2021-091",
    "code": "Q-ENARE2021-0091",
    "numeroOriginal": 91,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Medicina de Família e Comunidade",
    "subtema": "Método Clínico Centrado na Pessoa e Comunicação",
    "temaSlug": "mp-mfc",
    "subtemaSlug": "mp-mfc-metodo-clinico-centrado-na-pessoa-e-comunicacao",
    "tags": [
      "mccp",
      "sife",
      "comunicacao-clinica",
      "medicina-de-familia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "O Método Clínico Centrado na Pessoa (MCCP) é um dos modelos de abordagem à consulta, sendo considerado um método que engloba e sistematiza diversos aspectos positivos das diferentes formas de abordagem aos problemas de saúde. Quanto ao MCCP, assinale a alternativa correta.",
    "gabaritoOficial": "D",
    "comentarioGeral": "O Método Clínico Centrado na Pessoa (MCCP), proposto por Moira Stewart e colaboradores, estrutura-se atualmente em quatro componentes interativos (anteriormente seis): (1) Explorando a saúde, a doença e a experiência da doença — investigando a dimensão biomédica (disease) e os Sentimentos, Ideias, impacto na Funcionalidade e Expectativas (acrônimo SIFE) quanto à experiência do adoecimento (illness); (2) Entendendo a pessoa como um todo (contexto próximo e distante); (3) Elaborando um projeto comum de manejo; e (4) Intensificando a relação entre a pessoa e o médico.",
    "perolaClinica": "1º componente do MCCP: explorar a doença e a experiência da doença por meio do SIFE (Sentimentos, Ideias, Funcionalidade e Expectativas).",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Stewart M et al. — Medicina Centrada na Pessoa: Transformando o Método Clínico (3ª ed.)",
      "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 23,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Seu primeiro componente é “sendo realista”, o que pode ser exemplificado pela consciência do médico que seus recursos são limitados e que não será possível resolver todos os problemas que lhe forem apresentados ao longo dos atendimentos.",
        "explanation": "Incorreta: 'Sendo realista' correspondia ao antigo 6º componente (atualmente incorporado aos demais e não é o 1º componente).",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Um dos seus componentes é “considerar a pessoa como um todo”, ou seja, realizar exame físico completo em todas as consultas sem esquecer qualquer órgão ou sistema.",
        "explanation": "Incorreta: 'Entender a pessoa como um todo' refere-se à compreensão integral da história de vida, família, trabalho, cultura e contexto socioambiental do indivíduo, e não à realização mecânica de exame físico completo de todos os sistemas.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Trata-se de um checklist a ser realizado a cada consulta, a fim de abarcar todos os componentes e realizar adequada revisão de sintomas e sistemas, bem como os fatores socioeconômicos relacionados ao agravo à saúde.",
        "explanation": "Incorreta: O MCCP não é um roteiro rígido tipo checklist aplicável de forma padronizada; trata-se de uma postura clínica flexível guiada pelas prioridades do encontro.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Seu primeiro componente é “explorando a doença e a experiência da doença”, em que são abordados os sentimentos, ideias, impacto na funcionalidade e quais as expectativas do paciente no processo de adoecimento.",
        "explanation": "Correta: O primeiro componente do MCCP consiste em explorar a saúde, a doença e a experiência da doença, investigando Sentimentos, Ideias, Funcionalidade e Expectativas (SIFE).",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "Tal método é exclusivo no atendimento de pacientes com queixas de saúde mental, tendo pouco ou nenhum valor no acompanhamento de problemas orgânicos.",
        "explanation": "Incorreta: O MCCP aplica-se a qualquer cenário clínico e a todos os tipos de agravos (agudos, crônicos, orgânicos, mentais e preventivos), melhorando adesão e desfechos.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Componentes e aplicação do Método Clínico Centrado na Pessoa (MCCP).",
      "raciocinioChave": "Identificar a definição literal do 1º componente do MCCP (doença + experiência da doença via SIFE) e rejeitar caricaturas comuns (checklist, exame físico completo sistemático, uso exclusivo em saúde mental).",
      "armadilhaBanca": "Confundir 'entender a pessoa como um todo' (B) com 'examinar o corpo inteiro' no exame físico."
    },
    "mapaDistratores": {
      "A": "Confunde a numeração e o escopo de 'sendo realista' (antigo 6º componente) com o 1º componente.",
      "B": "Reduz a integralidade contextual do 2º componente ao exame físico biomédico cabeça-aos-pés.",
      "C": "Transforma um método flexível de comunicação e cuidado em checklist burocrático.",
      "E": "Restringe erroneamente a utilidade do MCCP à saúde mental."
    }
  },
  {
    "id": "q-enare-2020-2021-092",
    "code": "Q-ENARE2021-0092",
    "numeroOriginal": 92,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Epidemiologia e Bioestatística",
    "subtema": "Vieses, Confundimento e Bioestatística",
    "temaSlug": "mp-epidemio",
    "subtemaSlug": "mp-epidemio-vieses-confundimento-e-bioestatistica",
    "tags": [
      "rastreamento",
      "vies-de-tempo-de-duracao",
      "sobrediagnostico",
      "vieses-epidemiologicos"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Tendo em vista os programas de rastreamento e seus possíveis vieses, assinale a alternativa correta.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Na avaliação da efetividade dos programas de rastreamento, três vieses clássicos distorcem a percepção de benefício: (1) viés de tempo de antecipação (lead-time bias), em que o diagnóstico precoce apenas antecipa o relógio diagnóstico sem postergar o óbito, inflando artificialmente a taxa de sobrevida em 5 anos; (2) viés de tempo de duração (length-time bias), em que testes periódicos capturam preferencialmente tumores de evolução lenta e melhor prognóstico, tratando evoluções heterogêneas da história natural como homogêneas; e (3) sobrediagnóstico, que detecta lesões reais que jamais causariam sintomas ou morte na vida do paciente (não sendo um falso-positivo do teste).",
    "perolaClinica": "Viés de tempo de duração (length bias): o rastreamento flagra mais casos indolentes de longa fase pré-clínica; já o aumento artificial da sobrevida em 5 anos sem queda de mortalidade reflete viés de antecipação (lead-time).",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Cadernos de Atenção Primária nº 29: Rastreamento",
      "Fletcher RH, Fletcher SW — Epidemiologia Clínica: Elementos Essenciais"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 24,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "O diagnóstico precoce através do rastreamento é capaz de alterar o desfecho, independentemente da eficácia do tratamento.",
        "explanation": "Incorreta: O diagnóstico precoce só altera o desfecho clínico se houver tratamento efetivo na fase pré-clínica que modifique o prognóstico em relação ao tratamento instituído após os sintomas.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "Em casos de sobrediagnóstico, o principal erro é a falha no diagnóstico, podendo ser considerada como um falso-positivo do rastreamento.",
        "explanation": "Incorreta: O sobrediagnóstico detecta uma doença biologicamente verdadeira que não evoluiria para desfecho clínico relevante ou morte, diferenciando-se do falso-positivo (em que o indivíduo não tem a doença).",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "O rastreamento deve, preferencialmente, ser realizado para condições que não apresentem fases pré-clínicas bem conhecidas, aumentando o impacto sobre a morbimortalidade.",
        "explanation": "Incorreta: Para que o rastreamento seja viável e eficaz, a condição-alvo deve justamente possuir uma fase pré-clínica detectável bem conhecida e suficientemente longa.",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "Ao avaliarmos a eficácia de um determinado programa de rastreamento, a forma mais confiável de descrever sua efetividade é a diferença na sobrevida em 5 anos.",
        "explanation": "Incorreta: A taxa de sobrevida em 5 anos é vulnerável ao viés de tempo de antecipação (lead-time bias); o desfecho padrão-ouro para medir efetividade real do rastreamento é a redução da mortalidade específica na população rastreada em ensaios randomizados.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "No viés de tempo de duração, há erro ao considerar como homogêneas evoluções heterogêneas na dita “história natural das doenças”.",
        "explanation": "Correta: O viés de tempo de duração decorre justamente da heterogeneidade biológica da história natural das doenças (casos indolentes versus agressivos), favorecendo a detecção dos casos mais lentos pelo rastreamento periódico.",
        "communityPct": 36.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Vieses clássicos de programas de rastreamento (antecipação, duração e sobrediagnóstico).",
      "raciocinioChave": "Distinguir entre sobrediagnóstico (doença real indolente ≠ falso-positivo), viés de tempo de antecipação (invalida sobrevida em 5 anos) e viés de tempo de duração (seleção de cursos clínicos mais lentos).",
      "armadilhaBanca": "Assinalar D por lembrar que 'sobrevida em 5 anos' é muito citada em oncologia, sem lembrar que ela sofre diretamente com o viés de tempo de antecipação (lead-time)."
    },
    "mapaDistratores": {
      "A": "Ignora que rastreamento sem tratamento eficaz precoce apenas gera diagnóstico antecipado e ansiedade sem melhorar prognóstico.",
      "B": "Confunde sobrediagnóstico (achado histopatológico real sem relevância clínica futura) com resultado falso-positivo.",
      "C": "Inverte um dos critérios de Wilson e Jungner para rastreamento (exige fase pré-clínica reconhecível).",
      "D": "Propõe medida sujeita ao viés de tempo de antecipação (sobrevida em 5 anos) em vez da mortalidade específica."
    }
  },
  {
    "id": "q-enare-2020-2021-093",
    "code": "Q-ENARE2021-0093",
    "numeroOriginal": 93,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Medicina de Família e Comunidade",
    "subtema": "Prevenção Quaternária e Rastreamento Populacional",
    "temaSlug": "mp-mfc",
    "subtemaSlug": "mp-mfc-prevencao-quaternaria-e-rastreamento-populacional",
    "tags": [
      "prevencao-quaternaria",
      "supermedicalizacao",
      "iatrogenia",
      "medicina-de-familia"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Tendo em vista os quatro domínios da prevenção na prática clínica, assinale a alternativa que melhor define o conceito de prevenção quaternária.",
    "gabaritoOficial": "D",
    "comentarioGeral": "A prevenção quaternária, conceituada pelo médico de família belga Marc Jamoulle e adotada pela WONCA, define-se como a ação realizada para identificar um paciente ou população em risco de supermedicalização, protegendo-os de intervenções médicas excessivas (diagnósticas ou terapêuticas) e sugerindo procedimentos científica e eticamente aceitáveis.",
    "perolaClinica": "Prevenção quaternária (Jamoulle) = identificar quem está em risco de supermedicalização, proteger contra intervenções excessivas e oferecer alternativas éticas e baseadas em evidências.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Jamoulle M — Quaternary prevention, an answer of family doctors to overmedicalization (Int J Health Policy Manag, 2015)",
      "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 24,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "Trata-se da situação na qual o médico e a equipe de saúde realizam a prevenção a nível quaternário, ou seja, a instituição de medidas profiláticas contra escaras, broncoaspiração, infecções e outras no ambiente de Terapia Intensiva.",
        "explanation": "Incorreta: 'Nível quaternário' não se refere ao ambiente de UTI nem à complexidade hospitalar; medidas contra escaras e infecções em pacientes já internados compõem prevenção de complicações ou segurança assistencial, não a prevenção quaternária de Jamoulle.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "Trata-se da ação realizada para evitar ou remover a causa de um problema em um indivíduo ou população antes que ele se manifeste, como na imunização.",
        "explanation": "Incorreta: Descreve a definição clássica de prevenção primária (como imunização e saneamento antes do surgimento da doença).",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Trata-se da busca por um problema de saúde em estágio inicial, facilitando a cura, reduzindo ou prevenindo que se espalhe ou cause efeitos de longo prazo.",
        "explanation": "Incorreta: Descreve a definição de prevenção secundária (detecção e tratamento em estágio inicial/rastreamento).",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Trata-se da ação feita para identificar um paciente ou população em risco de supermedicalização, para protegê-los de uma intervenção médica excessiva e sugerir procedimentos científica e eticamente aceitáveis.",
        "explanation": "Correta: Reproduz com exatidão a definição oficial da WONCA/Marc Jamoulle para prevenção quaternária.",
        "communityPct": 76.5
      },
      {
        "letter": "E",
        "text": "Trata-se da ação realizada para reduzir os efeitos crônicos de um problema de saúde do indivíduo ou da população, minimizando o prejuízo funcional em consequência de um problema de saúde agudo ou crônico, incluindo a reabilitação.",
        "explanation": "Incorreta: Descreve a definição clássica de prevenção terciária (redução de sequelas crônicas e reabilitação funcional).",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Definição conceitual dos quatro níveis de prevenção clínica (primária, secundária, terciária e quaternária).",
      "raciocinioChave": "Reconhecer a definição literal de prevenção quaternária (proteção contra supermedicalização) e mapear os outros três distratores aos níveis primário (B), secundário (C) e terciário (E).",
      "armadilhaBanca": "Associar o adjetivo 'quaternária' ao nível hospitalar de alta complexidade/UTI (alternativa A)."
    },
    "mapaDistratores": {
      "A": "Confunde o conceito preventivo de Jamoulle com nível terciário/quaternário de complexidade hospitalar (UTI).",
      "B": "Define prevenção primária.",
      "C": "Define prevenção secundária.",
      "E": "Define prevenção terciária."
    }
  },
  {
    "id": "q-enare-2020-2021-094",
    "code": "Q-ENARE2021-0094",
    "numeroOriginal": 94,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Medicina de Família e Comunidade",
    "subtema": "Método Clínico Centrado na Pessoa e Comunicação",
    "temaSlug": "mp-mfc",
    "subtemaSlug": "mp-mfc-metodo-clinico-centrado-na-pessoa-e-comunicacao",
    "tags": [
      "modelo-transteorico",
      "entrevista-motivacional",
      "contemplacao",
      "mudanca-de-comportamento"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Para adequado controle dos agravos crônicos à saúde, é de fundamental importância a corresponsabilização da pessoa. Para tanto, nem sempre a educação em saúde é suficiente, sendo úteis, por exemplo, as estratégias motivacionais. Tendo tal conceito em mente, considere a seguinte situação clínica: Senhor João é um homem de 55 anos, em acompanhamento por hipertensão há cerca de 2 anos, com bom controle. Nunca fumou e é aderente ao tratamento medicamentoso, porém mantémse sedentário. Ao conversar com ele novamente, seu médico identifica que o senhor João reconhece que o sedentarismo é um problema e ele está considerando iniciar atividade física, porém diz não ter tempo. Acha que conseguirá iniciar caminhadas quando tirar férias do trabalho, o que deve ocorrer em cerca de 4 meses. Tendo em vista tal situação e os Estágios de Mudança de Comportamento do Modelo Transteórico, em qual estágio motivacional o senhor João está, no que diz respeito à prática de atividade física?",
    "gabaritoOficial": "B",
    "comentarioGeral": "No Modelo Transteórico dos Estágios de Mudança de Comportamento (Prochaska e DiClemente), os estágios incluem: (1) Pré-contemplação (não reconhece problema ou não pensa em mudar nos próximos 6 meses); (2) Contemplação (reconhece que há um problema e considera mudar, porém persiste ambivalente — 'quero, mas não tenho tempo' — sem plano imediato para os próximos 30 dias, projetando algo para daqui a ~4 meses); (3) Preparação (já decidiu mudar no futuro próximo, geralmente em até 30 dias, dando pequenos passos concretos); (4) Ação (mudança comportamental efetivamente em curso há menos de 6 meses); e (5) Manutenção (sustentação do novo hábito por ≥ 6 meses).",
    "perolaClinica": "Reconhece o problema + ambivalência + intenção vaga para os próximos meses (> 30 dias, ex.: férias daqui a 4 meses) = Contemplação (na Preparação, a mudança é planejada para ≤ 30 dias).",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Prochaska JO, DiClemente CC — Stages and processes of self-change of smoking: toward an integrative model of change",
      "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 25,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Pré-contemplação, pois, embora tenha identificado o sedentarismo como problema, ainda não tem uma data exata para iniciar a prática de atividade física.",
        "explanation": "Incorreta: Na pré-contemplação, o paciente não percebe ou minimiza o problema e não cogita mudar em um horizonte próximo; o Sr. João já reconhece o sedentarismo como problema e planeja refletir sobre mudança.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Contemplação, pois admite que há um problema, porém apresenta um comportamento ambivalente e considera adotar mudanças eventualmente.",
        "explanation": "Correta: O Sr. João reconhece o problema e cogita iniciar caminhadas nas férias (daqui a ~4 meses), mas mantém ambivalência ('diz não ter tempo'), o que define o estágio de contemplação.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "Preparação, pois já definiu quando deve iniciar atividade física e criou condições para mudar o comportamento.",
        "explanation": "Incorreta: O estágio de preparação exige compromisso prático e plano estruturado para iniciar a mudança no curto prazo (habitualmente nos próximos 30 dias), o que não ocorre quando o paciente adia para 4 meses sem medidas preparatórias.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Ação, pois o planejamento para a prática de atividade física é a primeira mudança necessária na mudança do comportamento.",
        "explanation": "Incorreta: O estágio de ação só se caracteriza quando o paciente já está realizando a mudança comportamental (praticando atividade física) há menos de 6 meses.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Manutenção, pois não alterou seu comportamento sedentário, mantendo-se inativo.",
        "explanation": "Incorreta: O estágio de manutenção refere-se à sustentação contínua do comportamento já modificado (exercício regular há mais de 6 meses), e não à manutenção do sedentarismo.",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Estágios de Mudança de Comportamento do Modelo Transteórico de Prochaska e DiClemente.",
      "raciocinioChave": "Identificar o reconhecimento do problema + ambivalência ('não tem tempo') + horizonte temporal distante (~4 meses) como marcadores clássicos da Contemplação, diferenciando-a da Preparação (≤ 30 dias).",
      "armadilhaBanca": "Classificar como Preparação (C) pelo fato de o paciente mencionar um marco futuro ('férias em 4 meses') ou confundir Manutenção (E) com 'manter-se sedentário'."
    },
    "mapaDistratores": {
      "A": "Descreve erroneamente o paciente como pré-contemplativo, embora ele já reconheça o sedentarismo como problema.",
      "C": "Superestima uma intenção vaga para daqui a 4 meses como estágio de preparação (que demanda plano concreto em até 30 dias).",
      "D": "Confunde cogitação/planejamento futuro com ação comportamental efetiva.",
      "E": "Interpreta literalmente 'manter-se inativo' como estágio de manutenção."
    }
  },
  {
    "id": "q-enare-2020-2021-095",
    "code": "Q-ENARE2021-0095",
    "numeroOriginal": 95,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Atenção Primária à Saúde e ESF",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-atencao-primaria-a-saude-e-esf",
    "tags": [
      "nutricao-clinica",
      "imc-no-idoso",
      "atencao-primaria",
      "promocao-da-saude"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A promoção da alimentação saudável é fundamental para a saúde pública, e ações que visem promovê-la devem levar em conta os nutrientes e as especificidades nutricionais de cada faixa etária, sendo diferentes conforme idade, sexo, grau de atividade física e diferentes situações da vida, como a gestação. Nesse contexto, em relação às seguintes orientações essenciais em nutrição, assinale a alternativa correta.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Na avaliação nutricional ao longo do ciclo de vida adotada pelo Ministério da Saúde (SISVAN / Cadernos de Atenção Básica), os idosos apresentam redução fisiológica da absorção de alguns micronutrientes, mas ainda sem consenso para alteração generalizada das ingestões dietéticas de referência; contudo, os pontos de corte do Índice de Massa Corporal (IMC) no idoso (critérios de Lipschitz adotados pelo MS) diferem dos adultos jovens: < 22 kg/m² indica baixo peso, 22 a 27 kg/m² eutrofia e > 27 kg/m² sobrepeso, considerando as alterações de composição corporal e estatura dessa faixa etária.",
    "perolaClinica": "Pontos de corte do IMC em idosos (Lipschitz / MS): < 22 kg/m² (baixo peso), 22–27 kg/m² (eutrófico) e > 27 kg/m² (sobrepeso).",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Orientações para a Coleta e Análise de Dados Antropométricos em Serviços de Saúde (SISVAN)",
      "Ministério da Saúde — Guia Alimentar para a População Brasileira"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 25,
    "hasPdfFigure": false,
    "taxaAcertoBase": 36.8,
    "taxaAcertoGlobal": 36.8,
    "alternativas": [
      {
        "letter": "A",
        "text": "As mulheres que desejam engravidar devem ser aconselhadas a comer alimentos ricos em ferro-heme, como carnes e ovos. Além de consumir alimentos fontes de ferro na forma férrica, associados ao consumo de alimentos fontes de vitamina C, o que reduz a forma férrica à ferrosa e melhora a absorção. O período mais crítico em relação às necessidades nutricionais de ferro é o primeiro trimestre.",
        "explanation": "Incorreta: Na gestação, o período de maior demanda nutricional de ferro corresponde ao 2º e 3º trimestres (pela expansão da volemia/massa eritrocitária materna e crescimento fetal), e não ao primeiro trimestre.",
        "communityPct": 15.8
      },
      {
        "letter": "B",
        "text": "Os cuidadores das crianças devem ser orientados a evitar a oferta de alimentos com alta densidade calórica, como bebidas pobres em nutrientes (refrigerantes, sucos artificiais), açúcar, doces em geral, salgadinhos, achocolatados, gelatinas e outras guloseimas antes dos dois anos de vida. O consumo de alimentos ricos em gordura, como frituras, bolachas recheadas, sorvetes e embutidos, embora desaconselhável, não está relacionado ao fato das crianças preferirem esses alimentos em substituição à alimentação básica.",
        "explanation": "Incorreta: O consumo precoce de alimentos ultraprocessados ricos em açúcares e gorduras está diretamente associado à perda de interesse e substituição da alimentação básica saudável da criança.",
        "communityPct": 15.8
      },
      {
        "letter": "C",
        "text": "No período da adolescência, há um crescimento rápido e aumento da necessidade energética, porém não nas necessidades de cálcio ou ferro.",
        "explanation": "Incorreta: Durante o estirão puberal da adolescência há aumento expressivo não apenas das necessidades energéticas, mas também das demandas de cálcio (mineralização óssea) e ferro (expansão muscular, volemia e menarca).",
        "communityPct": 15.8
      },
      {
        "letter": "D",
        "text": "Na avaliação do adulto, existem alguns métodos para avaliação da gordura abdominal. A OMS orienta a medida da circunferência abdominal no ponto médio entre o último rebordo costal e a crista ilíaca. A relação cintura/quadril consiste em um bom indicador complementar que tem boa correlação com a gordura abdominal e associação com o risco de morbimortalidade. Considera-se como risco para doenças cardiovasculares valores de relação cintura/quadril > 1 para mulheres e > 0,85 para homens.",
        "explanation": "Incorreta: Os valores de referência de risco cardiovascular da relação cintura/quadril estão invertidos na alternativa — pela OMS, o risco aumentado define-se por RCQ > 0,85 para mulheres e > 0,90 (ou > 1,0 em alguns referenciais) para homens.",
        "communityPct": 15.8
      },
      {
        "letter": "E",
        "text": "Existem evidências de que a absorção de certos nutrientes diminui com a idade. No entanto ainda não existem evidências suficientes de que os valores recomendados de nutrientes devam ser diminuídos ou aumentados para idosos. Os pontos de corte de IMC, entretanto, são diferentes para a população idosa, sendo IMC < 22 classificado como baixo peso, de 22 a 27 como eutrófico e > 27 como sobrepeso.",
        "explanation": "Correta: Apesar da menor absorção de certos nutrientes com o envelhecimento sem alteração consensual de todas as metas diárias, o Ministério da Saúde adota pontos de corte específicos de IMC para idosos (< 22 baixo peso, 22–27 eutrófico e > 27 sobrepeso).",
        "communityPct": 36.8
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Recomendações nutricionais e parâmetros antropométricos ao longo dos ciclos de vida na Atenção Primária (SISVAN/MS).",
      "raciocinioChave": "Detectar um erro específico em cada distrator (demanda de ferro no 2º/3º trimestres gestacionais; preferência infantil por ultraprocessados substituindo comida básica; aumento de cálcio/ferro na adolescência; inversão dos pontos de corte sexo-específicos da RCQ) e confirmar os pontos de corte de IMC no idoso (< 22 / 22–27 / > 27).",
      "armadilhaBanca": "Enunciado e alternativas longas escondem inversões pontuais no final das frases A, B e D (como 'primeiro trimestre' e 'RCQ > 1 para mulheres e > 0,85 para homens')."
    },
    "mapaDistratores": {
      "A": "Erra o período crítico gestacional do ferro (1º trimestre em vez do 2º e 3º trimestres).",
      "B": "Nega no final da frase a substituição da alimentação saudável pelos ultraprocessados na infância.",
      "C": "Nega equivocadamente o aumento da demanda de cálcio e ferro no estirão da adolescência.",
      "D": "Inverte os pontos de corte masculino e feminino da relação cintura/quadril."
    }
  },
  {
    "id": "q-enare-2020-2021-096",
    "code": "Q-ENARE2021-0096",
    "numeroOriginal": 96,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Atenção Primária à Saúde e ESF",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-atencao-primaria-a-saude-e-esf",
    "tags": [
      "atividade-fisica",
      "sedentarismo",
      "doencas-cardiovasculares",
      "promocao-da-saude"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "A atenção primária à saúde tem grande potencial para estimular a prática de atividade física. Sobre esse assunto, assinale a alternativa correta.",
    "gabaritoOficial": "A",
    "comentarioGeral": "O sedentarismo constitui um dos principais fatores de risco modificáveis para doenças cardiovasculares (doença arterial coronariana, AVC, hipertensão arterial), diabetes mellitus tipo 2, osteoporose e diversas neoplasias (como câncer de mama e cólon). A prescrição e o estímulo à atividade física regular na Atenção Primária devem seguir as diretrizes da OMS (mínimo de 150–300 minutos/semana de atividade aeróbica moderada para adultos, com benefícios adicionais quando ampliada, perdidos progressivamente caso haja interrupção).",
    "perolaClinica": "Sedentarismo é fator de risco maior para doenças cardiovasculares; a prática regular previne também câncer (mama/cólon) e osteoporose, e seus benefícios dependem da continuidade.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "WHO Guidelines on Physical Activity and Sedentary Behaviour (2020)",
      "Ministério da Saúde — Guia de Atividade Física para a População Brasileira"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 26,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "O sedentarismo é um fator de risco importante para doenças cardiovasculares.",
        "explanation": "Correta: O sedentarismo é um fator de risco independente e de grande impacto para o desenvolvimento e mortalidade por doenças cardiovasculares.",
        "communityPct": 76.5
      },
      {
        "letter": "B",
        "text": "Várias doenças apresentam melhora com a prática de atividade física, como diabetes melito e hipertensão arterial, porém outras, como osteoporose e câncer, não são afetadas por essa prática.",
        "explanation": "Incorreta: A atividade física regular também exerce efeito protetor e terapêutico comprovado na prevenção/manejo da osteoporose (exercícios resistidos/impacto) e reduz o risco de vários cânceres, como mama e colorretal.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "Os benefícios da atividade física são sustentados, ou seja, mesmo com a sua interrupção, seus efeitos são permanentes.",
        "explanation": "Incorreta: Os benefícios metabólicos, musculoesqueléticos e cardiovasculares da atividade física não são permanentes; ocorrem perdas progressivas (destreinamento) após a interrupção do exercício.",
        "communityPct": 5.9
      },
      {
        "letter": "D",
        "text": "Não é necessária qualquer avaliação médica na atenção primária previamente à prática de atividade física, sendo que a imposição dessa condição diminui a aderência e dificulta o início da prática de exercícios.",
        "explanation": "Incorreta: Embora indivíduos assintomáticos de baixo risco possam iniciar atividades leves a moderadas sem propedêutica extensa, pacientes com sintomas ou fatores de risco cardiovasculares/comorbidades necessitam avaliação clínica prévia para segurança da prescrição.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "Vários estudos demonstram o benefício da prática de atividade física moderada, 30 minutos por dia, 5 vezes por semana. Não havendo benefício adicional no aumento dessa quantidade.",
        "explanation": "Incorreta: A meta de 150 minutos semanais (30 min, 5x/semana) representa o patamar mínimo recomendado pela OMS para adultos, havendo benefícios adicionais à saúde ao se progredir até 300 minutos/semana de atividade moderada.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Impacto clínico do sedentarismo e princípios da prescrição de atividade física na APS.",
      "raciocinioChave": "Identificar o papel inequívoco do sedentarismo como fator de risco cardiovascular e descartar mitos comuns sobre permanência dos ganhos após interrupção, ausência de efeito em osteoporose/câncer e teto de 150 min/semana.",
      "armadilhaBanca": "Assinalar D por lembrar que a APS estimula atividade física sem exigir exames cardiológicos complexos em todos os pacientes, confundindo triagem clínica mínima com ausência de necessidade de avaliação médica."
    },
    "mapaDistratores": {
      "B": "Desconsidera os benefícios bem documentados do exercício físico sobre densidade mineral óssea e prevenção oncológica.",
      "C": "Assume incorretamente que adaptações fisiológicas do exercício permanecem indefinidamente após cessar a prática.",
      "D": "Generaliza a dispensa absoluta de avaliação médica prévia para qualquer perfil de paciente na APS.",
      "E": "Confunde a recomendação mínima (150 min/semana) com um limite máximo sem benefício adicional."
    }
  },
  {
    "id": "q-enare-2020-2021-097",
    "code": "Q-ENARE2021-0097",
    "numeroOriginal": 97,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "SUS, Políticas Públicas e Gestão em Saúde",
    "subtema": "Redes de Atenção à Saúde e Regulação",
    "temaSlug": "mp-sus",
    "subtemaSlug": "mp-sus-redes-de-atencao-a-saude-e-regulacao",
    "tags": [
      "reabilitacao",
      "fisioterapia",
      "pos-ave",
      "atencao-primaria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Senhor José, 70 anos, IMC 38 kg/m², sedentário, hipertenso (controlado com medicação), sofreu um acidente vascular encefálico (AVE) há 9 meses, apresentando como sequela redução da força em dimídio esquerdo. Desde o AVE, tem caminhado com dificuldade e refere perda de equilíbrio e algumas quedas. Nega alterações na sensibilidade. Além disso, tem queixa de lombalgia há cerca de 20 anos. Nunca realizou fisioterapia. Tendo em vista esse caso, assinale a alternativa correta.",
    "gabaritoOficial": "C",
    "comentarioGeral": "A reabilitação após Acidente Vascular Encefálico (AVE) deve ser iniciada precocemente, mas não possui prazo de validade aos 6 meses: pacientes em fase crônica (como há 9 meses do evento, com hemiparesia, desequilíbrio e quedas), especialmente quando nunca realizaram fisioterapia e apresentam dor lombar crônica associada, beneficiam-se significativamente de reabilitação multiprofissional com melhora de força muscular, equilíbrio, controle álgico, prevenção de quedas e ganho de autonomia funcional.",
    "perolaClinica": "Mesmo após 6 meses de AVE (fase crônica), a fisioterapia promove recuperação funcional, melhora de equilíbrio, fortalecimento e redução do risco de quedas.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Diretrizes de Atenção à Reabilitação da Pessoa com Acidente Vascular Cerebral",
      "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 26,
    "hasPdfFigure": false,
    "taxaAcertoBase": 76.5,
    "taxaAcertoGlobal": 76.5,
    "alternativas": [
      {
        "letter": "A",
        "text": "O senhor José não deve ser encaminhado à fisioterapia, pois esta é destinada especialmente em casos agudos, não tendo benefício para as suas condições.",
        "explanation": "Incorreta: A fisioterapia não se restringe a quadros agudos; tem papel fundamental na reabilitação de sequelas neurológicas crônicas e de lombalgia de longa duração.",
        "communityPct": 5.9
      },
      {
        "letter": "B",
        "text": "O senhor José pode ser encaminhado à fisioterapia, mas apenas para controle da dor lombar, pois não há benefícios na realização de fisioterapia após 6 meses de AVE.",
        "explanation": "Incorreta: Embora o maior ganho espontâneo ocorra nos primeiros meses pós-AVE, a neuroplasticidade e o treinamento motor continuam promovendo benefícios clínicos e funcionais após 6 meses, sobretudo em quem nunca recebeu reabilitação.",
        "communityPct": 5.9
      },
      {
        "letter": "C",
        "text": "O senhor José pode ser encaminhado à fisioterapia, podendo obter como benefícios melhora da dor, do equilíbrio, fortalecimento muscular e ganho de autonomia.",
        "explanation": "Correta: O encaminhamento à fisioterapia (ou equipe multiprofissional/CER na Rede de Atenção) proporciona alívio da lombalgia, treino de equilíbrio, fortalecimento muscular, prevenção de quedas e maior independência.",
        "communityPct": 76.5
      },
      {
        "letter": "D",
        "text": "O senhor José pode ser encaminhado à fisioterapia, porém isso apenas evitará a progressão do caso, não sendo possível a sua melhoria.",
        "explanation": "Incorreta: Além de prevenir declínio adicional e quedas, a reabilitação fisioterapêutica possibilita ganhos reais de força, marcha, equilíbrio e funcionalidade.",
        "communityPct": 5.9
      },
      {
        "letter": "E",
        "text": "O senhor José não deve ser encaminhado à fisioterapia, pois, antes disso, é necessário que deixe de ser sedentário e inicie a prática de caminhadas.",
        "explanation": "Incorreta: Exigir caminhadas autônomas antes da fisioterapia em idoso obeso com hemiparesia, desequilíbrio e quedas recentes expõe o paciente a risco elevado de fraturas; a fisioterapia justamente habilita a marcha segura.",
        "communityPct": 5.9
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Indicação e benefícios da reabilitação fisioterapêutica pós-AVE crônico e dor crônica na rede de atenção.",
      "raciocinioChave": "Rejeitar a ideia niilista de que não há melhora após 6 meses de AVE ou em doenças crônicas e indicar fisioterapia visando autonomia, equilíbrio, força e alívio da dor.",
      "armadilhaBanca": "A alternativa B tenta confundir o candidato com a noção de que o platô neurológico pós-AVE ocorre entre 3 e 6 meses, sugerindo erroneamente ausência de benefício da fisioterapia após 6 meses."
    },
    "mapaDistratores": {
      "A": "Restringe equivocadamente a fisioterapia apenas à fase aguda.",
      "B": "Confunde a janela de maior velocidade de recuperação precoce (até 6 meses) com impossibilidade de ganho funcional posterior.",
      "D": "Subestima o potencial de melhora clínica ativa da reabilitação.",
      "E": "Impõe condição insegura (caminhar antes da fisioterapia) a paciente já com quedas e hemiparesia."
    }
  },
  {
    "id": "q-enare-2020-2021-098",
    "code": "Q-ENARE2021-0098",
    "numeroOriginal": 98,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Saúde do Trabalhador",
    "subtema": "Acidentes de Trabalho, CAT e Schilling",
    "temaSlug": "mp-trabalho",
    "subtemaSlug": "mp-trabalho-acidentes-de-trabalho-cat-e-schilling",
    "tags": [
      "saude-do-trabalhador",
      "cat",
      "doenca-profissional",
      "schilling"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Em relação à Saúde do Trabalhador e à Comunicação de Acidente de Trabalho (CAT), assinale a alternativa correta.",
    "gabaritoOficial": "B",
    "comentarioGeral": "Na legislação previdenciária brasileira (Lei nº 8.213/1991, art. 20) e na classificação de Schilling (grupo I), a doença profissional é aquela produzida ou desencadeada pelo exercício do trabalho peculiar a determinada atividade e constante da relação elaborada pelo Ministério do Trabalho/Previdência; por isso, seu nexo causal é presumido por lei, prescindindo de comprovação específica do nexo causal — basta comprovar o exercício da profissão (ao contrário da doença do trabalho/grupo II de Schilling, que exige demonstração do nexo com as condições especiais em que o trabalho é realizado).",
    "perolaClinica": "Doença profissional (Schilling I) = típica de determinada profissão, nexo causal presumido (prescinde de prova específica de nexo); doença do trabalho (Schilling II) = ligada às condições de trabalho, exige comprovação do nexo.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Brasil — Lei nº 8.213/1991 (Planos de Benefícios da Previdência Social, arts. 19–22)",
      "Ministério da Saúde — Cadernos de Atenção Básica nº 41: Saúde do Trabalhador e da Trabalhadora"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 27,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Não é do âmbito da atenção primária à saúde o atendimento à saúde do trabalhador, não podendo o médico de família e comunidade preencher uma CAT.",
        "explanation": "Incorreta: A Saúde do Trabalhador integra a Atenção Primária à Saúde no SUS, e qualquer médico assistente (inclusive o Médico de Família e Comunidade) pode e deve preencher a parte médica da Comunicação de Acidente de Trabalho (CAT).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Define-se como doença profissional um subtipo de doença ocupacional que é resultado do exercício de uma determinada profissão, prescindindo para sua comprovação o nexo causal, bastando a comprovação do exercício da atividade.",
        "explanation": "Correta: Conforme a Lei nº 8.213/1991, a doença profissional decorre do exercício peculiar de determinada atividade, tendo nexo causal presumido que prescinde de comprovação específica além do exercício da profissão.",
        "communityPct": 58.4
      },
      {
        "letter": "C",
        "text": "Define-se como acidente de trajeto aquele ocorrido durante o deslocamento do trabalhador dentro do ambiente da empresa.",
        "explanation": "Incorreta: O acidente de trajeto é aquele ocorrido no percurso da residência para o local de trabalho ou vice-versa; acidentes ocorridos dentro do ambiente da empresa configuram acidentes de trabalho típicos.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Apesar do sigilo profissional, caso a empresa solicite, o médico pode incluir o diagnóstico literal ou CID-10 no atestado do paciente, sem a necessidade da aprovação do trabalhador.",
        "explanation": "Incorreta: Pelo Código de Ética Médica, a inclusão de diagnóstico literal ou código da CID-10 em atestados médicos depende obrigatoriamente da autorização expressa do paciente, mesmo quando solicitada pelo empregador.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "O acidente ocorrido com o trabalhador fora do local e do horário de trabalho não pode ser equiparado ao acidente de trabalho, mesmo na execução de ordem ou na realização de serviço sob autoridade da empresa.",
        "explanation": "Incorreta: O acidente ocorrido fora do local e horário de trabalho durante execução de ordem ou realização de serviço sob autoridade da empresa é legalmente equiparado a acidente de trabalho (Lei nº 8.213/1991, art. 21).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Conceitos legais de doença profissional, acidente de trajeto, equiparação e emissão da CAT na Lei nº 8.213/1991.",
      "raciocinioChave": "Dominar o conceito jurídico previdenciário de doença profissional (nexo presumido — 'prescindindo' de prova de nexo causal) e rejeitar erros clássicos sobre competência do MFC na CAT, sigilo de CID-10 e acidente a serviço da empresa.",
      "armadilhaBanca": "O verbo 'prescindindo' (dispensando) na alternativa B faz muitos candidatos pensarem que o nexo causal seria obrigatório, quando na doença profissional pura ele é legalmente presumido."
    },
    "mapaDistratores": {
      "A": "Desconhece a atribuição do MFC/APS no cuidado em Saúde do Trabalhador e no preenchimento da CAT.",
      "C": "Confunde acidente típico (dentro da empresa) com acidente de trajeto (percurso casa–trabalho).",
      "D": "Viola o sigilo médico previsto no Código de Ética Médica (CID-10 exige concordância do paciente).",
      "E": "Ignora a equiparação legal de acidente ocorrido a serviço sob autoridade do empregador."
    }
  },
  {
    "id": "q-enare-2020-2021-099",
    "code": "Q-ENARE2021-0099",
    "numeroOriginal": 99,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Epidemiologia e Bioestatística",
    "subtema": "Indicadores de Saúde e Transição Epidemiológica",
    "temaSlug": "mp-epidemio",
    "subtemaSlug": "mp-epidemio-indicadores-de-saude-e-transicao-epidemiologica",
    "tags": [
      "icsap",
      "indicadores-de-saude",
      "estrategia-saude-da-familia",
      "atencao-primaria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Sobre os indicadores de saúde e as internações por condições sensíveis à atenção primária (ICSAP), assinale a alternativa correta.",
    "gabaritoOficial": "D",
    "comentarioGeral": "As Internações por Condições Sensíveis à Atenção Primária (ICSAP) constituem um indicador indireto da efetividade e do acesso à Atenção Primária à Saúde (APS). No Brasil, a Lista Brasileira de ICSAP (Portaria SAS/MS nº 221/2008) contempla 19 grupos diagnósticos — incluindo doenças preveníveis por imunização, infecções evitáveis e complicações de doenças crônicas como hipertensão, diabetes e asma. Estudos ecológicos e longitudinais brasileiros demonstram consistentemente que municípios com maior cobertura da Estratégia Saúde da Família (ESF) apresentam redução significativa das taxas de ICSAP.",
    "perolaClinica": "Maior cobertura da ESF reduz significativamente as ICSAP; a Lista Brasileira (Portaria 221/2008) inclui doenças imunizáveis e acomete mais os extremos de idade e populações vulneráveis.",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Ministério da Saúde — Portaria SAS/MS nº 221/2008 (Lista Brasileira de ICSAP)",
      "Alfradique ME et al. — Internações por condições sensíveis à atenção primária: a construção da lista brasileira (Cad. Saúde Pública, 2009)"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 27,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "A lista das ICSAP é definida internacionalmente, sendo a mesma nos mais diversos países do mundo.",
        "explanation": "Incorreta: Cada país adapta sua lista de condições sensíveis ao perfil epidemiológico e à organização do sistema de saúde; no Brasil vigora a Lista Brasileira de ICSAP (Portaria SAS/MS nº 221/2008).",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "As ICSAP variam conforme a idade, sendo que, nos extremos de idade, as hospitalizações por ICSAP tendem a diminuir.",
        "explanation": "Incorreta: Nos extremos etários (crianças menores de 5 anos e idosos), as taxas de hospitalização por ICSAP tendem a aumentar expressivamente, e não diminuir.",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "A associação entre ICSAP e piores condições socioeconômicas é consistente, porém seu impacto não é muito importante, de acordo com estudos.",
        "explanation": "Incorreta: Piores condições socioeconômicas associam-se fortemente e com impacto relevante ao aumento das taxas de ICSAP devido às barreiras de acesso e determinantes sociais.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "Nos municípios com alta cobertura da Estratégia da Saúde da Família (ESF), os estudos demonstram redução significativa das ICSAP.",
        "explanation": "Correta: Diversos estudos brasileiros confirmam que a expansão e alta cobertura da Estratégia Saúde da Família (ESF) reduzem de maneira significativa as internações por condições sensíveis à atenção primária.",
        "communityPct": 58.4
      },
      {
        "letter": "E",
        "text": "A lista das ICSAP não inclui doenças imunizáveis.",
        "explanation": "Incorreta: O grupo 1 da Lista Brasileira de ICSAP é composto justamente por doenças preveníveis por imunização e condições sensíveis (como tétano, difteria, coqueluche, sarampo e rubéola).",
        "communityPct": 10.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Indicador de Internações por Condições Sensíveis à Atenção Primária (ICSAP) e impacto da ESF.",
      "raciocinioChave": "Reconhecer a relação inversa entre cobertura efetiva da ESF e taxas de ICSAP, descartando afirmações falsas sobre lista mundial única, redução nos extremos de idade e exclusão de doenças imunizáveis.",
      "armadilhaBanca": "Acreditar que doenças imunizáveis pertencem exclusivamente à vigilância epidemiológica e não constam na lista de ICSAP (alternativa E)."
    },
    "mapaDistratores": {
      "A": "Ignora que a lista de ICSAP é nacionalmente adaptada (Portaria MS nº 221/2008).",
      "B": "Inverte a curva etária das ICSAP, que é mais elevada em crianças pequenas e idosos.",
      "C": "Minimiza erroneamente o forte impacto das desigualdades socioeconômicas sobre as ICSAP.",
      "E": "Desconhece que doenças imunopreveníveis inauguram o Grupo 1 da Lista Brasileira de ICSAP."
    }
  },
  {
    "id": "q-enare-2020-2021-100",
    "code": "Q-ENARE2021-0100",
    "numeroOriginal": 100,
    "instituicao": "ENARE",
    "banca": "ENARE",
    "estado": "BR",
    "regiao": "Nacional",
    "ano": 2020,
    "tipoProva": "Acesso Direto",
    "provaId": "enare-2020-2021",
    "grandeAreaId": "medicina_preventiva",
    "grandeArea": "Medicina Preventiva",
    "tema": "Medicina de Família e Comunidade",
    "subtema": "Ferramentas de Abordagem Familiar e Comunitária",
    "temaSlug": "mp-mfc",
    "subtemaSlug": "mp-mfc-ferramentas-de-abordagem-familiar-e-comunitaria",
    "tags": [
      "terapia-comunitaria",
      "grupos-na-aps",
      "abordagem-comunitaria",
      "atencao-primaria"
    ],
    "taxonomyVersion": "medr1_taxonomy_v1",
    "anulada": false,
    "desatualizada": false,
    "enunciado": "Referente à terapia comunitária e grupos na atenção primária à saúde (APS), assinale a alternativa correta.",
    "gabaritoOficial": "E",
    "comentarioGeral": "Os grupos operativos, terapêuticos e a Terapia Comunitária Integrativa (TCI) são ferramentas centrais da abordagem comunitária e da educação popular em saúde na APS. Grupos com certo grau de homogeneidade (por faixa etária, condição clínica ou momento de vida) favorecem a empatia, a identificação mútua entre os participantes e a troca de estratégias de enfrentamento. Na TCI (metodologia de Adalberto Barreto), valorizam-se os saberes populares, a horizontalidade e o empoderamento comunitário, evitando postura vertical centrada no profissional.",
    "perolaClinica": "Grupos na APS e Terapia Comunitária baseiam-se na horizontalidade, autonomia e identificação mútua entre participantes (grupos homogêneos facilitam o vínculo terapêutico).",
    "referencias": [
      "ENARE — Exame Nacional de Residência Médica 2020/2021 (Gabarito Oficial Definitivo)",
      "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade (Abordagem Comunitária e Grupos na APS)",
      "Barreto AP — Terapia Comunitária Passo a Passo"
    ],
    "sourceBatch": "batch-10-2026:enare-2020-2021",
    "importedAt": "2026-12-01T23:57:35Z",
    "sourcePdfPage": 27,
    "hasPdfFigure": false,
    "taxaAcertoBase": 58.4,
    "taxaAcertoGlobal": 58.4,
    "alternativas": [
      {
        "letter": "A",
        "text": "Os grupos na APS são de grande valor para as condições de saúde mental, porém não auxiliam no manejo de condições crônicas, como hipertensão e diabetes.",
        "explanation": "Incorreta: Grupos educativos e operativos na APS têm eficácia amplamente reconhecida tanto em saúde mental quanto no manejo longitudinal de condições crônicas como hipertensão arterial e diabetes mellitus.",
        "communityPct": 10.4
      },
      {
        "letter": "B",
        "text": "Na construção de grupos de crianças, é importante a manutenção de critérios de homogeneidade no que diz respeito à faixa etária e ao tipo de patologia. Também é importante um acompanhamento paralelo com os pais, sendo de preferência individual.",
        "explanation": "Incorreta: Embora grupos infantis considerem a faixa etária, não dependem necessariamente de homogeneidade estrita por patologia, e o acompanhamento paralelo com os pais pode ser feito perfeitamente em formato grupal (não obrigatoriamente individual).",
        "communityPct": 10.4
      },
      {
        "letter": "C",
        "text": "Os grupos de educação em saúde devem, preferencialmente, ser focados no facilitador, pois, além deste deter mais conhecimento, é uma forma de evitar divagações desnecessárias e melhorar a eficiência do grupo.",
        "explanation": "Incorreta: Grupos de educação em saúde na APS adotam pedagogia participativa e problematizadora centrada nos usuários, e não centrada na fala vertical do facilitador.",
        "communityPct": 10.4
      },
      {
        "letter": "D",
        "text": "A terapia comunitária dá ênfase em trazer para a comunidade o saber científico adequado, com foco nessas orientações, tendo pouco espaço para autonomia dos membros.",
        "explanation": "Incorreta: A Terapia Comunitária Integrativa privilegia a troca horizontal de experiências de vida, o saber cultural da comunidade e o fortalecimento da autonomia dos participantes, em oposição à imposição do saber biomédico.",
        "communityPct": 10.4
      },
      {
        "letter": "E",
        "text": "Grupos homogêneos podem ser altamente favoráveis ao processo terapêutico, pois normalmente os membros identificam-se uns com os outros.",
        "explanation": "Correta: A homogeneidade temática, etária ou clínica em determinados grupos terapêuticos facilita a identificação mútua, o pertencimento e o apoio entre pares, potencializando o processo terapêutico.",
        "communityPct": 58.4
      }
    ],
    "totalRespostasComunidade": 0,
    "analiseBanca": {
      "conceitoCentral": "Dinâmica de grupos educativos/terapêuticos e princípios da Terapia Comunitária Integrativa na APS.",
      "raciocinioChave": "Distinguir o modelo horizontal/participativo centrado na identificação entre pares (E) das abordagens verticais centradas no facilitador/saber científico (C, D) ou restritivas quanto a doenças crônicas e formatos grupais (A, B).",
      "armadilhaBanca": "Assinalar B por reconhecer que grupos infantis costumam respeitar faixas etárias, deixando passar a exigência incorreta de homogeneidade de patologia e preferência por atendimento individual dos pais."
    },
    "mapaDistratores": {
      "A": "Nega o papel consolidado dos grupos operativos no controle de hipertensão e diabetes na ESF.",
      "B": "Impõe homogeneidade rígida de patologia e prioriza formato individual para os pais em contradição à prática grupal.",
      "C": "Propõe modelo pedagógico vertical centrado no facilitador, oposto à educação popular em saúde.",
      "D": "Descaracteriza a Terapia Comunitária Integrativa ao subordiná-la exclusivamente ao saber científico em detrimento da autonomia."
    }
  }
];
