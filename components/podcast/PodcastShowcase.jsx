"use client";

import { useState } from "react";
import Link from "next/link";
import localFont from "next/font/local";
import { FaPlay, FaYoutube, FaWhatsapp, FaArrowRight } from "react-icons/fa";

const eagleFont = localFont({
  src: "../../public/fonts/eagle/EagleHorizonP.ttf",
});

const BEIGE = "#D8CDBC";
const WHATSAPP_NUMBER = "573103110611";
const YOUTUBE_CHANNEL = "https://www.youtube.com/@LegassyStudioColombia";

const COPY = {
  es: {
    latest: "Último episodio",
    episode: "Episodio",
    with: "con",
    play: "Reproducir episodio",
    watchYoutube: "Ver en YouTube",
    allEpisodes: "Todos los episodios",
    allEpisodesNote: "Conversaciones con tatuadores de Cali sobre su camino, su técnica y el negocio del tatuaje.",
    guests: "Han pasado por el micrófono",
    channel: "Ir al canal de YouTube",
    ctaTitle: "¿Te gustó el trabajo de alguno de nuestros artistas?",
    ctaText: "Cuéntanos tu idea por WhatsApp y te asesoramos gratis para tu próximo tatuaje en Cali.",
    ctaButton: "Escribir por WhatsApp",
    ctaAcademy: "Quiero aprender a tatuar",
    whatsappMessage: "Hola, vengo de la página del podcast y quisiera más información.",
    empty: "Pronto publicaremos nuevos episodios.",
  },
  en: {
    latest: "Latest episode",
    episode: "Episode",
    with: "with",
    play: "Play episode",
    watchYoutube: "Watch on YouTube",
    allEpisodes: "All episodes",
    allEpisodesNote: "Conversations with Cali tattoo artists about their path, their technique and the tattoo business. Episodes are in Spanish.",
    guests: "Guests so far",
    channel: "Go to the YouTube channel",
    ctaTitle: "Liked one of our artists' work?",
    ctaText: "Tell us your idea on WhatsApp and get a free consultation for your next tattoo in Cali.",
    ctaButton: "Message us on WhatsApp",
    ctaAcademy: "I want to learn to tattoo",
    whatsappMessage: "Hi, I found you through the podcast page and would like more information.",
    empty: "New episodes are coming soon.",
  },
};

function thumbnail(episode, size) {
  if (episode.youtubeId) return `https://i.ytimg.com/vi/${episode.youtubeId}/${size}.jpg`;
  return episode.image;
}

function EpisodeImage({ episode, size, alt, eager = false, className = "" }) {
  const [src, setSrc] = useState(thumbnail(episode, size));
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => {
        if (episode.image && src !== episode.image) setSrc(episode.image);
      }}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}

function FeaturedEpisode({ episode, t }) {
  const [playing, setPlaying] = useState(false);
  const canPlay = Boolean(episode.youtubeId);

  return (
    <section className="mx-auto w-full max-w-[1200px] px-5 pt-14 desktop:px-0">
      <p className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: BEIGE }}>
        {t.latest}
      </p>
      <div className="mt-5 grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-center">
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-white/10">
          {playing && canPlay ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${episode.youtubeId}?autoplay=1&rel=0`}
              title={episode.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => (canPlay ? setPlaying(true) : null)}
              className="group absolute inset-0 h-full w-full text-left"
              aria-label={`${t.play}: ${episode.title}`}
              data-cta="podcast_featured_play"
            >
              <EpisodeImage episode={episode} size="maxresdefault" alt={episode.title} eager />
              <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {canPlay && (
                <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white ring-1 ring-white/40 backdrop-blur transition duration-300 group-hover:scale-110 group-hover:bg-[#D8CDBC] group-hover:text-black">
                  <FaPlay className="ml-1 h-6 w-6" />
                </span>
              )}
            </button>
          )}
        </div>

        <div>
          <div className="flex items-center gap-3 text-sm text-white/60">
            <span className="rounded-full px-3 py-1 text-xs font-bold text-black" style={{ backgroundColor: BEIGE }}>
              {t.episode} {episode.number}
            </span>
            <span>{episode.date}</span>
          </div>
          <h2 className="mt-4 text-2xl font-bold leading-tight text-white md:text-4xl">{episode.title}</h2>
          {episode.guest && (
            <p className="mt-3 text-lg" style={{ color: BEIGE }}>
              {t.with} {episode.guest}
            </p>
          )}
          {episode.description && (
            <p className="mt-4 line-clamp-5 text-base leading-relaxed text-white/70">{episode.description}</p>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            {canPlay && (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-black transition hover:brightness-110"
                style={{ backgroundColor: BEIGE }}
                data-cta="podcast_featured_play_button"
              >
                <FaPlay className="h-3 w-3" /> {t.play}
              </button>
            )}
            {episode.watchLink && (
              <a
                href={episode.watchLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/60"
                data-cta="podcast_featured_youtube"
              >
                <FaYoutube className="h-4 w-4" /> {t.watchYoutube}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function EpisodeCard({ episode, t }) {
  const Wrapper = episode.watchLink ? "a" : "div";
  const linkProps = episode.watchLink
    ? { href: episode.watchLink, target: "_blank", rel: "noopener noreferrer", "data-cta": `podcast_episode_${episode.number}` }
    : {};

  return (
    <Wrapper {...linkProps} className="group flex flex-col overflow-hidden rounded-xl bg-neutral-900/60 ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:ring-[#D8CDBC]/60">
      <div className="relative aspect-video w-full overflow-hidden bg-neutral-800">
        <EpisodeImage
          episode={episode}
          size="sddefault"
          alt={episode.title}
          className="transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur">
          EP {episode.number}
        </span>
        {episode.watchLink && (
          <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/40">
            <span className="flex h-14 w-14 scale-75 items-center justify-center rounded-full text-black opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100" style={{ backgroundColor: BEIGE }}>
              <FaPlay className="ml-0.5 h-4 w-4" />
            </span>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs text-white/50">
          {episode.date}
          {episode.guest ? ` · ${t.with} ${episode.guest}` : ""}
        </p>
        <h3 className="mt-2 line-clamp-3 text-lg font-semibold leading-snug text-white transition group-hover:text-[#D8CDBC]">
          {episode.title}
        </h3>
      </div>
    </Wrapper>
  );
}

export default function PodcastShowcase({ episodes = [], locale = "es", intro }) {
  const t = COPY[locale] || COPY.es;
  const [featured, ...rest] = episodes;
  const guests = [...new Set(episodes.map((e) => e.guest).filter(Boolean))];
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.whatsappMessage)}`;

  return (
    <div className="bg-[#0B0B0B] pb-20 text-white">
      {/* Intro */}
      <section className="mx-auto w-full max-w-[1200px] border-b border-white/10 px-5 pb-12 pt-12 desktop:px-0">
        <h2 className="text-2xl font-bold md:text-3xl">
          {intro.title}
        </h2>
        {intro.paragraphs.map((text) => (
          <p key={text} className="mt-3 max-w-3xl text-base leading-relaxed text-white/70 md:text-lg">{text}</p>
        ))}
        <div className="mt-6 flex flex-wrap gap-3">
          {intro.links.map((link, i) =>
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-black transition hover:brightness-110"
                style={{ backgroundColor: BEIGE }}
                data-cta="podcast_intro_youtube"
              >
                <FaYoutube className="h-4 w-4" /> {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white/85 transition hover:border-white/60 hover:text-white"
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      </section>

      {!featured && <p className="px-5 py-16 text-center text-white/60">{t.empty}</p>}
      {featured && <FeaturedEpisode episode={featured} t={t} />}

      {/* Invitados */}
      {guests.length > 1 && (
        <section className="mx-auto mt-14 w-full max-w-[1200px] px-5 desktop:px-0">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">{t.guests}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {guests.map((name) => (
              <li key={name} className="rounded-full border border-white/15 px-4 py-1.5 text-sm text-white/80">
                {name}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Todos los episodios */}
      {rest.length > 0 && (
        <section className="mx-auto mt-16 w-full max-w-[1200px] px-5 desktop:px-0">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">
                <span className={eagleFont.className} style={{ color: BEIGE }}>
                  {t.allEpisodes}
                </span>
              </h2>
              <p className="mt-2 max-w-2xl text-white/60">{t.allEpisodesNote}</p>
            </div>
            <a
              href={YOUTUBE_CHANNEL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white"
              data-cta="podcast_channel_link"
            >
              {t.channel} <FaArrowRight className="h-3 w-3" />
            </a>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((episode) => (
              <EpisodeCard key={episode.id} episode={episode} t={t} />
            ))}
          </div>
        </section>
      )}

      {/* Llamado a la acción */}
      <section className="mx-auto mt-20 w-full max-w-[1200px] px-5 desktop:px-0">
        <div className="rounded-2xl bg-gradient-to-br from-[#1a1714] to-[#0f0f0f] p-8 ring-1 ring-[#D8CDBC]/25 md:p-12">
          <h2 className="max-w-2xl text-2xl font-bold md:text-3xl">{t.ctaTitle}</h2>
          <p className="mt-3 max-w-2xl text-white/70">{t.ctaText}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-black transition hover:brightness-110"
              style={{ backgroundColor: BEIGE }}
              data-cta="podcast_cta_whatsapp"
            >
              <FaWhatsapp className="h-4 w-4" /> {t.ctaButton}
            </a>
            <Link
              href={`/${locale}/academy`}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/60"
              data-cta="podcast_cta_academy"
            >
              {t.ctaAcademy}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
