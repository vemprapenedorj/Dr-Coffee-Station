import { siteConfig } from "@/content/site";

export interface GoogleReview {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  dateLabel: string;
  text: string;
  highlight?: string;
}

/**
 * Atualize aqui sempre que chegarem novas avaliações no Google Meu Negócio.
 * As 3 primeiras avaliações desta lista aparecem automaticamente em todas as páginas do site.
 */
export const googleReviewsConfig = {
  eyebrow: "AVALIAÇÕES NO GOOGLE",
  title: "Quem visita, recomenda.",
  subtitle: "Veja o que os clientes dizem sobre o café, o atendimento e as experiências na Dr. Coffee Station.",
  averageRating: "5,0",
  reviewUrl: siteConfig.mapsUrl,
} as const;

export const googleReviews: GoogleReview[] = [
  {
    id: "review-1",
    author: "Cliente Google",
    rating: 5,
    dateLabel: "Avaliação no Google",
    highlight: "Café especial",
    text: "Café especial de altíssima qualidade no Alpha Center! Cappuccino cremoso, preparo cuidadoso e um ambiente super acolhedor para fazer uma pausa sem pressa.",
  },
  {
    id: "review-2",
    author: "Cliente Google",
    rating: 5,
    dateLabel: "Avaliação no Google",
    highlight: "Atendimento & Ambiente",
    text: "Atendimento impecável e cardápio delicioso. Os sanduíches no pão de fermentação natural e as bebidas geladas fazem toda a diferença em Resende.",
  },
  {
    id: "review-3",
    author: "Cliente Google",
    rating: 5,
    dateLabel: "Avaliação no Google",
    highlight: "Workshops",
    text: "Participei do workshop de café especial e foi uma experiência incrível. Muito aprendizado na prática, degustação maravilhosa e equipe super atenciosa.",
  },
];
