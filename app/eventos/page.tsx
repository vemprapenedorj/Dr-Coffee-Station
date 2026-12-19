import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/StructuredData";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Estação de Café para Eventos e Casamentos em Resende e Sul Fluminense",
  description:
    "Leve a estação móvel de café especial com barista da Dr. Coffee Station para casamentos, eventos corporativos e feiras em Resende, Penedo, Itatiaia, Porto Real, Barra Mansa e Volta Redonda.",
  alternates: { canonical: "/eventos" },
};

const eventosJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Estação Móvel de Café Especial para Eventos",
      provider: {
        "@type": "CafeOrCoffeeShop",
        name: siteConfig.name,
        url: siteConfig.url,
        telephone: siteConfig.whatsapp.phone,
      },
      areaServed: [
        "Resende",
        "Penedo",
        "Itatiaia",
        "Porto Real",
        "Barra Mansa",
        "Volta Redonda",
      ],
      serviceType:
        "Coffee Bar e Barista para Casamentos, Eventos Corporativos e Feiras",
      description:
        "Estrutura móvel completa com barista profissional, grãos especiais selecionados e bebidas quentes e geladas preparadas na hora.",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "A Dr. Coffee Station oferece estação de café para casamentos e eventos?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sim. Levamos nossa estação móvel completa com barista profissional, grãos especiais e bebidas quentes e geladas para casamentos, eventos corporativos, inaugurações e feiras em Resende, Penedo, Itatiaia, Porto Real, Barra Mansa e Volta Redonda.",
          },
        },
        {
          "@type": "Question",
          name: "Como solicitar orçamento para levar a estação de café ao meu evento?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Basta falar diretamente pelo WhatsApp (21) 96475-5168 informando data, cidade e número estimado de convidados.",
          },
        },
      ],
    },
  ],
};

const eventWhatsAppUrl = `${siteConfig.whatsapp.url}&text=${encodeURIComponent(
  "Olá! Gostaria de solicitar um orçamento para levar a estação de café da Dr. Coffee Station para o meu evento.",
)}`;

const formats = [
  {
    number: "01",
    title: "Eventos Corporativos",
    description:
      "Coffee breaks, treinamentos, inaugurações e confraternizações com serviço de barista e café especial preparado na hora.",
  },
  {
    number: "02",
    title: "Casamentos & Celebrações",
    description:
      "Um toque acolhedor e marcante para aniversários, casamentos e festas particulares com bebidas quentes e geladas.",
  },
  {
    number: "03",
    title: "Feiras & Experiências",
    description:
      "Nossa estação móvel leva aroma, qualidade e atendimento próximo para ativações de marca e eventos ao ar livre.",
  },
];

const eventGallery = [
  {
    src: "/images/eventos-estacao.jpeg",
    alt: "Estação móvel de café especial da Dr. Coffee Station em eventos",
    title: "Estação Móvel",
    caption: "Nossa estrutura completa pronta para receber seus convidados.",
  },
  {
    src: "/images/Eventos (1).jpeg",
    alt: "Estação de café da Dr. Coffee Station em evento",
    title: "Preparo na Hora",
    caption: "Espresso e bebidas cremosas preparadas ao vivo pelo barista.",
  },
  {
    src: "/images/Eventos (2).jpeg",
    alt: "Detalhes do serviço de café em celebrações",
    title: "Experiência Sensorial",
    caption: "Aroma e cuidado em cada xícara servida no seu evento.",
  },
  {
    src: "/images/momentos.jpeg",
    alt: "Casal brindando em frente à estação Dr. Coffee Station",
    title: "Encontros Memoráveis",
    caption: "Um ponto de pausa e conversa para eventos corporativos e festas.",
    objectPosition: "center 22%",
  },
  {
    src: "/images/momentos (2).jpeg",
    alt: "Amigos brindando e desfrutando um momento de pausa ao ar livre",
    title: "Pausa & Descontração",
    caption: "Momentos de lazer, boas conversas e descanso para aproveitar sem pressa.",
  },
];

export default function EventosPage() {
  return (
    <main className="about-page" id="conteudo">
      <JsonLd data={eventosJsonLd} />
      <section className="about-hero">
        <div className="about-hero__copy">
          <p className="eyebrow">EVENTOS COM A ESTAÇÃO DE CAFÉ</p>
          <h1 style={{ marginBottom: "1.5rem" }}>O café especial da Dr. Coffee no seu evento.</h1>
          <p style={{ lineHeight: 1.75 }}>
            Levamos nossa estrutura móvel, grãos selecionados e preparo artesanal
            para transformar encontros corporativos, celebrações e feiras em uma
            experiência memorável.
          </p>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a
              className="button button-dark"
              href={eventWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              style={{ backgroundColor: "#7a583b", borderColor: "#7a583b" }}
            >
              Saiba mais
            </a>
            <Link className="button button-outline" href="/#localizacao">
              Ver localização <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "340px",
              aspectRatio: "9 / 16",
              borderRadius: "24px",
              overflow: "hidden",
              border: "1px solid var(--line)",
              background: "#26160c",
              boxShadow: "var(--shadow)",
            }}
          >
            <video
              src="/images/victor.drcoffee__2026-11-28T110202.000Z.mp4"
              poster="/images/eventos-estacao.jpeg"
              controls
              playsInline
              preload="metadata"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
          <p
            style={{
              maxWidth: "340px",
              textAlign: "center",
              fontSize: "14px",
              lineHeight: 1.55,
              color: "var(--muted)",
              margin: 0,
            }}
          >
            Confira como a nossa estação móvel funciona na prática em casamentos, eventos corporativos e celebrações.
          </p>
        </div>
      </section>

      <section className="about-values" aria-labelledby="formatos-eventos-title">
        <div className="about-values__intro">
          <h2 id="formatos-eventos-title" style={{ maxWidth: "none" }}>
            Uma estação adaptada ao seu momento.
          </h2>
        </div>
        <div className="about-values__grid">
          {formats.map((item) => (
            <article key={item.number}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="product-showcase"
        style={{ paddingTop: "var(--section-space)" }}
        aria-labelledby="galeria-eventos-title"
      >
        <div className="product-showcase__heading">
          <div>
            <p className="eyebrow">GALERIA DE EVENTOS</p>
            <h2 id="galeria-eventos-title">Momentos já vividos com a nossa estação.</h2>
          </div>
          <a
            className="text-link"
            href={eventWhatsAppUrl}
            target="_blank"
            rel="noreferrer"
          >
            Quero no meu evento <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="product-grid">
          {eventGallery.map((photo) => (
            <article className="product-card" key={photo.src}>
              <div className="product-card__image">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={760}
                  height={760}
                  sizes="(max-width: 620px) calc(100vw - 40px), (max-width: 980px) 50vw, 33vw"
                  style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
                />
              </div>
              <div className="product-card__copy">
                <h3>{photo.title}</h3>
                <p>{photo.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
