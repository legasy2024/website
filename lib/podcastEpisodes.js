// Episodios del podcast leídos automáticamente de la lista «Legassy Podcast» en YouTube.
// Se ejecuta en el servidor: los episodios vienen en el HTML (Google los puede leer)
// y se refrescan cada 10 minutos. Para publicar un capítulo basta con subirlo a YouTube
// y agregarlo a esa lista.
//
// El feed de YouTube solo trae los 15 videos más recientes de la lista. Para que los
// capítulos viejos no desaparezcan, se combinan con content/podcast/episodes-archive.json
// (copia de respaldo; conviene actualizarla cuando la lista pase de ~15 capítulos).
import archive from "@/content/podcast/episodes-archive.json";

export const PODCAST_PLAYLIST_ID = "PLjcDOmOf981-ZTfOXxLIQPXzDun1RUHk-";
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?playlist_id=${PODCAST_PLAYLIST_ID}`;

function decodeXml(text = "") {
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&amp;/g, "&");
}

function readTag(block, tag) {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return match ? decodeXml(match[1]).trim() : "";
}

function parseFeed(xml) {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
    .map(([, block]) => ({
      youtubeId: readTag(block, "yt:videoId"),
      title: readTag(block, "title"),
      published: readTag(block, "published"),
      description: readTag(block, "media:description"),
    }))
    .filter((episode) => episode.youtubeId && episode.published);
}

// Deja solo los párrafos de resumen: corta en «Síguenos», redes, enlaces o hashtags.
function cleanDescription(text = "") {
  const kept = [];
  for (const paragraph of text.split(/\n\s*\n/)) {
    const p = paragraph.trim();
    if (!p) continue;
    if (/📲|https?:\/\/|^\/|^#|Suscríbete|Síguenos/i.test(p)) break;
    kept.push(p.replace(/\s+/g, " "));
  }
  return kept.join("\n\n");
}

// «nos acompaña Alexis Cuervo», «nos sentamos con Camilo Fernández», «junto a May, Leo y Camilo»
const NAME = "[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+(?: [A-ZÁÉÍÓÚÑ][a-záéíóúñü]+){0,2}";
const GUEST_RE = new RegExp(
  `(?:\\bcon|acompaña|acompañó|junto a) (${NAME}(?:(?:, | y )${NAME})*)`
);
function guessGuest(description = "") {
  const match = description.match(GUEST_RE);
  return match ? match[1] : null;
}

function formatDate(iso, locale) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-CO", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "America/Bogota",
  }).format(date);
}

async function fetchFeed() {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: 600 } });
    if (!res.ok) return [];
    return parseFeed(await res.text());
  } catch {
    return [];
  }
}

export async function getPodcastEpisodes(locale = "es") {
  const byId = new Map(archive.map((episode) => [episode.youtubeId, episode]));
  for (const episode of await fetchFeed()) byId.set(episode.youtubeId, episode);

  const chronological = [...byId.values()].sort((a, b) =>
    a.published.localeCompare(b.published)
  );

  return chronological
    .map((episode, index) => {
      const summary = cleanDescription(episode.description);
      return {
        id: episode.youtubeId,
        youtubeId: episode.youtubeId,
        number: String(index + 1),
        title: episode.title.trim(),
        description: summary,
        published: episode.published,
        date: formatDate(episode.published, locale),
        image: `https://i.ytimg.com/vi/${episode.youtubeId}/hqdefault.jpg`,
        watchLink: `https://www.youtube.com/watch?v=${episode.youtubeId}&list=${PODCAST_PLAYLIST_ID}`,
        guest: guessGuest(summary),
      };
    })
    .reverse();
}
