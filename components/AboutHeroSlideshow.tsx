"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export interface HeroSlide {
  src: string;
  alt: string;
  objectPosition?: string;
}

const defaultSlides: HeroSlide[] = [
  {
    src: "/images/sobre-01-segunda.jpg",
    alt: "Segunda — Café Coado na Dr. Coffee Station",
    objectPosition: "center",
  },
  {
    src: "/images/sobre-02-terca.jpg",
    alt: "Terça — Matcha Caramelo na Dr. Coffee Station",
    objectPosition: "center",
  },
  {
    src: "/images/sobre-03-quarta.jpg",
    alt: "Quarta — Cappuccino Italiano na Dr. Coffee Station",
    objectPosition: "center",
  },
  {
    src: "/images/sobre-04-quinta.jpg",
    alt: "Quinta — Suco de Amora na Dr. Coffee Station",
    objectPosition: "center",
  },
  {
    src: "/images/sobre-05-sexta.jpg",
    alt: "Sexta — Matcha Geleia de Morango na Dr. Coffee Station",
    objectPosition: "center",
  },
  {
    src: "/images/sobre-06-sabado.jpg",
    alt: "Sábado — Espresso Tônica na Dr. Coffee Station",
    objectPosition: "center",
  },
];

export function AboutHeroSlideshow({ slides = defaultSlides }: { slides?: HeroSlide[] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <div
      className="about-hero__image"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        position: "relative",
        overflow: "hidden",
        display: "block",
        minHeight: "480px",
        boxShadow: "14px 14px 0 #e6dbc9",
        background: "#d9ccb9",
      }}
      aria-label="Galeria de fotos da Dr. Coffee Station"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          aria-hidden={index !== current}
          style={{
            position: "absolute",
            inset: 0,
            opacity: index === current ? 1 : 0,
            transition: "opacity 0.55s ease",
            pointerEvents: index === current ? "auto" : "none",
          }}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="(max-width: 850px) calc(100vw - 40px), 52vw"
            style={{
              objectFit: "cover",
              objectPosition: slide.objectPosition ?? "center",
            }}
            priority={index === 0}
          />
        </div>
      ))}

      {slides.length > 1 && (
        <div
          style={{
            position: "absolute",
            bottom: "18px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "8px",
            zIndex: 2,
          }}
        >
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setCurrent(index)}
              aria-label={`Ver foto ${index + 1}`}
              aria-current={index === current ? "true" : undefined}
              style={{
                width: index === current ? "22px" : "8px",
                height: "8px",
                borderRadius: "999px",
                border: 0,
                padding: 0,
                cursor: "pointer",
                background: index === current ? "#fffaf1" : "rgba(255, 250, 241, 0.52)",
                transition: "all 0.25s ease",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
