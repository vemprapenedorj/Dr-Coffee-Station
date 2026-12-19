import { siteConfig } from "@/content/site";

export interface WorkshopItem {
  id: string;
  title: string;
  tagline: string;
  status: "Próximo workshop" | "Inscrições abertas" | "Realizado";
  statusType: "featured" | "open" | "completed";
  date: string;
  isoDate: string;
  time: string;
  location: string;
  spots: string;
  price: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface WorkshopGalleryItem {
  src: string;
  alt: string;
  title: string;
  caption: string;
  objectPosition?: string;
}

export const workshopIntro = {
  eyebrow: "WORKSHOPS & ENCONTROS NA DR. COFFEE",
  title: "Aprenda, deguste e vivencie a cultura do café especial.",
  description:
    "A Dr. Coffee Station é um espaço de encontro para quem deseja ir além da xícara. Promovemos workshops práticos, degustações guiadas e experiências sensoriais em Resende.",
  highlightBadge: "Ambiente reservado no Alpha Center",
};

export const featuredWorkshop: WorkshopItem = {
  id: "workshop-17-de-janeiro",
  title: "Workshop Dr. Coffee Station — Edição 17 de Janeiro",
  tagline: "Uma experiência prática e sensorial no universo do café especial em Resende.",
  status: "Próximo workshop",
  statusType: "featured",
  date: "17 de Janeiro de 2027",
  isoDate: "2027-01-17T15:00:00-03:00",
  time: "Horário a confirmar",
  location: "Dr. Coffee Station — Alpha Center, Resende/RJ",
  spots: "Vagas limitadas",
  price: "Consulte valores pelo WhatsApp",
  description:
    "Nosso próximo encontro já está confirmado para o dia 17 de janeiro. Em breve atualizaremos aqui todos os detalhes da proposta, programação completa e valores. Clique no botão abaixo para falar diretamente pelo WhatsApp e receber informações antecipadas.",
  highlights: [
    "Proposta prática conduzida pela equipe Dr. Coffee Station",
    "Local: Alpha Center, Resende/RJ",
    "Valores e condições de inscrição sob consulta via WhatsApp",
    "Vagas limitadas para melhor acompanhamento durante o encontro",
  ],
  image: "/images/workshop-01.jpeg",
  imageAlt: "Workshop de café especial na Dr. Coffee Station",
  whatsappMessage: "Olá! Gostaria de informações sobre o workshop do dia 17 de janeiro (local, proposta e valores).",
};

export const upcomingWorkshops: WorkshopItem[] = [
  {
    id: "barista-caseiro-extraindo-o-melhor-cafe",
    title: "Barista Caseiro: Métodos Filtrados em Casa",
    tagline: "Segredos da moagem, proporção de água e temperatura para o café perfeito no seu dia a dia.",
    status: "Próximo workshop",
    statusType: "featured",
    date: "Sábado, 12 de Setembro de 2026",
    isoDate: "2026-09-12T15:30:00-03:00",
    time: "15:30 às 18:00",
    location: "Dr. Coffee Station — Alpha Center, Resende/RJ",
    spots: "8 vagas disponíveis",
    price: "R$ 95,00 por pessoa",
    description:
      "Aprenda técnicas práticas para transformar a sua rotina de café em casa. Vamos abordar moagem correta, calibração da proporção água:café, qualidade da água e truques para extrair o melhor de cada grão.",
    highlights: [
      "Prática nos métodos V60, Aeropress e Melitta",
      "Como escolher e armazenar grãos especiais em casa",
      "Dicas de moagem e moedores manuais vs elétricos",
    ],
    image: "/images/cardapio-cappuccino.png",
    imageAlt: "Barista preparando café na Dr. Coffee Station",
    whatsappMessage: "Olá! Gostaria de informações sobre o workshop Barista Caseiro do dia 12/09.",
  },
  {
    id: "harmonizacao-doces-e-cafes",
    title: "Harmonização: Cafés Especiais & Confeitaria",
    tagline: "Uma jornada gustativa combinando acidez e doçura com itens exclusivos da nossa vitrine.",
    status: "Inscrições abertas",
    statusType: "open",
    date: "Sábado, 26 de Setembro de 2026",
    isoDate: "2026-09-26T16:00:00-03:00",
    time: "16:00 às 18:00",
    location: "Dr. Coffee Station — Alpha Center, Resende/RJ",
    spots: "12 vagas disponíveis",
    price: "R$ 110,00 por pessoa",
    description:
      "Entenda a ciência e a arte por trás das harmonizações por contraste e por semelhança. Combinaremos cafés filtrados e espressos com tortas, toasts e doces preparados na cafeteria.",
    highlights: [
      "Degustação guiada de 3 cafés + 3 acompanhamentos",
      "Explicação técnica de contrastes de sabor",
      "Lanche da tarde exclusivo em ambiente aconchegante",
    ],
    image: "/images/cardapio-cafe-da-manha.jpg",
    imageAlt: "Torta e café servidos na mesa da Dr. Coffee Station",
    whatsappMessage: "Olá! Quero me inscrever na Harmonização de Doces e Cafés no dia 26/09.",
  },
];

export const pastWorkshops: WorkshopItem[] = [
  {
    id: "introducao-aos-filtrados",
    title: "Introdução aos Métodos Filtrados",
    tagline: "Primeiros passos no universo dos cafés especiais e suas nuances.",
    status: "Realizado",
    statusType: "completed",
    date: "15 de Julho de 2026",
    isoDate: "2026-07-15T15:00:00-03:00",
    time: "15:00 às 17:00",
    location: "Dr. Coffee Station, Resende/RJ",
    spots: "Turma lotada",
    price: "Concluído",
    description:
      "Encontro focado em apresentar os principais métodos de extração (V60, Prensa Francesa e Hario Drip) para entusiastas iniciantes.",
    highlights: ["Degustação comparativa", "Apostila digital de métodos"],
    image: "/images/cardapio-gelado.png",
    imageAlt: "Turma praticando métodos filtrados na Dr. Coffee Station",
    whatsappMessage: "Olá! Gostaria de saber quando haverá nova edição do workshop Introdução aos Filtrados.",
  },
  {
    id: "cremosidade-do-cappuccino",
    title: "Vaporização & Cremosidade do Cappuccino",
    tagline: "Técnica de vaporização de leite e preparo de bebidas cremosas.",
    status: "Realizado",
    statusType: "completed",
    date: "28 de Junho de 2026",
    isoDate: "2026-06-28T16:00:00-03:00",
    time: "16:00 às 18:30",
    location: "Dr. Coffee Station, Resende/RJ",
    spots: "Turma lotada",
    price: "Concluído",
    description:
      "Workshop prático no balcão da cafeteria com foco na textura perfeita da microespuma de leite e preparo equilibrado do cappuccino.",
    highlights: ["Prática individual no steamer", "Degustação de recepção"],
    image: "/images/sobre-cappuccinos.png",
    imageAlt: "Cappuccino cremoso preparado durante o workshop",
    whatsappMessage: "Olá! Gostaria de entrar na fila de espera para o próximo workshop de Cappuccino e Vaporização.",
  },
  {
    id: "sensorial-e-aromas-do-cafe",
    title: "Encontro Sensorial & Aromas do Café",
    tagline: "Treinamento de memória olfativa com o kit de aromas Le Nez du Café.",
    status: "Realizado",
    statusType: "completed",
    date: "10 de Maio de 2026",
    isoDate: "2026-05-10T14:30:00-03:00",
    time: "14:30 às 17:00",
    location: "Dr. Coffee Station, Resende/RJ",
    spots: "Turma lotada",
    price: "Concluído",
    description:
      "Exercícios práticos de percepção aromática (frutados, florais, achocolatados e amadeirados) seguidos de cupping cego de grãos brasileiros.",
    highlights: ["Uso do kit sensorial", "Cupping cego interativo"],
    image: "/images/cardapio-sanduiche.png",
    imageAlt: "Participantes analisando aromas de cafés especiais",
    whatsappMessage: "Olá! Gostaria de receber aviso sobre o próximo Encontro Sensorial.",
  },
];

export const workshopGallery: WorkshopGalleryItem[] = [
  {
    src: "/images/workshop-02.jpeg",
    alt: "Turma e apresentação durante workshop na Dr. Coffee Station",
    title: "Encontro & Prática",
    caption: "Momentos reais dos nossos workshops presenciais no Alpha Center.",
  },
  {
    src: "/images/workshop-04-blur.jpeg",
    alt: "Demonstração técnica de café especial no workshop",
    title: "Técnica & Conhecimento",
    caption: "Aprendizado prático conduzido de perto pela nossa equipe.",
    objectPosition: "center 88%",
  },
  {
    src: "/images/Workshop (1).jpeg",
    alt: "Participantes durante encontro prático de café especial",
    title: "Oficina na Prática",
    caption: "Troca de experiências e preparo guiado na Dr. Coffee Station.",
  },
  {
    src: "/images/Workshop (2).jpeg",
    alt: "Momentos do workshop de cafés especiais em Resende",
    title: "Cultura do Café",
    caption: "Aprendizado leve e próximo em cada turma.",
    objectPosition: "center 15%",
  },
  {
    src: "/images/workshop-certificado-01.jpg",
    alt: "Turma celebrando com certificados em frente à Dr. Coffee Station",
    title: "Certificação na Estação",
    caption: "Mais uma turma concluindo a jornada no café especial.",
    objectPosition: "center 30%",
  },
  {
    src: "/images/workshop-certificado-02.jpg",
    alt: "Participantes reunidos com seus certificados do workshop Dr. Coffee",
    title: "Turma Formada",
    caption: "Conhecimento compartilhado, prática e boas memórias.",
    objectPosition: "center 30%",
  },
  {
    src: "/images/workshop-certificado-03.jpg",
    alt: "Alunos com certificados em frente à cafeteria Dr. Coffee",
    title: "Conquista & Experiência",
    caption: "Cada encontro termina com novas técnicas e muitas histórias.",
    objectPosition: "center 25%",
  },
];

export function isWorkshopPast(isoDate: string): boolean {
  return new Date(isoDate).getTime() < Date.now();
}

export function getWorkshopDisplayStatus(item: WorkshopItem): {
  label: string;
  type: "featured" | "open" | "completed";
  isPast: boolean;
} {
  const isPast = item.statusType === "completed" || isWorkshopPast(item.isoDate);
  if (isPast) {
    return { label: "Finalizado", type: "completed", isPast: true };
  }
  return { label: item.status, type: item.statusType, isPast: false };
}

export function buildWhatsAppWorkshopUrl(message: string): string {
  return `${siteConfig.whatsapp.url}&text=${encodeURIComponent(message)}`;
}
