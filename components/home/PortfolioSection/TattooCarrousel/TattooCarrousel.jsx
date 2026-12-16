import Image from "next/image";
import { imageByStyles } from "../data/imagesByStyle";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import "./TattooCarrousel.css";

// ✅ Función para eliminar tildes
function normalizeText(text) {
  return text
    ?.normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // Elimina tildes
    .toLowerCase()
    .replace(/\s+/g, "_"); // Reemplaza espacios por guiones bajos
}

// ✅ Mapeo de todos los estilos posibles a sus claves en imageByStyles
const styleKeyMap = {
  realism: "realismo",
  surrealism: "surrealismo",
  fine_line: "linea_fina",
  microrealism: "microrealismo",
  anime: "anime",
  pointillism: "puntillismo",
  realismo: "realismo",
  surrealismo: "surrealismo",
  linea_fina: "linea_fina",
  microrealismo: "microrealismo",
  puntillismo: "puntillismo",
  free_style: "libre",
  libre: "libre",
};

const COPY = {
  es: { hint: "Desliza para ver más trabajos", prev: "Foto anterior", next: "Foto siguiente" },
  en: { hint: "Swipe to see more work", prev: "Previous photo", next: "Next photo" },
};

const NUDGE_KEY = "portfolio_swipe_hint_seen";

function TattooCarrousel({ selectedStyle, locale = "es" }) {
  const defaultStyle = "realismo";
  const t = COPY[locale] || COPY.es;

  // ✅ Normalizamos y mapeamos el estilo
  const normalizedInput = normalizeText(selectedStyle);
  const normalizedStyle = styleKeyMap[normalizedInput] || defaultStyle;

  const images = imageByStyles[normalizedStyle] || [];
  const carouselRef = useRef(null);
  const nudgingRef = useRef(false);
  const trackedRef = useRef(new Set());
  const [current, setCurrent] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const [hasSwiped, setHasSwiped] = useState(false);

  const stepSize = () => {
    const el = carouselRef.current;
    const card = el?.firstElementChild;
    if (!el || !card) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  };

  // Una sola vez por estilo y visita (flecha o dedo, lo que pase primero): avisa a Analytics/Clarity que la persona pasó de la primera foto
  const trackMove = useCallback(
    (method) => {
      if (trackedRef.current.has(normalizedStyle)) return;
      trackedRef.current.add(normalizedStyle);
      trackEvent("portfolio_swipe", { portfolio_style: normalizedStyle, swipe_method: method });
    },
    [normalizedStyle]
  );

  useEffect(() => {
    if (carouselRef.current) carouselRef.current.scrollLeft = 0;
    setCurrent(0);
    setAtEnd(false);
  }, [normalizedStyle]);

  const onScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const step = stepSize();
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    setAtEnd(end);
    if (end) setCurrent(images.length - 1);
    else if (step) setCurrent(Math.min(images.length - 1, Math.round(el.scrollLeft / step)));
    if (!nudgingRef.current && el.scrollLeft > 20) {
      setHasSwiped(true);
      trackMove("swipe");
    }
  };

  const goTo = (direction) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * stepSize(), behavior: "smooth" });
    setHasSwiped(true);
    trackMove("arrow");
  };

  // Empujón: la primera vez que el carrusel aparece en pantalla, se corre un poco y vuelve
  useEffect(() => {
    const el = carouselRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem(NUDGE_KEY)) return;
    } catch {
      /* sin sessionStorage: igual se muestra */
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        try {
          sessionStorage.setItem(NUDGE_KEY, "1");
        } catch {
          /* nada */
        }
        if (el.scrollLeft > 0) return;
        nudgingRef.current = true;
        // Sin el "snap" mientras dura el empujón; si no, el navegador lo devuelve al instante
        el.style.scrollSnapType = "none";
        setTimeout(() => {
          el.scrollTo({ left: Math.min(90, stepSize() * 0.3), behavior: "smooth" });
          setTimeout(() => {
            el.scrollTo({ left: 0, behavior: "smooth" });
            setTimeout(() => {
              el.style.scrollSnapType = "";
              nudgingRef.current = false;
            }, 700);
          }, 700);
        }, 500);
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const total = images.length;
  const arrowClass =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-2xl leading-none text-white shadow-lg backdrop-blur transition hover:bg-black/75";

  return (
    <div className="mt-8">
      <div className="relative">
        <div
          ref={carouselRef}
          onScroll={onScroll}
          className="carousel-track flex w-full snap-x snap-mandatory gap-4 overflow-x-auto py-4 md:gap-8"
        >
          {images.map((src, index) => (
            <motion.div
              key={`${normalizedStyle}-${index}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-[34/43] w-[78%] flex-shrink-0 snap-start overflow-hidden rounded-lg shadow-md sm:w-[340px]"
            >
              <Image
                src={src}
                alt={`${normalizedStyle} tattoo ${index + 1}`}
                fill={true}
                sizes="(max-width: 640px) 78vw, 340px"
                priority={index < 2}
                loading={index < 2 ? undefined : "lazy"}
                quality={85}
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>

        {total > 1 && (
          <>
            <span className="pointer-events-none absolute right-3 top-7 z-10 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur">
              {current + 1} / {total}
            </span>
            {current > 0 && (
              <button type="button" onClick={() => goTo(-1)} aria-label={t.prev} className={`${arrowClass} left-2`}>
                ‹
              </button>
            )}
            {!atEnd && (
              <button type="button" onClick={() => goTo(1)} aria-label={t.next} className={`${arrowClass} right-2`}>
                ›
              </button>
            )}
          </>
        )}
      </div>

      {/* Barra de progreso */}
      {total > 1 && (
        <div className="mx-auto mt-2 h-1 w-32 overflow-hidden rounded-full bg-black/10">
          <div
            className="h-full rounded-full bg-TextBlack transition-all duration-300"
            style={{ width: `${((current + 1) / total) * 100}%` }}
          />
        </div>
      )}

      {/* Texto guía solo en celular, desaparece después del primer deslizamiento */}
      {total > 1 && (
        <p
          className={`mt-3 flex items-center justify-center gap-2 text-sm text-[#585858] transition-opacity duration-500 md:hidden ${
            hasSwiped ? "opacity-0" : "opacity-100"
          }`}
          aria-hidden={hasSwiped}
        >
          {t.hint} <span className="swipe-hint-arrow">→</span>
        </p>
      )}
    </div>
  );
}

export default TattooCarrousel;
