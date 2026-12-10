"use client";

import { Children, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Tab = { number: string; name: string };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Horizontal product carousel: native scroll-snap (swipe / trackpad),
 * prev/next buttons, product tabs and arrow-key navigation.
 * No autoplay; the visitor controls the movement.
 */
export default function ProductCarousel({ tabs, children }: { tabs: Tab[]; children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slides = Children.toArray(children);
  const total = slides.length;
  const [active, setActive] = useState(0);

  // Follow the slide that is actually in view (also after swipes / trackpad scrolls).
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { root: track, threshold: 0.6 },
    );
    Array.from(track.children).forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [total]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = (index + total) % total;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: target * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
    setActive(target);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  };

  return (
    <div className="product-carousel" role="region" aria-roledescription="carousel" aria-label="Productos MUNOP">
      <div className="carousel-tabs" aria-label="Seleccionar producto">
        {tabs.map((tab, i) => (
          <button
            key={tab.number}
            type="button"
            aria-current={i === active ? "true" : undefined}
            className={`carousel-tab${i === active ? " is-active" : ""}`}
            onClick={() => goTo(i)}
          >
            <span>PRODUCT / {tab.number}</span>
            <strong>{tab.name}</strong>
          </button>
        ))}
      </div>

      <div className="product-track" ref={trackRef} tabIndex={0} onKeyDown={onKeyDown}>
        {slides.map((slide, i) => (
          <div
            key={i}
            className="product-track-item"
            data-index={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${pad(i + 1)} de ${pad(total)}`}
          >
            {slide}
          </div>
        ))}
      </div>

      <div className="carousel-controls">
        <span className="carousel-count">
          {pad(active + 1)} <i>/</i> {pad(total)}
        </span>
        <div className="product-position" aria-hidden="true">
          <i style={{ width: `${((active + 1) / total) * 100}%` }} />
        </div>
        <div className="carousel-arrows">
          <button type="button" onClick={() => goTo(active - 1)} aria-label="Producto anterior">←</button>
          <button type="button" onClick={() => goTo(active + 1)} aria-label="Producto siguiente">→</button>
        </div>
      </div>
    </div>
  );
}
