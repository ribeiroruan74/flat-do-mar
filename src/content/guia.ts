/**
 * ─────────────────────────────────────────────────────────────
 *  FLAT DO MAR · GUIA DIGITAL DO HÓSPEDE (/guia)
 *  Base de dados editável: estabelecimentos, praias, passeios,
 *  bem-estar, itens do flat, mapa e roteiros.
 *
 *  Como editar sem mexer em componentes:
 *  - Textos, links, distâncias e fotos ficam todos aqui.
 *  - Horário, telefone e WhatsApp de terceiros usam `Confirmavel`:
 *    ficam guardados, mas SÓ aparecem no site com `confirmado: true`
 *    (depois que os anfitriões confirmarem com o estabelecimento).
 *  - `pendencias` = o que falta validar (uso interno; não aparece no
 *    site — sai no console em modo de desenvolvimento e no README).
 *  - Coordenadas e situação (aberto/fechado): Google Maps, 09/12/2026.
 *  - Distâncias de carro: rota por estrada (OSRM / OpenStreetMap) a
 *    partir da portaria do Makia, 09/12/2026. A pé: 4,5 km/h sobre a
 *    rota, ou faixa informada pelos anfitriões quando indicado.
 * ─────────────────────────────────────────────────────────────
 */

export type LatLng = [number, number];

export type GuidePhoto = {
  /** nome-base em /public/images (sem largura/extensão) */
  src: string;
  widths: number[];
  width: number;
  height: number;
  alt: string;
  /** crédito obrigatório para fotos de terceiros (licença livre) */
  credit?: { author: string; license: string; url: string };
  /** foto genérica, não do lugar citado — o site mostra "Imagem ilustrativa" */
  ilustrativa?: boolean;
};

export type Distance = {
  metros: number;
  modo: "a-pe" | "carro";
  minutos: number;
  fonte: "anfitriões" | "rota OSRM";
  /** faixa informada (ex.: 300–350 m) */
  faixa?: string;
};

/** Dado de terceiro que só aparece no site depois de confirmado. */
export type Confirmavel<T> = { valor: T; confirmado: boolean; fonte: string };

export type Category = "base" | "gastronomia" | "praias" | "passeios" | "compras" | "bem-estar" | "servicos";

export type Place = {
  id: string;
  nome: string;
  categoria: Category;
  coords: LatLng;
  resumo: string;
  distancia?: Distance;
  mapsQuery: string;
  foto?: GuidePhoto;
  aviso?: string;
  pendencias?: string[];
};

export type VenueGroup = "emporio" | "muro-alto" | "villa" | "especiais" | "centrinho";
export type VenueType = "Frutos do mar" | "Regional" | "Italiana" | "Japonesa" | "Pizzaria" | "Hamburgueria" | "Cafés e lanches" | "Sorvetes e açaí" | "Bar e boteco" | "Beach club" | "Restaurante de hotel";

/**
 * Situação interna de cada casa (não aparece como rótulo técnico no site):
 * - confirmado: funcionamento, endereço e acesso verificados
 * - parcial: existe e funciona, mas falta validar algo (horário, contato…)
 * - condicionado: recebe visitantes mediante reserva, day use ou programação específica
 * - nao-confirmado: aparece só em estado de consulta ("consulte antes")
 * - fechado: não aparece como opção ativa
 */
export type VenueStatus = "confirmado" | "parcial" | "condicionado" | "nao-confirmado" | "fechado";

export type Venue = Place & {
  grupo: VenueGroup;
  tipo: VenueType;
  /** onde fica, em palavras (ex.: "1º andar do Empório Muro Alto") */
  local: string;
  site?: string;
  cardapio?: string;
  horario?: Confirmavel<string>;
  telefone?: Confirmavel<string>;
  whatsapp?: Confirmavel<string>;
  status: VenueStatus;
  /** selo curto exibido no card (ex.: "Mediante reserva") */
  selo?: string;
  /** link de reserva oficial */
  reserva?: string;
  /** mostrar no mapa? (desligado quando a localização não está confirmada) */
  noMapa?: boolean;
  foto?: GuidePhoto;
};

const VERIFICADO_EM = "09/12/2026";
export const guiaMeta = {
  verificadoEm: VERIFICADO_EM,
  timeZone: "America/Recife",
  /** portaria do Makia Beach Experience (Google Maps) */
  makia: [-8.4493457, -34.9875173] as LatLng,
};

/* ───────────── Fotografias ───────────── */

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;
const gp = (src: string, width: number, height: number, alt: string, author: string, license: string, file: string, ilustrativa = false): GuidePhoto => ({
  src,
  widths: [800, 1600],
  width,
  height,
  alt,
  credit: { author, license, url: commons(file) },
  ilustrativa,
});

export const guidePhotos = {
  cupe: gp("guia-cupe", 1600, 1025, "Faixa de areia clara e mar verde-esmeralda com arrecifes na Praia do Cupe, com duas pessoas caminhando sob céu azul", "Vi Neves", "CC BY 2.0", "Praia do Cupe-PE.jpg"),
  peixe: gp("guia-peixe", 1600, 1067, "Peixe listrado nadando sobre o fundo de algas de uma piscina natural, visto através da água transparente", "Thewriter47", "CC BY-SA 3.0", "Aquário Natural.jpg"),
  arrecifes: gp("guia-arrecifes", 1600, 1132, "Praia de areia clara com a linha de arrecifes expostos na maré baixa e o mar azul ao fundo, em Muro Alto", "Bruno Lima / MTur Destinos", "Domínio público", "BRUNO LIMA PRAIA DE MURO ALTO IPOJUCA PE (9) (39776720770).jpg"),
  quartoHero: { src: "flat-quarto-hero", widths: [640, 1188], width: 1188, height: 1940, alt: "Quarto do Flat do Mar com cama de casal arrumada, toalhas enroladas e peixes de madeira na parede" } as GuidePhoto,
  muroAlto: gp("guia-muro-alto", 1600, 1132, "Arrecifes cobertos de algas formando poças rasas na maré baixa da Praia de Muro Alto, com coqueiros ao fundo", "Bruno Lima / MTur Destinos", "Domínio público", "BRUNO LIMA PRAIA DE MURO ALTO IPOJUCA PE (40908731001).jpg"),
  sup: gp("guia-muro-alto-sup", 1600, 1132, "Pranchas de stand-up paddle, caiaque e um pequeno veleiro na areia de Muro Alto, com o mar calmo atrás", "Bruno Lima / MTur Destinos", "Domínio público", "BRUNO LIMA PRAIA DE MURO ALTO IPOJUCA PE (39098829100).jpg"),
  jangada: gp("guia-piscinas-jangada", 1600, 1132, "Jangada de vela branca ancorada sobre as piscinas naturais de Porto de Galinhas", "Bruno Lima / MTur Destinos", "Domínio público", "BRUNO LIMA PISCINAS NATURAIS DE PORTO DE GALINHAS IPOJUCA PE (27037766848).jpg"),
  vila: gp("guia-vila", 1600, 900, "Rua da Vila de Porto de Galinhas com lojas, sobrados coloridos e uma escultura de galinha pintada", "Rosanetur", "CC BY 2.0", "Porto de Galinhas (Vila) Setembro 2015.jpg"),
  maracaipe: gp("guia-maracaipe", 1600, 1132, "Pôr do sol com nuvens alaranjadas e silhuetas de coqueiros sobre o rio, no Pontal de Maracaípe", "Bruno Lima / MTur Destinos", "Domínio público", "BRUNO LIMA PONTAL DE MARACAIPE IPOJUCA PE (27037764878).jpg"),
  mangue: gp("guia-mangue", 1600, 1067, "Raízes aéreas entrelaçadas do manguezal de Maracaípe na maré baixa", "Nathalia Verony", "CC BY-SA 3.0", "Mangue em Maracaipe.JPG"),
  buggy: gp("guia-buggy", 1600, 901, "Buggies estacionados na areia da praia de Porto de Galinhas, com coqueiral e mar ao fundo", "Leandro Neumann Ciuffo", "CC BY 2.0", "Buggies na Praia de Porto de Galinhas - Ipojuca, Pernambuco, Brasil.jpg"),
  carneiros: gp("guia-carneiros", 1600, 1067, "Igrejinha branca de São Benedito à beira-mar, entre coqueiros, na Praia dos Carneiros", "Robson Romeiro", "CC BY-SA 4.0", "Igreja de São Benedito - Praia dos Carneiros.jpg"),
  moqueca: gp("guia-moqueca", 1600, 753, "Moqueca de frutos do mar servida em panela, com arroz, pirão e farofa em cumbucas de barro", "Just a Brazilian man", "CC BY 2.0", "Moqueca de frutos do mar (seafood stew, Brazilian style) (51338403464).jpg", true),
  spa: gp("guia-spa", 1600, 1067, "Sala de massagem serena, com macas brancas, piso de madeira e luz suave entrando pelas janelas", "Basile Morin", "CC BY-SA 4.0", "Spa massage parlor in Amantaka luxury Resort & Hotel in Luang Prabang Laos.jpg", true),
  /* Fotos próprias do Flat do Mar e do Makia (anúncio do Flat do Mar no Booking.com e no Airbnb) */
  piscinaCabana: { src: "makia-piscina-cabana", widths: [640, 1024], width: 1024, height: 681, alt: "Piscina do Makia Beach Experience com cabana de descanso e os blocos do condomínio ao fundo" } as GuidePhoto,
  piscinaAmpla: { src: "makia-piscina-ampla", widths: [640, 1024], width: 1024, height: 768, alt: "Piscina ampla do Makia cercada de espreguiçadeiras e guarda-sóis" } as GuidePhoto,
  rooftop: { src: "makia-rooftop", widths: [640, 1024], width: 1024, height: 768, alt: "Rooftop do Makia com lounge de madeira, sofás e vista aberta para a região" } as GuidePhoto,
  placa: { src: "makia-entrada-placa", widths: [640, 1024], width: 1024, height: 768, alt: "Totem do Makia Beach Experience no jardim da entrada" } as GuidePhoto,
  restauranteMakia: { src: "makia-restaurante", widths: [640, 1024], width: 1024, height: 768, alt: "Salão do restaurante dentro do Makia, com mesas de madeira e luminárias de palha" } as GuidePhoto,
  varandaVista: { src: "flat-varanda-vista", widths: [640, 810], width: 810, height: 1080, alt: "Varanda do Flat do Mar com mesa, cadeiras e vista para o condomínio" } as GuidePhoto,
  quarto: { src: "flat-quarto-booking", widths: [640, 1024, 1200], width: 1200, height: 900, alt: "Quarto do Flat do Mar com cama de casal e luz natural" } as GuidePhoto,
  varanda: { src: "flat-varanda", widths: [640, 960], width: 960, height: 1280, alt: "Varanda do Flat do Mar" } as GuidePhoto,
  makiaPiscina: { src: "makia-piscina", widths: [640, 1024], width: 1024, height: 681, alt: "Piscina do Makia Beach Experience" } as GuidePhoto,
} satisfies Record<string, GuidePhoto>;

/* ───────────── Distâncias ───────────── */

const aPe = (metros: number, fonte: Distance["fonte"] = "rota OSRM", faixa?: string): Distance => ({
  metros,
  modo: "a-pe",
  minutos: Math.max(1, Math.round((metros / 4500) * 60)),
  fonte,
  faixa,
});
const deCarro = (metros: number, minutos: number): Distance => ({ metros, modo: "carro", minutos, fonte: "rota OSRM" });
const g = (q: string) => `${q}, Ipojuca - PE`;
const naoConfirmado = (valor: string, fonte = `Google Maps, ${VERIFICADO_EM}`) => ({ valor, confirmado: false, fonte });

/* ───────────── Informações rápidas ───────────── */

export const quickInfo = [
  { k: "Praia", v: "≈ 4 min a pé", d: "Acesso de pedestres, 300 a 350 m", href: "#praias" },
  { k: "Restaurante Onze", v: "No condomínio", d: "Café da manhã sem sair do Makia", href: "#gastronomia" },
  { k: "Empório Muro Alto", v: "≈ 5 min a pé", d: "Mercado, padaria e restaurantes", href: "#gastronomia" },
];

/* ───────────── Gastronomia ───────────── */

export const onze = {
  nome: "Restaurante Onze",
  local: "Dentro do Makia Beach Experience",
  descricao: "Comece o dia com um delicioso café da manhã sem precisar sair do condomínio. O Restaurante Onze oferece praticidade e conforto durante sua estadia.",
  destaques: ["Café da manhã diariamente", "Consulte o restaurante para horários, cardápio e valores"],
  whatsapp: "5581993528581",
  whatsappLabel: "+55 81 99352-8581",
  foto: { src: "onze-cafe", widths: [798], width: 798, height: 858, alt: "Mesa de café da manhã do Onze Praia Restaurante, com suco de laranja, bolos, salada de frutas, ovos mexidos e cuscuz" } as GuidePhoto,
  pendencias: [] as string[],
};

/** Contato dos anfitriões (WhatsApp direto). */
export const anfitrioes = {
  whatsapp: "5581996509648",
  whatsappLabel: "+55 81 99650-9648",
  mensagem: "Olá! Estou hospedado no Flat do Mar e gostaria de tirar uma dúvida.",
};

export const emporio = {
  id: "emporio",
  nome: "Empório Muro Alto",
  categoria: "compras" as Category,
  coords: [-8.4468352, -34.9871947] as LatLng,
  resumo: "Um pequeno centro de conveniência e gastronomia ao lado do Makia — para abastecer o flat, comprar o pão da manhã ou jantar sem pegar o carro.",
  produtos: ["Mercado e conveniência", "Padaria", "Frutas e verduras", "Carnes e frios", "Bebidas", "Para cozinhar no flat", "Higiene"],
  extras: "Compras online, com entrega ou retirada conforme disponibilidade — veja no site.",
  url: "https://www.emporiomuroalto.com.br/",
  /** WhatsApp da loja online (informado pelos anfitriões) */
  whatsapp: "5581995485308",
  whatsappLabel: "+55 81 99548-5308",
  nota: "O Empório Muro Alto e a Villa Muro Alto são complexos diferentes.",
  avisos: [`Fat Brad Hamburgueria (ao lado do Empório): temporariamente fechado — consulte antes de visitar.`],
  distancia: aPe(351, "anfitriões", "300 a 350 m"),
  mapsQuery: g("Empório Muro Alto"),
  pendencias: ["Confirmar condições de entrega/retirada no site"],
};

export const venueGroups: { id: VenueGroup; label: string; titulo: string; intro: string }[] = [
  { id: "emporio", label: "Empório e arredores", titulo: "Empório Muro Alto e arredores", intro: "Tudo a poucos minutos a pé: o Empório e a praça comercial ao lado." },
  { id: "muro-alto", label: "Em Muro Alto", titulo: "Restaurantes em Muro Alto", intro: "Opções na própria estrada de Muro Alto, perto do Makia." },
  { id: "villa", label: "Villa Muro Alto", titulo: "Uma experiência gastronômica para aproveitar também à noite.", intro: "A Villa Muro Alto, a cerca de 1,2 km, reúne restaurantes e uma gelateria — não confunda com o Empório Muro Alto." },
  { id: "especiais", label: "Experiências especiais", titulo: "Experiências gastronômicas especiais.", intro: "Restaurantes de hotéis e beach clubs. Muitos só recebem visitantes com reserva ou em programações específicas — consulte antes." },
  { id: "centrinho", label: "Centrinho", titulo: "Centrinho de Porto de Galinhas", intro: "A Vila, a cerca de 9 km de carro — perfeita para a noite." },
];

export const venues: Venue[] = [
  /* — Empório e arredores — */
  {
    id: "domingos-muro-alto",
    nome: "Domingos Restaurante",
    grupo: "emporio",
    tipo: "Frutos do mar",
    status: "parcial",
    categoria: "gastronomia",
    local: "1º andar do Empório Muro Alto",
    coords: [-8.4467351, -34.9873161],
    resumo: "Frutos do mar e gastronomia contemporânea, no primeiro andar do Empório — da mesma casa conhecida na Vila.",
    distancia: aPe(364),
    mapsQuery: g("Domingos Restaurante, Empório Muro Alto"),
    horario: naoConfirmado("Todos os dias, 12h–23h"),
    whatsapp: { valor: "5581997058933", confirmado: true, fonte: "WhatsApp divulgado, informado pelos anfitriões em 09/12/2026" },
    pendencias: ["Reconfirmar horário (12h–23h, todos os dias)", "Link do cardápio", "Foto autorizada"],
  },
  {
    id: "tomassa",
    nome: "Tomassa Pizzaria Artesanal",
    grupo: "emporio",
    tipo: "Pizzaria",
    status: "parcial",
    categoria: "gastronomia",
    local: "Muro Alto, nas proximidades do Empório",
    coords: [-8.4466153, -34.9872421],
    resumo: "Pizzas artesanais perto do Makia — boa pedida para o jantar.",
    distancia: aPe(378),
    mapsQuery: g("Tomassa Pizzaria Muro Alto"),
    site: "https://tomassa.com.br/",
    horario: naoConfirmado("Todos os dias a partir das 16h"),
    whatsapp: { valor: "5581991218383", confirmado: true, fonte: "WhatsApp divulgado, informado pelos anfitriões em 09/12/2026" },
    noMapa: false,
    pendencias: ["Confirmar se fica dentro do Empório ou na praça comercial ao lado (fora do mapa até confirmar)", "Horário", "Foto autorizada"],
  },

  /* — Muro Alto — */
  {
    id: "beijupira-muro-alto",
    nome: "Beijupirá Muro Alto",
    grupo: "muro-alto",
    tipo: "Frutos do mar",
    status: "parcial",
    categoria: "gastronomia",
    local: "Estrada de Muro Alto, perto do Empório",
    coords: [-8.4461252, -34.9870026],
    resumo: "Restaurante independente da tradicional marca de Porto de Galinhas: frutos do mar e gastronomia regional.",
    distancia: aPe(420),
    mapsQuery: g("Beijupira Muro Alto"),
    site: "https://www.beijupira.com.br/",
    horario: naoConfirmado("Quinta a domingo, 12h–23h (anfitriões); Google Maps indica quarta a domingo"),
    whatsapp: { valor: "5581985692195", confirmado: true, fonte: "WhatsApp divulgado, informado pelos anfitriões em 09/12/2026" },
    pendencias: ["Confirmar dias e horário (fontes divergem: quinta ou quarta a domingo)", "Foto autorizada"],
  },
  {
    id: "marea",
    nome: "Mareá Sorvetes",
    grupo: "muro-alto",
    tipo: "Sorvetes e açaí",
    status: "parcial",
    categoria: "gastronomia",
    local: "Pontal do Cupe",
    coords: [-8.4571406, -34.9837703],
    resumo: "Sorveteria junto ao Pontal do Cupe — dá para emendar com a caminhada até as piscinas naturais.",
    distancia: aPe(1280),
    mapsQuery: g("Mareá Sorvetes Pontal do Cupe"),
    pendencias: ["Horário e contato", "Foto autorizada"],
  },

  /* — Villa Muro Alto — */
  {
    id: "beijupira-obara",
    nome: "Beijupirá Obará",
    grupo: "villa",
    tipo: "Regional",
    status: "parcial",
    categoria: "gastronomia",
    local: "Villa Muro Alto",
    coords: [-8.4395965, -34.9841105],
    resumo: "A casa do Beijupirá na Villa Muro Alto, com a cozinha regional autoral da marca.",
    distancia: deCarro(1210, 3),
    mapsQuery: g("Beijupirá Obará, Muro Alto"),
    site: "https://www.beijupira.com.br/",
    horario: naoConfirmado("Quarta a domingo, 12h–23h; fechado segunda e terça"),
    telefone: naoConfirmado("(81) 99565-0718"),
    pendencias: ["Horário e contato", "Foto autorizada"],
  },
  {
    id: "toscana",
    nome: "Toscana Trattoria",
    grupo: "villa",
    tipo: "Italiana",
    status: "parcial",
    categoria: "gastronomia",
    local: "Villa Muro Alto",
    coords: [-8.4396618, -34.9843157],
    resumo: "Trattoria italiana na Villa Muro Alto.",
    distancia: deCarro(1190, 3),
    mapsQuery: g("Toscana Trattoria Muro Alto"),
    telefone: naoConfirmado("(81) 98155-3399"),
    pendencias: ["Horário, contato e cardápio", "Foto autorizada"],
  },
  {
    id: "danton",
    nome: "D’Anton Gelateria",
    grupo: "villa",
    tipo: "Sorvetes e açaí",
    status: "parcial",
    categoria: "gastronomia",
    local: "Villa Muro Alto",
    coords: [-8.4395261, -34.9845125],
    resumo: "Gelateria para a sobremesa depois do jantar.",
    distancia: deCarro(1210, 3),
    mapsQuery: g("D’ Anton Gelateria Muro Alto"),
    pendencias: ["Horário e contato", "Foto autorizada", "Google Maps cita 'Villa Polinésia' no endereço — confirmar"],
  },

  /* — Experiências gastronômicas especiais (hotéis e beach clubs) — */
  {
    id: "tiate",
    nome: "TiaTê — NANNAI Muro Alto",
    grupo: "especiais",
    tipo: "Frutos do mar",
    status: "condicionado",
    selo: "Somente com reserva",
    categoria: "gastronomia",
    local: "Dentro do NANNAI Muro Alto",
    coords: [-8.4333879, -34.9805657],
    resumo: "Restaurante sofisticado do NANNAI: frutos do mar e cozinha pernambucana, em ambiente amadeirado com vista. Aberto ao público exclusivamente com reserva antecipada.",
    distancia: deCarro(2060, 5),
    mapsQuery: g("Restaurante TiaTê, Nannai Muro Alto"),
    site: "https://www.nannai.com.br/hoteis/muro-alto/gastronomia",
    reserva: "https://www.getinapp.com.br/ipojuca/tiate-nannai-muro-alto",
    cardapio: "https://menu.getinapp.com.br/pt-br/D1Z5nVPm/menus/g6GDxGk0",
    horario: { valor: "Terça a domingo · almoço 12h30–16h · jantar 19h–22h30", confirmado: true, fonte: "Site oficial do NANNAI, 09/12/2026" },
    telefone: naoConfirmado("(81) 3552-0100", "Informado pelos anfitriões"),
    pendencias: ["Confirmar telefone de reservas"],
  },
  {
    id: "bar-da-praia",
    nome: "Bar da Praia Muro Alto",
    grupo: "especiais",
    tipo: "Beach club",
    status: "parcial",
    categoria: "gastronomia",
    local: "Praia de Muro Alto, em frente às piscinas naturais",
    coords: [-8.4218026, -34.9748824],
    resumo: "Beach club com restaurante, piscina e estrutura de praia, de frente para as piscinas naturais de Muro Alto.",
    distancia: deCarro(3890, 8),
    mapsQuery: g("Bar da Praia Muro Alto"),
    site: "https://www.bardapraiamuroalto.com/",
    cardapio: "https://www.bardapraiamuroalto.com/cardapio",
    horario: naoConfirmado("Todos os dias, 8h–17h"),
    whatsapp: { valor: "5581982670200", confirmado: true, fonte: "Site oficial e Google Maps, 09/12/2026" },
    pendencias: ["Confirmar horário e regras de day use / áreas VIP"],
  },
  {
    id: "tuvalu",
    nome: "Restaurante Tuvalu — Samoa Beach Resort",
    grupo: "especiais",
    tipo: "Restaurante de hotel",
    status: "nao-confirmado",
    selo: "Consulte antes",
    categoria: "gastronomia",
    local: "Samoa Beach Resort, Muro Alto",
    coords: [-8.4222888, -34.9763412],
    resumo: "Restaurante do Samoa Beach Resort, conhecido pela feijoada de sábado. Consulte o resort sobre a programação e o acesso de visitantes antes de ir.",
    distancia: deCarro(3760, 8),
    mapsQuery: g("Samoa Beach Resort, Muro Alto"),
    horario: naoConfirmado("Feijoada aos sábados, 12h–15h (divulgado)", "Informado pelos anfitriões"),
    whatsapp: { valor: "5581982649638", confirmado: true, fonte: "WhatsApp divulgado, informado pelos anfitriões em 09/12/2026" },
    noMapa: false,
    pendencias: ["Confirmar feijoada de sábado (horário, valor, acesso de visitantes)"],
  },
  {
    id: "okae",
    nome: "Porto Okae Sushi",
    grupo: "especiais",
    tipo: "Japonesa",
    status: "nao-confirmado",
    selo: "Consulte antes",
    categoria: "gastronomia",
    local: "Dentro do Porto 2 Life Resort, Muro Alto",
    coords: [-8.418954, -34.9755092],
    resumo: "Restaurante japonês dentro do Porto 2 Life Resort. Há referências de atendimento a visitantes com reserva — consulte antes de ir.",
    distancia: deCarro(4090, 9),
    mapsQuery: g("Porto Okae Sushi, Porto 2 Life Resort"),
    noMapa: false,
    pendencias: ["Confirmar política de acesso, telefone e cardápio"],
  },
  {
    id: "marulhos",
    nome: "Restaurante Marulhos",
    grupo: "especiais",
    tipo: "Restaurante de hotel",
    status: "nao-confirmado",
    selo: "Consulte antes",
    categoria: "gastronomia",
    local: "Dentro do Marulhos Resort, Muro Alto",
    coords: [-8.4367698, -34.9821263],
    resumo: "Consulte diretamente o resort sobre a possibilidade de acesso.",
    distancia: deCarro(1690, 4),
    mapsQuery: g("Muro Alto Restaurante Marulhos"),
    horario: naoConfirmado("Café 7h–10h · almoço 12h30–15h · jantar 19h–22h", "Informado pelos anfitriões"),
    telefone: { valor: "(81) 3117-6100", confirmado: true, fonte: "Telefone do resort, informado pelos anfitriões" },
    noMapa: false,
    pendencias: ["Confirmar se atende visitantes não hospedados"],
  },

  /* — Centrinho — */
  {
    id: "beijupira-porto",
    nome: "Restaurante Beijupirá",
    grupo: "centrinho",
    status: "parcial",
    tipo: "Regional",
    categoria: "gastronomia",
    local: "Rua Beijupirá, 90 — Vila de Porto de Galinhas",
    coords: [-8.5059344, -35.0031637],
    resumo: "A casa original, um clássico da Vila: cozinha regional autoral com frutos do mar.",
    distancia: deCarro(8990, 14),
    mapsQuery: g("Restaurante Beijupirá, Rua Beijupirá 90, Porto de Galinhas"),
    site: "https://www.beijupira.com.br/",
    pendencias: ["Horário", "Foto autorizada"],
  },
  {
    id: "domingos-porto",
    nome: "Domingos Restaurante",
    grupo: "centrinho",
    status: "parcial",
    tipo: "Frutos do mar",
    categoria: "gastronomia",
    local: "Rua Beijupirá, 128 — Vila de Porto de Galinhas",
    coords: [-8.506378, -35.003464],
    resumo: "Peixes e frutos do mar em clima romântico, numa das ruas mais charmosas da Vila.",
    distancia: deCarro(8990, 14),
    mapsQuery: g("Domingos Restaurante, Rua Beijupirá 128, Porto de Galinhas"),
    pendencias: ["Horário", "Foto autorizada"],
  },
  {
    id: "peixe-na-telha",
    nome: "Peixe na Telha",
    grupo: "centrinho",
    status: "parcial",
    tipo: "Frutos do mar",
    categoria: "gastronomia",
    local: "Vila de Porto de Galinhas, perto da praia",
    coords: [-8.506744, -35.000365],
    resumo: "Um dos restaurantes mais procurados da Vila, especializado em frutos do mar.",
    distancia: deCarro(9200, 14),
    mapsQuery: g("Restaurante Peixe na Telha, Porto de Galinhas"),
    pendencias: ["Horário", "Foto autorizada"],
  },
  {
    id: "farofa-fina",
    nome: "Farofa Fina",
    grupo: "centrinho",
    status: "parcial",
    tipo: "Regional",
    categoria: "gastronomia",
    local: "Rua dos Navegantes, 26 — Vila",
    coords: [-8.5063792, -35.0011968],
    resumo: "Pratos regionais em ambiente animado, com música.",
    distancia: deCarro(9230, 14),
    mapsQuery: g("Restaurante Farofa Fina, Porto de Galinhas"),
    pendencias: ["Horário e programação de música", "Foto autorizada"],
  },
  {
    id: "barcaxeira",
    nome: "Barcaxeira",
    grupo: "centrinho",
    status: "parcial",
    tipo: "Bar e boteco",
    categoria: "gastronomia",
    local: "Rua Esperança, 458 — Vila",
    coords: [-8.5060377, -35.0008916],
    resumo: "Boteco colorido e descontraído, famoso pelo escondidinho.",
    distancia: deCarro(9270, 14),
    mapsQuery: g("Barcaxeira, Porto de Galinhas"),
    pendencias: ["Horário", "Foto autorizada"],
  },
  {
    id: "la-tratoria",
    nome: "La Tratoria",
    grupo: "centrinho",
    status: "parcial",
    tipo: "Italiana",
    categoria: "gastronomia",
    local: "Rua dos Navegantes, 83 — Vila",
    coords: [-8.5055495, -35.0012733],
    resumo: "Ambiente acolhedor, com massas e grelhados.",
    distancia: deCarro(9320, 14),
    mapsQuery: g("La Tratoria, Porto de Galinhas"),
    pendencias: ["Horário", "Foto autorizada"],
  },
];

export const villaMuroAlto = {
  id: "villa-muro-alto",
  nome: "Villa Muro Alto",
  categoria: "gastronomia" as Category,
  coords: [-8.4391667, -34.9843213] as LatLng,
  resumo: "Complexo com restaurantes e gelateria na estrada de Muro Alto — diferente do Empório Muro Alto.",
  distancia: deCarro(1250, 3),
  mapsQuery: g("Villa Muro Alto"),
  /** Programação: só aparece com `confirmado: true` */
  programacao: [
    { valor: "Feirinha criativa aos sábados, a partir das 17h", confirmado: false, fonte: "Informado pelos anfitriões" },
    { valor: "Programação musical a partir das 18h30", confirmado: false, fonte: "Informado pelos anfitriões" },
  ] as Confirmavel<string>[],
  pendencias: ["Confirmar feirinha de sábado e programação musical", "Casa La Fleur Experience & Café não foi localizada — confirmar se existe e onde fica"],
};

export const centrinho = {
  id: "vila",
  nome: "Centrinho de Porto de Galinhas",
  titulo: "Uma noite cheia de sabores e descobertas.",
  categoria: "passeios" as Category,
  coords: [-8.5058222, -35.0015006] as LatLng,
  resumo: "À noite, a Vila ganha outro ritmo: ruas para caminhar sem pressa, restaurantes, bares, sorveterias e muitas lojinhas.",
  distancia: deCarro(9280, 14),
  mapsQuery: g("Vila de Porto de Galinhas"),
  foto: guidePhotos.vila,
  colunas: [
    { t: "Gastronomia", itens: ["Restaurantes", "Frutos do mar", "Cozinha regional", "Pizzarias", "Cafeterias", "Bares", "Sorveterias"] },
    { t: "Compras e cultura", itens: ["Feirinha de artesanato", "Lembranças", "Moda praia", "Moda e acessórios", "Produtos regionais"] },
    { t: "Vida noturna", itens: ["Música ao vivo em bares e restaurantes", "Passeio pelas ruas da Vila", "Sobremesas e sorveterias"] },
  ],
};

/* ───────────── Praias ───────────── */

export const beaches = {
  frente: {
    id: "praia-frente",
    nome: "Praia em frente ao Makia",
    titulo: "O mar a poucos minutos.",
    categoria: "praias" as Category,
    coords: [-8.4486, -34.9845] as LatLng,
    resumo: "Um acesso exclusivo para pedestres leva até o mar — dá para ir caminhando. Do rooftop do Makia, a vista mostra como a praia está perto.",
    distancia: aPe(325, "anfitriões", "300 a 350 m"),
    aviso: "As condições do mar variam. Alguns trechos podem ter ondas e correntes fortes: observe o mar e, na dúvida, não entre.",
    mapsQuery: g("Praia do Cupe, Muro Alto"),
    foto: guidePhotos.arrecifes,
    pendencias: ["Coordenada do acesso de pedestres é aproximada", "Distância 300–350 m informada pelos anfitriões"],
  },
  cupe: {
    id: "pontal-do-cupe",
    nome: "Pontal do Cupe",
    titulo: "Piscinas naturais de águas cristalinas.",
    categoria: "praias" as Category,
    coords: [-8.4571816, -34.9832854] as LatLng,
    resumo: "Na maré baixa, os arrecifes formam piscinas de água transparente, cheias de peixes coloridos. Um passeio para fazer a pé, em família.",
    destaques: ["Piscinas naturais", "Observação de peixes", "Fotos aquáticas", "Para famílias"],
    condicoes: "As piscinas só aparecem com a maré baixa, e as condições mudam com o estado do mar. Consulte a maré do dia e observe o mar ao chegar.",
    preservar: ["Não alimente os peixes.", "Não toque nem pise nos corais.", "Não retire animais marinhos da água."],
    distancia: aPe(1280),
    mapsQuery: g("Piscinas Naturais de Pontal do Cupê"),
    foto: guidePhotos.cupe,
  },
  muroAlto: {
    id: "muro-alto",
    nome: "Praia de Muro Alto",
    titulo: "A enseada protegida pelos arrecifes.",
    categoria: "praias" as Category,
    coords: [-8.4294778, -34.9781786] as LatLng,
    resumo: "Uma longa barreira natural de arrecifes, com cerca de 2 km, protege parte da enseada e forma trechos de água rasa e calma — bons para banho, caiaque e stand-up paddle.",
    detalhes: [
      "Os arrecifes funcionam como um quebra-mar: em vários trechos o mar fica sem ondas, sobretudo na maré baixa.",
      "Na maré alta a faixa de areia diminui; fora da área protegida o mar pode ser mais agitado.",
      "Grande parte da orla é ocupada por resorts e condomínios; os acessos públicos ficam ao longo da estrada.",
    ],
    distancia: deCarro(2760, 5),
    mapsQuery: g("Praia de Muro Alto"),
    foto: guidePhotos.muroAlto,
  },
  maracaipe: {
    id: "maracaipe",
    nome: "Pontal de Maracaípe",
    titulo: "Um pôr do sol inesquecível.",
    categoria: "praias" as Category,
    coords: [-8.5396183, -35.0031233] as LatLng,
    resumo: "O ponto em que o Rio Maracaípe encontra o mar, cercado de manguezais, ganha cores intensas no fim da tarde.",
    destaques: ["Encontro do rio com o mar", "Manguezais", "Passeios de jangada", "Pôr do sol", "Fotografias", "Natureza"],
    trilha:
      "Existe acesso por trilha na região do mangue, mas a passagem depende da maré, das regras locais e da orientação dos profissionais da região. Não atravesse áreas alagadas nem trechos não autorizados — use os acessos indicados por jangadeiros e guias locais.",
    distancia: deCarro(12410, 19),
    mapsQuery: g("Pontal de Maracaipe"),
    foto: guidePhotos.maracaipe,
  },
};

export const eduardo = {
  nome: "Eduardo — Fotos com Peixinhos",
  titulo: "Eternize seus momentos no paraíso.",
  descricao: "Registre sua experiência nas águas cristalinas do Pontal do Cupe com fotos e vídeos junto à vida marinha.",
  whatsapp: "5581986714030",
  whatsappLabel: "+55 81 98671-4030",
  foto: guidePhotos.peixe,
};

/* ───────────── Passeios e experiências ───────────── */

export type Experience = {
  id: string;
  t: string;
  resumo: string;
  detalhes: string[];
  onde: string;
  contratar: string;
  mare: boolean;
  foto: GuidePhoto;
  coords?: LatLng;
  distancia?: Distance;
};

export const experiences: Experience[] = [
  {
    id: "jangada",
    t: "Jangada às piscinas naturais",
    resumo: "O passeio clássico de Porto de Galinhas, entre os arrecifes em frente à Vila.",
    detalhes: [
      "As piscinas só se formam com a maré baixa. Os jangadeiros costumam indicar marés de até cerca de 0,5 m (pela tábua oficial) como as melhores; quando a maré sobe, os passeios são encerrados.",
      "Os arrecifes são vivos: siga as orientações dos jangadeiros e respeite as áreas delimitadas.",
    ],
    onde: "Praia da Vila de Porto de Galinhas",
    contratar: "Direto na orla da Vila, com jangadeiros identificados e credenciados. Combine valor e tempo de passeio antes de embarcar.",
    mare: true,
    foto: guidePhotos.jangada,
    coords: [-8.5101489, -35.0014962],
    distancia: deCarro(9270, 14),
  },
  {
    id: "buggy",
    t: "Buggy ponta a ponta",
    resumo: "Um dia percorrendo as praias do litoral de Ipojuca, com paradas em mirantes.",
    detalhes: ["O roteiro e as paradas variam conforme o bugueiro e a maré."],
    onde: "Saídas em Porto de Galinhas e região",
    contratar: "Bugueiros credenciados. Combine roteiro, duração e valor antes de sair.",
    mare: true,
    foto: guidePhotos.buggy,
  },
  {
    id: "manguezal",
    t: "Passeio pelo manguezal",
    resumo: "Em Maracaípe, jangadeiros fazem passeios pelo rio e pelo mangue.",
    detalhes: ["A navegação no rio depende da maré."],
    onde: "Rio Maracaípe",
    contratar: "Com jangadeiros locais em Maracaípe.",
    mare: true,
    foto: guidePhotos.mangue,
    coords: [-8.5396183, -35.0031233],
    distancia: deCarro(12410, 19),
  },
  {
    id: "cavalos-marinhos",
    t: "Cavalos-marinhos",
    resumo: "O estuário de Maracaípe é conhecido pela observação de cavalos-marinhos em passeios guiados.",
    detalhes: ["Prefira operadores que não retiram os animais da água."],
    onde: "Estuário de Maracaípe",
    contratar: "Com jangadeiros e guias de Maracaípe.",
    mare: true,
    foto: guidePhotos.maracaipe,
    coords: [-8.5396183, -35.0031233],
    distancia: deCarro(12410, 19),
  },
  {
    id: "mergulho",
    t: "Mergulho",
    resumo: "Batismo e mergulho em recifes e naufrágios do litoral pernambucano.",
    detalhes: ["A visibilidade depende das condições do mar."],
    onde: "Operadoras da região",
    contratar: "Apenas com operadoras certificadas.",
    mare: false,
    foto: guidePhotos.peixe,
  },
  {
    id: "sup",
    t: "Stand-up paddle",
    resumo: "As águas protegidas de Muro Alto, nos trechos sem ondas, são ideais para SUP e caiaque.",
    detalhes: ["Use colete e prefira a maré baixa, quando o mar dentro dos arrecifes fica mais calmo."],
    onde: "Praia de Muro Alto",
    contratar: "Aluguel de pranchas na orla de Muro Alto, conforme disponibilidade.",
    mare: true,
    foto: guidePhotos.sup,
    coords: [-8.4294778, -34.9781786],
    distancia: deCarro(2760, 5),
  },
  {
    id: "carneiros",
    t: "Praia dos Carneiros",
    resumo: "A igrejinha à beira-mar e os bancos de areia de Tamandaré valem o dia inteiro.",
    detalhes: ["Os bancos de areia aparecem na maré baixa."],
    onde: "Tamandaré",
    contratar: "De carro ou com agências de passeio da região.",
    mare: true,
    foto: guidePhotos.carneiros,
    coords: [-8.7156743, -35.087068],
    distancia: deCarro(59410, 63),
  },
  {
    id: "beach-clubs",
    t: "Beach clubs",
    resumo: "Muro Alto, Cupe e Porto de Galinhas têm beach clubs com serviço de praia.",
    detalhes: ["Regras de consumação e reservas variam de casa para casa."],
    onde: "Litoral de Ipojuca",
    contratar: "Consulte cada beach club diretamente.",
    mare: false,
    foto: guidePhotos.arrecifes,
  },
];

/* ───────────── Bem-estar ───────────── */

/**
 * Massagem no Makia — preencha quando tiver os dados.
 * Enquanto `whatsapp` estiver vazio, o botão "Consultar massagem" abre
 * a orientação de consultar a disponibilidade com os anfitriões.
 */
export const massagem = {
  titulo: "Seu momento de relaxar.",
  subtitulo: "Que tal aproveitar a estadia para desacelerar e cuidar de você? Aproveite também a experiência de massagem disponível no Makia.",
  foto: guidePhotos.spa,
  destaques: ["Serviço de massagem dentro do condomínio", "Agendamento pelo WhatsApp", "Conforme disponibilidade"],
  descricao: "Um momento de bem-estar e relaxamento sem precisar sair do condomínio.",
  /** Link direto de agendamento (WhatsApp Business). Deixe vazio para usar só o contato dos anfitriões. */
  link: "https://wa.me/message/OYIICT6XSYE6K1",
  /** Texto livre exibido no modal (ex.: "Agendamento na recepção, das 9h às 18h"). */
  comoAgendar: "",
  /** Modalidades, duração e valores — deixe vazio até confirmar. */
  modalidades: [] as { nome: string; duracao?: string; valor?: string }[],
  pendencias: ["Modalidades, duração, valores e horários", "Foto real do espaço de massagem do Makia"],
};

/* ───────────── Sua hospedagem ───────────── */

export const wifi = {
  rede: "flat do mar",
  senha: "flatdomar211",
};

export const cuidado = {
  titulo: "Cuide do nosso cantinho!",
  paragrafos: [
    "Queremos que você se sinta em casa! Pedimos apenas que cuide do nosso flat com o mesmo carinho que cuidaria da sua própria casa, mantendo os ambientes organizados e os itens em seus devidos lugares.",
    "Assim, conseguimos proporcionar uma experiência ainda mais especial para você e para os próximos hóspedes.",
  ],
};

/* ───────────── Seu flat ───────────── */

/** Fotos reais da seção "Seu flat". Cadeiras, guarda-sol e acesso à praia: aguardando fotos dos anfitriões. */
export const flatPhotos = {
  destaque: guidePhotos.varandaVista,
  rooftop: guidePhotos.rooftop,
  piscina: guidePhotos.piscinaCabana,
  pendentes: ["Cadeiras de praia", "Guarda-sol", "Acesso de pedestres à praia", "Praia em frente ao condomínio"],
};

export const flatItems = [
  { icon: "chair", t: "Cadeiras de praia", d: "Disponíveis para os momentos à beira-mar." },
  { icon: "umbrella", t: "Guarda-sol", d: "Para levar nos passeios à praia." },
  { icon: "shirt", t: "Varal para toalhas", d: "Na varanda, ao lado da unidade externa do ar-condicionado." },
  { icon: "footprints", t: "Acesso de pedestres", d: "Caminho exclusivo até o mar, a 300–350 m." },
  { icon: "building", t: "Rooftop", d: "Vista da região e do mar, no alto do condomínio." },
];

/* ───────────── Serviços ───────────── */

export const services: Place[] = [
  {
    id: "farmacia",
    nome: "Farmácia Bom Jesus Muro Alto",
    categoria: "servicos",
    coords: [-8.4466192, -34.9873048],
    resumo: "Farmácia na praça comercial ao lado do Empório.",
    distancia: aPe(377),
    mapsQuery: g("Farmácia Bom Jesus Muro Alto"),
    pendencias: ["Horário e telefone"],
  },
  {
    id: "upa",
    nome: "UPA Porto de Galinhas",
    categoria: "servicos",
    coords: [-8.5032319, -35.0054052],
    resumo: "Unidade de Pronto Atendimento mais próxima. Em emergência, ligue 192 (SAMU).",
    distancia: deCarro(7540, 10),
    mapsQuery: g("UPA Porto de Galinhas"),
    pendencias: ["Confirmar funcionamento 24 h e telefone"],
  },
];

export const emergencyNumbers = [
  { n: "192", t: "SAMU" },
  { n: "193", t: "Bombeiros" },
  { n: "190", t: "Polícia" },
];

/* ───────────── Mapa ───────────── */

export const categoryLabels: Record<Category, string> = {
  base: "Makia",
  gastronomia: "Gastronomia",
  praias: "Praias",
  passeios: "Passeios",
  compras: "Compras",
  "bem-estar": "Bem-estar",
  servicos: "Serviços",
};

export const makiaPlace: Place = {
  id: "makia",
  nome: "Makia Beach Experience",
  categoria: "base",
  coords: guiaMeta.makia,
  resumo: "Seu ponto de partida. Aqui ficam o Flat do Mar e o Restaurante Onze.",
  mapsQuery: g("Makia Beach Experience, Muro Alto"),
};

export const mapPlaces: Place[] = [
  makiaPlace,
  { id: "massagem", nome: "Massagem no Makia", categoria: "bem-estar", coords: [-8.44951, -34.98738], resumo: "Serviço de massagem dentro do condomínio, mediante agendamento.", mapsQuery: makiaPlace.mapsQuery },
  beaches.frente,
  beaches.cupe,
  beaches.muroAlto,
  beaches.maracaipe,
  emporio,
  villaMuroAlto,
  ...venues.filter((v) => v.noMapa !== false && v.status !== "fechado" && v.status !== "nao-confirmado"),
  centrinho,
  { id: "piscinas-porto", nome: "Piscinas naturais de Porto de Galinhas", categoria: "passeios", coords: [-8.5101489, -35.0014962], resumo: "Saída das jangadas na praia da Vila, na maré baixa.", distancia: deCarro(9270, 14), mapsQuery: g("Piscinas Naturais de Porto de Galinhas") },
  ...services,
];

/* ───────────── Roteiros ───────────── */

export type Step = { hora: string; t: string; d: string; requer?: "mare-baixa" | "sem-chuva" | "por-do-sol"; alternativa?: string };

export const itineraries: { id: string; titulo: string; tom: string; foto: GuidePhoto; passos: Step[] }[] = [
  {
    id: "perfeito",
    titulo: "Um dia perfeito",
    tom: "O clássico de Muro Alto, do café ao centrinho.",
    foto: guidePhotos.cupe,
    passos: [
      { hora: "Manhã", t: "Café no Restaurante Onze", d: "Sem sair do condomínio, para começar o dia sem pressa." },
      { hora: "Maré baixa", t: "Piscinas naturais do Cupe", d: "Caminhe até o Pontal do Cupe na janela de maré baixa.", requer: "mare-baixa", alternativa: "Sem maré baixa com luz do dia: piscinas e rooftop do Makia, e o Cupe fica para outro dia." },
      { hora: "Almoço", t: "Almoço em Muro Alto", d: "Beijupirá, Domingos e outras casas ficam a poucos minutos a pé." },
      { hora: "Tarde", t: "Tarde no condomínio", d: "Piscinas, rooftop e um descanso na varanda." },
      { hora: "Noite", t: "Jantar no centrinho", d: "Restaurantes, sorvete e lojinhas na Vila de Porto de Galinhas." },
    ],
  },
  {
    id: "romantico",
    titulo: "Um dia romântico",
    tom: "Ritmo lento, mar calmo e o pôr do sol mais bonito da região.",
    foto: guidePhotos.maracaipe,
    passos: [
      { hora: "Manhã", t: "Manhã tranquila na praia", d: "Banho nas águas protegidas pelos arrecifes.", requer: "sem-chuva", alternativa: "Dia chuvoso: café demorado no Onze e piscinas do condomínio quando o tempo abrir." },
      { hora: "Almoço", t: "Almoço especial", d: "Frutos do mar com calma em um dos restaurantes de Muro Alto." },
      { hora: "Tarde", t: "Massagem no Makia", d: "Uma pausa para relaxar sem sair do condomínio, mediante agendamento." },
      { hora: "Fim de tarde", t: "Pôr do sol no Pontal de Maracaípe", d: "Chegue um pouco antes do horário previsto.", requer: "por-do-sol" },
      { hora: "Noite", t: "Jantar especial", d: "Na Vila de Porto de Galinhas ou de volta a Muro Alto." },
    ],
  },
  {
    id: "familia",
    titulo: "Um dia em família",
    tom: "Programas fáceis, perto de casa, com espaço para as crianças.",
    foto: guidePhotos.piscinaAmpla,
    passos: [
      { hora: "Manhã", t: "Café da manhã", d: "No Restaurante Onze ou no flat." },
      { hora: "Meio da manhã", t: "Praia ou piscina", d: "Prefira os trechos de água calma e mantenha as crianças por perto." },
      { hora: "Maré baixa", t: "Piscinas naturais", d: "Passeio até o Pontal do Cupe, se as condições permitirem.", requer: "mare-baixa", alternativa: "Sem maré baixa com luz do dia: piscinas do condomínio." },
      { hora: "Tarde", t: "Compras no Empório", d: "Lanche, sorvete e o que faltar para o jantar no flat." },
      { hora: "Noite", t: "Passeio no centrinho", d: "Sorveterias e lojinhas na Vila de Porto de Galinhas." },
    ],
  },
];

/** Lista de pendências (uso interno). */
export function pendencias() {
  const all: { item: string; pendencias: string[] }[] = [];
  const push = (p: { nome: string; pendencias?: string[] }) => p.pendencias?.length && all.push({ item: p.nome, pendencias: p.pendencias });
  [...venues, beaches.frente, emporio, ...services].forEach(push);
  all.push({ item: "Massagem no Makia", pendencias: massagem.pendencias });
  push(villaMuroAlto);
  push(onze);
  all.push({ item: "Tomassake", pendencias: ["Não localizado (Google Maps e buscas, 09/12/2026) — não incluído"] });
  all.push({ item: "Frisabor", pendencias: ["Não incluído: localização de um ponto físico em Muro Alto não confirmada"] });
  all.push({ item: "Fotos do flat", pendencias: flatPhotos.pendentes });
  return all;
}
