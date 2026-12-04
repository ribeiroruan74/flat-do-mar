/**
 * ─────────────────────────────────────────────────────────────
 *  FLAT DO MAR · conteúdo central do site
 *  Todas as informações exibidas vêm daqui. Edite este arquivo
 *  para atualizar textos, fotos, contato e FAQ.
 *
 *  Fonte dos dados: anúncio oficial no Airbnb
 *  (airbnb.com.br/h/flatdomarmakiabeach), consultado em 04/12/2026.
 *  Campos com `null` ou marcados como PENDENTE dependem do proprietário
 *  e ficam ocultos no site até serem preenchidos.
 * ─────────────────────────────────────────────────────────────
 */

export type Photo = {
  /** nome-base do arquivo em /public/images (sem tamanho/extensão) */
  src: string;
  /** larguras disponíveis em /public/images/{src}-{w}.webp */
  widths: number[];
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

const photo = (src: string, width: number, height: number, alt: string, caption?: string): Photo => ({
  src,
  widths: width > 640 ? [640, width] : [width],
  width,
  height,
  alt,
  caption,
});

export const photos = {
  piscina: photo("makia-piscina", 1024, 681, "Piscina do Makia Beach com espreguiçadeira de dossel branco e os blocos do condomínio ao fundo", "Piscina do condomínio"),
  entrada: photo("makia-entrada", 1024, 768, "Totem com a marca Makia Beach Experience entre jardins e coqueiros na entrada do condomínio", "Entrada do Makia Beach"),
  quarto: photo("flat-quarto", 1200, 900, "Cama de casal com roupa de cama branca e manta azul, ar-condicionado e quadros na parede", "Cama de casal"),
  ambiente: photo("flat-ambiente", 960, 1280, "Vista do flat com cama de casal, sofá-cama cinza com almofadas e TV na parede", "Ambiente integrado"),
  varanda: photo("flat-varanda", 960, 1280, "Varanda com mesa redonda e duas cadeiras, com vista para os blocos do condomínio sob céu azul", "Varanda"),
  sala: photo("flat-sala", 960, 1280, "Sofá cinza com almofadas azuis, TV na parede e cozinha ao fundo", "Sala e sofá-cama"),
  cozinha: photo("flat-cozinha", 960, 1280, "Cozinha com armários verde-sálvia, bancada escura, frigobar e pratos decorativos na parede", "Cozinha"),
  cozinhaDetalhe: photo("flat-cozinha-detalhe", 960, 1280, "Detalhe da cozinha com micro-ondas, pia, cooktop e frigobar", "Detalhe da cozinha"),
} satisfies Record<string, Photo>;

export const site = {
  name: "Flat do Mar",
  condo: "Makia Beach",
  condoFullName: "Makia Beach Experience",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://flat-do-mar.vercel.app",
  region: "Muro Alto, Ipojuca – Pernambuco",
  airbnbUrl: "https://www.airbnb.com.br/h/flatdomarmakiabeach",
  bookingUrl: "https://www.booking.com/Share-dZrDpD",

  /**
   * WhatsApp: somente dígitos, com DDI + DDD. Ex.: "5581999999999".
   * Defina pela variável NEXT_PUBLIC_WHATSAPP_NUMBER (recomendado) ou aqui.
   * Enquanto estiver vazio, os botões de contato abrem o anúncio no Airbnb.
   */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  whatsappMessage:
    "Olá! Conheci o Flat do Mar pelo site e gostaria de consultar a disponibilidade para hospedagem.",

  /** Link do estúdio no rodapé. PENDENTE: preencher com o site/Instagram da Modus. */
  studioUrl: null as string | null,

  /** PENDENTE: preencher somente se o perfil existir. Ex.: "https://instagram.com/flatdomar" */
  instagramUrl: null as string | null,

  /** PENDENTE: horários não constam no anúncio. Ex.: "A partir das 14h" */
  checkIn: null as string | null,
  checkOut: null as string | null,
};

export const flat = {
  guests: 5,
  bedrooms: 1,
  bathrooms: 1,
  sleeping: [
    "Cama de casal",
    "colchão de solteiro embutido",
    "sofá-cama para duas pessoas",
  ],
  description: [
    "Um flat inteiro, pensado para quem quer chegar e simplesmente descansar. O quarto climatizado, a cozinha completa e uma varanda com vista para uma das piscinas do condomínio fazem o dia a dia ficar leve.",
    "Acomoda até cinco pessoas — um bom tamanho para famílias pequenas ou amigos. E, para as noites em casa, há jogos para jovens e adultos.",
  ],
  amenities: [
    "Ar-condicionado",
    "Wi-Fi",
    "TV",
    "Cozinha completa com utensílios",
    "Banheiro equipado",
    "Espaço de trabalho exclusivo",
    "Estacionamento gratuito no local",
    "Varanda",
    "Jogos para jovens e adultos",
  ],
  rating: { score: "4,89", reviews: 9, superhost: true, hostName: "Eliane", asOf: "dezembro de 2026" },
  rules: ["Não são aceitos animais de estimação: a varanda não tem telas de proteção."],
};

/**
 * Estrutura do condomínio — apenas o que a anfitriã descreve no anúncio
 * como acessível aos hóspedes. Normas de uso seguem o regulamento do Makia.
 */
export const makia = {
  intro:
    "O flat fica dentro do Makia Beach Experience, em Muro Alto. Durante a estadia, os hóspedes têm acesso às áreas comuns do condomínio — e é aqui que os dias ganham outro ritmo.",
  spaces: [
    { icon: "waves", title: "Complexo de piscinas", text: "Piscinas entre jardins, espreguiçadeiras e espaços para passar a tarde ao sol." },
    { icon: "sunset", title: "Rooftop com vista para o mar", text: "Mesas para conversar com a família ou os amigos com o mar no horizonte." },
    { icon: "coffee", title: "Restaurante Onze", text: "Café da manhã e cardápio variado para quem quer folga da cozinha. Consumo pago à parte." },
    { icon: "dumbbell", title: "Academia", text: "Para manter a rotina de treinos mesmo de férias." },
    { icon: "baby", title: "Espaço para crianças", text: "Atrativos para os pequenos, além de balanços para crianças e adolescentes." },
    { icon: "goal", title: "Campo de futebol", text: "Espaço aberto para jogar uma partida com a turma." },
  ],
  note: "O uso das áreas comuns segue as regras e horários definidos pela administração do condomínio.",
};

export const location = {
  label: "Makia Beach Experience · Muro Alto, Ipojuca – PE",
  text: "Muro Alto fica no litoral sul de Pernambuco, no município de Ipojuca, na mesma região de Porto de Galinhas. O endereço completo da unidade é enviado após a confirmação da reserva.",
  nearby: [
    "Praia do Cupe — segundo o Airbnb, a cerca de 5 minutos a pé",
    "Praia de Muro Alto",
    "Porto de Galinhas",
  ],
  access: "As orientações de chegada e liberação na portaria do condomínio são enviadas ao confirmar a reserva.",
  mapQuery: "Makia Beach Experience, Muro Alto, Ipojuca - PE",
};

export const steps = [
  { title: "Entre em contato", text: "Mande uma mensagem pelo WhatsApp com as datas que você tem em mente." },
  { title: "Consulte as datas", text: "Verificamos a disponibilidade do flat para o seu período." },
  { title: "Receba os detalhes", text: "Você recebe valores, condições e as informações da hospedagem." },
  { title: "Finalize a reserva", text: "Com tudo combinado, sua estadia em Muro Alto está garantida." },
];

export type Faq = { q: string; a: string | null };

export const faq: Faq[] = [
  { q: "Quantas pessoas o flat acomoda?", a: "Até 5 hóspedes: há uma cama de casal, um colchão de solteiro embutido e um sofá-cama para duas pessoas." },
  { q: "Qual o horário de check-in?", a: site.checkIn },
  { q: "Qual o horário de check-out?", a: site.checkOut },
  { q: "O estacionamento está incluído?", a: "Sim. O anúncio informa estacionamento gratuito no local." },
  { q: "Os hóspedes podem usar as piscinas e a estrutura do condomínio?", a: "Sim. Os hóspedes têm acesso às áreas comuns do Makia Beach, como piscinas, rooftop e academia, conforme as regras do condomínio." },
  { q: "Posso levar meu pet?", a: "Não são aceitos animais de estimação, porque a varanda do flat não tem telas de proteção." },
  { q: "Como consultar disponibilidade?", a: "Envie uma mensagem pelo WhatsApp com as datas desejadas e o número de hóspedes. Respondemos com a disponibilidade e as condições." },
];
