"use client";

import { useState, useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";
import { testimonialsDataEs, testimonialsDataEn, GOOGLE_REVIEWS_URL } from "./data/testimonialsData";
import TestimonialCard from "./TestimonialCard/TestimonialCard";
import "./Testimonials.css";
import { motion } from "framer-motion";
import Image from "next/image";
import emblem from "./assets/googleEmblem.png";
import starSvg from "./assets/star.svg";

function getCurrentLocale() {
  if (typeof window === "undefined") return "es"; // Default en SSR

  const pathname = window.location.pathname;
  if (pathname.startsWith('/en')) return "en";
  if (pathname.startsWith('/es')) return "es";

  const cookies = document.cookie.split(';');
  const localeCookie = cookies.find(cookie =>
    cookie.trim().startsWith('NEXT_LOCALE=')
  );
  if (localeCookie) {
    return localeCookie.split('=')[1].trim();
  }

  const commonCookies = ['locale', 'lang', 'language'];
  for (const cookieName of commonCookies) {
    const cookie = cookies.find(c => c.trim().startsWith(`${cookieName}=`));
    if (cookie) {
      const value = cookie.split('=')[1].trim();
      if (value === 'en' || value === 'es') return value;
    }
  }

  try {
    const storedLocale = localStorage.getItem('locale') || localStorage.getItem('language');
    if (storedLocale === 'en' || storedLocale === 'es') return storedLocale;
  } catch (e) {
    // localStorage might not be available
  }

  return "es";
}

const copy = {
  es: {
    eyebrow: "Reseñas verificadas",
    heading: "Lo que dicen en Google",
    subheading: "131 reseñas reales de clientes en Google, con una calificación promedio de 5.0",
    verified: "Reseña verificada en Google",
    cta: "Ver todas las reseñas en Google",
    hint: "Desliza para leer más reseñas",
    prev: "Reseña anterior",
    next: "Reseña siguiente"
  },
  en: {
    eyebrow: "Verified reviews",
    heading: "What people say on Google",
    subheading: "131 real customer reviews on Google, averaging a 5.0 rating",
    verified: "Review verified on Google",
    cta: "See all reviews on Google",
    hint: "Swipe to read more reviews",
    prev: "Previous review",
    next: "Next review"
  }
};

function Testimonials() {
  const [currentLocale, setCurrentLocale] = useState("es");
  const trackRef = useRef(null);
  const trackedRef = useRef(false);
  const [current, setCurrent] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const [hasSwiped, setHasSwiped] = useState(false);

  useEffect(() => {
    const detectLocale = () => setCurrentLocale(getCurrentLocale());
    detectLocale();

    window.addEventListener('popstate', detectLocale);
    window.addEventListener('localeChange', detectLocale);
    return () => {
      window.removeEventListener('popstate', detectLocale);
      window.removeEventListener('localeChange', detectLocale);
    };
  }, []);

  const testimonialsData = currentLocale === "en" ? testimonialsDataEn : testimonialsDataEs;
  const t = copy[currentLocale] ?? copy.es;

  if (testimonialsData.length === 0) {
    return null;
  }

  const total = testimonialsData.length;

  const stepSize = () => {
    const el = trackRef.current;
    const card = el?.firstElementChild;
    if (!el || !card) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  };

  // Una sola vez por visita: avisa a Analytics/Clarity que la persona pasó de la primera reseña
  const trackMove = (method) => {
    setHasSwiped(true);
    if (trackedRef.current) return;
    trackedRef.current = true;
    trackEvent("reviews_swipe", { swipe_method: method });
  };

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    setAtEnd(end);
    const step = stepSize();
    if (end) setCurrent(total - 1);
    else if (step) setCurrent(Math.min(total - 1, Math.round(el.scrollLeft / step)));
    if (el.scrollLeft > 20) trackMove("swipe");
  };

  const goTo = (direction) => {
    trackRef.current?.scrollBy({ left: direction * stepSize(), behavior: "smooth" });
    trackMove("arrow");
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
  };

  const arrowClass =
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#827B71] bg-black/70 text-2xl leading-none text-white backdrop-blur transition hover:border-BgOrange hover:text-BgOrange sm:flex";

  const cardVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <section className="testimonials_container relative w-full py-16 px-4 md:px-10">
      <div className="absolute inset-0 bg-black bg-opacity-85"></div>
      <div className="relative z-10 w-full min-w-0 max-w-6xl mx-auto flex flex-col items-center">
        <span className="text-BgOrange uppercase tracking-widest text-sm font-medium">{t.eyebrow}</span>
        <h2 className="text-white text-3xl md:text-4xl font-semibold mt-2 text-center">{t.heading}</h2>

        <div className="flex items-center gap-x-2 mt-4">
          <Image src={emblem} width={24} height={24} alt="Google" />
          <span className="text-white font-medium">5.0</span>
          <span className="flex gap-x-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Image key={i} src={starSvg} width={16} height={16} alt="star-icon" />
            ))}
          </span>
        </div>
        <p className="text-TextSecondary-100/80 text-sm md:text-base mt-2 text-center max-w-xl">
          {t.subheading}
        </p>

        <div className="relative mt-10 w-full">
        <motion.div
          ref={trackRef}
          onScroll={onScroll}
          className="reviews-track flex w-full snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {testimonialsData.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={cardVariants}
              className="w-[85%] flex-shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
            >
              <TestimonialCard
                name={testimonial.name}
                avatar={testimonial.avatar}
                review={testimonial.review}
                date={testimonial.date}
                rating={testimonial.rating}
                photos={testimonial.photos}
                googleUrl={testimonial.googleUrl}
                verifiedLabel={t.verified}
              />
            </motion.div>
          ))}
        </motion.div>

        {total > 1 && current > 0 && (
          <button type="button" onClick={() => goTo(-1)} aria-label={t.prev} className={`${arrowClass} -left-3 md:-left-5`}>
            ‹
          </button>
        )}
        {total > 1 && !atEnd && (
          <button type="button" onClick={() => goTo(1)} aria-label={t.next} className={`${arrowClass} -right-3 md:-right-5`}>
            ›
          </button>
        )}
        </div>

        {total > 1 && (
          <div className="mt-5 flex items-center gap-x-3">
            <span className="text-xs font-semibold tracking-wide text-white/70">
              {current + 1} / {total}
            </span>
            <div className="h-1 w-32 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-BgOrange transition-all duration-300"
                style={{ width: `${((current + 1) / total) * 100}%` }}
              />
            </div>
          </div>
        )}

        {total > 1 && (
          <p
            className={`mt-3 flex items-center gap-2 text-sm text-white/70 transition-opacity duration-500 sm:hidden ${
              hasSwiped ? "opacity-0" : "opacity-100"
            }`}
            aria-hidden={hasSwiped}
          >
            {t.hint} <span className="reviews-hint-arrow">→</span>
          </p>
        )}

        <a
          href={GOOGLE_REVIEWS_URL}
          data-cta="home_google_reviews"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-x-2 text-white border border-[#827B71] rounded-full px-6 py-3 hover:border-BgOrange hover:text-BgOrange transition-colors"
        >
          <Image src={emblem} width={18} height={18} alt="" />
          {t.cta}
        </a>
      </div>
    </section>
  );
}

export default Testimonials;
