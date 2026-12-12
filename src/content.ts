import heroOfficeImage from './assets/images/hero_law_office_architecture_1797024723583.jpg';
import areaLicitacoesImage from './assets/images/area_licitacoes_contratos_1797024724428.jpg';
import areaCondominiosImage from './assets/images/area_direito_condominial_1797024724784.jpg';

export type PracticeAreaId = 'licitacoes' | 'condominios';

export const SITE_CONFIG = {
  // Preencha com o endpoint do seu formulário (Formspree, Make, Brevo, etc.)
  FORM_ENDPOINT: '',

  TRACKING: {
    GA4_ID: '',
    GTM_ID: '',
    META_PIXEL_ID: '',
  },

  BRANDING: {
    name: 'Rudy Endo Advocacia',
    legalName: 'Rudy Endo – Sociedade Individual de Advocacia',
    oabSociety: 'Registro OAB/RN nº 801',
    oabLawyer: 'OAB/RN nº 12.466',
    lawyerFullName: 'Rudy Anderson Diniz Endo',
    cnpj: '28.528.995/0001-87',
    logoUrl: '/assets/aistudio/logo_3ea6d8e0.png',
    aboutImageUrl: '/assets/aistudio/rudy-endo_750fad2e.jpeg',
    aboutImageAlt:
      'Dr. Rudy Endo, sócio fundador da Rudy Endo Advocacia em Natal/RN',
    heroImageUrl: heroOfficeImage,
    licitacoesImageUrl: areaLicitacoesImage,
    condominiosImageUrl: areaCondominiosImage,
  },

  CONTACT_INFO: {
    whatsappNumber: '5584998347202',
    whatsappDisplay: '(84) 99834-7202',
    whatsappPrefilledMessage:
      'Olá! Gostaria de agendar um atendimento com a equipe da Rudy Endo Advocacia.',
    whatsappLicitacoesMessage:
      'Olá! Gostaria de falar com a equipe sobre Licitações e Contratos Públicos.',
    whatsappCondominiosMessage:
      'Olá! Gostaria de falar com a equipe sobre Direito Condominial.',
    email: 'contato@rudyendo.com.br',
    privacyEmail: 'contato@rudyendo.com.br',
    address:
      'Rua Desembargador Régulo Tinôco, 1293-B, Sala 02 — Barro Vermelho, Natal/RN — CEP 59022-080',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rua+Desembargador+Régulo+Tinôco+1293+Barro+Vermelho+Natal+RN',
    hours: 'Segunda a sexta, das 9h às 18h, mediante agendamento',
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage ?? SITE_CONFIG.CONTACT_INFO.whatsappPrefilledMessage
  );
  return `https://wa.me/${SITE_CONFIG.CONTACT_INFO.whatsappNumber}?text=${text}`;
}

export function getLicitacoesWhatsAppUrl(): string {
  return getWhatsAppUrl(SITE_CONFIG.CONTACT_INFO.whatsappLicitacoesMessage);
}

export function getCondominiosWhatsAppUrl(): string {
  return getWhatsAppUrl(SITE_CONFIG.CONTACT_INFO.whatsappCondominiosMessage);
}

export const NAVIGATION = {
  links: [
    { label: 'Início', href: '#inicio' },
    { label: 'Atuação', href: '#atuacao' },
    { label: 'O Escritório', href: '#sobre' },
    { label: 'Dúvidas', href: '#duvidas' },
    { label: 'Contato', href: '#contato' },
  ],
  ctaLabel: 'Falar no WhatsApp',
};

export const HERO_CONTENT = {
  eyebrow: 'Rudy Endo Advocacia · Desde 2014 · Natal/RN e todo o Brasil',
  titleLine1: 'Advocacia em licitações públicas',
  titleLine2: 'e direito condominial.',
  subtitle:
    'Desde 2014, nossa equipe atua com predominância em Licitações e Contratos Públicos (Lei 14.133/2021) e Direito Condominial, oferecendo também suporte jurídico em demandas imobiliárias, empresariais e cíveis.',
  primaryCta: 'Falar com a equipe',
  secondaryCta: 'Conhecer áreas de atuação',
  supportItems: [
    'Escritório em Natal/RN desde 2014',
    'Equipe estruturada por frentes de especialidade',
    'Atuação online em todo o Brasil',
  ],
};

export interface PracticeServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface PracticePillar {
  id: PracticeAreaId;
  number: string;
  title: string;
  shortTitle: string;
  audience: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  legalBasis: string;
  ctaLabel: string;
  services: PracticeServiceItem[];
  highlightTitle: string;
  highlightDescription: string;
}

export const PRACTICE_AREAS_HEADER = {
  eyebrow: 'Áreas de atuação',
  title: 'Atuação predominante em licitações e condomínios, com visão jurídica integrada',
  subtitle:
    'Nossa equipe concentra sua rotina em dois núcleos principais — Licitações e Contratos Públicos e Direito Condominial — além de atender demandas complementares nas áreas imobiliária, empresarial e cível.',
};

export const PRACTICE_PILLARS: PracticePillar[] = [
  {
    id: 'licitacoes',
    number: '01',
    title: 'Licitações e Contratos Públicos',
    shortTitle: 'Licitações e Contratos',
    audience: 'Para empresas fornecedoras e prestadoras de serviços ao poder público',
    summary:
      'Nossa equipe acompanha todas as etapas das compras públicas pela Lei 14.133/2021: da análise prévia do edital e conferência documental até a gestão contratual, reequilíbrios e defesas administrativas.',
    imageUrl: SITE_CONFIG.BRANDING.licitacoesImageUrl,
    imageAlt:
      'Documentos jurídicos e contratos administrativos em mesa de advocacia especializada em licitações',
    legalBasis: 'Lei 14.133/2021 · Jurisprudência do TCU · LC 123/2006',
    ctaLabel: 'Atendimento para licitações',
    services: [
      {
        id: 'analise-edital',
        title: 'Análise de edital e habilitação',
        description:
          'Leitura preventiva do edital antes da sessão para mapear riscos, conferir exigências de habilitação e validar atestados técnicos e certidões.',
      },
      {
        id: 'impugnacoes',
        title: 'Impugnações e esclarecimentos',
        description:
          'Questionamento tempestivo de cláusulas restritivas, ilegais ou direcionadas, assegurando condições justas de disputa antes da abertura.',
      },
      {
        id: 'recursos',
        title: 'Recursos e contrarrazões',
        description:
          'Elaboração de razões contra inabilitação ou desclassificação indevida e defesa da vitória da empresa diante de recursos concorrentes.',
      },
      {
        id: 'reequilibrio',
        title: 'Reequilíbrio, reajuste e repactuação',
        description:
          'Pedidos documentados para recomposição da equação econômico-financeira do contrato diante de alterações extraordinárias de custos.',
      },
      {
        id: 'gestao-contratos',
        title: 'Gestão jurídica de contratos',
        description:
          'Acompanhamento de aditivos, prorrogações, notificações por atraso de pagamento e encerramento contratual com segurança documental.',
      },
      {
        id: 'sancoes',
        title: 'Defesa em processos sancionatórios',
        description:
          'Atuação técnica em processos de multa, impedimento de licitar e declaração de inidoneidade na esfera administrativa e judicial.',
      },
    ],
    highlightTitle: 'Assessoria integral para empresas licitantes',
    highlightDescription:
      'Para empresas que desejam uma equipe jurídica acompanhando do edital ao último pagamento: análise contínua de oportunidades, organização documental, apoio nas disputas eletrônicas, recursos e execução contratual.',
  },
  {
    id: 'condominios',
    number: '02',
    title: 'Direito Condominial',
    shortTitle: 'Direito Condominial',
    audience: 'Para condomínios residenciais e comerciais, síndicos e administradoras',
    summary:
      'Suporte jurídico contínuo ou pontual para dar segurança à gestão condominial: cobrança eficiente de inadimplentes, apoio jurídico em assembleias, revisão de normas internas, contratos e mediação de conflitos.',
    imageUrl: SITE_CONFIG.BRANDING.condominiosImageUrl,
    imageAlt:
      'Fachada contemporânea de condomínio residencial e comercial com área arborizada',
    legalBasis: 'Código Civil · Lei 4.591/64 · Direito Imobiliário e Registral',
    ctaLabel: 'Atendimento para condomínios',
    services: [
      {
        id: 'assessoria-sindico',
        title: 'Assessoria a síndicos e administradoras',
        description:
          'Pareceres objetivos para decisões do dia a dia, responsabilidade civil da gestão, prestação de contas e conformidade legal.',
      },
      {
        id: 'cobranca-inadimplencia',
        title: 'Cobrança de inadimplentes e acordos',
        description:
          'Atuação extrajudicial estruturada e execução judicial ágil de cotas condominiais em atraso para preservar o fluxo de caixa do condomínio.',
      },
      {
        id: 'assembleias-convencao',
        title: 'Assembleias, convenção e regimento',
        description:
          'Elaboração e atualização de convenção e regimento interno, redação de editais de convocação, conferência de quóruns e validação de atas.',
      },
      {
        id: 'contratos-obras',
        title: 'Contratos com fornecedores e obras',
        description:
          'Revisão jurídica de contratos de manutenção, portaria, terceirização e reformas de áreas comuns para evitar passivos trabalhistas e cíveis.',
      },
      {
        id: 'conflitos-multas',
        title: 'Notificações, multas e mediação',
        description:
          'Aplicação regular de advertências e penalidades com respeito ao direito de defesa, além de mediação em conflitos de convivência e uso das áreas comuns.',
      },
      {
        id: 'defesa-judicial',
        title: 'Contencioso e regularização imobiliária',
        description:
          'Representação judicial do condomínio em ações cíveis, impugnações de assembleia e questões registrais ou construtivas junto a incorporadoras.',
      },
    ],
    highlightTitle: 'Assessoria jurídica mensal para condomínios',
    highlightDescription:
      'Acompanhamento jurídico permanente da nossa equipe para o síndico e conselho fiscal decidirem com respaldo legal: análise de contratos, orientação prévia às assembleias, notificações extrajudiciais e carteira de inadimplência.',
  },
];

export const OTHER_AREAS_CONTENT = {
  eyebrow: 'Atuação complementar',
  title: 'Outras áreas de atuação do escritório',
  description:
    'Embora nosso foco predominante esteja concentrado em Licitações e Direito Condominial, o escritório também presta atendimento jurídico em frentes correlatas para empresas, síndicos e particulares.',
  items: [
    {
      title: 'Direito Imobiliário, Notarial e Registral',
      description:
        'Análise de contratos de compra e venda, locação, regularização documental de imóveis, retificações registrais e suporte em questões cartorárias.',
    },
    {
      title: 'Direito Empresarial e Contratual',
      description:
        'Elaboração, revisão e negociação de contratos comerciais, prevenção de passivos societários e cobrança estratégica de créditos empresariais.',
    },
    {
      title: 'Direito Civil e Contencioso Estratégico',
      description:
        'Atuação consultiva e judicial em obrigações contratuais, responsabilidade civil, ações indenizatórias e proteção patrimonial.',
    },
  ],
  ctaLabel: 'Consultar a equipe sobre outra demanda',
};

export const HOW_WE_WORK_CONTENT = {
  eyebrow: 'Método e formatos de atuação',
  title: 'Como nossa equipe conduz cada demanda',
  subtitle:
    'Seja na urgência de um pregão eletrônico, na rotina jurídica de um condomínio ou em demandas cíveis e imobiliárias, trabalhamos com divisão técnica de tarefas, previsibilidade e comunicação transparente.',
  steps: [
    {
      number: '01',
      title: 'Recebimento e triagem técnica',
      description:
        'Você envia o edital, a ata, a notificação ou o resumo do caso pelo WhatsApp ou formulário. Situações com prazo legal em curso recebem prioridade imediata da equipe.',
    },
    {
      number: '02',
      title: 'Diagnóstico jurídico e proposta',
      description:
        'Nosso corpo jurídico analisa os documentos sob coordenação do sócio titular e apresenta um parecer objetivo com a estratégia recomendada e a proposta formal.',
    },
    {
      number: '03',
      title: 'Execução e acompanhamento contínuo',
      description:
        'Conduzimos as medidas contratadas — preventivas, administrativas ou judiciais — mantendo a empresa, o síndico ou o cliente informados em cada etapa.',
    },
  ],
  modelsTitle: 'Modalidades de contratação',
  models: [
    {
      title: 'Assessoria mensal contínua',
      description:
        'Acompanhamento recorrente adaptado à rotina de empresas que licitam com frequência ou de condomínios que buscam respaldo jurídico permanente.',
    },
    {
      title: 'Atuação por demanda específica',
      description:
        'Contratação pontual para peças e medidas determinadas: impugnações, recursos, defesas administrativas, cobranças, revisão de convenção ou ações judiciais.',
    },
    {
      title: 'Parcerias técnicas',
      description:
        'Suporte jurídico especializado para consultorias de licitação e administradoras de condomínios que necessitam de retaguarda advocatícia qualificada.',
    },
  ],
  coverageTitle: 'Abrangência geográfica e atendimento',
  coverageItems: [
    {
      title: 'Atendimento presencial em Natal/RN e Rio Grande do Norte',
      description:
        'Sede localizada no bairro Barro Vermelho, em Natal/RN, para reuniões presenciais mediante agendamento com empresários, síndicos, conselhos fiscais e administradoras da Grande Natal e do estado.',
    },
    {
      title: 'Atuação online em todo o Brasil',
      description:
        'Acompanhamento jurídico de licitações eletrônicas (Compras.gov.br, PNCP e portais estaduais e municipais) e assessoria consultiva condominial e empresarial para clientes em qualquer estado.',
    },
  ],
};

export const ABOUT_CONTENT = {
  eyebrow: 'O escritório e nossa equipe',
  title: 'Tradição jurídica desde 2014 com atuação especializada em equipe',
  societyLine:
    'Rudy Endo – Sociedade Individual de Advocacia · Registro OAB/RN nº 801 · CNPJ 28.528.995/0001-87',
  firmParagraphs: [
    'Em atividade desde 2014 e sediado em Natal/RN, o escritório Rudy Endo Advocacia reúne uma equipe jurídica estruturada para atender empresas, condomínios e clientes em demandas consultivas e contenciosas em todo o país.',
    'Nossa operação é organizada por núcleos técnicos com predominância em Licitações e Contratos Públicos e Direito Condominial, contando ainda com suporte especializado em Direito Imobiliário, Empresarial e Civil. Essa divisão em equipe garante agilidade no cumprimento de prazos curtos de pregões e presença constante na rotina condominial.',
  ],
  founderHeading: 'Dr. Rudy Anderson Diniz Endo',
  founderRole: 'Sócio Fundador e Coordenador Técnico · OAB/RN nº 12.466',
  founderParagraphs: [
    'Advogado com atuação ininterrupta desde 2014, o Dr. Rudy Endo coordena a equipe técnica e a revisão estratégica das demandas conduzidas pelo escritório.',
    'Seu histórico acadêmico reúne quatro especializações que fundamentam diretamente as frentes predominantes e complementares da banca: pós-graduação em Licitações e Contratos Administrativos, pós-graduação em Direito Administrativo, pós-graduação em Direito Imobiliário Aplicado e pós-graduação em Direito Notarial e Registral.',
  ],
  credentialsTitle: 'Histórico curricular e estrutura do escritório',
  credentials: [
    'Atuação jurídica consolidada desde 2014 (Natal/RN e atuação nacional)',
    'Equipe organizada por núcleos: Licitações, Condominial e Apoio Cível/Imobiliário',
    'Pós-graduação em Licitações e Contratos Administrativos (Dr. Rudy Endo)',
    'Pós-graduação em Direito Administrativo (Dr. Rudy Endo)',
    'Pós-graduação em Direito Imobiliário Aplicado (Dr. Rudy Endo)',
    'Pós-graduação em Direito Notarial e Registral (Dr. Rudy Endo)',
  ],
};

export const HIGHLIGHTS_CONTENT = [
  {
    value: 'Desde 2014',
    label: 'de atuação jurídica contínua e atendimento especializado',
  },
  {
    value: '2 núcleos',
    label: 'predominantes: Licitações Públicas e Direito Condominial',
  },
  {
    value: '4',
    label: 'pós-graduações na coordenação técnica das áreas pública e imobiliária',
  },
  {
    value: 'Brasil',
    label: 'sede em Natal/RN com atuação presencial e atendimento online nacional',
  },
];

export type FaqCategory = 'Todas' | 'O Escritório' | 'Licitações' | 'Condomínios';

export interface FaqItem {
  category: Exclude<FaqCategory, 'Todas'>;
  question: string;
  answer: string;
}

export const FAQ_CONTENT: {
  eyebrow: string;
  title: string;
  categories: FaqCategory[];
  items: FaqItem[];
} = {
  eyebrow: 'Perguntas frequentes',
  title: 'Dúvidas sobre o escritório e nossas áreas',
  categories: ['Todas', 'O Escritório', 'Licitações', 'Condomínios'],
  items: [
    {
      category: 'O Escritório',
      question: 'O escritório atua apenas em Licitações e Direito Condominial?',
      answer:
        'Licitações e Contratos Públicos e Direito Condominial são as duas áreas predominantes do escritório, nas quais concentramos maior volume de atuação e equipe dedicada. Além delas, também atendemos demandas em Direito Imobiliário, Empresarial, Contratual e Civil.',
    },
    {
      category: 'O Escritório',
      question: 'Como funciona o atendimento da equipe do escritório?',
      answer:
        'Desde 2014 estruturamos o atendimento de forma colaborativa: cada demanda passa por triagem técnica e acompanhamento da nossa equipe conforme a especialidade exigida, sob coordenação do Dr. Rudy Endo, garantindo agilidade nos prazos e rigor na revisão das peças.',
    },
    {
      category: 'O Escritório',
      question: 'O atendimento é feito apenas em Natal/RN ou em outros estados?',
      answer:
        'Nossa sede fica em Natal/RN, onde realizamos atendimentos presenciais mediante agendamento. Em Licitações eletrônicas e na assessoria jurídica consultiva para empresas e condomínios, nossa equipe atende clientes em todo o Brasil de forma online.',
    },
    {
      category: 'O Escritório',
      question: 'Como funciona a contratação: mensal ou por caso específico?',
      answer:
        'Oferecemos as duas modalidades. Empresas e condomínios podem contratar assessoria jurídica mensal contínua ou solicitar atuação pontual em uma demanda específica, como um recurso administrativo, uma cobrança condominial ou a revisão de um contrato.',
    },
    {
      category: 'Licitações',
      question: 'Quais são os principais prazos para impugnar edital ou recorrer na Lei 14.133/2021?',
      answer:
        'O pedido de esclarecimento ou impugnação ao edital deve ser protocolado em até 3 dias úteis antes da data de abertura do certame. Já para recorrer do julgamento, é preciso manifestar intenção imediata após a decisão na sessão e apresentar as razões em 3 dias úteis.',
    },
    {
      category: 'Licitações',
      question: 'A empresa já tem consultoria de licitações. O escritório pode atuar em conjunto?',
      answer:
        'Sim. Nossa equipe atua frequentemente em parceria com assessorias comerciais e consultorias de pregão, assumindo a frente técnico-jurídica de análises de risco, impugnações, recursos, reequilíbrios econômicos e defesas contra sanções.',
    },
    {
      category: 'Condomínios',
      question: 'Como o escritório ajuda na redução da inadimplência do condomínio?',
      answer:
        'Estruturamos uma régua jurídica que começa com notificações formais e negociação documentada de acordos, evoluindo rapidamente para a execução judicial das cotas em atraso quando necessário, o que confere previsibilidade ao caixa condominial.',
    },
    {
      category: 'Condomínios',
      question: 'É possível atualizar convenção e regimento interno antigos?',
      answer:
        'Sim. Realizamos o diagnóstico das normas atuais do condomínio frente ao Código Civil e à jurisprudência recente, redigimos a minuta atualizada e orientamos o síndico e a administradora sobre o quórum e os procedimentos assembleares e registrais necessários.',
    },
  ],
};

export const CONTACT_CONTENT = {
  eyebrow: 'Contato',
  title: 'Converse com nossa equipe sobre sua demanda',
  description:
    'Selecione a área de interesse e conte brevemente a sua necessidade. Nossa equipe retorna em até 24 horas úteis, com prioridade para casos que tenham prazo legal em curso.',
  areaOptions: [
    { value: 'licitacoes', label: 'Licitações e Contratos' },
    { value: 'condominios', label: 'Direito Condominial' },
    { value: 'outro', label: 'Outras áreas (Imobiliário / Civil)' },
  ],
  subjectOptionsByArea: {
    licitacoes: [
      'Análise de edital e habilitação',
      'Impugnação ou esclarecimento',
      'Recurso ou contrarrazões',
      'Reequilíbrio, reajuste ou repactuação',
      'Gestão contratual ou atraso de pagamento',
      'Defesa em multa ou sanção',
      'Assessoria mensal em licitações',
      'Parceria com consultoria',
    ],
    condominios: [
      'Assessoria jurídica mensal ao condomínio',
      'Cobrança de inadimplentes e acordos',
      'Atualização de convenção ou regimento interno',
      'Orientação para assembleia e validação de ata',
      'Revisão de contratos com fornecedores e obras',
      'Notificações, multas ou conflito interno',
      'Ação judicial envolvendo o condomínio',
    ],
    outro: [
      'Direito Imobiliário, Notarial ou Registral',
      'Direito Empresarial e Contratos Comerciais',
      'Direito Civil e Contencioso',
      'Agendamento de reunião institucional',
      'Outro assunto',
    ],
  },
  urgencyOptions: [
    'Atendimento regular',
    'Prazo correndo (vence em até 3 dias úteis)',
    'Assembleia ou sessão agendada nos próximos dias',
  ],
  submitLabel: 'Enviar solicitação de contato',
  whatsappFallbackLabel: 'Enviar resumo pelo WhatsApp',
  thankYou: {
    title: 'Solicitação registrada',
    text: 'Recebemos as informações. Nossa equipe analisará sua demanda e retornará em até 24 horas úteis. Caso exista um prazo imediato, utilize o botão abaixo para falar pelo WhatsApp.',
    whatsappLabel: 'Falar no WhatsApp agora',
  },
};

export const FLOATING_WHATSAPP_CONTENT = {
  label: 'Falar com a equipe',
  ariaLabel: 'Falar com a equipe da Rudy Endo Advocacia pelo WhatsApp',
};

export const FOOTER_CONTENT = {
  societyLine:
    'Rudy Endo – Sociedade Individual de Advocacia · Registro OAB/RN nº 801 · CNPJ 28.528.995/0001-87',
  lawyerLine: 'Sócio Fundador: Rudy Anderson Diniz Endo — OAB/RN nº 12.466 · Atuação desde 2014',
  areasLine:
    'Atuação predominante em Licitações e Contratos Públicos e Direito Condominial, além de Direito Imobiliário, Empresarial e Civil · Natal/RN e todo o Brasil',
  legalNote:
    '© 2026 Rudy Endo Advocacia. Conteúdo de caráter exclusivamente informativo, em conformidade com o Código de Ética e Disciplina da OAB e o Provimento nº 205/2021 do CFOAB.',
};

export const PRIVACY_POLICY_CONTENT = {
  title: 'Política de Privacidade',
  text: 'A Rudy Endo – Sociedade Individual de Advocacia (Registro OAB/RN nº 801 · CNPJ 28.528.995/0001-87) coleta apenas os dados informados voluntariamente nos formulários deste site (nome, telefone/WhatsApp, e-mail, organização ou condomínio e resumo da demanda), com a finalidade exclusiva de encaminhar à nossa equipe jurídica e responder ao seu contato profissional em Licitações e Contratos Públicos, Direito Condominial ou demais áreas atendidas pelo escritório. Os dados não são vendidos nem compartilhados com terceiros alheios à operação técnica do atendimento. Você pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento pelo e-mail contato@rudyendo.com.br, nos termos da Lei nº 13.709/2018 (LGPD).',
};
