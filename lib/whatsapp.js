/**
 * Enlaces de WhatsApp del sitio.
 *
 * El primer mensaje dice desde qué página escribe la persona: así el estudio sabe en el chat
 * si llegó por la web en inglés, por un artículo o por la página de viajeros.
 */
export const WHATSAPP_NUMBER = "573103110611";

const PAGES_EN = {
  "": "website",
  "tattoo-trip": "tattoo trip page",
  portfolio: "portfolio page",
  piercing: "piercing page",
  contact: "contact page",
  about: "about page",
  academy: "academy page",
  podcast: "podcast page",
  blog: "blog",
};

export function waLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Mensaje general según la página. En español se mantiene el texto de siempre. */
export function pageMessage(pathname = "") {
  const [locale, page = ""] = pathname.split("/").filter(Boolean);
  if (locale !== "en") return "Hola! Vengo de la página web, quisiera tener más información";
  if (page === "academy") return "Hi! I'm writing from your academy page and I'd like more information.";
  if (page === "piercing") return "Hi! I'm writing from your piercing page and I'd like more information.";
  const from = PAGES_EN[page] || "website";
  return `Hi! I'm writing from your ${from} and I'd like a free quote for a tattoo. My idea is: `;
}
