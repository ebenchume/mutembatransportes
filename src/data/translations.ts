import type {
  DailyRate,
  FleetCategory,
  GalleryItem,
  MonthlyRate,
} from './mtslData';
import {
  MEDIA_ASSETS,
  MTSL_CONTACT,
  REAL_PHOTOS,
} from './mtslData';

export type Language = 'pt' | 'en' | 'fr';

export const LANGUAGE_LABELS: Record<Language, { code: string; name: string; htmlLang: string }> = {
  pt: { code: 'PT', name: 'Português', htmlLang: 'pt-MZ' },
  en: { code: 'EN', name: 'English', htmlLang: 'en' },
  fr: { code: 'FR', name: 'Français', htmlLang: 'fr' },
};

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  meta?: string;
}

export interface ValueItem {
  index: string;
  title: string;
  description: string;
}

export interface PillarItem {
  label: string;
  desc: string;
}

export interface TranslationContent {
  metaTitle: string;
  nav: NavItem[];
  ctaQuote: string;
  ctaInstall: string;
  menuOpen: string;
  menuClose: string;
  themeToDark: string;
  themeToLight: string;
  langSelectLabel: string;
  hero: {
    title: string;
    slogan: string;
    whatsappCta: string;
    whatsappGreeting: string;
  };
  about: {
    kicker: string;
    title: string;
    p1Start: string;
    p1End: string;
    p2: string;
    metaLeft: string;
    metaRight: string;
    imageAlt: string;
  };
  values: {
    kicker: string;
    title: string;
    items: ValueItem[];
  };
  transport: {
    kicker: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  cleaning: {
    kicker: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    items: ServiceItem[];
  };
  fleet: {
    kicker: string;
    title: string;
    subtitle: string;
    filterLabel: string;
    categories: { key: FleetCategory; label: string }[];
    items: GalleryItem[];
  };
  machinery: {
    kicker: string;
    title: string;
    subtitle: string;
    items: GalleryItem[];
  };
  commitment: {
    kicker: string;
    title: string;
    pillars: PillarItem[];
  };
  pricing: {
    kicker: string;
    title: string;
    subtitle: string;
    tabDaily: string;
    tabMonthly: string;
    tabGroupLabel: string;
    colVehicle: string;
    colBase: string;
    colLogistics: string;
    colTotalDaily: string;
    colTotalMonthly: string;
    colAction: string;
    btnQuote: string;
    btnQuoteDaily: string;
    btnQuoteMonthly: string;
    mobileBasePrefix: string;
    mobileLogisticsPrefix: string;
    mobileMonthlyNote: string;
    noteLabel: string;
    noteText: string;
    daily: DailyRate[];
    monthly: MonthlyRate[];
    periodDailyLabel: string;
    periodMonthlyLabel: string;
    rentalServiceOptionIndex: number;
  };
  quote: {
    kicker: string;
    title: string;
    subtitle: string;
    directWhatsapp: string;
    altPhone: string;
    email: string;
    labelName: string;
    placeholderName: string;
    labelCompany: string;
    placeholderCompany: string;
    labelPhone: string;
    labelService: string;
    labelVehicle: string;
    labelStartDate: string;
    labelEndDate: string;
    labelPickup: string;
    placeholderPickup: string;
    labelDestination: string;
    placeholderDestination: string;
    labelNotes: string;
    placeholderNotes: string;
    requiredNote: string;
    submitBtn: string;
    openWhatsappBtn: string;
    preparedText: string;
    errName: string;
    errPhone: string;
    errDates: string;
    prefillPeriodPrefix: string;
    prefillItemPrefix: string;
    serviceOptions: string[];
    vehicleOptions: string[];
    waHeader: string;
    waName: string;
    waCompany: string;
    waPhone: string;
    waService: string;
    waVehicle: string;
    waDates: string;
    waToConfirm: string;
    waUntil: string;
    waPickup: string;
    waDestination: string;
    waNotes: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    phonesLabel: string;
    emailLabel: string;
    addressLabel: string;
    directionsBtn: string;
    mapTitle: string;
  };
  footer: {
    quickLinks: string;
    contacts: string;
    developedBy: string;
    devEmailAria: string;
    installAppLink: string;
  };
  lightbox: {
    close: string;
    prev: string;
    next: string;
  };
  install: {
    title: string;
    subtitle: string;
    installNowBtn: string;
    installedLabel: string;
    alreadyInstalled: string;
    tabs: {
      android: string;
      ios: string;
      windows: string;
    };
    androidSteps: string[];
    iosSteps: string[];
    windowsSteps: string[];
    closeBtn: string;
    openGuideBtn: string;
  };
  catalog: {
    kicker: string;
    title: string;
    subtitle: string;
    coverBadge: string;
    coverSubtitle: string;
    fileInfo: string;
    highlights: string[];
    readOnlineBtn: string;
    downloadPdfBtn: string;
    tabVisual: string;
    tabPdf: string;
    openNewTabBtn: string;
    prevPage: string;
    nextPage: string;
    closeBtn: string;
    pageLabel: string;
    pdfFallbackText: string;
    slideCoverNote: string;
    slideAboutTitle: string;
    slideServicesTransportTitle: string;
    slideServicesCleaningTitle: string;
    slideFleetPassengerTitle: string;
    slideFleetExecutiveTitle: string;
    slideMachineryTitle: string;
    slidePricingTitle: string;
    slideContactsTitle: string;
    whatsappBtn: string;
  };
  weather: {
    kicker: string;
    title: string;
    subtitle: string;
    cityLabel: string;
    refreshBtn: string;
    loadingText: string;
    errorText: string;
    retryBtn: string;
    updatedAtLabel: string;
    offlineCacheNote: string;
    feelsLike: string;
    humidity: string;
    wind: string;
    rainChance: string;
    forecastTitle: string;
    todayLabel: string;
    advisoryTitle: string;
    sourceNote: string;
    advisories: {
      storm: string;
      rain: string;
      fog: string;
      wind: string;
      heat: string;
      clear: string;
    };
    conditions: {
      clear: string;
      mainlyClear: string;
      partlyCloudy: string;
      overcast: string;
      fog: string;
      drizzle: string;
      rain: string;
      heavyRain: string;
      thunderstorm: string;
      variable: string;
    };
  };
  holiday: {
    bannerText: string;
    bannerCta: string;
    dismissLabel: string;
    kicker: string;
    title: string;
    greeting: string;
    p1: string;
    p2: string;
    p3: string;
    signature: string;
    signatureRole: string;
    whatsappBtn: string;
    closeBtn: string;
    footerLink: string;
  };
  offlineNotice: string;
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  pt: {
    metaTitle: 'MTSL – Aluguer de Viaturas e Transportes em Maputo',
    nav: [
      { label: 'Início', href: '#inicio' },
      { label: 'Sobre', href: '#sobre' },
      { label: 'Serviços', href: '#servicos' },
      { label: 'Frota', href: '#frota' },
      { label: 'Máquinas', href: '#maquinas' },
      { label: 'Preços', href: '#precos' },
      { label: 'Contactos', href: '#contactos' },
    ],
    ctaQuote: 'Pedir Cotação',
    ctaInstall: 'Instalar App',
    menuOpen: 'Abrir menu',
    menuClose: 'Fechar menu',
    themeToDark: 'Ativar modo escuro',
    themeToLight: 'Ativar modo claro',
    langSelectLabel: 'Idioma',
    hero: {
      title: 'Transporte de pessoas e bens em Moçambique e além-fronteiras',
      slogan: MTSL_CONTACT.slogan,
      whatsappCta: 'Falar no WhatsApp',
      whatsappGreeting: 'Olá MTSL, gostaria de obter mais informações sobre os vossos serviços.',
    },
    about: {
      kicker: 'Sobre nós',
      title: 'Mobilidade, logística e serviços gerais com sede em Maputo',
      p1Start: 'A',
      p1End:
        'dedica-se ao aluguer de diversos tipos de meios de transporte e ao transporte de bens e pessoas, em todo o território nacional e internacional.',
      p2: 'Presta também serviços de limpeza, manutenção de edifícios, fumigação, desratização e desinfecção, assegurando soluções completas para empresas, instituições e particulares a partir da sua sede em Maputo.',
      metaLeft: 'Maputo, Moçambique',
      metaRight: 'Atuação nacional e internacional',
      imageAlt: 'Pick-up 4x4 Toyota Hilux Legend de cabine dupla disponível para aluguer em Maputo',
    },
    values: {
      kicker: 'Os nossos valores',
      title: 'Princípios que orientam cada operação',
      items: [
        {
          index: '01',
          title: 'Dedicação',
          description:
            'Acompanhamento atento de cada pedido, desde o planeamento do percurso até à conclusão do serviço.',
        },
        {
          index: '02',
          title: 'Zelo',
          description:
            'Cuidado rigoroso com a conservação das viaturas, equipamentos, cargas e instalações confiadas à nossa equipa.',
        },
        {
          index: '03',
          title: 'Competência',
          description:
            'Equipas e meios técnicos preparados para operações urbanas, interprovinciais e transfronteiriças.',
        },
        {
          index: '04',
          title: 'Responsabilidade',
          description:
            'Cumprimento sério de prazos, normas de segurança rodoviária e compromissos assumidos com cada cliente.',
        },
        {
          index: '05',
          title: 'Qualidade',
          description:
            'Padrão elevado na manutenção da frota, no transporte de pessoas e bens e nos serviços de higiene e conservação.',
        },
      ],
    },
    transport: {
      kicker: 'Serviços de transporte',
      title: 'Soluções de transporte de pessoas, carga e apoio operacional',
      subtitle:
        'Meios adequados para deslocações urbanas, interprovinciais, eventos, projectos industriais e rotas além-fronteiras.',
      items: [
        {
          title: 'Machimbombos',
          description:
            'Transporte colectivo de trabalhadores, delegações e grupos em trajectos urbanos, nacionais e internacionais.',
          meta: '50–65 lugares',
        },
        {
          title: 'Viaturas Coaster',
          description:
            'Solução equilibrada para transporte diário de equipas, deslocações empresariais e excursões.',
          meta: 'Média capacidade',
        },
        {
          title: 'Minibus',
          description:
            'Viaturas práticas como Toyota Quantum para traslados de aeroportos, reuniões e circuitos urbanos.',
          meta: 'Transporte ágil',
        },
        {
          title: 'Pick-ups 4x4 (cabine dupla e simples)',
          description:
            'Meios robustos preparados para obras, estradas regionais, apoio operacional e deslocações técnicas.',
          meta: 'Tracção integral',
        },
        {
          title: 'Viaturas para eventos',
          description:
            'Frota executiva e de apoio logístico para conferências, cerimónias, protocolos e deslocações de convidados.',
          meta: 'Apoio dedicado',
        },
        {
          title: 'Camiões-tanque',
          description:
            'Transporte especializado de combustível e de água potável para projectos industriais, obras e abastecimento.',
          meta: 'Combustível e água potável',
        },
        {
          title: 'Camiões basculantes, camionetas e maquinaria',
          description:
            'Meios pesados e equipamentos de apoio para operações de construção civil, movimentação de terras e mineração.',
          meta: 'Construção civil e mineração',
        },
        {
          title: 'Outras viaturas à medida',
          description:
            'Disponibilizamos soluções de aluguer ajustadas às necessidades operacionais e de rota de cada cliente.',
          meta: 'Sob consulta',
        },
      ],
    },
    cleaning: {
      kicker: 'Limpeza e manutenção',
      title: 'Conservação de edifícios e serviços de higiene',
      subtitle:
        'Apoiamos empresas, condomínios e instalações industriais na preservação diária dos seus espaços, com equipas dedicadas e controlo rigoroso de higiene.',
      imageAlt: 'Equipa profissional de limpeza e manutenção de edifícios da MTSL',
      items: [
        {
          title: 'Limpeza de interiores e exteriores',
          description:
            'Higienização regular ou pontual de escritórios, áreas comerciais, residências, fachadas e pátios.',
        },
        {
          title: 'Manutenção geral de edifícios',
          description:
            'Apoio técnico preventivo e correctivo para conservar a funcionalidade e apresentação de imóveis.',
        },
        {
          title: 'Fumigação',
          description:
            'Controlo técnico de pragas em espaços administrativos, armazéns, condomínios e instalações industriais.',
        },
        {
          title: 'Desratização',
          description:
            'Acções orientadas para prevenção e eliminação segura de roedores em áreas internas e perimetrais.',
        },
        {
          title: 'Desinfecção',
          description:
            'Descontaminação de ambientes de trabalho, zonas comuns e viaturas com procedimentos rigorosos.',
        },
        {
          title: 'Limpeza pós-obra e conservação',
          description:
            'Remoção de resíduos de empreitadas e preparação cuidadosa de espaços prontos para ocupação.',
        },
        {
          title: 'Outros serviços de higiene',
          description:
            'Planos combinados de limpeza e conservação adaptados ao regime de funcionamento de cada organização.',
        },
      ],
    },
    fleet: {
      kicker: 'Frota disponível',
      title: 'Explore as nossas categorias de viaturas',
      subtitle: 'Filtre por tipologia e clique em qualquer viatura para ampliar os detalhes.',
      filterLabel: 'Filtrar frota por categoria',
      categories: [
        { key: 'Todos', label: 'Todos' },
        { key: 'Autocarros', label: 'Autocarros' },
        { key: 'Minibus', label: 'Minibus' },
        { key: 'SUV', label: 'SUV' },
        { key: 'Pick-ups', label: 'Pick-ups' },
        { key: 'Ligeiros', label: 'Ligeiros' },
      ],
      items: [
        {
          id: 'autocarro-55',
          title: 'Autocarro Interprovincial 50–55 Lugares',
          category: 'Autocarros',
          subtitle: 'Longa distância e transporte colectivo',
          description:
            'Concebido para transporte de colaboradores, delegações e viagens interprovinciais ou além-fronteiras com conforto e espaço de bagagem.',
          image: REAL_PHOTOS.autocarroInterprovincial,
          imagePosition: 'center center',
        },
        {
          id: 'autocarro-65',
          title: 'Autocarro Executivo 60–65 Lugares',
          category: 'Autocarros',
          subtitle: 'Operações de grande volume',
          description:
            'Solução de elevada capacidade para turnos empresariais, grandes eventos e deslocações colectivas programadas em todo o país.',
          image: REAL_PHOTOS.autocarroClumber,
          imagePosition: 'center center',
        },
        {
          id: 'autocarro-marcopolo',
          title: 'Autocarro Marcopolo (Mercedes-Benz)',
          category: 'Autocarros',
          subtitle: 'Conforto rodoviário e segurança',
          description:
            'Autocarro de turismo e linhas corporativas preparado para percursos nacionais e internacionais.',
          image: REAL_PHOTOS.autocarroMarcopolo,
          imagePosition: 'center 35%',
        },
        {
          id: 'autocarro-interior',
          title: 'Interior Executivo (Poltronas Reclináveis)',
          category: 'Autocarros',
          subtitle: 'Conforto a bordo',
          description:
            'Salão climatizado com assentos reclináveis e corredor amplo para viagens longas e deslocações de equipas.',
          image: REAL_PHOTOS.autocarroInterior,
          imagePosition: 'center 60%',
        },
        {
          id: 'coaster',
          title: 'Frota Toyota Coaster',
          category: 'Minibus',
          subtitle: 'Serviço diário e mensal',
          description:
            'Frota de viaturas Coaster ideal para equipas de empresas, escolas, conferências e circuitos urbanos ou regionais.',
          image: REAL_PHOTOS.coasterFrota,
          imagePosition: 'center center',
        },
        {
          id: 'quantum',
          title: 'Minibus Toyota Quantum (Prateado)',
          category: 'Minibus',
          subtitle: 'Traslados e deslocações urbanas',
          description:
            'Alternativa prática para transporte executivo de pequenos grupos, apoio a aeroportos e mobilidade diária em Maputo.',
          image: REAL_PHOTOS.quantumPrata,
          imagePosition: 'center center',
        },
        {
          id: 'quantum-dupla',
          title: 'Minibuses Toyota Hiace / Quantum',
          category: 'Minibus',
          subtitle: 'Operações simultâneas de grupos',
          description:
            'Disponibilidade de múltiplas unidades brancas para apoio logístico, equipas técnicas e eventos empresariais.',
          image: REAL_PHOTOS.quantumDupla,
          imagePosition: 'center center',
        },
        {
          id: 'suv-lc300',
          title: 'Toyota Land Cruiser 300 (Executivo)',
          category: 'SUV',
          subtitle: 'Direcção e protocolo',
          description:
            'Conforto superior e presença executiva para recepção de delegações, missões e deslocações nacionais.',
          image: REAL_PHOTOS.suvLandCruiser300,
          imagePosition: 'center 60%',
        },
        {
          id: 'suv-prado-preto',
          title: 'Toyota Land Cruiser Prado (Preto)',
          category: 'SUV',
          subtitle: 'Executivo e terreno misto',
          description:
            'Fiabilidade e elegância para reuniões de direcção, eventos oficiais e viagens em estrada ou picada.',
          image: REAL_PHOTOS.suvPradoPreto,
          imagePosition: 'center 55%',
        },
        {
          id: 'suv-lc-prata',
          title: 'Toyota Land Cruiser VX (Prateado)',
          category: 'SUV',
          subtitle: 'Longa distância e campo',
          description:
            'SUV 4x4 espaçoso e robusto para projectos interprovinciais e acompanhamento de operações no terreno.',
          image: REAL_PHOTOS.suvLandCruiserPrata,
          imagePosition: 'center 55%',
        },
        {
          id: 'pickup-hilux',
          title: 'Pick-up 4x4 Toyota Hilux Legend',
          category: 'Pick-ups',
          subtitle: 'Cabine dupla · Equipa e carga',
          description:
            'Preparada para projectos de campo, fiscalização de obras e deslocações em terreno exigente com tracção 4x4.',
          image: REAL_PHOTOS.pickupHiluxLegend,
          imagePosition: 'center center',
        },
        {
          id: 'pickup-mazda',
          title: 'Pick-up 4x4 Mazda BT-50',
          category: 'Pick-ups',
          subtitle: 'Cabine dupla · Apoio logístico',
          description:
            'Robusta e versátil para transporte ágil de ferramentas, materiais e equipas em frentes urbanas ou rurais.',
          image: REAL_PHOTOS.pickupMazdaBt50,
          imagePosition: 'center 55%',
        },
        {
          id: 'mercedes-c-branco',
          title: 'Mercedes-Benz Classe C (Branco)',
          category: 'Ligeiros',
          subtitle: 'Mobilidade executiva urbana',
          description:
            'Sedan executivo para deslocações diárias de quadros, reuniões na cidade e traslados de aeroporto.',
          image: REAL_PHOTOS.mercedesClasseC,
          imagePosition: 'center center',
        },
        {
          id: 'mercedes-e-cinza',
          title: 'Mercedes-Benz Classe E (Cinzento)',
          category: 'Ligeiros',
          subtitle: 'Conforto empresarial',
          description:
            'Espaço interior amplo e condução suave para viagens de negócios, conferências e serviço de motorista.',
          image: REAL_PHOTOS.mercedesClasseE,
          imagePosition: 'center center',
        },
        {
          id: 'limousine-eventos',
          title: 'Limousine Chrysler (Eventos)',
          category: 'Ligeiros',
          subtitle: 'Cerimónias e protocolo VIP',
          description:
            'Viatura especial alongada para casamentos, galas, eventos institucionais e recepção de convidados VIP.',
          image: REAL_PHOTOS.limousineEventos,
          imagePosition: 'center center',
        },
        {
          id: 'mercedes-eventos',
          title: 'Mercedes-Benz Classe C (Cerimónias)',
          category: 'Ligeiros',
          subtitle: 'Viaturas para eventos',
          description:
            'Apresentação cuidada e ornamentação opcional para casamentos, aniversários e ocasiões especiais.',
          image: REAL_PHOTOS.mercedesEventos,
          imagePosition: 'center center',
        },
      ],
    },
    machinery: {
      kicker: 'Maquinaria de construção civil e mineração',
      title: 'Equipamento pesado para obras e projectos mineiros',
      subtitle: 'Clique em cada equipamento para consultar a descrição técnica e solicitar cotação.',
      items: [
        {
          id: 'grua',
          title: 'Grua Móvel (Liebherr 30 t)',
          category: 'Elevação pesada',
          subtitle: 'Içamento e montagem industrial',
          description:
            'Grua móvel Liebherr de 30 toneladas para movimentação controlada de estruturas metálicas, contentores e cargas pesadas em obras civis e projectos industriais.',
          image: REAL_PHOTOS.gruaLiebherr,
          imagePosition: 'center center',
        },
        {
          id: 'escavadora',
          title: 'Escavadoras (XCMG XE215C)',
          category: 'Movimentação de terras',
          subtitle: 'Escavação e abertura de valas',
          description:
            'Equipamento hidráulico sobre rastos para terraplenagem, drenagens, fundações e apoio em pedreiras e minas.',
          image: REAL_PHOTOS.escavadorasXcmgLado,
          imagePosition: 'center center',
        },
        {
          id: 'cilindro-compactador',
          title: 'Cilindro Compactador (XCMG XS203J)',
          category: 'Pavimentação',
          subtitle: 'Compactação de solos e asfalto',
          description:
            'Cilindro vibratório de alto desempenho para preparação uniforme de sub-bases, estradas e plataformas logísticas.',
          image: REAL_PHOTOS.cilindroXcmg,
          imagePosition: 'center center',
        },
        {
          id: 'retroescavadora',
          title: 'Retroescavadora (XCMG XC8-S2570)',
          category: 'Multiusos de obra',
          subtitle: 'Escavação e carregamento',
          description:
            'Equipamento versátil para saneamento, pequenos cortes, carregamento de camiões e manutenção de estradas.',
          image: REAL_PHOTOS.retroescavadoraXcmg,
          imagePosition: 'center 45%',
        },
        {
          id: 'motoniveladora',
          title: 'Motoniveladora (XCMG)',
          category: 'Terraplenagem e estradas',
          subtitle: 'Nivelamento e abertura de acessos',
          description:
            'Motoniveladora de alto desempenho para regularização de sub-bases, estradas e plataformas de obra.',
          image: REAL_PHOTOS.motoniveladoraXcmg,
          imagePosition: 'center center',
        },
        {
          id: 'pa-carregadora',
          title: 'Pá-Carregadora (XCMG XC958)',
          category: 'Carregamento pesado',
          subtitle: 'Agregados, terras e inertes',
          description:
            'Pá-carregadora frontal robusta para carregamento rápido de camiões basculantes em estaleiros e frentes mineiras.',
          image: REAL_PHOTOS.paCarregadoraXcmg,
          imagePosition: 'center 35%',
        },
        {
          id: 'tractor-pa-frontal',
          title: 'Tractor com Pá Frontal (YTO TZ100)',
          category: 'Apoio operacional e agrícola',
          subtitle: 'Carregamento ligeiro e estaleiro',
          description:
            'Tractor multifuncional com pá carregadora frontal para apoio em obras, limpeza de terrenos e movimentação de materiais.',
          image: REAL_PHOTOS.tractorYto,
          imagePosition: 'center 50%',
        },
        {
          id: 'camiao-basculante',
          title: 'Camião Basculante (Shacman)',
          category: 'Transporte de agregados',
          subtitle: '4 eixos · Inertes, solos e escombros',
          description:
            'Camião basculante pesado de quatro eixos para escoamento e fornecimento contínuo de materiais em obra e mineração.',
          image: REAL_PHOTOS.camiaoBasculanteShacman,
          imagePosition: 'center 60%',
        },
        {
          id: 'camiao-articulado',
          title: 'Camião Articulado',
          category: 'Mineração e grande carga',
          subtitle: 'Terreno irregular e longa autonomia',
          description:
            'Concebido para transporte de grandes volumes de material em terrenos acidentados e frentes mineiras exigentes.',
          artwork: 'articulated',
        },
        {
          id: 'cavalo-tractor',
          title: 'Cavalo-Tractor 6x4 (Shacman M 440)',
          category: 'Tracção pesada',
          subtitle: 'Reboques e transporte de máquinas',
          description:
            'Cabeça tractora de três eixos preparada para acoplar semi-reboques de carga geral e pranchas de equipamento pesado.',
          image: REAL_PHOTOS.shacmanM440,
          imagePosition: 'center center',
        },
        {
          id: 'reboque-lowbed',
          title: 'Reboque Prancha / Lowbed (Rampas)',
          category: 'Transporte de maquinaria',
          subtitle: 'Acesso hidráulico reforçado',
          description:
            'Plataforma baixa com rampas duplas reforçadas para mobilização segura de escavadoras, cilindros e pás-carregadoras.',
          image: REAL_PHOTOS.reboqueLowbed,
          imagePosition: 'center 50%',
        },
        {
          id: 'empilhadores-doosan',
          title: 'Empilhadores (Doosan)',
          category: 'Armazém e logística',
          subtitle: 'Carga e descarga paletizada',
          description:
            'Empilhadores industriais para movimentação rápida e segura de paletes e mercadorias em estaleiros e armazéns.',
          image: REAL_PHOTOS.empilhadoresDoosan,
          imagePosition: 'center 55%',
        },
        {
          id: 'empilhadores',
          title: 'Reach Stacker (XCMG)',
          category: 'Armazém e portos',
          subtitle: 'Movimentação de contentores',
          description:
            'Reach Stacker XCMG XC54531K para empilhamento e manuseamento seguro de contentores e cargas pesadas em pátios logísticos.',
          image: REAL_PHOTOS.reachStackerXcmg,
          imagePosition: 'center center',
        },
        {
          id: 'plataformas-elevatorias',
          title: 'Plataformas Elevatórias (Haulotte / Manitou)',
          category: 'Trabalho em altura',
          subtitle: 'Manutenção e montagem segura',
          description:
            'Acesso articulado e estável para intervenções em fachadas, armazéns, iluminação industrial e estruturas elevadas.',
          image: REAL_PHOTOS.plataformasElevatorias,
          imagePosition: 'center 35%',
        },
        {
          id: 'camiao-caixa-aberta',
          title: 'Camião de Carga (Hino 500)',
          category: 'Logística nacional e regional',
          subtitle: 'Caixa aberta · Transporte de materiais',
          description:
            'Hino 500 1324 de caixa aberta preparado para entregas de materiais de construção, equipamentos e carga geral.',
          image: REAL_PHOTOS.hinoCaixaAberta,
          imagePosition: 'center center',
        },
        {
          id: 'camiao-furgao-aluminio',
          title: 'Camião Furgão (Fuso Fighter)',
          category: 'Carga fechada e segura',
          subtitle: 'Carroçaria em alumínio',
          description:
            'Protege mercadorias e equipamentos contra chuva e poeira em rotas urbanas, interprovinciais e transfronteiriças.',
          image: REAL_PHOTOS.fusoFurgao,
          imagePosition: 'center center',
        },
        {
          id: 'camiao-asa-gaivota',
          title: 'Camião Lateral Aberto (Fuso Fighter)',
          category: 'Carga e descarga rápida',
          subtitle: 'Sistema asa-de-gaivota',
          description:
            'Permite acesso lateral amplo para carregamento ágil de paletes e mercadorias em estaleiros e armazéns.',
          image: REAL_PHOTOS.fusoAsaGaivota,
          imagePosition: 'center center',
        },
        {
          id: 'camiao-bau-pesado',
          title: 'Camião Baú Pesado (3 Eixos)',
          category: 'Transporte de grandes volumes',
          subtitle: 'Carga fechada de longa distância',
          description:
            'Camião de três eixos vocacionado para mudanças empresariais, logística seca e distribuição regional.',
          image: REAL_PHOTOS.camiaoBauPesado,
          imagePosition: 'center center',
        },
        {
          id: 'semi-reboque-simba',
          title: 'Semi-Reboque de Carga (3 Eixos)',
          category: 'Transporte pesado rodoviário',
          subtitle: 'Plataforma aberta com taipais',
          description:
            'Semi-reboque reforçado de três eixos para transporte de grandes volumes de materiais e equipamentos.',
          image: REAL_PHOTOS.semiReboqueSimba,
          imagePosition: 'center center',
        },
        {
          id: 'camiao-frigorifico',
          title: 'Camião Frigorífico (Toyota Dyna)',
          category: 'Cadeia de frio',
          subtitle: 'Transporte refrigerado de bens',
          description:
            'Ideal para alimentos, bebidas e produtos sensíveis à temperatura em distribuição urbana e regional.',
          image: REAL_PHOTOS.toyotaDynaFrigorifico,
          imagePosition: 'center center',
        },
        {
          id: 'compactador-residuos',
          title: 'Camião Compactador (XCMG)',
          category: 'Higiene e gestão de resíduos',
          subtitle: 'Recolha e compactação urbana',
          description:
            'Equipamento especializado para serviços de limpeza urbana, condomínios, indústrias e empreitadas ambientais.',
          image: REAL_PHOTOS.compactadorResiduos,
          imagePosition: 'center center',
        },
        {
          id: 'empilhador-utilev',
          title: 'Empilhador Industrial (UTILEV)',
          category: 'Armazém e logística',
          subtitle: 'Manuseamento ágil de carga',
          description:
            'Empilhador versátil para operações contínuas de carga, descarga e organização de stock em estaleiros e armazéns.',
          image: REAL_PHOTOS.empilhadorUtilev,
          imagePosition: 'center center',
        },
        {
          id: 'escavadora-frente',
          title: 'Escavadoras Hidráulicas (Vista Frontal)',
          category: 'Movimentação de terras',
          subtitle: 'Duas unidades XCMG XE215C',
          description:
            'Capacidade reforçada com múltiplas escavadoras operacionais para obras civis, drenagens e frentes mineiras.',
          image: REAL_PHOTOS.escavadorasXcmgFrente,
          imagePosition: 'center center',
        },
        {
          id: 'cilindro-solo',
          title: 'Cilindro Compactador (XCMG XS203J)',
          category: 'Pavimentação e estradas',
          subtitle: 'Compactação de solos e sub-bases',
          description:
            'Rolo vibratório de elevada força para preparação uniforme de plataformas logísticas, acessos e estradas.',
          image: REAL_PHOTOS.cilindroXcmgSolo,
          imagePosition: 'center center',
        },
      ],
    },
    commitment: {
      kicker: 'O nosso compromisso',
      title: 'Serviço eficiente, seguro, pontual e responsável',
      pillars: [
        { label: 'Eficiente', desc: 'Planeamento adaptado a cada operação' },
        { label: 'Seguro', desc: 'Rigor nas viaturas e nos procedimentos' },
        { label: 'Pontual', desc: 'Respeito pelos horários acordados' },
        { label: 'Responsável', desc: 'Seriedade em todo o percurso' },
      ],
    },
    pricing: {
      kicker: 'Tabela indicativa',
      title: 'Preços de referência em meticais (MT)',
      subtitle:
        'Consulte os valores de aluguer diário e mensal para as principais categorias da nossa frota.',
      tabDaily: 'Diário',
      tabMonthly: 'Mensal',
      tabGroupLabel: 'Modalidade de preço',
      colVehicle: 'Viatura',
      colBase: 'Viatura (MT)',
      colLogistics: 'Logística (MT)',
      colTotalDaily: 'Total diário (MT)',
      colTotalMonthly: 'Total mensal (MT)',
      colAction: 'Acção',
      btnQuote: 'Cotar',
      btnQuoteDaily: 'Pedir cotação diária',
      btnQuoteMonthly: 'Pedir cotação mensal',
      mobileBasePrefix: 'Viatura:',
      mobileLogisticsPrefix: 'Logística:',
      mobileMonthlyNote: 'Valor mensal de referência',
      noteLabel: 'Nota:',
      noteText: 'Preços sujeitos a confirmação; condições de IVA na cotação.',
      daily: [
        {
          vehicle: 'Pick-up cabine dupla',
          base: '10.000',
          logistics: '1.000',
          total: '11.000',
          quoteOption: 'Pick-up 4x4 cabine dupla',
        },
        {
          vehicle: 'Coaster',
          base: '9.000',
          logistics: '1.000',
          total: '10.000',
          quoteOption: 'Viatura Coaster',
        },
      ],
      monthly: [
        {
          vehicle: 'Pick-up cabine dupla',
          base: '350.000',
          logistics: null,
          total: '350.000',
          quoteOption: 'Pick-up 4x4 cabine dupla',
        },
        {
          vehicle: 'Coaster',
          base: '320.000',
          logistics: null,
          total: '320.000',
          quoteOption: 'Viatura Coaster',
        },
        {
          vehicle: 'Quantum',
          base: '255.000',
          logistics: '25.000',
          total: '280.000',
          quoteOption: 'Minibus Toyota Quantum',
        },
        {
          vehicle: 'Fortuner/Prado',
          base: '350.000',
          logistics: '30.000',
          total: '380.000',
          quoteOption: 'SUV (Fortuner / Prado)',
        },
        {
          vehicle: 'Autocarro 50–55 lugares',
          base: '950.000',
          logistics: '40.000',
          total: '990.000',
          quoteOption: 'Autocarro 50–55 lugares',
        },
        {
          vehicle: 'Autocarro 60–65 lugares',
          base: '1.350.000',
          logistics: '50.000',
          total: '1.400.000',
          quoteOption: 'Autocarro 60–65 lugares',
        },
      ],
      periodDailyLabel: 'Diário',
      periodMonthlyLabel: 'Mensal',
      rentalServiceOptionIndex: 0,
    },
    quote: {
      kicker: 'Pedido de cotação',
      title: 'Solicite uma proposta para a sua operação',
      subtitle:
        'Preencha os dados do serviço pretendido. Ao enviar, a mensagem é preparada automaticamente para o nosso atendimento no WhatsApp.',
      directWhatsapp: 'WhatsApp directo',
      altPhone: 'Linha alternativa',
      email: 'Correio electrónico',
      labelName: 'Nome',
      placeholderName: 'O seu nome completo',
      labelCompany: 'Empresa',
      placeholderCompany: 'Nome da empresa (opcional)',
      labelPhone: 'Telefone',
      labelService: 'Serviço',
      labelVehicle: 'Tipo de viatura',
      labelStartDate: 'Data de início',
      labelEndDate: 'Data de término',
      labelPickup: 'Local de partida',
      placeholderPickup: 'Ex.: Maputo',
      labelDestination: 'Destino',
      placeholderDestination: 'Ex.: Beira, Tete ou além-fronteiras',
      labelNotes: 'Observações',
      placeholderNotes:
        'Número de passageiros, tipo de carga, requisitos de logística ou outras informações relevantes.',
      requiredNote: 'Os campos assinalados com * são obrigatórios.',
      submitBtn: 'Enviar pedido no WhatsApp',
      openWhatsappBtn: 'Abrir WhatsApp',
      preparedText:
        'Pedido preparado. Caso o WhatsApp não abra automaticamente, utilize a ligação directa ao lado.',
      errName: 'Por favor, indique o seu nome completo.',
      errPhone: 'Por favor, indique um número de telefone válido.',
      errDates: 'A data de término não pode ser anterior à data de início.',
      prefillPeriodPrefix: 'Interesse na modalidade:',
      prefillItemPrefix: 'Pedido de cotação referente a:',
      serviceOptions: [
        'Aluguer de viaturas',
        'Transporte de pessoas (nacional / internacional)',
        'Transporte de bens e carga',
        'Camião-tanque (combustível / água potável)',
        'Maquinaria de construção civil e mineração',
        'Limpeza e manutenção de edifícios',
        'Fumigação, desratização e desinfecção',
        'Outro serviço sob consulta',
      ],
      vehicleOptions: [
        'Autocarro 50–55 lugares',
        'Autocarro 60–65 lugares',
        'Viatura Coaster',
        'Minibus Toyota Quantum',
        'SUV (Fortuner / Prado)',
        'Pick-up 4x4 cabine dupla',
        'Pick-up 4x4 cabine simples',
        'Viatura ligeira executiva',
        'Viatura para eventos',
        'Camião-tanque',
        'Camião basculante / articulado',
        'Maquinaria pesada (grua, escavadora, etc.)',
        'Não aplicável (serviço de limpeza/manutenção)',
      ],
      waHeader: 'Olá MTSL, gostaria de solicitar uma cotação:',
      waName: 'Nome',
      waCompany: 'Empresa',
      waPhone: 'Telefone',
      waService: 'Serviço',
      waVehicle: 'Tipo de viatura/equipamento',
      waDates: 'Datas',
      waToConfirm: 'A confirmar',
      waUntil: 'até',
      waPickup: 'Local de partida',
      waDestination: 'Destino',
      waNotes: 'Observações',
    },
    contact: {
      kicker: 'Contactos',
      title: 'Fale com a MTSL em Maputo',
      subtitle:
        'A nossa sede encontra-se no Bairro do Alto-Maé, com disponibilidade para atendimento telefónico, WhatsApp e correio electrónico.',
      phonesLabel: 'Telefones',
      emailLabel: 'Email',
      addressLabel: 'Endereço',
      directionsBtn: 'Ver direcções no mapa',
      mapTitle: 'Mapa da sede da MTSL na Av. Ho Chi Min, Bairro do Alto-Maé, Maputo',
    },
    footer: {
      quickLinks: 'Ligações rápidas',
      contacts: 'Contactos',
      developedBy: 'Desenvolvido por:',
      devEmailAria: 'Contactar echpro, ei. por email',
      installAppLink: 'Instalar App (Android / iOS / Windows)',
    },
    lightbox: {
      close: 'Fechar ampliação',
      prev: 'Item anterior',
      next: 'Próximo item',
    },
    install: {
      title: 'Instalar a aplicação MTSL',
      subtitle:
        'Adicione a MTSL ao ecrã principal do seu telemóvel ou computador para acesso rápido e suporte offline.',
      installNowBtn: 'Instalar agora',
      installedLabel: 'App instalada',
      alreadyInstalled: 'A aplicação MTSL já está instalada neste dispositivo.',
      tabs: {
        android: 'Android',
        ios: 'iOS (iPhone / iPad)',
        windows: 'Windows',
      },
      androidSteps: [
        'Abra este website no Google Chrome ou Microsoft Edge.',
        'Clique no botão «Instalar agora» abaixo ou toque no menu (⋮) do navegador.',
        'Escolha «Instalar aplicação» ou «Adicionar ao ecrã inicial» e confirme.',
      ],
      iosSteps: [
        'Abra este website no navegador Safari.',
        'Toque no ícone de Partilha (quadrado com seta para cima) na barra inferior.',
        'Deslize para baixo, seleccione «Adicionar ao ecrã principal» e toque em «Adicionar».',
      ],
      windowsSteps: [
        'Abra este website no Google Chrome ou Microsoft Edge.',
        'Clique no botão «Instalar agora» ou no ícone de instalação na barra de endereços.',
        'Confirme para criar o atalho no Menu Iniciar e na barra de tarefas.',
      ],
      closeBtn: 'Fechar',
      openGuideBtn: 'Ver como instalar',
    },
    catalog: {
      kicker: 'Catálogo comercial',
      title: 'Catálogo da frota e serviços em PDF',
      subtitle:
        'Consulte a brochura completa com fotografias reais da nossa frota e maquinaria, serviços de limpeza e manutenção, preços de referência em Meticais e contactos directos.',
      coverBadge: 'Edição 2026',
      coverSubtitle: 'Frota, Maquinaria, Serviços e Preços (MT)',
      fileInfo: 'PDF · A4 · 10 págs.',
      highlights: [
        'Perfil institucional e valores',
        'Frota executiva, passageiros e carga',
        'Maquinaria de obras e mineração',
        'Tabela indicativa em Meticais (MT)',
      ],
      readOnlineBtn: 'Ler na Plataforma',
      downloadPdfBtn: 'Baixar Catálogo (PDF)',
      tabVisual: 'Leitor Visual',
      tabPdf: 'Pré-visualizar PDF',
      openNewTabBtn: 'Abrir PDF',
      prevPage: 'Anterior',
      nextPage: 'Seguinte',
      closeBtn: 'Fechar catálogo',
      pageLabel: 'Página',
      pdfFallbackText:
        'O seu navegador não suporta a pré-visualização incorporada de PDF. Pode abrir num novo separador ou baixar o ficheiro directamente.',
      slideCoverNote: 'Consulte o catálogo completo online ou descarregue o PDF para partilhar com a sua equipa.',
      slideAboutTitle: 'Sobre a MTSL e os Nossos Valores',
      slideServicesTransportTitle: 'Serviços de Transporte e Aluguer',
      slideServicesCleaningTitle: 'Limpeza, Higiene e Manutenção de Edifícios',
      slideFleetPassengerTitle: 'Frota de Passageiros: Autocarros e Minibus',
      slideFleetExecutiveTitle: 'Frota Executiva: SUV, Pick-ups e Eventos',
      slideMachineryTitle: 'Maquinaria Pesada e Logística Rodoviária',
      slidePricingTitle: 'Preços de Referência (Meticais)',
      slideContactsTitle: 'Contactos e Pedido de Cotação',
      whatsappBtn: 'Falar no WhatsApp',
    },
    weather: {
      kicker: 'Meteorologia e rotas',
      title: 'Previsão do tempo em Moçambique e corredores',
      subtitle:
        'Consulte as condições meteorológicas em tempo real antes de planear viagens interprovinciais, deslocações transfronteiriças ou trabalhos de campo e construção civil.',
      cityLabel: 'Seleccionar cidade / corredor',
      refreshBtn: 'Actualizar',
      loadingText: 'A obter dados meteorológicos em tempo real...',
      errorText: 'Não foi possível obter a previsão do tempo neste momento.',
      retryBtn: 'Tentar novamente',
      updatedAtLabel: 'Actualizado às',
      offlineCacheNote: 'A mostrar últimos dados guardados no dispositivo.',
      feelsLike: 'Sensação',
      humidity: 'Humidade',
      wind: 'Vento',
      rainChance: 'Chuva',
      forecastTitle: 'Previsão para os próximos 5 dias',
      todayLabel: 'Hoje',
      advisoryTitle: 'Orientação para circulação e operações',
      sourceNote: 'Dados meteorológicos fornecidos em tempo real via Open-Meteo.',
      advisories: {
        storm: 'Trovoada ou precipitação intensa prevista: redobre a atenção, reduza a velocidade e evite atravessamentos alagados.',
        rain: 'Piso potencialmente escorregadio e visibilidade reduzida: aumente a distância de segurança e verifique limpa-para-brisas.',
        fog: 'Possibilidade de neblina ou visibilidade reduzida: circule com médios ligados e atenção nas bermas.',
        wind: 'Vento mais forte na região: cautela acrescida para autocarros, camiões com baú elevado e operações de grua.',
        heat: 'Temperatura elevada prevista: confirme pressão dos pneus, arrefecimento do motor e hidratação das equipas em obra.',
        clear: 'Condições favoráveis para transporte rodoviário, deslocações interprovinciais e trabalhos ao ar livre.',
      },
      conditions: {
        clear: 'Céu limpo',
        mainlyClear: 'Predominantemente limpo',
        partlyCloudy: 'Parcialmente nublado',
        overcast: 'Céu muito nublado',
        fog: 'Neblina / Nevoeiro',
        drizzle: 'Chuvisco',
        rain: 'Chuva',
        heavyRain: 'Chuva forte',
        thunderstorm: 'Trovoada',
        variable: 'Tempo variável',
      },
    },
    holiday: {
      bannerText: 'Feliz Natal e um Próspero Ano Novo 2027!',
      bannerCta: 'Ler Mensagem',
      dismissLabel: 'Fechar aviso de Boas Festas',
      kicker: 'Boas Festas · 2026 / 2027',
      title: 'Feliz Natal e um Próspero Ano Novo 2027',
      greeting: 'Estimados Clientes, Parceiros e Amigos,',
      p1: 'Nesta época de paz, união e gratidão, a MTSL – Mutemba Transportes e Serviços, Lda. agradece sinceramente a confiança depositada na nossa equipa e nos nossos serviços ao longo de todo o ano.',
      p2: 'Desejamos a si, à sua família e à sua organização um Santo e Feliz Natal, repleto de saúde, harmonia e alegria, e um Próspero Ano Novo de 2027 cheio de conquistas, segurança e sucesso em cada percurso.',
      p3: 'Continuamos firmes no nosso compromisso de servi-lo com dedicação, zelo, competência, responsabilidade e qualidade em todo o país e além-fronteiras.',
      signature: 'MTSL – Mutemba Transportes e Serviços, Lda.',
      signatureRole: '“A satisfação dos nossos clientes é a nossa prioridade” · Maputo, Moçambique',
      whatsappBtn: 'Enviar Mensagem no WhatsApp',
      closeBtn: 'Fechar',
      footerLink: 'Boas Festas 2027',
    },
    offlineNotice: 'Modo offline — a mostrar dados guardados no dispositivo.',
  },

  en: {
    metaTitle: 'MTSL – Vehicle Rental & Transport in Maputo, Mozambique',
    nav: [
      { label: 'Home', href: '#inicio' },
      { label: 'About', href: '#sobre' },
      { label: 'Services', href: '#servicos' },
      { label: 'Fleet', href: '#frota' },
      { label: 'Machinery', href: '#maquinas' },
      { label: 'Pricing', href: '#precos' },
      { label: 'Contact', href: '#contactos' },
    ],
    ctaQuote: 'Request Quote',
    ctaInstall: 'Install App',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    langSelectLabel: 'Language',
    hero: {
      title: 'Passenger and cargo transport across Mozambique and beyond',
      slogan: 'Customer satisfaction is our priority',
      whatsappCta: 'Chat on WhatsApp',
      whatsappGreeting: 'Hello MTSL, I would like more information about your services.',
    },
    about: {
      kicker: 'About us',
      title: 'Mobility, logistics and general services headquartered in Maputo',
      p1Start: '',
      p1End:
        'provides rental of diverse transport vehicles and passenger and cargo transportation across Mozambique and international corridors.',
      p2: 'We also deliver cleaning, building maintenance, fumigation, rodent control and disinfection services, providing comprehensive solutions for companies, institutions and individuals from our Maputo headquarters.',
      metaLeft: 'Maputo, Mozambique',
      metaRight: 'National and international operations',
      imageAlt: 'Double-cab 4x4 Toyota Hilux Legend pickup available for rent in Maputo',
    },
    values: {
      kicker: 'Our values',
      title: 'Principles guiding every operation',
      items: [
        {
          index: '01',
          title: 'Dedication',
          description:
            'Attentive follow-up on every request, from route planning through to service completion.',
        },
        {
          index: '02',
          title: 'Care',
          description:
            'Rigorous stewardship of all vehicles, equipment, cargo and facilities entrusted to our team.',
        },
        {
          index: '03',
          title: 'Competence',
          description:
            'Teams and technical resources ready for urban, interprovincial and cross-border operations.',
        },
        {
          index: '04',
          title: 'Responsibility',
          description:
            'Serious commitment to schedules, road safety standards and promises made to every client.',
        },
        {
          index: '05',
          title: 'Quality',
          description:
            'High standards across fleet maintenance, passenger and freight transport, and hygiene services.',
        },
      ],
    },
    transport: {
      kicker: 'Transport services',
      title: 'Passenger transport, freight and operational support solutions',
      subtitle:
        'Well-suited fleet for urban commutes, interprovincial routes, events, industrial projects and cross-border travel.',
      items: [
        {
          title: 'Coach buses',
          description:
            'Group transportation for staff, delegations and corporate trips on urban, national and international routes.',
          meta: '50–65 seats',
        },
        {
          title: 'Coaster buses',
          description:
            'Balanced mid-size solution for daily staff shuttles, corporate travel and excursions.',
          meta: 'Mid capacity',
        },
        {
          title: 'Minibuses',
          description:
            'Practical vehicles such as Toyota Quantum for airport transfers, meetings and city circuits.',
          meta: 'Agile transport',
        },
        {
          title: '4x4 Pickups (double & single cab)',
          description:
            'Rugged vehicles equipped for construction sites, regional roads, operational support and field teams.',
          meta: 'All-wheel drive',
        },
        {
          title: 'Event vehicles',
          description:
            'Executive and logistics fleet for conferences, ceremonies, diplomatic protocol and guest transfers.',
          meta: 'Dedicated support',
        },
        {
          title: 'Tanker trucks',
          description:
            'Specialized transport of fuel and potable water for industrial projects, sites and supply operations.',
          meta: 'Fuel & potable water',
        },
        {
          title: 'Tipper trucks, flatbeds & machinery',
          description:
            'Heavy vehicles and equipment supporting civil construction, earthmoving and mining operations.',
          meta: 'Construction & mining',
        },
        {
          title: 'Tailored vehicle solutions',
          description:
            'Rental options customized to the specific operational and route requirements of each client.',
          meta: 'On request',
        },
      ],
    },
    cleaning: {
      kicker: 'Cleaning & maintenance',
      title: 'Building upkeep and facility hygiene services',
      subtitle:
        'We support companies, condominiums and industrial facilities with daily upkeep through dedicated teams and strict hygiene standards.',
      imageAlt: 'MTSL professional cleaning and building maintenance team',
      items: [
        {
          title: 'Interior & exterior cleaning',
          description:
            'Regular or one-off cleaning for offices, commercial spaces, residences, facades and courtyards.',
        },
        {
          title: 'General building maintenance',
          description:
            'Preventive and corrective technical support to preserve property functionality and appearance.',
        },
        {
          title: 'Fumigation',
          description:
            'Technical pest control for offices, warehouses, condominiums and industrial sites.',
        },
        {
          title: 'Rodent control',
          description:
            'Targeted prevention and safe elimination of rodents across indoor and perimeter areas.',
        },
        {
          title: 'Disinfection',
          description:
            'Thorough sanitization of workspaces, common areas and vehicles using strict procedures.',
        },
        {
          title: 'Post-construction cleaning',
          description:
            'Removal of site debris and careful preparation of buildings ready for occupancy.',
        },
        {
          title: 'Other hygiene services',
          description:
            'Combined cleaning and maintenance plans tailored to each organization’s schedule.',
        },
      ],
    },
    fleet: {
      kicker: 'Available fleet',
      title: 'Explore our vehicle categories',
      subtitle: 'Filter by vehicle type and click any item to enlarge its details.',
      filterLabel: 'Filter fleet by category',
      categories: [
        { key: 'Todos', label: 'All' },
        { key: 'Autocarros', label: 'Buses' },
        { key: 'Minibus', label: 'Minibus' },
        { key: 'SUV', label: 'SUV' },
        { key: 'Pick-ups', label: 'Pickups' },
        { key: 'Ligeiros', label: 'Sedans' },
      ],
      items: [
        {
          id: 'autocarro-55',
          title: 'Interprovincial Coach 50–55 Seats',
          category: 'Autocarros',
          subtitle: 'Long distance & group transport',
          description:
            'Built for staff transport, delegations and interprovincial or cross-border journeys with comfort and luggage capacity.',
          image: REAL_PHOTOS.autocarroInterprovincial,
          imagePosition: 'center center',
        },
        {
          id: 'autocarro-65',
          title: 'Executive Coach 60–65 Seats',
          category: 'Autocarros',
          subtitle: 'High-volume operations',
          description:
            'High-capacity solution for corporate shifts, large events and scheduled group travel nationwide.',
          image: REAL_PHOTOS.autocarroClumber,
          imagePosition: 'center center',
        },
        {
          id: 'autocarro-marcopolo',
          title: 'Marcopolo Coach (Mercedes-Benz)',
          category: 'Autocarros',
          subtitle: 'Highway comfort & safety',
          description:
            'Touring and corporate coach prepared for national and cross-border routes.',
          image: REAL_PHOTOS.autocarroMarcopolo,
          imagePosition: 'center 35%',
        },
        {
          id: 'autocarro-interior',
          title: 'Executive Cabin (Reclining Seats)',
          category: 'Autocarros',
          subtitle: 'Onboard comfort',
          description:
            'Air-conditioned cabin with reclining seats and wide aisle for long-distance travel and team commutes.',
          image: REAL_PHOTOS.autocarroInterior,
          imagePosition: 'center 60%',
        },
        {
          id: 'coaster',
          title: 'Toyota Coaster Fleet',
          category: 'Minibus',
          subtitle: 'Daily & monthly rental',
          description:
            'Fleet of Coaster shuttle buses ideal for corporate teams, schools, conferences and urban or regional routes.',
          image: REAL_PHOTOS.coasterFrota,
          imagePosition: 'center center',
        },
        {
          id: 'quantum',
          title: 'Toyota Quantum Minibus (Silver)',
          category: 'Minibus',
          subtitle: 'Transfers & urban mobility',
          description:
            'Practical option for small-group executive transport, airport transfers and daily travel across Maputo.',
          image: REAL_PHOTOS.quantumPrata,
          imagePosition: 'center center',
        },
        {
          id: 'quantum-dupla',
          title: 'Toyota Hiace / Quantum Minibuses',
          category: 'Minibus',
          subtitle: 'Multi-unit group logistics',
          description:
            'Multiple white minibuses available for operational crews, field teams and corporate events.',
          image: REAL_PHOTOS.quantumDupla,
          imagePosition: 'center center',
        },
        {
          id: 'suv-lc300',
          title: 'Toyota Land Cruiser 300 (Executive)',
          category: 'SUV',
          subtitle: 'Management & protocol',
          description:
            'Superior comfort and executive presence for delegation hosting, official missions and nationwide trips.',
          image: REAL_PHOTOS.suvLandCruiser300,
          imagePosition: 'center 60%',
        },
        {
          id: 'suv-prado-preto',
          title: 'Toyota Land Cruiser Prado (Black)',
          category: 'SUV',
          subtitle: 'Executive & mixed terrain',
          description:
            'Reliability and elegance for board meetings, official events and travel on paved or unpaved roads.',
          image: REAL_PHOTOS.suvPradoPreto,
          imagePosition: 'center 55%',
        },
        {
          id: 'suv-lc-prata',
          title: 'Toyota Land Cruiser VX (Silver)',
          category: 'SUV',
          subtitle: 'Long range & field travel',
          description:
            'Spacious 4x4 SUV engineered for interprovincial projects and field site supervision.',
          image: REAL_PHOTOS.suvLandCruiserPrata,
          imagePosition: 'center 55%',
        },
        {
          id: 'pickup-hilux',
          title: '4x4 Toyota Hilux Legend Pickup',
          category: 'Pick-ups',
          subtitle: 'Double cab · Crew & cargo',
          description:
            'Prepared for field projects, site supervision and demanding terrain with four-wheel drive.',
          image: REAL_PHOTOS.pickupHiluxLegend,
          imagePosition: 'center center',
        },
        {
          id: 'pickup-mazda',
          title: '4x4 Mazda BT-50 Pickup',
          category: 'Pick-ups',
          subtitle: 'Double cab · Logistics support',
          description:
            'Rugged and versatile pickup for agile transport of tools, supplies and crews across urban or rural sites.',
          image: REAL_PHOTOS.pickupMazdaBt50,
          imagePosition: 'center 55%',
        },
        {
          id: 'mercedes-c-branco',
          title: 'Mercedes-Benz C-Class (White)',
          category: 'Ligeiros',
          subtitle: 'Executive urban mobility',
          description:
            'Executive sedan for daily management commutes, city meetings and airport transfers.',
          image: REAL_PHOTOS.mercedesClasseC,
          imagePosition: 'center center',
        },
        {
          id: 'mercedes-e-cinza',
          title: 'Mercedes-Benz E-Class (Grey)',
          category: 'Ligeiros',
          subtitle: 'Corporate comfort',
          description:
            'Generous cabin space and smooth ride for business trips, conferences and chauffeur service.',
          image: REAL_PHOTOS.mercedesClasseE,
          imagePosition: 'center center',
        },
        {
          id: 'limousine-eventos',
          title: 'Chrysler Stretch Limousine (Events)',
          category: 'Ligeiros',
          subtitle: 'Ceremonies & VIP protocol',
          description:
            'Stretch limousine for weddings, galas, institutional events and VIP guest reception.',
          image: REAL_PHOTOS.limousineEventos,
          imagePosition: 'center center',
        },
        {
          id: 'mercedes-eventos',
          title: 'Mercedes-Benz C-Class (Ceremonies)',
          category: 'Ligeiros',
          subtitle: 'Event vehicles',
          description:
            'Immaculate presentation with optional floral dressing for weddings, anniversaries and special occasions.',
          image: REAL_PHOTOS.mercedesEventos,
          imagePosition: 'center center',
        },
      ],
    },
    machinery: {
      kicker: 'Construction & mining machinery',
      title: 'Heavy equipment for civil works and mining projects',
      subtitle: 'Click any machine to inspect its summary and request a quote.',
      items: [
        {
          id: 'grua',
          title: 'Mobile Crane (Liebherr 30 t)',
          category: 'Heavy lifting',
          subtitle: 'Industrial hoisting & assembly',
          description:
            '30-tonne Liebherr mobile crane for controlled lifting of steel structures, containers and heavy loads on civil and industrial sites.',
          image: REAL_PHOTOS.gruaLiebherr,
          imagePosition: 'center center',
        },
        {
          id: 'escavadora',
          title: 'Excavators (XCMG XE215C)',
          category: 'Earthmoving',
          subtitle: 'Digging & trenching',
          description:
            'Tracked hydraulic excavators for grading, drainage, foundations and quarry/mining support.',
          image: REAL_PHOTOS.escavadorasXcmgLado,
          imagePosition: 'center center',
        },
        {
          id: 'cilindro-compactador',
          title: 'Road Roller (XCMG XS203J)',
          category: 'Paving',
          subtitle: 'Soil & asphalt compaction',
          description:
            'High-performance vibratory roller for uniform preparation of sub-bases, roads and logistics yards.',
          image: REAL_PHOTOS.cilindroXcmg,
          imagePosition: 'center center',
        },
        {
          id: 'retroescavadora',
          title: 'Backhoe Loader (XCMG XC8-S2570)',
          category: 'Multi-purpose site unit',
          subtitle: 'Excavation & loading',
          description:
            'Versatile unit for utilities, trenching, truck loading and road maintenance.',
          image: REAL_PHOTOS.retroescavadoraXcmg,
          imagePosition: 'center 45%',
        },
        {
          id: 'motoniveladora',
          title: 'Motor Grader (XCMG)',
          category: 'Grading & roads',
          subtitle: 'Surface leveling & site access',
          description:
            'High-performance motor grader for sub-base finishing, road shaping and site platforms.',
          image: REAL_PHOTOS.motoniveladoraXcmg,
          imagePosition: 'center center',
        },
        {
          id: 'pa-carregadora',
          title: 'Wheel Loader (XCMG XC958)',
          category: 'Heavy loading',
          subtitle: 'Aggregates, soil & bulk material',
          description:
            'Robust front wheel loader for rapid loading of tipper trucks across construction and mining sites.',
          image: REAL_PHOTOS.paCarregadoraXcmg,
          imagePosition: 'center 35%',
        },
        {
          id: 'tractor-pa-frontal',
          title: 'Front-Loader Tractor (YTO TZ100)',
          category: 'Site & utility support',
          subtitle: 'Light loading & clearing',
          description:
            'Multi-purpose tractor fitted with a front loader bucket for worksite support, clearing and material handling.',
          image: REAL_PHOTOS.tractorYto,
          imagePosition: 'center 50%',
        },
        {
          id: 'camiao-basculante',
          title: 'Tipper Truck (Shacman)',
          category: 'Aggregate hauling',
          subtitle: '4 axles · Soil, gravel & debris',
          description:
            'Heavy 4-axle tipper truck built for continuous material hauling across civil and mining projects.',
          image: REAL_PHOTOS.camiaoBasculanteShacman,
          imagePosition: 'center 60%',
        },
        {
          id: 'camiao-articulado',
          title: 'Articulated Dump Truck',
          category: 'Mining & heavy haul',
          subtitle: 'Rough terrain & long range',
          description:
            'Engineered to haul large material volumes across rugged terrain and demanding mining fronts.',
          artwork: 'articulated',
        },
        {
          id: 'cavalo-tractor',
          title: 'Tractor Head 6x4 (Shacman M 440)',
          category: 'Heavy haulage',
          subtitle: 'Semi-trailers & plant transport',
          description:
            'Three-axle prime mover suited for coupling cargo semi-trailers and heavy equipment lowbeds.',
          image: REAL_PHOTOS.shacmanM440,
          imagePosition: 'center center',
        },
        {
          id: 'reboque-lowbed',
          title: 'Lowbed Trailer (Heavy Ramps)',
          category: 'Machinery mobilization',
          subtitle: 'Reinforced dual loading ramps',
          description:
            'Low-deck trailer with heavy-duty rear ramps for safe transport of excavators, rollers and wheel loaders.',
          image: REAL_PHOTOS.reboqueLowbed,
          imagePosition: 'center 50%',
        },
        {
          id: 'empilhadores-doosan',
          title: 'Forklifts (Doosan)',
          category: 'Warehouse & logistics',
          subtitle: 'Pallet loading & unloading',
          description:
            'Industrial counterbalance forklifts for safe, efficient pallet handling across yards and warehouses.',
          image: REAL_PHOTOS.empilhadoresDoosan,
          imagePosition: 'center 55%',
        },
        {
          id: 'empilhadores',
          title: 'Reach Stacker (XCMG)',
          category: 'Warehouse & ports',
          subtitle: 'Container handling',
          description:
            'XCMG XC54531K reach stacker for safe stacking and handling of containers and heavy freight in logistics yards.',
          image: REAL_PHOTOS.reachStackerXcmg,
          imagePosition: 'center center',
        },
        {
          id: 'plataformas-elevatorias',
          title: 'Aerial Platforms (Haulotte / Manitou)',
          category: 'Work at height',
          subtitle: 'Safe maintenance & mounting',
          description:
            'Stable boom lifts for facade upkeep, warehouse lighting, industrial installations and elevated works.',
          image: REAL_PHOTOS.plataformasElevatorias,
          imagePosition: 'center 35%',
        },
        {
          id: 'camiao-caixa-aberta',
          title: 'Flatbed Truck (Hino 500)',
          category: 'National & regional freight',
          subtitle: 'Open deck · Building materials',
          description:
            'Hino 500 1324 open-deck cargo truck suited for construction supplies, equipment and general freight.',
          image: REAL_PHOTOS.hinoCaixaAberta,
          imagePosition: 'center center',
        },
        {
          id: 'camiao-furgao-aluminio',
          title: 'Box Truck (Fuso Fighter)',
          category: 'Enclosed secure freight',
          subtitle: 'Aluminum cargo body',
          description:
            'Protects merchandise and equipment from rain and dust on urban, interprovincial and cross-border routes.',
          image: REAL_PHOTOS.fusoFurgao,
          imagePosition: 'center center',
        },
        {
          id: 'camiao-asa-gaivota',
          title: 'Wing-Body Truck (Fuso Fighter)',
          category: 'Fast loading & unloading',
          subtitle: 'Side-opening gull-wing doors',
          description:
            'Wide side access for fast pallet loading and unloading at yards and warehouses.',
          image: REAL_PHOTOS.fusoAsaGaivota,
          imagePosition: 'center center',
        },
        {
          id: 'camiao-bau-pesado',
          title: 'Heavy Box Truck (3 Axles)',
          category: 'High-volume freight',
          subtitle: 'Long-haul enclosed transport',
          description:
            'Three-axle box truck dedicated to corporate relocations, dry cargo and regional distribution.',
          image: REAL_PHOTOS.camiaoBauPesado,
          imagePosition: 'center center',
        },
        {
          id: 'semi-reboque-simba',
          title: 'Cargo Semi-Trailer (3 Axles)',
          category: 'Heavy road transport',
          subtitle: 'Drop-side flatbed trailer',
          description:
            'Reinforced three-axle semi-trailer for large volumes of construction materials and equipment.',
          image: REAL_PHOTOS.semiReboqueSimba,
          imagePosition: 'center center',
        },
        {
          id: 'camiao-frigorifico',
          title: 'Refrigerated Truck (Toyota Dyna)',
          category: 'Cold chain logistics',
          subtitle: 'Temperature-controlled transport',
          description:
            'Ideal for food, beverages and temperature-sensitive goods across urban and regional distribution.',
          image: REAL_PHOTOS.toyotaDynaFrigorifico,
          imagePosition: 'center center',
        },
        {
          id: 'compactador-residuos',
          title: 'Waste Compactor Truck (XCMG)',
          category: 'Hygiene & waste management',
          subtitle: 'Urban collection & compaction',
          description:
            'Specialized unit for municipal hygiene, condominiums, industrial sites and environmental operations.',
          image: REAL_PHOTOS.compactadorResiduos,
          imagePosition: 'center center',
        },
        {
          id: 'empilhador-utilev',
          title: 'Industrial Forklift (UTILEV)',
          category: 'Warehouse & logistics',
          subtitle: 'Agile cargo handling',
          description:
            'Versatile forklift for continuous loading, unloading and pallet handling in yards and warehouses.',
          image: REAL_PHOTOS.empilhadorUtilev,
          imagePosition: 'center center',
        },
        {
          id: 'escavadora-frente',
          title: 'Hydraulic Excavators (Front View)',
          category: 'Earthmoving',
          subtitle: 'Two XCMG XE215C units',
          description:
            'Reinforced operational capacity with multiple excavators ready for civil works, drainage and mining sites.',
          image: REAL_PHOTOS.escavadorasXcmgFrente,
          imagePosition: 'center center',
        },
        {
          id: 'cilindro-solo',
          title: 'Soil Compactor Roller (XCMG XS203J)',
          category: 'Paving & roads',
          subtitle: 'Sub-base & earth compaction',
          description:
            'Heavy-duty vibratory roller for uniform preparation of logistics yards, access tracks and roads.',
          image: REAL_PHOTOS.cilindroXcmgSolo,
          imagePosition: 'center center',
        },
      ],
    },
    commitment: {
      kicker: 'Our commitment',
      title: 'Efficient, safe, punctual and responsible service',
      pillars: [
        { label: 'Efficient', desc: 'Planning adapted to every operation' },
        { label: 'Safe', desc: 'Strict vehicle and safety procedures' },
        { label: 'Punctual', desc: 'Respect for agreed schedules' },
        { label: 'Responsible', desc: 'Accountability throughout every route' },
      ],
    },
    pricing: {
      kicker: 'Indicative rates',
      title: 'Reference prices in Meticais (MT)',
      subtitle: 'View daily and monthly rental rates across our main vehicle categories.',
      tabDaily: 'Daily',
      tabMonthly: 'Monthly',
      tabGroupLabel: 'Pricing mode',
      colVehicle: 'Vehicle',
      colBase: 'Vehicle (MT)',
      colLogistics: 'Logistics (MT)',
      colTotalDaily: 'Daily total (MT)',
      colTotalMonthly: 'Monthly total (MT)',
      colAction: 'Action',
      btnQuote: 'Quote',
      btnQuoteDaily: 'Request daily quote',
      btnQuoteMonthly: 'Request monthly quote',
      mobileBasePrefix: 'Vehicle:',
      mobileLogisticsPrefix: 'Logistics:',
      mobileMonthlyNote: 'Reference monthly rate',
      noteLabel: 'Note:',
      noteText: 'Prices subject to confirmation; VAT terms detailed in the quote.',
      daily: [
        {
          vehicle: 'Double-cab pickup',
          base: '10.000',
          logistics: '1.000',
          total: '11.000',
          quoteOption: '4x4 double-cab pickup',
        },
        {
          vehicle: 'Coaster',
          base: '9.000',
          logistics: '1.000',
          total: '10.000',
          quoteOption: 'Coaster bus',
        },
      ],
      monthly: [
        {
          vehicle: 'Double-cab pickup',
          base: '350.000',
          logistics: null,
          total: '350.000',
          quoteOption: '4x4 double-cab pickup',
        },
        {
          vehicle: 'Coaster',
          base: '320.000',
          logistics: null,
          total: '320.000',
          quoteOption: 'Coaster bus',
        },
        {
          vehicle: 'Quantum',
          base: '255.000',
          logistics: '25.000',
          total: '280.000',
          quoteOption: 'Toyota Quantum minibus',
        },
        {
          vehicle: 'Fortuner/Prado',
          base: '350.000',
          logistics: '30.000',
          total: '380.000',
          quoteOption: 'SUV (Fortuner / Prado)',
        },
        {
          vehicle: 'Bus 50–55 seats',
          base: '950.000',
          logistics: '40.000',
          total: '990.000',
          quoteOption: 'Bus 50–55 seats',
        },
        {
          vehicle: 'Bus 60–65 seats',
          base: '1.350.000',
          logistics: '50.000',
          total: '1.400.000',
          quoteOption: 'Bus 60–65 seats',
        },
      ],
      periodDailyLabel: 'Daily',
      periodMonthlyLabel: 'Monthly',
      rentalServiceOptionIndex: 0,
    },
    quote: {
      kicker: 'Quote request',
      title: 'Request a proposal for your operation',
      subtitle:
        'Fill in the service details. Upon submission, your message is formatted automatically for our WhatsApp desk.',
      directWhatsapp: 'Direct WhatsApp',
      altPhone: 'Alternative line',
      email: 'Email address',
      labelName: 'Name',
      placeholderName: 'Your full name',
      labelCompany: 'Company',
      placeholderCompany: 'Company name (optional)',
      labelPhone: 'Phone',
      labelService: 'Service',
      labelVehicle: 'Vehicle type',
      labelStartDate: 'Start date',
      labelEndDate: 'End date',
      labelPickup: 'Pickup location',
      placeholderPickup: 'e.g., Maputo',
      labelDestination: 'Destination',
      placeholderDestination: 'e.g., Beira, Tete or cross-border',
      labelNotes: 'Notes',
      placeholderNotes:
        'Number of passengers, cargo details, logistics needs or other relevant information.',
      requiredNote: 'Fields marked with * are required.',
      submitBtn: 'Send request via WhatsApp',
      openWhatsappBtn: 'Open WhatsApp',
      preparedText:
        'Request ready. If WhatsApp does not open automatically, use the direct link beside this message.',
      errName: 'Please enter your full name.',
      errPhone: 'Please enter a valid phone number.',
      errDates: 'The end date cannot be earlier than the start date.',
      prefillPeriodPrefix: 'Preferred billing period:',
      prefillItemPrefix: 'Quote inquiry for:',
      serviceOptions: [
        'Vehicle rental',
        'Passenger transport (national / international)',
        'Freight & cargo transport',
        'Tanker truck (fuel / potable water)',
        'Construction & mining machinery',
        'Cleaning & building maintenance',
        'Fumigation, rodent control & disinfection',
        'Other service on request',
      ],
      vehicleOptions: [
        'Bus 50–55 seats',
        'Bus 60–65 seats',
        'Coaster bus',
        'Toyota Quantum minibus',
        'SUV (Fortuner / Prado)',
        '4x4 double-cab pickup',
        '4x4 single-cab pickup',
        'Executive sedan',
        'Event vehicle',
        'Tanker truck',
        'Tipper / articulated truck',
        'Heavy machinery (crane, excavator, etc.)',
        'Not applicable (cleaning/maintenance)',
      ],
      waHeader: 'Hello MTSL, I would like to request a quote:',
      waName: 'Name',
      waCompany: 'Company',
      waPhone: 'Phone',
      waService: 'Service',
      waVehicle: 'Vehicle/equipment type',
      waDates: 'Dates',
      waToConfirm: 'To be confirmed',
      waUntil: 'to',
      waPickup: 'Pickup location',
      waDestination: 'Destination',
      waNotes: 'Notes',
    },
    contact: {
      kicker: 'Contacts',
      title: 'Speak with MTSL in Maputo',
      subtitle:
        'Our headquarters are located in Alto-Maé, available by phone, WhatsApp and email.',
      phonesLabel: 'Phones',
      emailLabel: 'Email',
      addressLabel: 'Address',
      directionsBtn: 'View directions on map',
      mapTitle: 'Map of MTSL headquarters at Av. Ho Chi Min, Alto-Maé, Maputo',
    },
    footer: {
      quickLinks: 'Quick links',
      contacts: 'Contacts',
      developedBy: 'Developed by:',
      devEmailAria: 'Contact echpro, ei. by email',
      installAppLink: 'Install App (Android / iOS / Windows)',
    },
    lightbox: {
      close: 'Close enlarged view',
      prev: 'Previous item',
      next: 'Next item',
    },
    install: {
      title: 'Install the MTSL App',
      subtitle:
        'Add MTSL to your phone or computer home screen for instant access and offline browsing.',
      installNowBtn: 'Install now',
      installedLabel: 'App installed',
      alreadyInstalled: 'The MTSL app is already installed on this device.',
      tabs: {
        android: 'Android',
        ios: 'iOS (iPhone / iPad)',
        windows: 'Windows',
      },
      androidSteps: [
        'Open this website in Google Chrome or Microsoft Edge.',
        'Tap "Install now" below or open the browser menu (⋮).',
        'Select "Install app" or "Add to Home screen" and confirm.',
      ],
      iosSteps: [
        'Open this website in Safari.',
        'Tap the Share icon (square with upward arrow) in the bottom bar.',
        'Scroll down, select "Add to Home Screen", and tap "Add".',
      ],
      windowsSteps: [
        'Open this website in Google Chrome or Microsoft Edge.',
        'Click "Install now" below or the install icon in the address bar.',
        'Confirm to create a shortcut in your Start Menu and taskbar.',
      ],
      closeBtn: 'Close',
      openGuideBtn: 'How to install',
    },
    catalog: {
      kicker: 'Commercial catalog',
      title: 'Fleet & services catalog (PDF)',
      subtitle:
        'Browse our complete brochure featuring real fleet and machinery photography, cleaning and maintenance services, indicative Meticais pricing and direct contacts.',
      coverBadge: '2026 Edition',
      coverSubtitle: 'Fleet, Machinery, Services & Rates (MT)',
      fileInfo: 'PDF · A4 · 10 pages',
      highlights: [
        'Company profile & core values',
        'Executive, passenger & cargo fleet',
        'Construction & mining machinery',
        'Reference rates in Meticais (MT)',
      ],
      readOnlineBtn: 'Read on Platform',
      downloadPdfBtn: 'Download Catalog (PDF)',
      tabVisual: 'Visual Reader',
      tabPdf: 'PDF Preview',
      openNewTabBtn: 'Open PDF',
      prevPage: 'Previous',
      nextPage: 'Next',
      closeBtn: 'Close catalog',
      pageLabel: 'Page',
      pdfFallbackText:
        'Your browser does not support embedded PDF preview. You can open it in a new tab or download the file directly.',
      slideCoverNote: 'Browse the full catalog online or download the PDF to share with your team.',
      slideAboutTitle: 'About MTSL & Our Values',
      slideServicesTransportTitle: 'Transport & Rental Services',
      slideServicesCleaningTitle: 'Cleaning, Hygiene & Building Maintenance',
      slideFleetPassengerTitle: 'Passenger Fleet: Buses & Minibuses',
      slideFleetExecutiveTitle: 'Executive Fleet: SUVs, Pick-ups & Events',
      slideMachineryTitle: 'Heavy Machinery & Road Logistics',
      slidePricingTitle: 'Reference Rates (Meticais)',
      slideContactsTitle: 'Contacts & Quote Requests',
      whatsappBtn: 'Chat on WhatsApp',
    },
    weather: {
      kicker: 'Weather & corridors',
      title: 'Live weather in Mozambique & regional routes',
      subtitle:
        'Check real-time weather conditions before planning interprovincial trips, cross-border transport, or construction and field operations.',
      cityLabel: 'Select city / corridor',
      refreshBtn: 'Refresh',
      loadingText: 'Fetching live weather data...',
      errorText: 'Unable to load the weather forecast right now.',
      retryBtn: 'Try again',
      updatedAtLabel: 'Updated at',
      offlineCacheNote: 'Showing the latest forecast saved on this device.',
      feelsLike: 'Feels like',
      humidity: 'Humidity',
      wind: 'Wind',
      rainChance: 'Rain',
      forecastTitle: '5-day forecast',
      todayLabel: 'Today',
      advisoryTitle: 'Road & operations advisory',
      sourceNote: 'Live weather data provided via Open-Meteo.',
      advisories: {
        storm: 'Thunderstorm or heavy rain forecast: exercise extra caution, slow down, and avoid flooded crossings.',
        rain: 'Potentially slippery roads and reduced visibility: keep extra braking distance and check wipers.',
        fog: 'Fog or mist possible: drive with dipped headlights and stay alert along road shoulders.',
        wind: 'Strong winds detected: take extra care with buses, high-sided trucks, and crane operations.',
        heat: 'High temperatures expected: check tire pressure, engine cooling, and keep field teams hydrated.',
        clear: 'Favorable conditions for road transport, interprovincial travel, and outdoor works.',
      },
      conditions: {
        clear: 'Clear sky',
        mainlyClear: 'Mostly clear',
        partlyCloudy: 'Partly cloudy',
        overcast: 'Overcast',
        fog: 'Fog / Mist',
        drizzle: 'Drizzle',
        rain: 'Rain',
        heavyRain: 'Heavy rain',
        thunderstorm: 'Thunderstorm',
        variable: 'Variable weather',
      },
    },
    holiday: {
      bannerText: 'Merry Christmas and a Prosperous New Year 2027!',
      bannerCta: 'Read Message',
      dismissLabel: 'Dismiss holiday greeting',
      kicker: 'Season’s Greetings · 2026 / 2027',
      title: 'Merry Christmas and a Prosperous New Year 2027',
      greeting: 'Dear Clients, Partners, and Friends,',
      p1: 'In this season of peace, unity, and gratitude, MTSL – Mutemba Transportes e Serviços, Lda. sincerely thanks you for the trust you placed in our team and services throughout the year.',
      p2: 'We wish you, your family, and your organization a joyful Christmas filled with health and harmony, and a prosperous 2027 full of achievements, safe journeys, and continued success.',
      p3: 'We remain committed to serving you with dedication, care, competence, responsibility, and quality across Mozambique and beyond.',
      signature: 'MTSL – Mutemba Transportes e Serviços, Lda.',
      signatureRole: '“Customer satisfaction is our priority” · Maputo, Mozambique',
      whatsappBtn: 'Send Wishes on WhatsApp',
      closeBtn: 'Close',
      footerLink: 'Holiday Greeting 2027',
    },
    offlineNotice: 'Offline mode — showing cached content on this device.',
  },

  fr: {
    metaTitle: 'MTSL – Location de Véhicules et Transport à Maputo',
    nav: [
      { label: 'Accueil', href: '#inicio' },
      { label: 'À propos', href: '#sobre' },
      { label: 'Services', href: '#servicos' },
      { label: 'Flotte', href: '#frota' },
      { label: 'Engins', href: '#maquinas' },
      { label: 'Tarifs', href: '#precos' },
      { label: 'Contact', href: '#contactos' },
    ],
    ctaQuote: 'Demander un Devis',
    ctaInstall: "Installer l'App",
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    themeToDark: 'Activer le mode sombre',
    themeToLight: 'Activer le mode clair',
    langSelectLabel: 'Langue',
    hero: {
      title: 'Transport de personnes et de biens au Mozambique et au-delà des frontières',
      slogan: 'La satisfaction de nos clients est notre priorité',
      whatsappCta: 'Écrire sur WhatsApp',
      whatsappGreeting: 'Bonjour MTSL, je souhaite obtenir plus d’informations sur vos services.',
    },
    about: {
      kicker: 'À propos',
      title: 'Mobilité, logistique et services généraux basés à Maputo',
      p1Start: '',
      p1End:
        'est spécialisée dans la location de véhicules et le transport de personnes et de marchandises sur tout le territoire national et à l’international.',
      p2: 'Nous proposons également des services de nettoyage, d’entretien d’immeubles, de fumigation, de dératisation et de désinfection pour les entreprises, institutions et particuliers depuis notre siège à Maputo.',
      metaLeft: 'Maputo, Mozambique',
      metaRight: 'Couverture nationale et internationale',
      imageAlt: 'Pick-up 4x4 double cabine Toyota Hilux Legend disponible à Maputo',
    },
    values: {
      kicker: 'Nos valeurs',
      title: 'Les principes qui guident chaque mission',
      items: [
        {
          index: '01',
          title: 'Dévouement',
          description:
            'Suivi attentif de chaque demande, de la planification de l’itinéraire à la fin de la prestation.',
        },
        {
          index: '02',
          title: 'Soin',
          description:
            'Entretien rigoureux des véhicules, équipements, chargements et locaux confiés à notre équipe.',
        },
        {
          index: '03',
          title: 'Compétence',
          description:
            'Équipes et moyens techniques prêts pour les opérations urbaines, interprovinciales et transfrontalières.',
        },
        {
          index: '04',
          title: 'Responsabilité',
          description:
            'Respect strict des délais, des règles de sécurité routière et de nos engagements clients.',
        },
        {
          index: '05',
          title: 'Qualité',
          description:
            'Exigence élevée en maintenance de flotte, transport et services d’hygiène professionnelle.',
        },
      ],
    },
    transport: {
      kicker: 'Services de transport',
      title: 'Solutions de transport de passagers, fret et appui opérationnel',
      subtitle:
        'Une flotte adaptée aux trajets urbains, interprovinciaux, événements, chantiers et liaisons transfrontalières.',
      items: [
        {
          title: 'Autocars',
          description:
            'Transport collectif de personnel, délégations et groupes sur trajets urbains, nationaux et internationaux.',
          meta: '50–65 places',
        },
        {
          title: 'Véhicules Coaster',
          description:
            'Solution équilibrée pour navettes d’entreprise, déplacements professionnels et excursions.',
          meta: 'Capacité moyenne',
        },
        {
          title: 'Minibus',
          description:
            'Véhicules pratiques tels que Toyota Quantum pour transferts aéroport, réunions et circuits urbains.',
          meta: 'Transport agile',
        },
        {
          title: 'Pick-ups 4x4 (double & simple cabine)',
          description:
            'Moyens robustes adaptés aux chantiers, pistes régionales et missions techniques.',
          meta: 'Transmission intégrale',
        },
        {
          title: 'Véhicules événementiels',
          description:
            'Flotte exécutive et logistique pour conférences, cérémonies, protocole et invités.',
          meta: 'Appui dédié',
        },
        {
          title: 'Camions-citernes',
          description:
            'Transport spécialisé de carburant et d’eau potable pour chantiers et projets industriels.',
          meta: 'Carburant & eau potable',
        },
        {
          title: 'Camions-bennes et engins lourds',
          description:
            'Poids lourds et équipements destinés au génie civil, terrassement et secteur minier.',
          meta: 'BTP et mines',
        },
        {
          title: 'Autres véhicules sur mesure',
          description:
            'Formules de location ajustées aux exigences opérationnelles de chaque client.',
          meta: 'Sur demande',
        },
      ],
    },
    cleaning: {
      kicker: 'Nettoyage & maintenance',
      title: 'Entretien d’immeubles et services d’hygiène',
      subtitle:
        'Nous accompagnons entreprises, copropriétés et sites industriels dans la préservation quotidienne de leurs espaces.',
      imageAlt: 'Équipe professionnelle de nettoyage et maintenance MTSL',
      items: [
        {
          title: 'Nettoyage intérieur et extérieur',
          description:
            'Entretien régulier ou ponctuel de bureaux, commerces, résidences, façades et cours.',
        },
        {
          title: 'Maintenance générale des bâtiments',
          description:
            'Appui technique préventif et correctif pour préserver la fonctionnalité des locaux.',
        },
        {
          title: 'Fumigation',
          description:
            'Lutte technique contre les nuisibles dans les bureaux, entrepôts et installations industrielles.',
        },
        {
          title: 'Dératisation',
          description:
            'Prévention et élimination sécurisée des rongeurs en intérieur et en périmètre.',
        },
        {
          title: 'Désinfection',
          description:
            'Décontamination d’espaces de travail, zones communes et véhicules selon des protocoles stricts.',
        },
        {
          title: 'Nettoyage fin de chantier',
          description:
            'Évacuation des résidus de travaux et remise en état complète avant occupation.',
        },
        {
          title: 'Autres services d’hygiène',
          description:
            'Programmes combinés adaptés au rythme d’activité de chaque organisation.',
        },
      ],
    },
    fleet: {
      kicker: 'Flotte disponible',
      title: 'Découvrez nos catégories de véhicules',
      subtitle: 'Filtrez par type et cliquez sur un véhicule pour agrandir ses détails.',
      filterLabel: 'Filtrer la flotte par catégorie',
      categories: [
        { key: 'Todos', label: 'Tous' },
        { key: 'Autocarros', label: 'Autocars' },
        { key: 'Minibus', label: 'Minibus' },
        { key: 'SUV', label: 'SUV' },
        { key: 'Pick-ups', label: 'Pick-ups' },
        { key: 'Ligeiros', label: 'Berlines' },
      ],
      items: [
        {
          id: 'autocarro-55',
          title: 'Autocar Interprovincial 50–55 Places',
          category: 'Autocarros',
          subtitle: 'Longue distance & transport collectif',
          description:
            'Conçu pour le transport de personnel, délégations et voyages nationaux ou transfrontaliers.',
          image: REAL_PHOTOS.autocarroInterprovincial,
          imagePosition: 'center center',
        },
        {
          id: 'autocarro-65',
          title: 'Autocar Exécutif 60–65 Places',
          category: 'Autocarros',
          subtitle: 'Grands volumes',
          description:
            'Idéal pour les rotations d’entreprise, grands événements et déplacements collectifs.',
          image: REAL_PHOTOS.autocarroClumber,
          imagePosition: 'center center',
        },
        {
          id: 'autocarro-marcopolo',
          title: 'Autocar Marcopolo (Mercedes-Benz)',
          category: 'Autocarros',
          subtitle: 'Confort routier & sécurité',
          description:
            'Autocar de tourisme et lignes d’entreprise préparé pour les trajets nationaux et internationaux.',
          image: REAL_PHOTOS.autocarroMarcopolo,
          imagePosition: 'center 35%',
        },
        {
          id: 'autocarro-interior',
          title: 'Intérieur Exécutif (Sièges Inclinables)',
          category: 'Autocarros',
          subtitle: 'Confort à bord',
          description:
            'Cabine climatisée avec sièges inclinables et allée large pour voyages longue distance.',
          image: REAL_PHOTOS.autocarroInterior,
          imagePosition: 'center 60%',
        },
        {
          id: 'coaster',
          title: 'Flotte Toyota Coaster',
          category: 'Minibus',
          subtitle: 'Location journalière et mensuelle',
          description:
            'Flotte Coaster idéale pour équipes d’entreprise, écoles, conférences et liaisons urbaines ou régionales.',
          image: REAL_PHOTOS.coasterFrota,
          imagePosition: 'center center',
        },
        {
          id: 'quantum',
          title: 'Minibus Toyota Quantum (Argent)',
          category: 'Minibus',
          subtitle: 'Transferts et mobilité urbaine',
          description:
            'Solution pratique pour petits groupes, transferts aéroport et déplacements quotidiens à Maputo.',
          image: REAL_PHOTOS.quantumPrata,
          imagePosition: 'center center',
        },
        {
          id: 'quantum-dupla',
          title: 'Minibus Toyota Hiace / Quantum',
          category: 'Minibus',
          subtitle: 'Logistique multi-équipes',
          description:
            'Plusieurs minibus blancs disponibles pour équipes techniques, missions et événements corporate.',
          image: REAL_PHOTOS.quantumDupla,
          imagePosition: 'center center',
        },
        {
          id: 'suv-lc300',
          title: 'Toyota Land Cruiser 300 (Exécutif)',
          category: 'SUV',
          subtitle: 'Direction & protocole',
          description:
            'Confort supérieur et prestance exécutive pour délégations, missions officielles et voyages nationaux.',
          image: REAL_PHOTOS.suvLandCruiser300,
          imagePosition: 'center 60%',
        },
        {
          id: 'suv-prado-preto',
          title: 'Toyota Land Cruiser Prado (Noir)',
          category: 'SUV',
          subtitle: 'Exécutif et terrain mixte',
          description:
            'Fiabilité et élégance pour direction, événements officiels et trajets sur route ou piste.',
          image: REAL_PHOTOS.suvPradoPreto,
          imagePosition: 'center 55%',
        },
        {
          id: 'suv-lc-prata',
          title: 'Toyota Land Cruiser VX (Argent)',
          category: 'SUV',
          subtitle: 'Longue distance & terrain',
          description:
            'SUV 4x4 spacieux conçu pour les projets interprovinciaux et le suivi de chantier.',
          image: REAL_PHOTOS.suvLandCruiserPrata,
          imagePosition: 'center 55%',
        },
        {
          id: 'pickup-hilux',
          title: 'Pick-up 4x4 Toyota Hilux Legend',
          category: 'Pick-ups',
          subtitle: 'Double cabine · Équipe & charge',
          description:
            'Préparé pour chantiers, missions de terrain et routes exigeantes grâce à la traction 4x4.',
          image: REAL_PHOTOS.pickupHiluxLegend,
          imagePosition: 'center center',
        },
        {
          id: 'pickup-mazda',
          title: 'Pick-up 4x4 Mazda BT-50',
          category: 'Pick-ups',
          subtitle: 'Double cabine · Appui logistique',
          description:
            'Robuste et polyvalent pour le transport d’outillage, matériaux et équipes sur terrain urbain ou rural.',
          image: REAL_PHOTOS.pickupMazdaBt50,
          imagePosition: 'center 55%',
        },
        {
          id: 'mercedes-c-branco',
          title: 'Mercedes-Benz Classe C (Blanc)',
          category: 'Ligeiros',
          subtitle: 'Mobilité exécutive urbaine',
          description:
            'Berline exécutive pour déplacements quotidiens des cadres, réunions et transferts aéroport.',
          image: REAL_PHOTOS.mercedesClasseC,
          imagePosition: 'center center',
        },
        {
          id: 'mercedes-e-cinza',
          title: 'Mercedes-Benz Classe E (Gris)',
          category: 'Ligeiros',
          subtitle: 'Confort professionnel',
          description:
            'Habitacle spacieux et conduite souple pour déplacements d’affaires, conférences et chauffeur.',
          image: REAL_PHOTOS.mercedesClasseE,
          imagePosition: 'center center',
        },
        {
          id: 'limousine-eventos',
          title: 'Limousine Chrysler (Événements)',
          category: 'Ligeiros',
          subtitle: 'Cérémonies & protocole VIP',
          description:
            'Limousine allongée pour mariages, galas, événements institutionnels et accueil VIP.',
          image: REAL_PHOTOS.limousineEventos,
          imagePosition: 'center center',
        },
        {
          id: 'mercedes-eventos',
          title: 'Mercedes-Benz Classe C (Cérémonies)',
          category: 'Ligeiros',
          subtitle: 'Véhicules pour événements',
          description:
            'Présentation soignée avec décoration florale en option pour mariages et occasions spéciales.',
          image: REAL_PHOTOS.mercedesEventos,
          imagePosition: 'center center',
        },
      ],
    },
    machinery: {
      kicker: 'Engins de construction civile et mines',
      title: 'Équipement lourd pour chantiers et projets miniers',
      subtitle: 'Cliquez sur chaque engin pour consulter la fiche et demander un devis.',
      items: [
        {
          id: 'grua',
          title: 'Grue Mobile (Liebherr 30 t)',
          category: 'Levage lourd',
          subtitle: 'Levage & montage industriel',
          description:
            'Grue mobile Liebherr de 30 tonnes pour la manutention contrôlée de structures métalliques, conteneurs et charges lourdes.',
          image: REAL_PHOTOS.gruaLiebherr,
          imagePosition: 'center center',
        },
        {
          id: 'escavadora',
          title: 'Pelleteuses (XCMG XE215C)',
          category: 'Terrassement',
          subtitle: 'Excavation & tranchées',
          description:
            'Pelles hydrauliques sur chenilles pour terrassement, drainage, fondations et carrières.',
          image: REAL_PHOTOS.escavadorasXcmgLado,
          imagePosition: 'center center',
        },
        {
          id: 'cilindro-compactador',
          title: 'Compacteur (XCMG XS203J)',
          category: 'Voirie & revêtement',
          subtitle: 'Compactage des sols et enrobés',
          description:
            'Compacteur vibrant performant pour la préparation homogène des routes et plateformes logistiques.',
          image: REAL_PHOTOS.cilindroXcmg,
          imagePosition: 'center center',
        },
        {
          id: 'retroescavadora',
          title: 'Tractopelle (XCMG XC8-S2570)',
          category: 'Engin polyvalent',
          subtitle: 'Excavation & chargement',
          description:
            'Équipement polyvalent pour voirie, tranchées et chargement rapide de camions.',
          image: REAL_PHOTOS.retroescavadoraXcmg,
          imagePosition: 'center 45%',
        },
        {
          id: 'motoniveladora',
          title: 'Niveleuse (XCMG)',
          category: 'Terrassement et voirie',
          subtitle: 'Nivellement & pistes d’accès',
          description:
            'Niveleuse performante pour la préparation des couches de forme, routes et plateformes de chantier.',
          image: REAL_PHOTOS.motoniveladoraXcmg,
          imagePosition: 'center center',
        },
        {
          id: 'pa-carregadora',
          title: 'Chargeuse (XCMG XC958)',
          category: 'Chargement lourd',
          subtitle: 'Granulats, terres & matériaux',
          description:
            'Chargeuse frontale robuste pour le chargement rapide des camions-bennes sur chantier et en mine.',
          image: REAL_PHOTOS.paCarregadoraXcmg,
          imagePosition: 'center 35%',
        },
        {
          id: 'tractor-pa-frontal',
          title: 'Tracteur avec Chargeur (YTO TZ100)',
          category: 'Appui chantier & agricole',
          subtitle: 'Chargement léger & déblaiement',
          description:
            'Tracteur polyvalent équipé d’un godet frontal pour l’appui sur chantier et la manutention de matériaux.',
          image: REAL_PHOTOS.tractorYto,
          imagePosition: 'center 50%',
        },
        {
          id: 'camiao-basculante',
          title: 'Camion-Benne (Shacman)',
          category: 'Transport de matériaux',
          subtitle: '4 essieux · Terre, granulats & déblais',
          description:
            'Camion-benne 4 essieux pour l’évacuation et l’approvisionnement continu sur chantier et site minier.',
          image: REAL_PHOTOS.camiaoBasculanteShacman,
          imagePosition: 'center 60%',
        },
        {
          id: 'camiao-articulado',
          title: 'Tombereau Articulé',
          category: 'Mines & gros volumes',
          subtitle: 'Terrain accidenté & longue autonomie',
          description:
            'Conçu pour le transport de forts tonnages en terrains difficiles et sites miniers.',
          artwork: 'articulated',
        },
        {
          id: 'cavalo-tractor',
          title: 'Tracteur Routier 6x4 (Shacman M 440)',
          category: 'Traction lourde',
          subtitle: 'Semi-remorques & porte-engins',
          description:
            'Tracteur trois essieux prêt à atteler semi-remorques de fret et remorques porte-engins.',
          image: REAL_PHOTOS.shacmanM440,
          imagePosition: 'center center',
        },
        {
          id: 'reboque-lowbed',
          title: 'Remorque Porte-Engins / Lowbed',
          category: 'Transport d’engins',
          subtitle: 'Rampes doubles renforcées',
          description:
            'Plateau surbaissé à rampes arrière renforcées pour le transport sûr de pelles, compacteurs et chargeuses.',
          image: REAL_PHOTOS.reboqueLowbed,
          imagePosition: 'center 50%',
        },
        {
          id: 'empilhadores-doosan',
          title: 'Chariots Élévateurs (Doosan)',
          category: 'Entrepôt & logistique',
          subtitle: 'Manutention de palettes',
          description:
            'Chariots élévateurs industriels pour chargement et déchargement rapides en entrepôt et chantier.',
          image: REAL_PHOTOS.empilhadoresDoosan,
          imagePosition: 'center 55%',
        },
        {
          id: 'empilhadores',
          title: 'Reach Stacker (XCMG)',
          category: 'Entrepôt & ports',
          subtitle: 'Manutention de conteneurs',
          description:
            'Reach Stacker XCMG XC54531K pour l’empilage et la manutention sûre de conteneurs et charges lourdes.',
          image: REAL_PHOTOS.reachStackerXcmg,
          imagePosition: 'center center',
        },
        {
          id: 'plataformas-elevatorias',
          title: 'Nacelles Élévatrices (Haulotte / Manitou)',
          category: 'Travail en hauteur',
          subtitle: 'Maintenance & montage sécurisé',
          description:
            'Accès stable pour façades, éclairages industriels et interventions en hauteur.',
          image: REAL_PHOTOS.plataformasElevatorias,
          imagePosition: 'center 35%',
        },
        {
          id: 'camiao-caixa-aberta',
          title: 'Camion Plateau (Hino 500)',
          category: 'Logistique nationale & régionale',
          subtitle: 'Caisse ouverte · Matériaux',
          description:
            'Hino 500 1324 à plateau ouvert pour matériaux de construction, équipements et fret général.',
          image: REAL_PHOTOS.hinoCaixaAberta,
          imagePosition: 'center center',
        },
        {
          id: 'camiao-furgao-aluminio',
          title: 'Camion Fourgon (Fuso Fighter)',
          category: 'Fret fermé sécurisé',
          subtitle: 'Caisse aluminium',
          description:
            'Protège marchandises et équipements contre pluie et poussière sur trajets nationaux et transfrontaliers.',
          image: REAL_PHOTOS.fusoFurgao,
          imagePosition: 'center center',
        },
        {
          id: 'camiao-asa-gaivota',
          title: 'Camion Ouverture Latérale (Fuso)',
          category: 'Chargement rapide',
          subtitle: 'Portes latérales relevables',
          description:
            'Large accès latéral pour chargement et déchargement rapides de palettes en entrepôt.',
          image: REAL_PHOTOS.fusoAsaGaivota,
          imagePosition: 'center center',
        },
        {
          id: 'camiao-bau-pesado',
          title: 'Camion Fourgon Lourd (3 Essieux)',
          category: 'Gros volumes',
          subtitle: 'Longue distance fermé',
          description:
            'Camion 3 essieux dédié aux déménagements d’entreprise, fret sec et distribution régionale.',
          image: REAL_PHOTOS.camiaoBauPesado,
          imagePosition: 'center center',
        },
        {
          id: 'semi-reboque-simba',
          title: 'Semi-Remorque (3 Essieux)',
          category: 'Transport routier lourd',
          subtitle: 'Plateau ouvert à ridelles',
          description:
            'Semi-remorque renforcée de 3 essieux pour gros volumes de matériaux et d’équipements.',
          image: REAL_PHOTOS.semiReboqueSimba,
          imagePosition: 'center center',
        },
        {
          id: 'camiao-frigorifico',
          title: 'Camion Frigorifique (Toyota Dyna)',
          category: 'Chaîne du froid',
          subtitle: 'Transport réfrigéré',
          description:
            'Idéal pour produits alimentaires, boissons et marchandises sensibles à la température.',
          image: REAL_PHOTOS.toyotaDynaFrigorifico,
          imagePosition: 'center center',
        },
        {
          id: 'compactador-residuos',
          title: 'Benne Compacteuse (XCMG)',
          category: 'Hygiène & déchets',
          subtitle: 'Collecte et compactage urbain',
          description:
            'Unité spécialisée pour la propreté urbaine, copropriétés, industries et projets environnementaux.',
          image: REAL_PHOTOS.compactadorResiduos,
          imagePosition: 'center center',
        },
        {
          id: 'empilhador-utilev',
          title: 'Chariot Élévateur Industriel (UTILEV)',
          category: 'Entrepôt & logistique',
          subtitle: 'Manutention agile de palettes',
          description:
            'Chariot polyvalent pour le chargement, le déchargement et la gestion continue des stocks en entrepôt.',
          image: REAL_PHOTOS.empilhadorUtilev,
          imagePosition: 'center center',
        },
        {
          id: 'escavadora-frente',
          title: 'Pelles Hydrauliques (Vue Frontale)',
          category: 'Terrassement',
          subtitle: 'Deux unités XCMG XE215C',
          description:
            'Capacité renforcée avec plusieurs pelles opérationnelles pour les chantiers civils, drainages et mines.',
          image: REAL_PHOTOS.escavadorasXcmgFrente,
          imagePosition: 'center center',
        },
        {
          id: 'cilindro-solo',
          title: 'Rouleau Compacteur (XCMG XS203J)',
          category: 'Voirie & pavage',
          subtitle: 'Compactage des sols et sous-couches',
          description:
            'Compacteur vibrant de grande puissance pour la préparation uniforme des plateformes et routes.',
          image: REAL_PHOTOS.cilindroXcmgSolo,
          imagePosition: 'center center',
        },
      ],
    },
    commitment: {
      kicker: 'Notre engagement',
      title: 'Un service efficace, sûr, ponctuel et responsable',
      pillars: [
        { label: 'Efficace', desc: 'Planification adaptée à chaque mission' },
        { label: 'Sûr', desc: 'Rigueur sur les véhicules et procédures' },
        { label: 'Ponctuel', desc: 'Respect des horaires convenus' },
        { label: 'Responsable', desc: 'Sérieux sur tout le parcours' },
      ],
    },
    pricing: {
      kicker: 'Tarifs indicatifs',
      title: 'Tarifs de référence en meticais (MT)',
      subtitle: 'Consultez nos tarifs journaliers et mensuels pour nos principales catégories.',
      tabDaily: 'Journalier',
      tabMonthly: 'Mensuel',
      tabGroupLabel: 'Mode de tarification',
      colVehicle: 'Véhicule',
      colBase: 'Véhicule (MT)',
      colLogistics: 'Logistique (MT)',
      colTotalDaily: 'Total jour (MT)',
      colTotalMonthly: 'Total mois (MT)',
      colAction: 'Action',
      btnQuote: 'Devis',
      btnQuoteDaily: 'Demander devis jour',
      btnQuoteMonthly: 'Demander devis mois',
      mobileBasePrefix: 'Véhicule :',
      mobileLogisticsPrefix: 'Logistique :',
      mobileMonthlyNote: 'Tarif mensuel indicatif',
      noteLabel: 'Note :',
      noteText: 'Tarifs sujets à confirmation ; conditions de TVA précisées dans le devis.',
      daily: [
        {
          vehicle: 'Pick-up double cabine',
          base: '10.000',
          logistics: '1.000',
          total: '11.000',
          quoteOption: 'Pick-up 4x4 double cabine',
        },
        {
          vehicle: 'Coaster',
          base: '9.000',
          logistics: '1.000',
          total: '10.000',
          quoteOption: 'Coaster',
        },
      ],
      monthly: [
        {
          vehicle: 'Pick-up double cabine',
          base: '350.000',
          logistics: null,
          total: '350.000',
          quoteOption: 'Pick-up 4x4 double cabine',
        },
        {
          vehicle: 'Coaster',
          base: '320.000',
          logistics: null,
          total: '320.000',
          quoteOption: 'Coaster',
        },
        {
          vehicle: 'Quantum',
          base: '255.000',
          logistics: '25.000',
          total: '280.000',
          quoteOption: 'Minibus Toyota Quantum',
        },
        {
          vehicle: 'Fortuner/Prado',
          base: '350.000',
          logistics: '30.000',
          total: '380.000',
          quoteOption: 'SUV (Fortuner / Prado)',
        },
        {
          vehicle: 'Autocar 50–55 places',
          base: '950.000',
          logistics: '40.000',
          total: '990.000',
          quoteOption: 'Autocar 50–55 places',
        },
        {
          vehicle: 'Autocar 60–65 places',
          base: '1.350.000',
          logistics: '50.000',
          total: '1.400.000',
          quoteOption: 'Autocar 60–65 places',
        },
      ],
      periodDailyLabel: 'Journalier',
      periodMonthlyLabel: 'Mensuel',
      rentalServiceOptionIndex: 0,
    },
    quote: {
      kicker: 'Demande de devis',
      title: 'Sollicitez une proposition pour votre opération',
      subtitle:
        'Renseignez les informations du service souhaité. Votre message sera préparé automatiquement pour WhatsApp.',
      directWhatsapp: 'WhatsApp direct',
      altPhone: 'Ligne secondaire',
      email: 'Adresse e-mail',
      labelName: 'Nom',
      placeholderName: 'Votre nom complet',
      labelCompany: 'Entreprise',
      placeholderCompany: 'Nom de l’entreprise (optionnel)',
      labelPhone: 'Téléphone',
      labelService: 'Service',
      labelVehicle: 'Type de véhicule',
      labelStartDate: 'Date de début',
      labelEndDate: 'Date de fin',
      labelPickup: 'Lieu de départ',
      placeholderPickup: 'Ex. : Maputo',
      labelDestination: 'Destination',
      placeholderDestination: 'Ex. : Beira, Tete ou transfrontalier',
      labelNotes: 'Remarques',
      placeholderNotes:
        'Nombre de passagers, type de chargement, logistique ou autres précisions.',
      requiredNote: 'Les champs marqués d’un * sont obligatoires.',
      submitBtn: 'Envoyer sur WhatsApp',
      openWhatsappBtn: 'Ouvrir WhatsApp',
      preparedText:
        'Demande prête. Si WhatsApp ne s’ouvre pas automatiquement, utilisez le lien direct ci-contre.',
      errName: 'Veuillez indiquer votre nom complet.',
      errPhone: 'Veuillez saisir un numéro de téléphone valide.',
      errDates: 'La date de fin ne peut pas précéder la date de début.',
      prefillPeriodPrefix: 'Formule souhaitée :',
      prefillItemPrefix: 'Demande concernant :',
      serviceOptions: [
        'Location de véhicules',
        'Transport de passagers (national / international)',
        'Transport de biens et fret',
        'Camion-citerne (carburant / eau potable)',
        'Engins de chantier et mines',
        'Nettoyage et entretien de bâtiments',
        'Fumigation, dératisation et désinfection',
        'Autre service sur demande',
      ],
      vehicleOptions: [
        'Autocar 50–55 places',
        'Autocar 60–65 places',
        'Coaster',
        'Minibus Toyota Quantum',
        'SUV (Fortuner / Prado)',
        'Pick-up 4x4 double cabine',
        'Pick-up 4x4 simple cabine',
        'Berline exécutive',
        'Véhicule événementiel',
        'Camion-citerne',
        'Camion-benne / tombereau articulé',
        'Engin lourd (grue, pelleteuse, etc.)',
        'Non applicable (nettoyage / maintenance)',
      ],
      waHeader: 'Bonjour MTSL, je souhaite demander un devis :',
      waName: 'Nom',
      waCompany: 'Entreprise',
      waPhone: 'Téléphone',
      waService: 'Service',
      waVehicle: 'Type de véhicule/engin',
      waDates: 'Dates',
      waToConfirm: 'À confirmer',
      waUntil: 'au',
      waPickup: 'Lieu de départ',
      waDestination: 'Destination',
      waNotes: 'Remarques',
    },
    contact: {
      kicker: 'Contact',
      title: 'Contactez MTSL à Maputo',
      subtitle:
        'Notre siège est situé dans le quartier Alto-Maé, joignable par téléphone, WhatsApp et e-mail.',
      phonesLabel: 'Téléphones',
      emailLabel: 'E-mail',
      addressLabel: 'Adresse',
      directionsBtn: 'Voir l’itinéraire sur la carte',
      mapTitle: 'Carte du siège MTSL, Av. Ho Chi Min, Alto-Maé, Maputo',
    },
    footer: {
      quickLinks: 'Liens rapides',
      contacts: 'Contact',
      developedBy: 'Développé par :',
      devEmailAria: 'Contacter echpro, ei. par e-mail',
      installAppLink: "Installer l'App (Android / iOS / Windows)",
    },
    lightbox: {
      close: 'Fermer l’agrandissement',
      prev: 'Élément précédent',
      next: 'Élément suivant',
    },
    install: {
      title: "Installer l'application MTSL",
      subtitle:
        'Ajoutez MTSL sur l’écran d’accueil de votre téléphone ou ordinateur pour un accès rapide et hors ligne.',
      installNowBtn: 'Installer maintenant',
      installedLabel: 'App installée',
      alreadyInstalled: 'L’application MTSL est déjà installée sur cet appareil.',
      tabs: {
        android: 'Android',
        ios: 'iOS (iPhone / iPad)',
        windows: 'Windows',
      },
      androidSteps: [
        'Ouvrez ce site dans Google Chrome ou Microsoft Edge.',
        'Appuyez sur « Installer maintenant » ci-dessous ou sur le menu (⋮).',
        'Choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».',
      ],
      iosSteps: [
        'Ouvrez ce site dans le navigateur Safari.',
        'Appuyez sur l’icône Partager (carré avec flèche vers le haut).',
        'Faites défiler, choisissez « Sur l’écran d’accueil », puis « Ajouter ».',
      ],
      windowsSteps: [
        'Ouvrez ce site dans Google Chrome ou Microsoft Edge.',
        'Cliquez sur « Installer maintenant » ou sur l’icône d’installation dans la barre d’adresse.',
        'Confirmez pour créer le raccourci dans le menu Démarrer et la barre des tâches.',
      ],
      closeBtn: 'Fermer',
      openGuideBtn: 'Comment installer',
    },
    catalog: {
      kicker: 'Catalogue commercial',
      title: 'Catalogue flotte et services en PDF',
      subtitle:
        'Consultez notre brochure complète avec des photos réelles de la flotte et des engins, nos services de nettoyage et maintenance, les tarifs en Meticais et nos contacts directs.',
      coverBadge: 'Édition 2026',
      coverSubtitle: 'Flotte, Engins, Services et Tarifs (MT)',
      fileInfo: 'PDF · A4 · 10 pages',
      highlights: [
        'Présentation et valeurs',
        'Flotte exécutive, passagers et fret',
        'Engins de chantier et mines',
        'Grille indicative en Meticais (MT)',
      ],
      readOnlineBtn: 'Lire sur la Plateforme',
      downloadPdfBtn: 'Télécharger le PDF',
      tabVisual: 'Lecteur Visuel',
      tabPdf: 'Aperçu PDF',
      openNewTabBtn: 'Ouvrir le PDF',
      prevPage: 'Précédent',
      nextPage: 'Suivant',
      closeBtn: 'Fermer le catalogue',
      pageLabel: 'Page',
      pdfFallbackText:
        'Votre navigateur ne prend pas en charge l’aperçu PDF intégré. Vous pouvez l’ouvrir dans un nouvel onglet ou télécharger le fichier directement.',
      slideCoverNote: 'Feuilletez le catalogue en ligne ou téléchargez le PDF pour le partager avec votre équipe.',
      slideAboutTitle: 'À propos de MTSL et nos Valeurs',
      slideServicesTransportTitle: 'Services de Transport et Location',
      slideServicesCleaningTitle: 'Nettoyage, Hygiène et Maintenance',
      slideFleetPassengerTitle: 'Flotte Passagers : Bus et Minibus',
      slideFleetExecutiveTitle: 'Flotte Exécutive : SUV, Pick-up et Événements',
      slideMachineryTitle: 'Engins Lourds et Logistique Routière',
      slidePricingTitle: 'Tarifs de Référence (Meticais)',
      slideContactsTitle: 'Contacts et Demande de Devis',
      whatsappBtn: 'Discuter sur WhatsApp',
    },
    weather: {
      kicker: 'Météo & axes routiers',
      title: 'Prévisions météo au Mozambique et corridors',
      subtitle:
        'Consultez la météo en temps réel avant de planifier vos trajets interprovinciaux, déplacements transfrontaliers ou opérations de chantier.',
      cityLabel: 'Choisir une ville / un corridor',
      refreshBtn: 'Actualiser',
      loadingText: 'Chargement des données météo en temps réel...',
      errorText: 'Impossible de charger les prévisions météo pour le moment.',
      retryBtn: 'Réessayer',
      updatedAtLabel: 'Mis à jour à',
      offlineCacheNote: 'Affichage des dernières données enregistrées sur cet appareil.',
      feelsLike: 'Ressenti',
      humidity: 'Humidité',
      wind: 'Vent',
      rainChance: 'Pluie',
      forecastTitle: 'Prévisions sur 5 jours',
      todayLabel: 'Aujourd’hui',
      advisoryTitle: 'Conseil route et opérations',
      sourceNote: 'Données météorologiques en temps réel via Open-Meteo.',
      advisories: {
        storm: 'Orage ou forte pluie prévue : redoublez de prudence, réduisez la vitesse et évitez les passages inondés.',
        rain: 'Chaussée glissante et visibilité réduite : augmentez les distances de sécurité et vérifiez les essuie-glaces.',
        fog: 'Risque de brouillard ou brume : roulez avec les feux de croisement allumés et restez vigilant.',
        wind: 'Vents soutenus dans la zone : prudence pour les bus, camions hauts et opérations de levage.',
        heat: 'Fortes chaleurs prévues : vérifiez pression des pneus, refroidissement moteur et hydratation des équipes.',
        clear: 'Conditions favorables pour le transport routier, les trajets régionaux et les chantiers.',
      },
      conditions: {
        clear: 'Ciel dégagé',
        mainlyClear: 'Plutôt dégagé',
        partlyCloudy: 'Partiellement nuageux',
        overcast: 'Ciel couvert',
        fog: 'Brume / Brouillard',
        drizzle: 'Bruine',
        rain: 'Pluie',
        heavyRain: 'Forte pluie',
        thunderstorm: 'Orage',
        variable: 'Temps variable',
      },
    },
    holiday: {
      bannerText: 'Joyeux Noël et Bonne et Heureuse Année 2027 !',
      bannerCta: 'Lire le Message',
      dismissLabel: 'Fermer le bandeau des fêtes',
      kicker: 'Vœux de Fin d’Année · 2026 / 2027',
      title: 'Joyeux Noël et Bonne Année 2027',
      greeting: 'Chers Clients, Partenaires et Amis,',
      p1: 'En cette période de paix, de partage et de gratitude, MTSL – Mutemba Transportes e Serviços, Lda. vous remercie sincèrement pour la confiance accordée à notre équipe tout au long de l’année.',
      p2: 'Nous vous souhaitons, ainsi qu’à vos familles et à vos équipes, un très Joyeux Noël rempli de santé et de sérénité, et une année 2027 prospère, riche en réussites et en trajets sûrs.',
      p3: 'Nous restons pleinement engagés à vous servir avec dévouement, soin, compétence, responsabilité et qualité au Mozambique et au-delà.',
      signature: 'MTSL – Mutemba Transportes e Serviços, Lda.',
      signatureRole: '« La satisfaction de nos clients est notre priorité » · Maputo, Mozambique',
      whatsappBtn: 'Envoyer un message WhatsApp',
      closeBtn: 'Fermer',
      footerLink: 'Vœux 2027',
    },
    offlineNotice: 'Mode hors ligne — affichage du contenu enregistré.',
  },
};
