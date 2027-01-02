import Link from "next/link";
import Image from "next/image";
import TripForm from "@/components/tattoo-trip/TripForm";
import poseidonBackImg from "@/components/portfolio/assets/realismo/realismo3.jpg";
import hannyaBackImg from "@/components/home/LandingSection/assets/hero-espalda-hannya.jpg";
import lionSleeveImg from "@/components/portfolio/assets/realismo/realismo2.jpg";
import greekSleeveImg from "@/components/portfolio/assets/realismo/realismo10.jpg";

const medellinImages = [
  "/img/portfolio-blog/medellin/espalda-completa-medusa-templo.jpg",
  "/img/portfolio-blog/medellin/manga-completa-guerrero-casco.jpg",
  "/img/portfolio-blog/medellin/leopardo-mariposas-color.jpg",
];
const workImages = [poseidonBackImg, hannyaBackImg, lionSleeveImg, greekSleeveImg];

const SITE = "https://www.legassystudio.com";
const WA = "573103110611";

const copy = {
  en: {
    meta: {
      title: "Tattoo in Cali, Colombia | English-Speaking Studio | Legassy",
      description:
        "Getting a tattoo in Cali, Colombia? Legassy is a private studio in south Cali: English spoken, free WhatsApp quote, realism and fine line. Plan your trip.",
    },
    h1: "Tattoo in Cali, Colombia: plan your tattoo trip",
    intro:
      "Legassy Studio is a private tattoo studio in south Cali. Clients travel from abroad for custom realism, fine line, anime and more.",
    english: {
      tag: "English spoken",
      title: "Talk to us in English",
      text: "Pablo, our founder, speaks English. Plan your idea, your quote and your session dates in English on WhatsApp.",
    },
    cta: "Plan my tattoo trip on WhatsApp",
    waText: "Hi! I'm planning a trip to Cali and I'd like a free consultation for a tattoo. My travel dates are: ",
    workTitle: "Large-scale work from our studio in Cali",
    workText: "Full backs and full sleeves, all tattooed at our studio in south Cali.",
    workAlts: [
      "Full back realism tattoo of Poseidon, done at Legassy Studio in Cali, Colombia",
      "Full back Hannya mask tattoo, done at Legassy Studio in Cali, Colombia",
      "Full sleeve realism tattoo with a lion, done in Cali, Colombia",
      "Full sleeve realism tattoo of Greek gods, done at Legassy Studio in Cali",
    ],
    workCta: "See the full portfolio",
    costTitle: "How much does a tattoo cost in Colombia?",
    costText: [
      "There is no fixed price list, because every piece is custom. The price depends on four things: size, level of detail, placement on the body and how many sessions the piece needs.",
      "Send us your idea, the size and the placement, by form or on WhatsApp, and we'll give you a free quote before you book your flights, so you know the cost ahead of time.",
    ],
    costLink: { href: "/en/blog/how-much-does-a-tattoo-cost-in-cali-colombia", label: "Read the guide to tattoo prices in Cali" },
    stepsTitle: "How a tattoo trip to Cali works",
    steps: [
      { t: "Send your idea", p: "Message us on WhatsApp with references, placement, size and your travel dates. The consultation and the quote are free." },
      { t: "Plan it together", p: "We help you choose the right artist for your style and organize your session around the days you'll be in Cali." },
      { t: "Get tattooed in Cali", p: "A private studio in south Cali, near Mall Plaza. Open Monday to Saturday, 8am to 5pm." },
      { t: "Heal and fly home", p: "We explain the aftercare for your trip and Cali's warm, humid climate before you leave." },
    ],
    medellin: {
      title: "Visiting from Medellín?",
      photoAlts: [
        "Full back tattoo with Medusa, a Greek profile and a temple, Legassy Studio, Cali",
        "Full sleeve tattoo with a helmeted warrior and a bearded face, Legassy Studio, Cali",
        "Realism leopard tattoo with orange butterflies, Legassy Studio, Cali",
      ],
      text: "Cali is a direct flight away, a little over an hour. Send us your idea while you're still in Medellín and you'll have a plan, dates and a written quote before you buy the ticket.",
      cta: "Plan my trip from Medellín",
      waText: "Hi! I'm in Medellín and I'd like to plan a tattoo trip to Cali. My dates and idea are: ",
      link: { href: "/en/blog/medellin-to-cali-tattoo-itinerary", label: "See the 4-day itinerary" },
    },
    factsTitle: "Good to know before you travel",
    facts: [
      { k: "Language", v: "English and Spanish. Pablo, our founder, speaks English." },
      { k: "Airport", v: "Alfonso Bonilla Aragón International Airport (CLO) serves Cali." },
      { k: "Time zone", v: "Cali is on GMT-5 all year." },
      { k: "Address", v: "Calle 7 # 56 - 55, Pampa Linda, south Cali, near Mall Plaza and the Plaza de Toros." },
      { k: "Hours", v: "Monday to Saturday, 8am to 5pm." },
      { k: "Also at the studio", v: "Piercing, so you can plan both in the same visit." },
    ],
    reviewsTitle: "What travelers say",
    reviews: [
      { q: "I'm from Canada and I came all the way here to have my tattoo at this place! … I trust this place like family.", by: "Jasmin Brisson, Google review" },
      { q: "Having started out with a virtual appointment to propose my idea for my tattoo, I was able to ask questions and get set up with the right artist for my project.", by: "Javier Gallego, Google review" },
      { q: "Very professional, his artwork is outstanding, keeps all hygiene measures at top priority … surely will travel again back to get another art design.", by: "Felipe Rodriguez, Google review" },
    ],
    guidesTitle: "Guides for planning your trip",
    guides: [
      { href: "/en/blog/first-time-tattoo-tourist-read-this-before-booking", label: "First-time tattoo tourist? Read this before you book" },
      { href: "/en/blog/cali-vs-medellin-for-a-tattoo-trip", label: "Cali vs. Medellín for a tattoo" },
      { href: "/en/blog/things-to-do-in-cali-colombia-tattoo-trip", label: "10 things to do in Cali on a tattoo trip" },
      { href: "/en/blog/tattoo-prices-medellin-vs-cali", label: "Tattoo prices in Medellín vs. Cali" },
      { href: "/en/blog/how-long-should-a-tattoo-trip-be-sessions-vs-sightseeing", label: "How long should a tattoo trip be?" },
      { href: "/en/blog/real-cost-breakdown-tattoo-trip-flights-hotel-ink", label: "The real cost of a tattoo trip" },
      { href: "/en/blog/how-much-does-a-tattoo-cost-in-cali-colombia", label: "Tattoo prices in Cali" },
      { href: "/en/blog/how-much-does-a-full-sleeve-or-full-back-tattoo-cost", label: "How much a full sleeve or full back costs" },
      { href: "/en/blog/traveler-guide-can-you-fly-immediately-after-getting-a-tattoo", label: "Can you fly after getting a tattoo?" },
      { href: "/en/blog/how-to-care-for-a-new-tattoo-in-cali-climate", label: "Tattoo aftercare in Cali's climate" },
    ],
    faqTitle: "Tattoo trip FAQ",
    faq: [
      { q: "Do you speak English?", a: "Yes. Pablo, the studio's founder, speaks English, so you can plan your tattoo in English on WhatsApp." },
      { q: "How much does a tattoo cost in Colombia?", a: "Every piece is quoted individually: size, detail, placement and the number of sessions change the price. The consultation and the quote are free, so you can know the cost before you travel." },
      { q: "How many days should I plan in Cali?", a: "It depends on the piece. A small tattoo usually fits in one session, while large pieces can take several. Tell us your travel dates and we'll plan the sessions around them." },
      { q: "Can I fly right after getting tattooed?", a: "Usually yes, but large pieces or long flights may need a few days. Read our guide on flying after a tattoo before you book your return flight." },
      { q: "Can I also get a piercing?", a: "Yes. We do all kinds of piercings at the same studio." },
    ],
    more: [
      { href: "/en/portfolio", label: "See the portfolio" },
      { href: "/en/piercing", label: "Piercing in Cali" },
      { href: "/en/contact", label: "Directions and contact" },
    ],
  },
  es: {
    meta: {
      title: "Viaja a Cali a tatuarte: planea tu tatuaje | Legassy",
      description:
        "¿Vienes a Cali desde otra ciudad o país? Legassy Studio es un estudio privado en el sur de Cali. Asesoría gratis por WhatsApp, también en inglés.",
    },
    h1: "Viaja a Cali a tatuarte",
    intro:
      "Legassy Studio es un estudio privado de tatuajes en el sur de Cali. Hay clientes que viajan desde otras ciudades y países por piezas de realismo, línea fina, anime y más.",
    english: {
      tag: "We speak English",
      title: "También atendemos en inglés",
      text: "Pablo, el fundador, habla inglés. Si vienes con alguien que no habla español, puede planear todo en inglés por WhatsApp.",
    },
    cta: "Planear mi tatuaje por WhatsApp",
    waText: "¡Hola! Voy a viajar a Cali y quiero una asesoría gratis para un tatuaje. Mis fechas de viaje son: ",
    workTitle: "Proyectos grandes de nuestro estudio en Cali",
    workText: "Espaldas completas y mangas completas, todo tatuado en nuestro estudio en el sur de Cali.",
    workAlts: [
      "Espalda completa en realismo con Poseidón, hecha en Legassy Studio en Cali",
      "Espalda completa con máscara Hannya, hecha en Legassy Studio en Cali",
      "Manga completa en realismo con un león, hecha en Cali",
      "Manga completa en realismo con dioses griegos, hecha en Legassy Studio en Cali",
    ],
    workCta: "Ver todo el portafolio",
    costTitle: "¿Cuánto cuesta un tatuaje en Cali?",
    costText: [
      "No hay una lista de precios fija, porque cada pieza es personalizada. El precio depende de cuatro cosas: el tamaño, el nivel de detalle, la zona del cuerpo y cuántas sesiones necesita la pieza.",
      "Envíanos tu idea, el tamaño y la zona por WhatsApp y te damos una cotización gratis antes de que compres tus vuelos, para que sepas el valor con tiempo.",
    ],
    costLink: { href: "/es/blog/cuanto-cuesta-un-tatuaje-en-cali", label: "Lee la guía de precios de tatuajes en Cali" },
    stepsTitle: "Cómo es viajar a Cali para tatuarte",
    steps: [
      { t: "Envíanos tu idea", p: "Escríbenos por WhatsApp con tus referencias, la zona, el tamaño y las fechas de tu viaje. La asesoría y la cotización son gratis." },
      { t: "Lo planeamos juntos", p: "Te ayudamos a elegir el artista indicado para tu estilo y organizamos tu sesión según los días que vas a estar en Cali." },
      { t: "Tatúate en Cali", p: "Un estudio privado en el sur de Cali, cerca de Mall Plaza. Abierto de lunes a sábado, de 8am a 5pm." },
      { t: "Cicatriza y vuelve a casa", p: "Antes de que te vayas te explicamos los cuidados para tu viaje y para el clima cálido y húmedo de Cali." },
    ],
    medellin: {
      title: "¿Estás en Medellín?",
      photoAlts: [
        "Tatuaje de espalda completa con Medusa, un perfil griego y un templo, Legassy Studio, Cali",
        "Tatuaje de manga completa con un guerrero con casco y un rostro con barba, Legassy Studio, Cali",
        "Tatuaje de leopardo en realismo con mariposas naranjas, Legassy Studio, Cali",
      ],
      text: "Cali está a un vuelo directo de poco más de una hora. Envíanos tu idea desde allá y tendrás el plan, las fechas y la cotización por escrito antes de comprar el tiquete.",
      cta: "Planear desde Medellín",
      waText: "¡Hola! Estoy en Medellín y quiero planear un viaje a Cali para tatuarme. Mis fechas y mi idea son: ",
      link: { href: "/es/blog/de-medellin-a-cali-itinerario-para-tatuarte", label: "Ver el itinerario de 4 días" },
    },
    factsTitle: "Lo que debes saber antes de viajar",
    facts: [
      { k: "Idioma", v: "Español e inglés. Pablo, el fundador, habla inglés." },
      { k: "Aeropuerto", v: "Aeropuerto Internacional Alfonso Bonilla Aragón (CLO)." },
      { k: "Dirección", v: "Calle 7 # 56 - 55, Pampa Linda, sur de Cali, cerca de Mall Plaza y de la Plaza de Toros." },
      { k: "Horario", v: "Lunes a sábado, de 8am a 5pm." },
      { k: "También en el estudio", v: "Piercing, para que planees ambos en la misma visita." },
    ],
    reviewsTitle: "Lo que dicen quienes viajaron",
    reviews: [
      { q: "Soy de Canadá y vine hasta aquí para hacerme mi tatuaje en este lugar. … Confío en este lugar como en mi familia.", by: "Jasmin Brisson, reseña de Google (traducida del inglés)" },
      { q: "Viajé a Colombia de vacaciones y había visto en redes sociales muchos de los tatuajes realizados en Legassy, así que no podía perder la oportunidad de tatuarme.", by: "Fernanda Marín, reseña de Google" },
      { q: "Muy profesional, su arte es sobresaliente, mantiene todas las medidas de higiene como máxima prioridad … sin duda volveré a viajar para hacerme otro diseño.", by: "Felipe Rodriguez, reseña de Google (traducida del inglés)" },
    ],
    guidesTitle: "Guías para planear tu viaje",
    guides: [
      { href: "/es/blog/guia-primer-turista-tatuaje-lee-antes-de-reservar", label: "¿Primer viaje para tatuarte? Lee esto antes de reservar" },
      { href: "/es/blog/cali-o-medellin-para-tatuarte", label: "¿Cali o Medellín para tatuarte?" },
      { href: "/es/blog/que-hacer-en-cali-si-vienes-a-tatuarte", label: "Qué hacer en Cali si vienes a tatuarte" },
      { href: "/es/blog/precios-de-tatuajes-medellin-vs-cali", label: "Precios de tatuajes: Medellín vs. Cali" },
      { href: "/es/blog/cuanto-debe-durar-un-viaje-de-tatuajes-sesiones-vs-turismo", label: "¿Cuánto debe durar un viaje de tatuajes?" },
      { href: "/es/blog/cuanto-cuesta-viaje-de-tatuajes-vuelos-hotel-tinta", label: "Cuánto cuesta un viaje de tatuajes" },
      { href: "/es/blog/cuanto-cuesta-un-tatuaje-en-cali", label: "Cuánto cuesta un tatuaje en Cali" },
      { href: "/es/blog/cuanto-cuesta-un-tatuaje-de-manga-o-espalda-completa", label: "Cuánto cuesta una manga o una espalda completa" },
      { href: "/es/blog/guia-para-viajeros-puedo-volar-en-avion-inmediatamente-despues-de-tatuarme", label: "¿Puedo volar después de tatuarme?" },
      { href: "/es/blog/como-cuidar-un-tatuaje-en-el-clima-de-cali", label: "Cuidar un tatuaje en el clima de Cali" },
    ],
    faqTitle: "Preguntas frecuentes",
    faq: [
      { q: "¿Atienden en inglés?", a: "Sí. Pablo, el fundador del estudio, habla inglés." },
      { q: "¿Cuánto cuesta un tatuaje en Cali?", a: "Cada pieza se cotiza por separado: el tamaño, el detalle y la zona cambian el precio. La asesoría y la cotización son gratis." },
      { q: "¿Cuántos días debo quedarme en Cali?", a: "Depende de la pieza. Un tatuaje pequeño suele hacerse en una sesión; las piezas grandes pueden necesitar varias. Cuéntanos tus fechas de viaje y organizamos las sesiones según ellas." },
      { q: "¿Puedo volar justo después de tatuarme?", a: "Por lo general sí, pero las piezas grandes o los vuelos largos pueden necesitar unos días. Lee nuestra guía antes de comprar tu vuelo de regreso." },
      { q: "¿También hacen piercing?", a: "Sí. Hacemos todo tipo de perforaciones en el mismo estudio." },
    ],
    more: [
      { href: "/es/portfolio", label: "Ver el portafolio" },
      { href: "/es/piercing", label: "Piercing en Cali" },
      { href: "/es/contact", label: "Cómo llegar y contacto" },
    ],
  },
};

const pick = (locale) => (locale === "en" ? copy.en : copy.es);

export async function generateMetadata({ params: { locale } }) {
  const t = pick(locale);
  const lang = locale === "en" ? "en" : "es";
  return {
    title: t.meta.title,
    description: t.meta.description,
    robots: "index, follow",
    alternates: {
      canonical: `${SITE}/${lang}/tattoo-trip`,
      languages: { en: "/en/tattoo-trip", es: "/es/tattoo-trip", "x-default": "/en/tattoo-trip" },
    },
    openGraph: {
      type: "website",
      locale: lang === "en" ? "en_US" : "es_CO",
      url: `${SITE}/${lang}/tattoo-trip`,
      title: t.meta.title,
      description: t.meta.description,
      images: [{ url: `/${lang}/opengraph-image.jpg`, width: 1200, height: 600, alt: "Legassy Studio" }],
      siteName: "Legassy Studio",
    },
  };
}

export default function TattooTripPage({ params: { locale } }) {
  const t = pick(locale);
  const waUrl = `https://wa.me/${WA}?text=${encodeURIComponent(t.waText)}`;
  const waMedellinUrl = `https://wa.me/${WA}?text=${encodeURIComponent(t.medellin.waText)}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <div className="bg-[#EDEDED] text-TextBlack">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="h-16 bg-black md:h-20" />

      <section className="mx-auto w-full max-w-[1200px] px-5 pt-12 desktop:px-0">
        <h1 className="text-3xl font-bold md:text-5xl">{t.h1}</h1>
        <p className="mt-4 max-w-3xl text-lg">{t.intro}</p>
        <div className="mt-6 flex max-w-3xl items-start gap-4 rounded-2xl border-2 border-[#D8CDBC] bg-black p-5 text-white shadow-lg md:items-center md:p-6">
          <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D8CDBC] text-black md:h-14 md:w-14">
            <svg viewBox="0 0 24 24" className="h-6 w-6 md:h-7 md:w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z" />
              <path d="M8.5 10.5h7M8.5 14h4.5" />
            </svg>
          </span>
          <div>
            <span className="inline-block rounded-full bg-[#D8CDBC] px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-black">
              {t.english.tag}
            </span>
            <p className="mt-2 text-xl font-bold md:text-2xl">{t.english.title}</p>
            <p className="mt-1 text-gray-300">{t.english.text}</p>
          </div>
        </div>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="tattoo_trip_whatsapp_top"
          className="mr-3 mt-6 inline-flex rounded-full bg-black px-6 py-3 font-semibold text-white transition-colors hover:bg-gray-800"
        >
          {t.cta}
        </a>
        {locale === "en" && (
          <a
            href="#quote"
            data-cta="tattoo_trip_form_link"
            className="mt-3 inline-flex rounded-full border border-black px-6 py-3 font-semibold transition-colors hover:bg-black hover:text-white sm:mt-6"
          >
            Get a quote by email
          </a>
        )}
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 pt-12 desktop:px-0">
        <h2 className="text-2xl font-bold md:text-3xl">{t.workTitle}</h2>
        <p className="mt-2 max-w-3xl text-gray-700">{t.workText}</p>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {workImages.map((img, i) => (
            <Link
              key={t.workAlts[i]}
              href={`/${locale === "en" ? "en" : "es"}/portfolio`}
              data-cta="tattoo_trip_work_photo"
              className="relative block aspect-[3/4] overflow-hidden rounded-xl bg-gray-300"
            >
              <Image
                src={img}
                alt={t.workAlts[i]}
                fill
                sizes="(min-width: 768px) 290px, 50vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </Link>
          ))}
        </div>
        <Link
          href={`/${locale === "en" ? "en" : "es"}/portfolio`}
          data-cta="tattoo_trip_portfolio"
          className="mt-4 inline-block font-semibold underline underline-offset-4"
        >
          {t.workCta}
        </Link>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 pt-12 desktop:px-0">
        <div
          id="quote"
          className={`scroll-mt-24 rounded-2xl bg-black p-6 text-white md:p-8 ${locale === "en" ? "grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12" : ""}`}
        >
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">{t.costTitle}</h2>
            {t.costText.map((p) => (
              <p key={p} className="mt-3 max-w-3xl text-gray-300">{p}</p>
            ))}
            <div className={`mt-5 flex flex-col gap-4 ${locale === "en" ? "" : "sm:flex-row sm:items-center sm:gap-6"}`}>
              {locale !== "en" && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="tattoo_trip_whatsapp_quote"
                className="inline-flex w-fit rounded-full bg-white px-6 py-3 font-semibold text-black transition-colors hover:bg-gray-200"
              >
                {t.cta}
              </a>
              )}
              <Link href={t.costLink.href} className="font-semibold text-[#D8CDBC] underline underline-offset-4 hover:text-white">
                {t.costLink.label}
              </Link>
            </div>
          </div>
          {locale === "en" && (
            <div>
              <h3 className="mb-4 text-xl font-bold">Tell us about your tattoo and your trip</h3>
              <TripForm />
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 pt-12 desktop:px-0">
        <h2 className="text-2xl font-bold md:text-3xl">{t.stepsTitle}</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-2">
          {t.steps.map((step, i) => (
            <li key={step.t} className="rounded-xl bg-white p-5">
              <span className="text-sm font-semibold text-gray-400">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-1 text-lg font-bold">{step.t}</h3>
              <p className="mt-1 text-gray-700">{step.p}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="medellin" className="mx-auto w-full max-w-[1200px] scroll-mt-20 px-5 pt-12 desktop:px-0">
        <div className="overflow-hidden rounded-2xl bg-[#D8CDBC] text-black lg:grid lg:grid-cols-[3fr_4fr]">
          <div className="grid grid-cols-3 gap-1 lg:order-2">
            {medellinImages.map((src, i) => (
              <div key={src} className="relative aspect-[3/4] lg:aspect-auto lg:min-h-[340px]">
                <Image
                  src={src}
                  alt={t.medellin.photoAlts[i]}
                  fill
                  sizes="(min-width: 1024px) 230px, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <div className="p-6 md:p-8 lg:self-center">
            <h2 className="text-2xl font-bold md:text-3xl">{t.medellin.title}</h2>
            <p className="mt-2 max-w-2xl">{t.medellin.text}</p>
            <div className="mt-6 flex flex-col items-start gap-4">
            <a
              href={waMedellinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="tattoo_trip_whatsapp_medellin"
              className="inline-flex rounded-full bg-black px-6 py-3 font-semibold text-white transition-colors hover:bg-gray-800"
            >
              {t.medellin.cta}
            </a>
            <Link href={t.medellin.link.href} className="font-semibold underline underline-offset-4">
              {t.medellin.link.label}
            </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 pt-12 desktop:px-0">
        <h2 className="text-2xl font-bold md:text-3xl">{t.factsTitle}</h2>
        <dl className="mt-6 grid gap-5 sm:grid-cols-2">
          {t.facts.map((f) => (
            <div key={f.k}>
              <dt className="font-semibold">{f.k}</dt>
              <dd className="mt-1 text-gray-700">{f.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 pt-12 desktop:px-0">
        <h2 className="text-2xl font-bold md:text-3xl">{t.reviewsTitle}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {t.reviews.map((r) => (
            <figure key={r.by} className="rounded-xl bg-white p-5">
              <blockquote className="text-gray-800">“{r.q}”</blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-gray-500">{r.by}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 pt-12 desktop:px-0">
        <h2 className="text-2xl font-bold md:text-3xl">{t.guidesTitle}</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {t.guides.map((g) => (
            <li key={g.href}>
              <Link href={g.href} className="font-semibold underline underline-offset-4">
                {g.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 pt-12 desktop:px-0">
        <h2 className="text-2xl font-bold md:text-3xl">{t.faqTitle}</h2>
        <div className="mt-6 divide-y divide-gray-300 border-y border-gray-300">
          {t.faq.map(({ q, a }) => (
            <div key={q} className="py-5">
              <h3 className="text-lg font-semibold">{q}</h3>
              <p className="mt-2 text-gray-700">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 py-12 desktop:px-0">
        <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
          {t.more.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="font-semibold underline underline-offset-4">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="tattoo_trip_whatsapp_bottom"
          className="mt-8 inline-flex rounded-full bg-black px-6 py-3 font-semibold text-white transition-colors hover:bg-gray-800"
        >
          {t.cta}
        </a>
      </section>
    </div>
  );
}
