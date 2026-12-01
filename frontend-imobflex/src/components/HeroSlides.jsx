"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

const photos = [
  ["/hero.jpg", "Sala iluminada com sofás e janelas amplas"],
  ["/regions-abc.jpg", "Casa com fachada contemporânea e piscina"],
  ["/regions-interior.jpg", "Quarto com janelas do piso ao teto"],
];

export default function HeroSlides() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing || reduced) return;
    const timer = window.setInterval(() => {
      if (!document.hidden)
        setIndex((current) => (current + 1) % photos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [playing, reduced]);

  const [src, alt] = photos[index];
  return (
    <div className="hero-photo home-hero-photo">
      <img src={src} alt={alt} fetchPriority={index === 0 ? "high" : "auto"} />
      <div className="photo-caption">
        Abra espaço para o que vem.
        <br />
        <small>Imagem ilustrativa</small>
      </div>
      {!reduced && (
        <button
          type="button"
          className="hero-slide-control"
          onClick={() => setPlaying(!playing)}
          aria-label={
            playing ? "Pausar fotos do banner" : "Retomar fotos do banner"
          }
        >
          {playing ? (
            <Pause size={18} aria-hidden="true" />
          ) : (
            <Play size={18} aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
