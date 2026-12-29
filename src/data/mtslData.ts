import cleaningImg from '../assets/images/service_facility_cleaning_1798530980102.jpg';

export const MTSL_CONTACT = {
  companyFull: 'MTSL – Mutemba Transportes e Serviços, Lda.',
  companyShort: 'MTSL',
  slogan: 'A satisfação dos nossos clientes é a nossa prioridade',
  phonePrimary: '+258 84 66 89 525',
  phonePrimaryRaw: '258846689525',
  phoneSecondary: '+258 86 80 20 273',
  phoneSecondaryRaw: '258868020273',
  email: 'mtslservicos41@gmail.com',
  address: 'Av. Ho Chi Min, n.º 106, Bairro do Alto-Maé, Maputo',
  mapCoords: { lat: -25.9675, lon: 32.5735 },
};

const FLEET_BASE = `${import.meta.env.BASE_URL}fleet/`;
export const CATALOG_PDF_URL = `${import.meta.env.BASE_URL}catalogo-mtsl.pdf`;

export const REAL_PHOTOS = {
  // Batch 1 (trucks & machinery)
  coasterTrio: `${FLEET_BASE}coaster-trio.jpg`,
  fusoFurgao: `${FLEET_BASE}fuso-furgao.jpg`,
  fusoAsaGaivota: `${FLEET_BASE}fuso-asa-gaivota.jpg`,
  camiaoBauPesado: `${FLEET_BASE}camiao-bau-pesado.jpg`,
  hinoCaixaAberta: `${FLEET_BASE}hino-caixa-aberta.jpg`,
  semiReboqueSimba: `${FLEET_BASE}semi-reboque-simba.jpg`,
  toyotaDynaFrigorifico: `${FLEET_BASE}toyota-dyna-frigorifico.jpg`,
  compactadorResiduos: `${FLEET_BASE}compactador-residuos.jpg`,
  escavadorasXcmg: `${FLEET_BASE}escavadoras-xcmg.jpg`,
  motoniveladoraXcmg: `${FLEET_BASE}motoniveladora-xcmg.jpg`,
  motoniveladoraTraseira: `${FLEET_BASE}motoniveladora-traseira.jpg`,
  paCarregadoraXcmg: `${FLEET_BASE}pa-carregadora-xcmg.jpg`,
  camiaoBasculanteShacman: `${FLEET_BASE}camiao-basculante-shacman.jpg`,
  reachStackerXcmg: `${FLEET_BASE}reach-stacker-xcmg.jpg`,
  plataformasElevatorias: `${FLEET_BASE}plataformas-elevatorias.jpg`,
  gruaLiebherr: `${FLEET_BASE}grua-liebherr.jpg`,
  // Batch 2 (enhanced real fleet & machinery photos)
  coasterFrota: `${FLEET_BASE}coaster-frota.jpg`,
  coasterIndividual: `${FLEET_BASE}coaster-individual.jpg`,
  autocarroClumber: `${FLEET_BASE}autocarro-clumber.jpg`,
  autocarroInterprovincial: `${FLEET_BASE}autocarro-interprovincial.jpg`,
  autocarroMarcopolo: `${FLEET_BASE}autocarro-marcopolo.jpg`,
  autocarroInterior: `${FLEET_BASE}autocarro-interior.jpg`,
  quantumPrata: `${FLEET_BASE}quantum-prata.jpg`,
  quantumDupla: `${FLEET_BASE}quantum-dupla.jpg`,
  suvLandCruiser300: `${FLEET_BASE}suv-land-cruiser-300.jpg`,
  suvPradoPreto: `${FLEET_BASE}suv-prado-preto.jpg`,
  suvLandCruiserPrata: `${FLEET_BASE}suv-land-cruiser-prata.jpg`,
  suvLandCruiserPrataTraseira: `${FLEET_BASE}suv-land-cruiser-prata-traseira.jpg`,
  pickupHiluxLegend: `${FLEET_BASE}pickup-hilux-legend.jpg`,
  pickupMazdaBt50: `${FLEET_BASE}pickup-mazda-bt50.jpg`,
  mercedesClasseC: `${FLEET_BASE}mercedes-classe-c.jpg`,
  mercedesClasseE: `${FLEET_BASE}mercedes-classe-e.jpg`,
  limousineEventos: `${FLEET_BASE}limousine-eventos.jpg`,
  limousineFrente: `${FLEET_BASE}limousine-frente.jpg`,
  mercedesEventos: `${FLEET_BASE}mercedes-eventos.jpg`,
  escavadorasXcmgLado: `${FLEET_BASE}escavadoras-xcmg-lado.jpg`,
  escavadorasXcmgFrente: `${FLEET_BASE}escavadoras-xcmg-frente.jpg`,
  retroescavadoraXcmg: `${FLEET_BASE}retroescavadora-xcmg.jpg`,
  cilindroXcmg: `${FLEET_BASE}cilindro-xcmg.jpg`,
  cilindroXcmgSolo: `${FLEET_BASE}cilindro-xcmg-solo.jpg`,
  shacmanM440: `${FLEET_BASE}shacman-m440.jpg`,
  reboqueLowbed: `${FLEET_BASE}reboque-lowbed.jpg`,
  tractorYto: `${FLEET_BASE}tractor-yto.jpg`,
  empilhadoresDoosan: `${FLEET_BASE}empilhadores-doosan.jpg`,
  empilhadorUtilev: `${FLEET_BASE}empilhador-utilev.jpg`,
};

export const MEDIA_ASSETS = {
  heroCoach: REAL_PHOTOS.coasterFrota,
  coaster: REAL_PHOTOS.coasterFrota,
  minibus: REAL_PHOTOS.quantumPrata,
  suvPickup: REAL_PHOTOS.pickupHiluxLegend,
  machinery: REAL_PHOTOS.escavadorasXcmgLado,
  cleaning: cleaningImg,
};

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Frota', href: '#frota' },
  { label: 'Máquinas', href: '#maquinas' },
  { label: 'Preços', href: '#precos' },
  { label: 'Contactos', href: '#contactos' },
];

export const CORE_VALUES = [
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
];

export const TRANSPORT_SERVICES = [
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
];

export const CLEANING_SERVICES = [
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
];

export type FleetCategory = 'Todos' | 'Autocarros' | 'Minibus' | 'SUV' | 'Pick-ups' | 'Ligeiros';

export type ArtworkKind =
  | 'sedan'
  | 'crane'
  | 'excavator'
  | 'roller'
  | 'tipper'
  | 'articulated'
  | 'backhoe'
  | 'forklift'
  | 'cargo-truck'
  | 'aerial-lift';

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  image?: string;
  imagePosition?: string;
  artwork?: ArtworkKind;
}

export const FLEET_CATEGORIES: FleetCategory[] = [
  'Todos',
  'Autocarros',
  'Minibus',
  'SUV',
  'Pick-ups',
  'Ligeiros',
];

export const FLEET_ITEMS: GalleryItem[] = [
  {
    id: 'autocarro-55',
    title: 'Autocarro Executivo 50–55 Lugares',
    category: 'Autocarros',
    subtitle: 'Longa distância e transporte colectivo',
    description:
      'Concebido para transporte de colaboradores, delegações e viagens interprovinciais ou além-fronteiras com conforto e espaço de bagagem.',
    image: REAL_PHOTOS.autocarroInterprovincial,
    imagePosition: 'center center',
  },
  {
    id: 'autocarro-65',
    title: 'Autocarro de Grande Capacidade 60–65 Lugares',
    category: 'Autocarros',
    subtitle: 'Operações de grande volume',
    description:
      'Solução de elevada capacidade para turnos empresariais, grandes eventos e deslocações colectivas programadas em todo o país.',
    image: REAL_PHOTOS.autocarroClumber,
    imagePosition: 'center center',
  },
  {
    id: 'coaster',
    title: 'Frota Toyota Coaster',
    category: 'Minibus',
    subtitle: 'Serviço diário e mensal',
    description:
      'Ideal para equipas de empresas, escolas, conferências e circuitos urbanos ou regionais com fácil acesso e eficiência operacional.',
    image: REAL_PHOTOS.coasterFrota,
    imagePosition: 'center center',
  },
  {
    id: 'quantum',
    title: 'Minibus Toyota Quantum',
    category: 'Minibus',
    subtitle: 'Traslados e deslocações urbanas',
    description:
      'Alternativa prática para transporte executivo de pequenos grupos, apoio a aeroportos e mobilidade diária em Maputo e arredores.',
    image: REAL_PHOTOS.quantumPrata,
    imagePosition: 'center center',
  },
  {
    id: 'suv-executivo',
    title: 'SUV Executivo (Land Cruiser / Prado)',
    category: 'SUV',
    subtitle: 'Direcção, protocolo e terreno misto',
    description:
      'Conforto superior para deslocações executivas, recepção de delegações e viagens nacionais em estrada asfaltada ou picada.',
    image: REAL_PHOTOS.suvLandCruiser300,
    imagePosition: 'center 60%',
  },
  {
    id: 'pickup-dupla',
    title: 'Pick-up 4x4 Toyota Hilux Legend',
    category: 'Pick-ups',
    subtitle: 'Equipa e carga operacional',
    description:
      'Preparada para projectos de campo, fiscalização de obras e deslocações em terreno exigente com tracção 4x4.',
    image: REAL_PHOTOS.pickupHiluxLegend,
    imagePosition: 'center center',
  },
  {
    id: 'pickup-mazda',
    title: 'Pick-up 4x4 Mazda BT-50',
    category: 'Pick-ups',
    subtitle: 'Apoio logístico e caixa de carga',
    description:
      'Vocacionada para transporte ágil de ferramentas, materiais e equipas em frentes de trabalho urbanas ou rurais.',
    image: REAL_PHOTOS.pickupMazdaBt50,
    imagePosition: 'center center',
  },
  {
    id: 'ligeiro-corporativo',
    title: 'Mercedes-Benz Classe C (Executivo)',
    category: 'Ligeiros',
    subtitle: 'Mobilidade urbana e empresarial',
    description:
      'Sedans executivos para deslocações diárias de quadros, reuniões na cidade e apoio a eventos corporativos.',
    image: REAL_PHOTOS.mercedesClasseC,
    imagePosition: 'center center',
  },
];

export const MACHINERY_ITEMS: GalleryItem[] = [
  {
    id: 'grua',
    title: 'Grua',
    category: 'Elevação pesada',
    subtitle: 'Içamento e montagem industrial',
    description:
      'Movimentação controlada de estruturas metálicas, contentores e cargas pesadas em obras civis e projectos industriais.',
    artwork: 'crane',
  },
  {
    id: 'escavadora',
    title: 'Escavadora',
    category: 'Movimentação de terras',
    subtitle: 'Escavação e abertura de valas',
    description:
      'Equipamento hidráulico sobre rastos para terraplenagem, drenagens, fundações e apoio em pedreiras e minas.',
    image: REAL_PHOTOS.escavadorasXcmg,
    imagePosition: 'center center',
  },
  {
    id: 'cilindro-compactador',
    title: 'Cilindro Compactador',
    category: 'Pavimentação',
    subtitle: 'Compactação de solos e asfalto',
    description:
      'Preparação uniforme de sub-bases, estradas, plataformas logísticas e áreas de estacionamento pesado.',
    artwork: 'roller',
  },
  {
    id: 'camiao-basculante',
    title: 'Camião Basculante',
    category: 'Transporte de agregados',
    subtitle: 'Inertes, solos e escombros',
    description:
      'Basculamento hidráulico eficiente para escoamento e fornecimento contínuo de materiais em obra e mineração.',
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
    id: 'retroescavadora',
    title: 'Retroescavadora',
    category: 'Multiusos de obra',
    subtitle: 'Escavação e carregamento',
    description:
      'Equipamento versátil para saneamento, pequenos cortes, carregamento de camiões e manutenção de estradas.',
    artwork: 'backhoe',
  },
  {
    id: 'empilhadores',
    title: 'Empilhadores',
    category: 'Armazém e logística',
    subtitle: 'Carga e descarga paletizada',
    description:
      'Movimentação segura de paletes e mercadorias em estaleiros, armazéns industriais e operações portuárias.',
    artwork: 'forklift',
  },
  {
    id: 'camioes-carga',
    title: 'Camiões de Carga',
    category: 'Logística nacional e regional',
    subtitle: 'Transporte rodoviário de bens',
    description:
      'Soluções de carga geral e equipamentos para entregas interprovinciais e rotas transfronteiriças.',
    artwork: 'cargo-truck',
  },
  {
    id: 'plataformas-elevatorias',
    title: 'Plataformas Elevatórias',
    category: 'Trabalho em altura',
    subtitle: 'Manutenção e montagem segura',
    description:
      'Acesso estável para intervenções em fachadas, armazéns, iluminação industrial e estruturas elevadas.',
    artwork: 'aerial-lift',
  },
];

export interface DailyRate {
  vehicle: string;
  base: string;
  logistics: string;
  total: string;
  quoteOption: string;
}

export interface MonthlyRate {
  vehicle: string;
  base: string;
  logistics: string | null;
  total: string;
  quoteOption: string;
}

export const DAILY_PRICES: DailyRate[] = [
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
];

export const MONTHLY_PRICES: MonthlyRate[] = [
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
];

export const QUOTE_SERVICE_OPTIONS = [
  'Aluguer de viaturas',
  'Transporte de pessoas (nacional / internacional)',
  'Transporte de bens e carga',
  'Camião-tanque (combustível / água potável)',
  'Maquinaria de construção civil e mineração',
  'Limpeza e manutenção de edifícios',
  'Fumigação, desratização e desinfecção',
  'Outro serviço sob consulta',
];

export const QUOTE_VEHICLE_OPTIONS = [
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
];
