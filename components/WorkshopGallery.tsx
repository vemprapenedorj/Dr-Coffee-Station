"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { workshopGallery } from "@/content/workshops";

export function WorkshopGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const previousSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? workshopGallery.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === workshopGallery.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isPaused) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev === workshopGallery.length - 1 ? 0 : prev + 1));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isVisible, isPaused, currentIndex]);

  const currentItem = workshopGallery[currentIndex];

  return (
    <section
      ref={sectionRef}
      className="workshop-gallery-section"
      aria-label="Galeria de fotos dos workshops e encontros"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="workshop-gallery-heading">
        <p className="eyebrow">REGISTROS DOS ENCONTROS</p>
        <h2>Galeria de fotos & momentos</h2>
        <p>Confira um pouco da atmosfera, práticas e encontros já realizados na Dr. Coffee Station.</p>
      </div>

      <div className="workshop-gallery-container">
        <div className="workshop-gallery-viewport" aria-live="polite">
          <figure className="workshop-gallery-slide">
            <div className="workshop-gallery-image-wrap">
              <Image
                src={currentItem.src}
                alt={currentItem.alt}
                fill
                sizes="(max-width: 850px) 100vw, 75vw"
                className="workshop-gallery-image"
                style={{ objectPosition: currentItem.objectPosition ?? "center" }}
              />
            </div>
            <figcaption className="workshop-gallery-caption">
              <span>{currentItem.title}</span>
              <p>{currentItem.caption}</p>
            </figcaption>
          </figure>
        </div>

        <button
          className="workshop-gallery-btn workshop-gallery-btn--prev"
          type="button"
          onClick={previousSlide}
          aria-label="Exibir imagem anterior da galeria"
          style={{ display: "grid", placeItems: "center", padding: 0 }}
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ display: "block" }}
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          className="workshop-gallery-btn workshop-gallery-btn--next"
          type="button"
          onClick={nextSlide}
          aria-label="Exibir próxima imagem da galeria"
          style={{ display: "grid", placeItems: "center", padding: 0 }}
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ display: "block" }}
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>

        <div className="workshop-gallery-dots">
          {workshopGallery.map((item, index) => (
            <button
              key={item.src}
              type="button"
              className={`workshop-gallery-dot${index === currentIndex ? " active" : ""}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Ir para a foto ${index + 1}: ${item.title}`}
              aria-current={index === currentIndex ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
