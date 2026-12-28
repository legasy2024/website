
//Functions
import TranslationsProvider from "@/TranslationsProvider";
import initTranslations from "@/i18n";
import Link from "next/link";
import Image from "next/image";
import { waLink } from "@/lib/whatsapp";


//Components
import Container from "@/components/portfolio/Container";
//Diferent namespaces
const i18nNameSpaces = ["home", "portfolio", "navbar", "experience", "help", "projects"];


const metadata = {
  title: "Portafolio de tatuajes en Cali | Legassy Studio",
  description: "Portafolio de Legassy Studio en el sur de Cali: tatuajes de realismo, surrealismo, línea fina, microrealismo, anime y puntillismo de nuestros artistas.",
  keywords: "portafolio de tatuajes, tatuajes realistas Cali, tatuajes línea fina Cali, microrealismo, surrealismo, anime, puntillismo, artistas de tatuajes en Cali",
  language: "es",
  subject: "Portafolio de Tatuajes de Legassy Studio - Diversidad Artística y Expresión Creativa",
  coverage: "Global",
  robots: "index, follow",
  author: "Legassy Studio",
  publisher: "Legassy Studio",
  alternates: {
      canonical: "https://www.legassystudio.com/es/portfolio",
      languages: {
          en: "/en/portfolio",
          es: "/es/portfolio",
          "x-default": "/es/portfolio",
      }
  },
  openGraph: {
      type: "website",
      locale: "es_CO",
      url: "https://www.legassystudio.com/es/portfolio",
      title: "Portafolio - Legassy Studio",
      description: "Explora el viaje artístico de Legassy Studio a través de nuestro diverso portafolio de tatuajes únicos.",
      images: [{ url: "/es/opengraph-image.jpg", width: 1200, height: 600, alt: "Legassy Studio" }],
      siteName: "Legassy Studio"
  }
};

const metadata_en = {
  title: "Tattoo Portfolio: Sleeves, Back Pieces & Realism | Legassy",
  description: "Full back pieces, full sleeves and black and grey realism tattooed at Legassy Studio in Cali, Colombia. See each project and get a free quote in English.",
  keywords: "tattoo portfolio, realism tattoos Cali, fine line tattoos Cali, micro-realism, surrealism, anime, pointillism, Cali tattoo artists",
  language: "en",
  subject: "Legassy Studio Tattoo Portfolio - Artistic Diversity and Creative Expression",
  coverage: "Global",
  robots: "index, follow",
  author: "Legassy Studio",
  publisher: "Legassy Studio",
  alternates: {
      canonical: "https://www.legassystudio.com/en/portfolio",
      languages: {
          en: "/en/portfolio",
          es: "/es/portfolio",
          "x-default": "/es/portfolio",
      }
  },
  openGraph: {
      type: "website",
      locale: "en_US",
      url: "https://www.legassystudio.com/en/portfolio",
      title: "Portfolio - Legassy Studio",
      description: "Explore the artistic journey of Legassy Studio through our diverse portfolio of unique tattoos.",
      images: [{ url: "/en/opengraph-image.jpg", width: 1200, height: 600, alt: "Legassy Studio" }],
      siteName: "Legassy Studio"
  }
};

const REALISM = "/img/portfolio-blog/realismo-cali";
const BACKS = "/img/portfolio-blog/galleries/gallery-tatuajes-espalda";

// Proyectos grandes para quien viaja desde el exterior (solo en inglés).
const projectGroups = [
  {
    title: "Full back pieces",
    text: "The back is the largest flat surface on the body, so it can hold two or three main figures and a full scene behind them. Each of these six reads as a single composition.",
    link: { href: "/en/blog/back-tattoos-gallery-inspiration", label: "More back tattoos" },
    items: [
      { src: `${REALISM}/espalda-poseidon-catrina-realismo-cali.jpg`, title: "Poseidon and trident", text: "The trident runs down the spine and splits the back between Poseidon and a woman with snakes.", alt: "Full back black and grey tattoo of Poseidon, a trident and a woman with snakes" },
      { src: `${REALISM}/espalda-hannya-black-grey-cali.jpg`, title: "Hannya mask", text: "A single oversized mask that uses the whole back, with high contrast you can read from far away.", alt: "Full back Hannya mask tattoo in black and grey" },
      { src: `${BACKS}/espalda-completa-medusa-templo-griego.jpg`, title: "Medusa and Greek temple", text: "Two profiles face each other above a temple, with the light placed on the spine.", alt: "Full back tattoo of Medusa, a classical bust and a Greek temple" },
      { src: `${BACKS}/espalda-completa-leones-arcangel-realismo.jpg`, title: "Lion, cub and archangel", text: "Large portraits on the shoulder blades and small, detailed scenes on the lower back.", alt: "Full back realism tattoo with a lion, a cub and an archangel" },
      { src: `${BACKS}/espalda-completa-leon-crucifixion-realismo.jpg`, title: "Lion and crucifixion", text: "A religious piece that joins a lion, the cross and a dove in one scene.", alt: "Religious full back tattoo with a lion, the crucifixion and a dove" },
      { src: `${BACKS}/espalda-completa-dragon-samurai-puente.jpg`, title: "Dragon and samurai", text: "The dragon is built from open skin, against dark shading, a sword and a bridge.", alt: "Full back tattoo with a dragon, a sword and a samurai on a bridge" },
    ],
  },
  {
    title: "Full sleeves",
    text: "On a sleeve the main figure usually sits on the shoulder, where there is more space, and the design turns with the arm down to the wrist.",
    link: { href: "/en/blog/how-much-does-a-full-sleeve-or-full-back-tattoo-cost", label: "What a full sleeve costs" },
    items: [
      { src: `${REALISM}/manga-poseidon-flores-realismo-cali.jpg`, title: "Poseidon with flowers", text: "Flowers soften the step from the portrait on the shoulder to the forearm.", alt: "Full realism sleeve of Poseidon with flowers" },
      { src: `${REALISM}/manga-elefante-tigre-realismo-cali.jpg`, title: "Elephant and tiger", text: "Two animals share one arm, joined by a natural background.", alt: "Full black and grey sleeve with an elephant and a tiger" },
      { src: `${REALISM}/manga-leon-realismo-cali.jpg`, title: "Roaring lion", text: "The open mouth follows the curve of the shoulder, with more figures below.", alt: "Black and grey realism sleeve with a roaring lion" },
      { src: `${REALISM}/manga-leon-guerrero-realismo-cali.jpg`, title: "Lion, compass and warrior", text: "Three figures from shoulder to wrist, separated by a compass star.", alt: "Realism sleeve with a lion, a compass star and a warrior" },
    ],
  },
  {
    title: "Calf realism",
    text: "A calf piece shows the same level of detail in less space, which makes it easier to fit into a shorter trip.",
    link: { href: "/en/blog/leg-tattoos-gallery-inspiration", label: "More leg tattoos" },
    items: [
      { src: `${REALISM}/ganesha-pantorrilla-realismo-cali.jpg`, title: "Ganesha", text: "Ornament and soft shading wrapped around the calf.", alt: "Black and grey realism Ganesha tattoo on the calf" },
      { src: `${REALISM}/rostro-ojo-verde-pantorrilla-cali.jpg`, title: "Portrait with a green eye", text: "Black and grey with one touch of color where you look first.", alt: "Realistic calf tattoo of a face with a green eye" },
    ],
  },
];

const localContent = {
  es: {
    title: "Tatuajes hechos en nuestro estudio del sur de Cali",
    paragraphs: [
      "Estas fotos son trabajos de los artistas de Legassy Studio: realismo, surrealismo, línea fina, microrealismo, anime, puntillismo y piezas de estilo libre. Usa el selector de estilos para encontrar referencias cercanas a tu idea.",
      "Cada diseño se conversa antes de agendar. Escríbenos por WhatsApp con tu idea, la zona y el tamaño aproximado: la asesoría y la cotización son gratis. Estamos en la Calle 7 # 56 - 55, cerca de Mall Plaza y de la Plaza de Toros.",
    ],
    guidesTitle: "Guías por estilo y zona",
    guides: [
      { href: "/es/blog/tatuajes-de-realismo-en-cali", label: "Tatuajes de realismo en Cali" },
      { href: "/es/blog/tatuajes-de-linea-fina-en-cali-durabilidad-del-trazo", label: "Línea fina: cómo hacer que dure" },
      { href: "/es/blog/tatuajes-pequenos-para-mujer-galeria", label: "Tatuajes pequeños para mujer: ideas con fotos" },
      { href: "/es/blog/tatuajes-pequenos-y-minimalistas-en-cali", label: "Tatuajes pequeños y minimalistas" },
      { href: "/es/blog/mangas-y-tatuajes-grandes-en-cali", label: "Mangas y tatuajes grandes" },
      { href: "/es/blog/tatuajes-en-la-espalda-galeria", label: "Tatuajes en la espalda" },
      { href: "/es/blog/tatuajes-en-la-mano-galeria", label: "Tatuajes en la mano" },
      { href: "/es/blog/tatuajes-para-mujer-en-la-muneca-galeria", label: "Tatuajes en la muñeca para mujer" },
      { href: "/es/blog/tatuajes-para-mujer-en-el-brazo-galeria", label: "Tatuajes en el brazo para mujer" },
      { href: "/es/blog/cuanto-cuesta-un-tatuaje-en-cali", label: "Qué define el precio" },
      { href: "/es/contact", label: "Cómo llegar y contacto" },
    ],
  },
  en: {
    title: "Tattoos made at our studio in south Cali",
    paragraphs: [
      "These photos show work by the Legassy Studio artists: realism, surrealism, fine line, micro-realism, anime, pointillism and free-style pieces. Use the style selector to find references close to your idea.",
      "Every design is discussed before booking. Message us on WhatsApp with your idea, placement and approximate size: the consultation and quote are free. We are at Calle 7 # 56 - 55, near Mall Plaza and the Plaza de Toros.",
    ],
    guidesTitle: "Guides by style and placement",
    guides: [
      { href: "/en/blog/realism-tattoos-in-cali-colombia", label: "Realism tattoos in Cali" },
      { href: "/en/blog/fine-line-tattoos-in-cali-durability", label: "Fine line: how to make it last" },
      { href: "/en/blog/small-tattoos-for-women-gallery", label: "Small tattoos for women: ideas with photos" },
      { href: "/en/blog/small-and-minimalist-tattoos-in-cali-colombia", label: "Small and minimalist tattoos" },
      { href: "/en/blog/sleeves-and-large-tattoos-in-cali-colombia", label: "Sleeves and large tattoos" },
      { href: "/en/blog/how-much-does-a-full-sleeve-or-full-back-tattoo-cost", label: "Full sleeve and full back: cost" },
      { href: "/en/blog/back-tattoos-gallery-inspiration", label: "Back tattoos" },
      { href: "/en/blog/forearm-tattoos-gallery-inspiration", label: "Forearm tattoos" },
      { href: "/en/blog/leg-tattoos-gallery-inspiration", label: "Leg tattoos" },
      { href: "/en/blog/how-much-does-a-tattoo-cost-in-cali-colombia", label: "What sets the price" },
      { href: "/en/contact", label: "Directions and contact" },
    ],
  },
};

export async function generateMetadata({ params: { locale } }) {
  return locale === "en" ? metadata_en : metadata;
}
 


export default async function Portfolio({ params: { locale } }) {
  const { t, resources } = await initTranslations(locale, i18nNameSpaces);
  const local = locale === "en" ? localContent.en : localContent.es;

  const ContentTranslations = {
    section_title: t("portfolio:header.section_title"),
    title: t("portfolio:header.title"),
    title_decorator: t("portfolio:header.title_decorator"),
  }

  return (
    <>
      <TranslationsProvider
        resources={resources}
        locale={locale}
        namespaces={i18nNameSpaces}
      >
        <Container translations={ContentTranslations} locale={locale} />
        <section className="w-full bg-[#111] px-5 py-14 text-white desktop:px-24">
          <div className="mx-auto w-full desktop:max-w-[1200px]">
            {locale === "en" && (
              <div className="mb-16">
                <h2 className="text-2xl font-bold md:text-3xl">Large projects, piece by piece</h2>
                <p className="mt-3 max-w-3xl text-gray-300">
                  Full backs and sleeves are the kind of project worth planning a trip around. All of these were tattooed at our studio in Cali, Colombia.
                </p>
                {projectGroups.map((group) => (
                  <div key={group.title} className="mt-10">
                    <h3 className="text-xl font-bold">{group.title}</h3>
                    <p className="mt-2 max-w-3xl text-gray-300">{group.text}</p>
                    <ul className="-mx-5 mt-5 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-color:#D8CDBC_#2a2a2a] [scrollbar-width:thin] desktop:mx-0 desktop:scroll-px-0 desktop:px-0">
                      {group.items.map((item) => (
                        <li key={item.src} className="w-[70%] shrink-0 snap-start sm:w-[280px]">
                          <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#222]">
                            <Image src={item.src} alt={item.alt} fill sizes="(min-width: 640px) 280px, 70vw" className="object-cover" />
                          </div>
                          <p className="mt-3 font-semibold">{item.title}</p>
                          <p className="mt-1 text-sm text-gray-400">{item.text}</p>
                        </li>
                      ))}
                    </ul>
                    <Link href={group.link.href} className="mt-3 inline-block font-semibold text-[#D8CDBC] underline underline-offset-4 hover:text-white">
                      {group.link.label}
                    </Link>
                  </div>
                ))}
                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/en/tattoo-trip#quote"
                    data-cta="portfolio_trip_form"
                    className="rounded-full bg-[#D8CDBC] px-6 py-3 text-center font-semibold text-black transition-colors hover:bg-white"
                  >
                    Get a free quote for my project
                  </Link>
                  <a
                    href={waLink("Hi! I saw a large project in your portfolio and I'd like a free quote. My idea is: ")}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="portfolio_projects_whatsapp"
                    className="rounded-full border border-white/40 px-6 py-3 text-center font-semibold transition-colors hover:bg-white/10"
                  >
                    Message us on WhatsApp
                  </a>
                </div>
              </div>
            )}
            <h2 className="text-2xl font-bold md:text-3xl">{local.title}</h2>
            {local.paragraphs.map((text) => (
              <p key={text} className="mt-3 max-w-3xl text-gray-300">{text}</p>
            ))}
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-widest text-gray-400">{local.guidesTitle}</h3>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {local.guides.map((guide) => (
                <li key={guide.href}>
                  <Link href={guide.href} className="text-gray-200 hover:text-white hover:underline">{guide.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </TranslationsProvider>
    </>
  );
}