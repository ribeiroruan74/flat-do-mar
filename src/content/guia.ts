/**
 * ─────────────────────────────────────────────────────────────
 *  FLAT DO MAR · GUIA DIGITAL DO HÓSPEDE (/guia)
 *  Base de dados editável de estabelecimentos, atrações e roteiros.
 *
 *  Regras desta base:
 *  - Nada é inventado. Cada item traz `fonte` e `verificadoEm`.
 *  - Campos com `confirmado: false` ficam guardados aqui, mas NÃO são
 *    exibidos aos hóspedes até que o anfitrião confirme com o
 *    estabelecimento e troque para `true`.
 *  - `pendencias` lista o que ainda falta validar (uso interno —
 *    aparece só no console do navegador e no README).
 *  - Coordenadas: Google Maps, consultado em 09/12/2026.
 *  - Distâncias de carro: rota por estrada (OSRM / OpenStreetMap),
 *    calculadas em 09/12/2026 a partir da portaria do Makia.
 *    Distâncias a pé: estimadas a 4,5 km/h sobre a mesma rota, ou
 *    informadas pelos anfitriões quando indicado.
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
  credit: { author: string; license: string; url: string };
};

export type Distance = {
  /** metros por estrada ou trilha */
  metros: number;
  modo: "a-pe" | "carro";
  /** minutos estimados */
  minutos: number;
  /** de onde veio o número */
  fonte: "anfitriões" | "rota OSRM";
  /** quando o número é uma faixa informada (ex.: 300–350 m) */
  faixa?: string;
};

export type Confirmavel<T> = { valor: T; confirmado: boolean; fonte: string };

export type Category = "base" | "praias" | "comer" | "passeios" | "conveniencias" | "servicos";

export type Place = {
  id: string;
  nome: string;
  categoria: Category;
  coords: LatLng;
  resumo: string;
  distancia?: Distance;
  /** busca usada no link do Google Maps */
  mapsQuery: string;
  foto?: GuidePhoto;
  pendencias?: string[];
};

export type Restaurant = Place & {
  especialidade: string | null;
  horario?: Confirmavel<string>;
  telefone?: Confirmavel<string>;
  whatsapp?: Confirmavel<string>;
  site?: string;
  cardapio?: string;
  /** aviso público relevante (ex.: estabelecimento fechado) */
  aviso?: string;
};

const VERIFICADO_EM = "09/12/2026";
export const guiaMeta = {
  verificadoEm: VERIFICADO_EM,
  timeZone: "America/Recife",
  /** portaria do Makia Beach Experience (Google Maps) */
  makia: [-8.4493457, -34.9875173] as LatLng,
};

/* ───────────── Fotografias licenciadas (Wikimedia Commons) ───────────── */

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

const gp = (
  src: string,
  width: number,
  height: number,
  alt: string,
  author: string,
  license: string,
  file: string,
): GuidePhoto => ({ src, widths: [800, 1600], width, height, alt, credit: { author, license, url: commons(file) } });

export const guidePhotos = {
  cupe: gp("guia-cupe", 1600, 1025, "Faixa de areia clara e mar verde-esmeralda com arrecifes na Praia do Cupe, com duas pessoas caminhando sob céu azul", "Vi Neves", "CC BY 2.0", "Praia do Cupe-PE.jpg"),
  peixe: gp("guia-peixe", 1600, 1067, "Peixe listrado nadando sobre o fundo de algas de uma piscina natural, visto através da água transparente", "Thewriter47", "CC BY-SA 3.0", "Aquário Natural.jpg"),
  arrecifes: gp("guia-arrecifes", 1600, 1132, "Praia de areia clara com a linha de arrecifes expostos na maré baixa e o mar azul ao fundo, em Muro Alto", "Bruno Lima / MTur Destinos", "Domínio público", "BRUNO LIMA PRAIA DE MURO ALTO IPOJUCA PE (9) (39776720770).jpg"),
  muroAlto: gp("guia-muro-alto", 1600, 1132, "Arrecifes cobertos de algas formando poças rasas na maré baixa da Praia de Muro Alto, com coqueiros ao fundo", "Bruno Lima / MTur Destinos", "Domínio público", "BRUNO LIMA PRAIA DE MURO ALTO IPOJUCA PE (40908731001).jpg"),
  sup: gp("guia-muro-alto-sup", 1600, 1132, "Pranchas de stand-up paddle, caiaque e um pequeno veleiro na areia de Muro Alto, com o mar calmo atrás", "Bruno Lima / MTur Destinos", "Domínio público", "BRUNO LIMA PRAIA DE MURO ALTO IPOJUCA PE (39098829100).jpg"),
  jangada: gp("guia-piscinas-jangada", 1600, 1132, "Jangada de vela branca ancorada sobre as piscinas naturais de Porto de Galinhas", "Bruno Lima / MTur Destinos", "Domínio público", "BRUNO LIMA PISCINAS NATURAIS DE PORTO DE GALINHAS IPOJUCA PE (27037766848).jpg"),
  vila: gp("guia-vila", 1600, 900, "Rua da Vila de Porto de Galinhas com lojas, sobrados coloridos e uma escultura de galinha pintada", "Rosanetur", "CC BY 2.0", "Porto de Galinhas (Vila) Setembro 2015.jpg"),
  maracaipe: gp("guia-maracaipe", 1600, 1132, "Pôr do sol com nuvens alaranjadas e silhuetas de coqueiros sobre o rio, no Pontal de Maracaípe", "Bruno Lima / MTur Destinos", "Domínio público", "BRUNO LIMA PONTAL DE MARACAIPE IPOJUCA PE (27037764878).jpg"),
  mangue: gp("guia-mangue", 1600, 1067, "Raízes aéreas entrelaçadas do manguezal de Maracaípe na maré baixa", "Nathalia Verony", "CC BY-SA 3.0", "Mangue em Maracaipe.JPG"),
} satisfies Record<string, GuidePhoto>;

/* ───────────── Distâncias (ver cabeçalho) ───────────── */

const aPe = (metros: number, fonte: Distance["fonte"] = "rota OSRM", faixa?: string): Distance => ({
  metros,
  modo: "a-pe",
  minutos: Math.max(1, Math.round((metros / 4500) * 60)),
  fonte,
  faixa,
});
const deCarro = (metros: number, minutos: number): Distance => ({ metros, modo: "carro", minutos, fonte: "rota OSRM" });

/* ───────────── Onde comer ───────────── */

export const onze = {
  nome: "Restaurante Onze",
  local: "Dentro do Makia Beach Experience",
  descricao:
    "Comece o dia com um delicioso café da manhã sem precisar sair do condomínio. O Restaurante Onze oferece praticidade e conforto durante sua estadia.",
  destaques: ["Café da manhã diariamente", "Sem sair do condomínio", "Consulte diretamente o restaurante para horários, cardápio e valores"],
  whatsapp: "5581993528581",
  whatsappLabel: "+55 81 99352-8581",
  fonte: "Anfitriões do Flat do Mar",
};

export const restaurants: Restaurant[] = [
  {
    id: "beijupira",
    nome: "Beijupirá Muro Alto",
    categoria: "comer",
    coords: [-8.4461252, -34.9870026],
    especialidade: "Frutos do mar e cozinha autoral nordestina",
    resumo: "Filial em Muro Alto de um dos restaurantes mais tradicionais de Porto de Galinhas, conhecido pelos pratos de peixe.",
    distancia: aPe(420),
    mapsQuery: "Beijupira Muro Alto, Estr. Ac. p/ Praia de Muro Alto e Camboa, Ipojuca - PE",
    site: "https://www.beijupira.com.br/",
    horario: { valor: "Quarta a domingo, 12h–23h; fechado segunda e terça", confirmado: false, fonte: `Google Maps, ${VERIFICADO_EM}` },
    telefone: { valor: "(81) 98569-2195", confirmado: false, fonte: `Google Maps e viajenaviagem.com, ${VERIFICADO_EM}` },
    pendencias: ["Confirmar horário com o restaurante", "Confirmar se o telefone atende por WhatsApp", "Foto autorizada do restaurante"],
  },
  {
    id: "domingos",
    nome: "Domingos Restaurante",
    categoria: "comer",
    coords: [-8.4467351, -34.9873161],
    especialidade: "Frutos do mar e cozinha mediterrânea",
    resumo: "Unidade de Muro Alto da casa conhecida em Porto de Galinhas pelo ambiente charmoso. Fica no 1º andar do Empório Muro Alto.",
    distancia: aPe(364),
    mapsQuery: "Domingos Restaurante, Empório Muro Alto, Ipojuca - PE",
    horario: { valor: "Todos os dias, 12h–23h", confirmado: false, fonte: `Google Maps, ${VERIFICADO_EM}` },
    telefone: { valor: "(81) 99705-8933", confirmado: false, fonte: `Google Maps, ${VERIFICADO_EM}` },
    pendencias: ["Confirmar horário", "Confirmar WhatsApp", "Link do cardápio", "Foto autorizada"],
  },
  {
    id: "tomassa",
    nome: "Tomassa Pizzaria Artesanal",
    categoria: "comer",
    coords: [-8.4466153, -34.9872421],
    especialidade: "Pizzas artesanais",
    resumo: "Pizzaria no complexo do Empório Muro Alto, a poucos minutos a pé do condomínio.",
    distancia: aPe(378),
    mapsQuery: "Tomassa Pizzaria Muro Alto, Ipojuca - PE",
    site: "https://tomassa.com.br/",
    horario: { valor: "Todos os dias a partir das 16h", confirmado: false, fonte: `Google Maps, ${VERIFICADO_EM}` },
    telefone: { valor: "(81) 99121-8383", confirmado: false, fonte: `Google Maps, ${VERIFICADO_EM}` },
    pendencias: ["Confirmar horário", "Confirmar WhatsApp", "Foto autorizada"],
  },
  {
    id: "kis-food",
    nome: "KIS Food",
    categoria: "comer",
    coords: [-8.4468352, -34.9871947],
    especialidade: null,
    resumo: "Indicação dos anfitriões. Os detalhes deste endereço estão sendo confirmados.",
    mapsQuery: "KIS Food Muro Alto, Ipojuca - PE",
    pendencias: [
      "Não localizado com este nome no Google Maps nem em buscas (09/12/2026)",
      "Há um restaurante japonês 'Kisu – Muro Alto' no iFood com o mesmo endereço do Empório; confirmar se é o mesmo",
      "Especialidade, coordenadas exatas, horário, contato e foto",
    ],
  },
  {
    id: "fat-brad",
    nome: "Fat Brad Hamburgueria",
    categoria: "comer",
    coords: [-8.4466536, -34.9872987],
    especialidade: "Hambúrgueres artesanais",
    resumo: "Hamburgueria ao lado do Empório Muro Alto (loja 03).",
    distancia: aPe(373),
    mapsQuery: "Fat Brad Hamburgueria, Empório Muro Alto, Ipojuca - PE",
    aviso: `O Google Maps indica este endereço como "temporariamente fechado" (consulta em ${VERIFICADO_EM}). Confirme antes de ir.`,
    pendencias: ["Confirmar se reabriu", "Horário e contato", "Foto autorizada"],
  },
];

/* ───────────── Praias ───────────── */

export const beaches = {
  frente: {
    id: "praia-frente",
    nome: "Praia em frente ao Makia",
    categoria: "praias" as Category,
    coords: [-8.4486, -34.9845] as LatLng,
    resumo:
      "O mar fica a poucos minutos do condomínio, por um acesso exclusivo para pedestres. Do rooftop do Makia também dá para ver como a praia está perto.",
    distancia: aPe(325, "anfitriões", "300 a 350 m"),
    aviso: "As condições do mar variam. Alguns trechos podem ter ondas e correntes fortes: observe o mar e, na dúvida, não entre.",
    mapsQuery: "Praia do Cupe, Muro Alto, Ipojuca - PE",
    foto: guidePhotos.arrecifes,
    pendencias: ["Coordenada do acesso de pedestres é aproximada (ponto na faixa de areia em frente ao condomínio)"],
  },
  cupe: {
    id: "pontal-do-cupe",
    nome: "Pontal do Cupe",
    categoria: "praias" as Category,
    coords: [-8.4571816, -34.9832854] as LatLng,
    resumo:
      "Uma das experiências mais especiais da região. Na maré baixa, os arrecifes formam piscinas naturais de águas cristalinas, onde é possível observar peixes coloridos.",
    destaques: ["Piscinas naturais", "Observação de peixes", "Fotografias aquáticas", "Banho de mar quando as condições permitirem", "Experiência para famílias"],
    distancia: aPe(1280),
    mapsQuery: "Piscinas Naturais de Pontal do Cupê, Ipojuca - PE",
    foto: guidePhotos.cupe,
  },
  muroAlto: {
    id: "muro-alto",
    nome: "Praia de Muro Alto",
    categoria: "praias" as Category,
    coords: [-8.4294778, -34.9781786] as LatLng,
    resumo:
      "Uma longa barreira natural de arrecifes, com cerca de 2 km, protege parte da enseada e forma trechos de água rasa e calma — bons para banho, caiaque e stand-up paddle.",
    detalhes: [
      "Os arrecifes funcionam como um quebra-mar: em vários trechos o mar fica sem ondas, sobretudo na maré baixa.",
      "Na maré alta, a água cobre os arrecifes e a faixa de areia diminui; fora da área protegida o mar pode ser mais agitado.",
      "Grande parte da orla é ocupada por resorts e condomínios; os acessos públicos ficam sinalizados ao longo da estrada.",
    ],
    distancia: deCarro(2760, 5),
    mapsQuery: "Praia de Muro Alto, Ipojuca - PE",
    foto: guidePhotos.muroAlto,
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

export const experiences = {
  jangada: {
    id: "piscinas-porto",
    nome: "Passeio de jangada às piscinas naturais",
    categoria: "passeios" as Category,
    coords: [-8.5101489, -35.0014962] as LatLng,
    resumo:
      "O passeio clássico de Porto de Galinhas: as jangadas saem da praia da Vila e levam até as piscinas formadas entre os arrecifes, em frente à orla.",
    pontos: [
      { t: "Maré baixa é tudo", d: "As piscinas só se formam com a maré baixa. Os próprios jangadeiros costumam indicar marés de até cerca de 0,5 m como as melhores. Quando a maré sobe, os passeios são encerrados." },
      { t: "Jangadeiros credenciados", d: "Contrate apenas jangadeiros identificados e credenciados, na orla da Vila. Combine o valor e o tempo de passeio antes de embarcar." },
      { t: "Área de preservação", d: "Os arrecifes são vivos. Siga as orientações dos jangadeiros, não pise nos corais e respeite as áreas delimitadas." },
    ],
    distancia: deCarro(9270, 14),
    mapsQuery: "Piscinas Naturais de Porto de Galinhas, Ipojuca - PE",
    foto: guidePhotos.jangada,
  },
  vila: {
    id: "vila",
    nome: "Centrinho de Porto de Galinhas",
    titulo: "Uma noite cheia de sabores e descobertas.",
    categoria: "passeios" as Category,
    coords: [-8.5058222, -35.0015006] as LatLng,
    resumo:
      "À noite a Vila ganha outro ritmo: ruas para caminhar sem pressa, restaurantes, bares, sorveterias e muitas lojas de artesanato e moda praia.",
    itens: ["Restaurantes", "Bares", "Sorveterias", "Artesanato pernambucano", "Moda praia", "Lembranças e presentes", "Gastronomia regional", "Passeio pela vila"],
    distancia: deCarro(9280, 14),
    mapsQuery: "Vila de Porto de Galinhas, Ipojuca - PE",
    foto: guidePhotos.vila,
  },
  maracaipe: {
    id: "maracaipe",
    nome: "Pôr do sol no Pontal de Maracaípe",
    categoria: "passeios" as Category,
    coords: [-8.5396183, -35.0031233] as LatLng,
    resumo:
      "Uma das experiências mais bonitas da região: o ponto em que o Rio Maracaípe encontra o mar, cercado de manguezais, ganha cores intensas no fim da tarde.",
    itens: ["Encontro do rio com o mar", "Manguezais", "Passeios de jangada", "Pôr do sol", "Fotografias", "Contato com a natureza"],
    trilha:
      "Existe acesso por trilha na região do mangue, mas a passagem depende da maré, das regras locais e da orientação dos profissionais da região. Não atravesse áreas alagadas nem trechos não autorizados — prefira os acessos indicados pelos jangadeiros e guias locais.",
    distancia: deCarro(12410, 19),
    mapsQuery: "Pontal de Maracaipe, Ipojuca - PE",
    foto: guidePhotos.maracaipe,
  },
  outras: [
    { icon: "car", t: "Buggy ponta a ponta", d: "Passeio tradicional que percorre as praias do litoral de Ipojuca, com paradas em mirantes e praias. Contrate bugueiros credenciados e combine o roteiro antes." },
    { icon: "sailboat", t: "Jangada pelo manguezal", d: "Em Maracaípe, jangadeiros fazem passeios pelo rio e pelo mangue, conforme a maré." },
    { icon: "fish", t: "Cavalos-marinhos", d: "O estuário de Maracaípe é conhecido pela observação de cavalos-marinhos em passeios guiados. Prefira operadores que não retiram os animais da água." },
    { icon: "waves", t: "Stand-up paddle", d: "As águas protegidas de Muro Alto, nos trechos sem ondas, são procuradas para SUP e caiaque. Use colete e observe a maré." },
    { icon: "glasses", t: "Mergulho", d: "Operadoras do litoral pernambucano oferecem batismo e mergulho em recifes e naufrágios. Contrate empresas certificadas." },
    { icon: "palmtree", t: "Praia dos Carneiros", d: "Em Tamandaré, a cerca de 59 km de carro (≈ 1 h). Famosa pela capela à beira-mar e pelos bancos de areia na maré baixa — vale o dia inteiro." },
    { icon: "umbrella", t: "Beach clubs", d: "Muro Alto, Cupe e Porto de Galinhas têm beach clubs com serviço de praia. Consulte regras de consumação e reservas diretamente com cada um." },
  ],
};

/* ───────────── Conveniências ───────────── */

export const emporio = {
  id: "emporio",
  nome: "Empório Muro Alto",
  categoria: "conveniencias" as Category,
  coords: [-8.4468352, -34.9871947] as LatLng,
  resumo:
    "Bem pertinho, à esquerda do Makia. Uma excelente opção para abastecer o flat e preparar refeições durante a hospedagem.",
  produtos: ["Pães e padaria", "Frutas e verduras", "Bebidas", "Carnes", "Frios", "Alimentos em geral", "Higiene", "Conveniência"],
  extras: ["Compra online", "Entrega", "Retirada"],
  url: "https://www.emporiomuroalto.com.br/",
  distancia: aPe(351, "anfitriões", "300 a 350 m"),
  mapsQuery: "Empório Muro Alto, Ipojuca - PE",
  pendencias: ["Confirmar condições de entrega e retirada no próprio site"],
};

export const services: Place[] = [
  {
    id: "farmacia",
    nome: "Farmácia Bom Jesus Muro Alto",
    categoria: "servicos",
    coords: [-8.4466192, -34.9873048],
    resumo: "Farmácia no complexo do Empório Muro Alto.",
    distancia: aPe(377),
    mapsQuery: "Farmácia Bom Jesus Muro Alto, Ipojuca - PE",
    pendencias: ["Horário e telefone"],
  },
  {
    id: "upa",
    nome: "UPA Porto de Galinhas",
    categoria: "servicos",
    coords: [-8.5032319, -35.0054052],
    resumo: "Unidade de Pronto Atendimento mais próxima, na região de Porto de Galinhas. Em emergência, ligue 192 (SAMU).",
    distancia: deCarro(7540, 10),
    mapsQuery: "UPA Porto de Galinhas, Ipojuca - PE",
    pendencias: ["Confirmar funcionamento 24 h e telefone"],
  },
];

export const emergencyNumbers = [
  { n: "192", t: "SAMU" },
  { n: "193", t: "Bombeiros" },
  { n: "190", t: "Polícia Militar" },
];

/* ───────────── Seu flat ───────────── */

export const flatItems = [
  { icon: "chair", t: "Cadeiras de praia", d: "Disponíveis para tornar os momentos à beira-mar mais confortáveis." },
  { icon: "umbrella", t: "Guarda-sol", d: "Disponível para utilização durante os passeios à praia." },
  { icon: "shirt", t: "Varal para toalhas", d: "Na varanda do flat, ao lado da unidade externa do ar-condicionado." },
];

/* ───────────── Mapa ───────────── */

export const categoryLabels: Record<Category, string> = {
  base: "Makia",
  praias: "Praias",
  comer: "Onde comer",
  passeios: "Passeios",
  conveniencias: "Conveniências",
  servicos: "Serviços",
};

export const makiaPlace: Place = {
  id: "makia",
  nome: "Makia Beach Experience",
  categoria: "base",
  coords: guiaMeta.makia,
  resumo: "Seu ponto de partida. O Flat do Mar fica aqui, com o Restaurante Onze dentro do condomínio.",
  mapsQuery: "Makia Beach Experience, Muro Alto, Ipojuca - PE",
};

export const mapPlaces: (Place | Restaurant)[] = [
  makiaPlace,
  beaches.frente,
  beaches.cupe,
  beaches.muroAlto,
  { ...emporio },
  ...restaurants.filter((r) => r.id !== "kis-food"),
  experiences.vila,
  experiences.jangada,
  experiences.maracaipe,
  ...services,
];

/* ───────────── Roteiros ───────────── */

export type Step = { hora: string; t: string; d: string; requer?: "mare-baixa" | "sem-chuva" | "por-do-sol"; alternativa?: string };

export const itineraries: { id: string; titulo: string; tom: string; passos: Step[] }[] = [
  {
    id: "perfeito",
    titulo: "Um dia perfeito",
    tom: "O clássico de Muro Alto, do café ao centrinho.",
    passos: [
      { hora: "Manhã", t: "Café no Restaurante Onze", d: "Sem sair do condomínio, para começar o dia sem pressa." },
      { hora: "Maré baixa", t: "Piscinas naturais do Cupe", d: "Caminhe até o Pontal do Cupe na janela de maré baixa e observe os peixes.", requer: "mare-baixa", alternativa: "Sem maré favorável hoje: aproveite as piscinas e o rooftop do Makia e deixe o Cupe para outro dia." },
      { hora: "Almoço", t: "Almoço por perto", d: "Beijupirá, Domingos e outras opções ficam a poucos minutos a pé." },
      { hora: "Tarde", t: "Lazer no Makia", d: "Piscinas, rooftop com vista para o mar e um descanso na varanda." },
      { hora: "Noite", t: "Passeio no centrinho", d: "Jantar, sorvete e lojinhas na Vila de Porto de Galinhas, a cerca de 9 km de carro." },
    ],
  },
  {
    id: "romantico",
    titulo: "Um dia romântico",
    tom: "Ritmo lento, mar calmo e o pôr do sol mais bonito da região.",
    passos: [
      { hora: "Manhã", t: "Manhã tranquila em Muro Alto", d: "Banho nas águas protegidas pelos arrecifes ou um passeio de stand-up paddle.", requer: "sem-chuva", alternativa: "Dia chuvoso: café demorado no Onze, rooftop e piscinas do condomínio quando o tempo abrir." },
      { hora: "Almoço", t: "Almoço especial", d: "Frutos do mar com calma em um dos restaurantes próximos." },
      { hora: "Fim de tarde", t: "Pôr do sol no Pontal de Maracaípe", d: "Chegue um pouco antes do horário previsto do pôr do sol para ver o rio encontrar o mar.", requer: "por-do-sol" },
      { hora: "Noite", t: "Jantar", d: "Termine o dia na Vila de Porto de Galinhas ou de volta a Muro Alto." },
    ],
  },
  {
    id: "familia",
    titulo: "Um dia em família",
    tom: "Programas fáceis, perto de casa, com espaço para as crianças.",
    passos: [
      { hora: "Manhã", t: "Café da manhã", d: "No Restaurante Onze ou no flat, com compras do Empório Muro Alto." },
      { hora: "Meio da manhã", t: "Lazer no condomínio", d: "Piscinas, espaço infantil e balanços do Makia." },
      { hora: "Maré baixa", t: "Praia em condições adequadas", d: "Prefira a maré baixa e os trechos de água calma. Mantenha as crianças sempre por perto.", requer: "mare-baixa", alternativa: "Sem maré favorável: fique nas piscinas do condomínio e deixe a praia para outro dia." },
      { hora: "Fim de tarde", t: "Sorveterias e lojinhas da Vila", d: "Um passeio sem pressa pelo centrinho de Porto de Galinhas." },
    ],
  },
];

/** Lista de pendências para o console (uso interno). */
export function pendencias() {
  const all: { item: string; pendencias: string[] }[] = [];
  const push = (p: { nome: string; pendencias?: string[] }) => p.pendencias?.length && all.push({ item: p.nome, pendencias: p.pendencias });
  [...restaurants, beaches.frente, emporio, ...services].forEach(push);
  return all;
}
