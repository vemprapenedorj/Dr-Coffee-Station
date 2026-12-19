import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a proposta da Dr. Coffee Station: café especial, acolhimento e boas pausas no Alpha Center, em Resende.",
  alternates: { canonical: "/sobre" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/sobre",
    siteName: siteConfig.name,
    title: "Sobre a Dr. Coffee Station",
    description:
      "Conheça a proposta da Dr. Coffee Station: café especial, acolhimento e boas pausas no Alpha Center, em Resende.",
    images: [
      {
        url: "/images/sobre-cappuccinos.png",
        width: 1774,
        height: 887,
        alt: "Cappuccinos preparados na Dr. Coffee Station",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sobre a Dr. Coffee Station",
    description:
      "Café especial, acolhimento e boas pausas no Alpha Center, em Resende.",
    images: ["/images/sobre-cappuccinos.png"],
  },
};

const values = [
  {
    number: "01",
    title: "Cuidado",
    description:
      "Cada detalhe da experiência é pensado para que a pausa seja leve, acolhedora e cheia de sabor.",
  },
  {
    number: "02",
    title: "Qualidade",
    description:
      "Bons grãos, preparo atento e escolhas que valorizam o café servido em cada xícara.",
  },
  {
    number: "03",
    title: "Encontro",
    description:
      "Um café pode acompanhar conversas, começos de manhã e momentos que merecem um pouco mais de tempo.",
  },
];

export default function SobrePage() {
  return (
    <main className="about-page" id="conteudo">
      <section className="about-hero">
        <div className="about-hero__copy">
          <p className="eyebrow">SOBRE A DR. COFFEE STATION</p>
          <h1>Um café para acolher bons momentos.</h1>
          <p>
            A Dr. Coffee Station nasce do carinho pelo café bem preparado e pela
            experiência que existe ao redor de cada xícara.
          </p>
        </div>
        <div className="about-hero__image">
          <div className="about-hero__image-panel">
            <Image
              src="/images/sobre-cappuccinos.png"
              alt="Dois cappuccinos preparados na Dr. Coffee Station"
              fill
              sizes="(max-width: 850px) calc(100vw - 40px), 52vw"
              style={{ objectPosition: "center 48%" }}
              priority
              fetchPriority="high"
            />
          </div>
          <div className="about-hero__image-panel">
            <Image
              src="/images/cardapio-cappuccino.png"
              alt="Cappuccino cremoso servido na Dr. Coffee Station"
              fill
              sizes="(max-width: 850px) calc(100vw - 40px), 52vw"
              style={{ objectPosition: "center 54%" }}
            />
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story__heading">
          <p className="eyebrow">NOSSA HISTÓRIA</p>
          <h2>Do sonho em família ao café especial em Resende.</h2>
        </div>
        <div className="about-story__copy">
          <p>
            A Dr. Coffee Station nasceu em família, de uma vontade simples: trazer
            para Resende uma experiência de café especial que a região ainda não
            conhecia.
          </p>
          <p>
            O que começou como um sonho cresceu com estudo, prática e muita xícara
            servida. Ampliamos nosso conhecimento, abrimos uma loja maior e, hoje,
            sob o comando de Victor, seguimos com o mesmo propósito do primeiro dia:
            educar e criar experiências que aproximam as pessoas do universo do
            café especial.
          </p>
        </div>
      </section>

      <section className="about-values" aria-labelledby="valores-title">
        <div className="about-values__intro">
          <h2 id="valores-title" style={{ maxWidth: "none", whiteSpace: "nowrap", fontSize: "clamp(34px, 3.6vw, 56px)" }}>
            O essencial está nos detalhes.
          </h2>
        </div>
        <div className="about-values__grid">
          {values.map((value) => (
            <article key={value.number}>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-visual">
        <div className="about-visual__image">
          <Image
            src="/images/sobre-fachada.png"
            alt="Fachada da Dr. Coffee Station no Alpha Center"
            fill
            sizes="(max-width: 850px) 100vw, 58vw"
          />
        </div>
        <div className="about-visual__quote">
          <span aria-hidden="true">“</span>
          <blockquote>
            Todo dia é uma boa oportunidade para tomar um café bem feito.
          </blockquote>
          <p>Dr. Coffee Station</p>
        </div>
      </section>

      <section className="institutional-cta">
        <p className="eyebrow">VIVA A EXPERIÊNCIA</p>
        <h2>Escolha o sabor da sua próxima pausa.</h2>
        <div>
          <Link className="button button-light" href="/cardapio">
            Ver cardápio
          </Link>
          <a className="button outline-light" href={siteConfig.mapsUrl} target="_blank" rel="noreferrer">
            Planejar uma visita
          </a>
        </div>
      </section>
    </main>
  );
}
