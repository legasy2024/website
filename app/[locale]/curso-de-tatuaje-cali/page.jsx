import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import logoImg from "@/components/common/Navbar/assets/logo.svg";
import heroImg from "@/public/img/academy/experiencias/estudiante-practica-maquina-academia.jpg";
import drawingImg from "@/public/img/academy/experiencias/alumno-dibujando-boceto-academia.jpg";
import syntheticImg from "@/public/img/academy/experiencias/estudiante-delineando-piel-sintetica.jpg";
import realSkinImg from "@/public/img/academy/experiencias/aprendiz-tatuando-piel-real-academia.jpg";
import kitImg from "@/public/img/academy/experiencias/estudiante-tatuando-piel-sintetica.jpg";
import nobleArtLogo from "@/public/img/noble-art-logo-blanco.png";
import CourseFacts from "@/components/course/CourseFacts";
import CourseSchedules from "@/components/course/CourseSchedules";
import statueSleeveImg from "@/components/portfolio/assets/realismo/realismo10.jpg";
import lionessImg from "@/components/portfolio/assets/realismo/realismo19.jpg";
import classImg from "@/public/img/academy/experiencias/clase-ilustracion-tablero-academia.jpg";

const SITE = "https://www.legassystudio.com";
const PAGE_URL = `${SITE}/es/curso-de-tatuaje-cali`;
const PRICE = 1000000;
const PRICE_LABEL = "$1.000.000";
const WHATSAPP = "573103110611";
const WA_URL = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
  "¡Quiero empezar ahora! Vengo por el curso de tatuaje de 5 semanas."
)}`;

// Alianza con la fundación: se muestra solo cuando haya nombre confirmado, p. ej. { name: "Fundación X", url: "https://..." }
const FOUNDATION = null;

const title = "Curso de tatuaje de 5 semanas en Cali por $1.000.000 | Legassy";
const description =
  "Curso intensivo de tatuaje en Cali: 15 clases de 3 horas, dibujo, piel sintética y piel real. Incluye máquina y kit. Precio de lanzamiento: $1.000.000.";

export const metadata = {
  title,
  description,
  robots: "index, follow",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    locale: "es_CO",
    siteName: "Legassy Studio",
    title,
    description,
    images: [{ url: "/img/academy/experiencias/clase-ilustracion-tablero-academia.jpg", width: 1600, height: 897, alt: "Clase de dibujo en la academia de Legassy Studio, Cali" }],
  },
};

const stages = [
  { title: "Dibujo", text: "Empiezas en el papel: trazo, proporción y composición para crear un diseño que se pueda tatuar.", image: drawingImg, alt: "Alumno dibujando un boceto en la academia de Legassy Studio" },
  { title: "Piel sintética", text: "Tomas la máquina y practicas líneas y sombras hasta ganar control, antes de tocar la piel de una persona.", image: syntheticImg, alt: "Estudiante delineando sobre piel sintética" },
  { title: "Piel real", text: "Das el paso a la piel real con un docente a tu lado, bajo supervisión.", image: realSkinImg, alt: "Aprendiz de la academia tatuando una pierna con un docente al lado" },
];

const includes = [
  "15 clases presenciales de 3 horas",
  "Máquina de tatuar con kit, para ti",
  "Práctica en dibujo, piel sintética y piel real",
  "Docentes que tatúan en un estudio activo",
];

const videos = [
  { src: "/video/academy/testimonio-estudiante-2.mp4", poster: "/img/academy/testimonios/testimonio-estudiante-2.jpg", name: "Miguel Ángel" },
  { src: "/video/academy/testimonio-estudiante-5.mp4", poster: "/img/academy/testimonios/testimonio-estudiante-5.jpg", name: "Estudiante de la academia" },
  { src: "/video/academy/testimonio-estudiante-4.mp4", poster: "/img/academy/testimonios/testimonio-estudiante-4.jpg", name: "Estudiante de la academia" },
];

const R = "/img/portfolio-blog/realismo-cali";
const tattoos = [
  { src: `${R}/espalda-hannya-black-grey-cali.jpg`, alt: "Espalda completa con máscara hannya en black and grey" },
  { src: `${R}/manga-poseidon-flores-realismo-cali.jpg`, alt: "Manga de Poseidón con flores en realismo" },
  { src: `${R}/espalda-poseidon-catrina-realismo-cali.jpg`, alt: "Espalda completa con Poseidón y rostro de mujer en realismo" },
  { src: lionessImg, alt: "Tatuaje de guerrera con felino en realismo" },
  { src: `${R}/manga-leon-realismo-cali.jpg`, alt: "Manga de león en realismo" },
  { src: statueSleeveImg, alt: "Manga con esculturas clásicas en realismo" },
  { src: `${R}/ganesha-pantorrilla-realismo-cali.jpg`, alt: "Ganesha en realismo en la pantorrilla" },
  { src: `${R}/manga-leon-guerrero-realismo-cali.jpg`, alt: "Manga de león y guerrero en realismo" },
];

const faqs = [
  { q: "¿Necesito saber dibujar o tener experiencia?", a: "No. El curso empieza desde cero con dibujo y avanza a piel sintética y piel real." },
  { q: "¿Cuánto cuesta el curso?", a: "$1.000.000 de pesos colombianos. Es el precio del plan de lanzamiento e incluye la máquina de tatuar con kit." },
  { q: "¿Qué horarios hay?", a: "Lunes a miércoles de 9:00 a.m. a 12:00 m. o de 6:00 p.m. a 9:00 p.m., y sábados de 9:00 a.m. a 7:00 p.m. En cualquiera completas las 15 clases en 5 semanas: una clase por día entre semana, o tres clases cada sábado. Escríbenos y te contamos la próxima fecha de inicio." },
  { q: "¿Dónde son las clases?", a: "En Legassy Studio, en el sur de Cali: Calle 7 # 56-55, cerca de Mall Plaza y de la Plaza de Toros." },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Course",
      name: "Curso intensivo de tatuaje de 5 semanas",
      description,
      inLanguage: "es",
      url: PAGE_URL,
      provider: { "@type": "Organization", "@id": `${SITE}/#business`, name: "Legassy Studio", sameAs: SITE },
      offers: { "@type": "Offer", category: "Paid", price: PRICE, priceCurrency: "COP", url: PAGE_URL },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "Onsite",
        courseWorkload: "PT45H",
        location: {
          "@type": "Place",
          name: "Legassy Studio",
          address: { "@type": "PostalAddress", streetAddress: "Calle 7 # 56 - 55", addressLocality: "Cali", addressRegion: "Valle del Cauca", addressCountry: "CO" },
        },
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
};

const tag = "text-xs font-semibold uppercase tracking-[0.25em] text-[#D8CDBC] md:text-sm";
const h2 = "mt-3 text-3xl font-semibold md:text-5xl";

function WhatsAppCta({ id, className = "" }) {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-cta={id}
      className={`inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-base font-bold text-black transition hover:bg-[#1ebe5d] ${className}`}
    >
      <FaWhatsapp aria-hidden="true" className="h-6 w-6" />
      Quiero empezar ahora
    </a>
  );
}

export default function CourseLandingPage({ params: { locale } }) {
  // La oferta es solo en español
  if (locale !== "es") redirect("/es/curso-de-tatuaje-cali");

  return (
    <div className="bg-[#0B0B0B] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <section className="relative overflow-hidden px-6 pb-14 pt-6 md:px-12 md:pb-20">
        <Image src={classImg} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/60 to-[#0B0B0B]" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <Link href="/es" aria-label="Legassy Studio, ir al inicio">
            <Image src={logoImg} alt="Legassy Studio" className="h-auto w-32 md:w-40" />
          </Link>
          <div className="mt-10 grid items-center gap-10 md:mt-14 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="inline-block rounded-full bg-[#D8CDBC] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-black">
                Plan de lanzamiento
              </p>
              <h1 className="mt-5 text-4xl font-semibold leading-tight md:text-6xl">
                Curso de tatuaje en Cali: <span className="text-[#D8CDBC]">empieza a tatuar en 5&nbsp;semanas</span>
              </h1>
              <p className="mt-5 max-w-xl text-base text-gray-300 md:text-lg">
                15 clases presenciales dentro de un estudio que tatúa todos los días. Del dibujo a la piel real, y te llevas tu máquina con kit.
              </p>
              <p className="mt-7 text-5xl font-bold md:text-6xl">
                {PRICE_LABEL} <span className="text-lg font-medium text-gray-300">COP</span>
              </p>
              <p className="mt-2 text-sm text-gray-300">Precio de lanzamiento, máquina y kit incluidos</p>
              <div className="mt-6 inline-flex flex-col gap-2.5 border-l-2 border-[#D8CDBC] pl-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-300">Estudio recomendado por</p>
                <Image src={nobleArtLogo} alt="Noble Art" className="h-auto w-48 md:w-56" />
              </div>
              <div>
                <WhatsAppCta id="curso_hero_whatsapp" className="mt-7 w-full sm:w-auto" />
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10">
              <Image src={heroImg} alt="Estudiante practicando con máquina de tatuar en la academia de Legassy Studio" fill priority sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <CourseFacts />

      <section className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-6xl">
          <p className={tag}>Qué vas a aprender</p>
          <h2 className={h2}>Tres etapas, un paso a la vez</h2>
          <p className="mt-4 text-sm text-gray-300 md:hidden">Desliza para ver las 3 etapas <span aria-hidden="true" className="text-[#D8CDBC]">→</span></p>
          {/* Fila deslizable en celular (asoma la siguiente etapa); en computador caben las tres. */}
          <ol className="-mx-6 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] md:mx-0 md:mt-10 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
            {stages.map((stage, index) => (
              <li key={stage.title} className="w-[78vw] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
                <div className="relative aspect-[4/5]">
                  <Image src={stage.image} alt={stage.alt} fill sizes="(max-width: 768px) 78vw, 33vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold"><span className="text-[#D8CDBC]">{index + 1}.</span> {stage.title}</h3>
                  <p className="mt-2 text-gray-300">{stage.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#121212] px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-6xl">
          <p className={tag}>Estudiantes</p>
          <h2 className={h2}>Escúchalo de quienes ya pasaron por aquí</h2>
          <p className="mt-3 text-gray-300">Alumnos de la academia de Legassy cuentan su experiencia.</p>
          <ul className="-mx-6 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] md:mx-auto md:grid md:max-w-4xl md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
            {videos.map((video) => (
              <li key={video.src} className="w-[68vw] max-w-[280px] shrink-0 snap-start md:w-auto md:max-w-none">
                <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
                  <video className="aspect-[9/16] w-full bg-black object-cover" src={video.src} poster={video.poster} controls playsInline preload="none" aria-label={`Testimonio en video: ${video.name}`} data-cta="curso_video_testimonio" />
                  <figcaption className="px-4 py-3 text-sm font-semibold text-[#D8CDBC]">{video.name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-6xl">
          <p className={tag}>Horarios</p>
          <h2 className={h2}>Elige el que va con tu semana</h2>
          <p className="mt-3 text-gray-300">Toca tu horario, escríbenos y te contamos la próxima fecha de inicio.</p>
          <CourseSchedules phone={WHATSAPP} />
        </div>
      </section>

      <section className="bg-[#D8CDBC] px-6 py-16 text-black md:px-12 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-[4/5]">
            <Image src={kitImg} alt="Estudiante tatuando sobre piel sintética con su máquina" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] md:text-sm">Plan de lanzamiento</p>
            <h2 className={h2}>Todo incluido por {PRICE_LABEL}</h2>
            <ul className="mt-6 space-y-3 md:text-lg">
              {includes.map((item) => (
                <li key={item} className="flex gap-3"><span aria-hidden="true" className="font-bold">✓</span>{item}</li>
              ))}
            </ul>
            {FOUNDATION && (
              <p className="mt-6 rounded-2xl border border-black/30 p-4">
                Este precio es posible gracias al subsidio de{" "}
                <a href={FOUNDATION.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline">{FOUNDATION.name}</a>.
              </p>
            )}
            <WhatsAppCta id="curso_precio_whatsapp" className="mt-8 w-full sm:w-auto" />
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-6xl">
          <p className={tag}>Por qué Legassy</p>
          <h2 className={h2}>Aprende donde se hacen estos tatuajes</h2>
          <p className="mt-4 max-w-2xl text-gray-300 md:text-lg">
            Te formas en un estudio activo del sur de Cali, junto a artistas que tatúan a diario y que corrigen tu trabajo de cerca.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3 text-sm">
            <li className="rounded-full border border-[#D8CDBC]/60 px-4 py-2"><strong className="text-[#D8CDBC]">★ 5,0 en Google</strong> con 131 reseñas</li>
            <li className="flex items-center gap-2.5 rounded-full border border-[#D8CDBC]/60 px-4 py-2">
              Recomendado por <Image src={nobleArtLogo} alt="Noble Art" className="h-auto w-24" />
            </li>
          </ul>
          <ul className="-mx-6 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
            {tattoos.map((tattoo) => (
              <li key={tattoo.alt} className="group relative aspect-[3/4] w-[68vw] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 md:w-auto md:max-w-none">
                <Image src={tattoo.src} alt={`${tattoo.alt}, hecho en Legassy Studio`} fill sizes="(max-width: 768px) 68vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-gray-400">Tatuajes hechos por artistas de Legassy Studio.</p>
        </div>
      </section>

      <section className="bg-[#121212] px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-semibold md:text-5xl">Preguntas frecuentes</h2>
          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                  {faq.q}
                  <span aria-hidden="true" className="text-2xl text-[#D8CDBC] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-gray-300">{faq.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-gray-300">
            ¿Buscas una formación más larga y 1 a 1?{" "}
            <Link href="/es/academy" data-cta="curso_a_academia" className="font-semibold text-[#D8CDBC] underline underline-offset-4">Conoce el programa completo de 65 horas</Link>.
          </p>
        </div>
      </section>

      <section className="px-6 py-20 text-center md:px-12">
        <h2 className="mx-auto max-w-3xl text-3xl font-semibold md:text-5xl">Tu primer trazo empieza con un mensaje</h2>
        <WhatsAppCta id="curso_final_whatsapp" className="mt-8" />
      </section>

      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-cta="curso_widget_whatsapp"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] py-3 pl-4 pr-5 font-bold text-black shadow-xl transition hover:scale-105 hover:bg-[#1ebe5d]"
      >
        <FaWhatsapp aria-hidden="true" className="h-7 w-7" />
        Quiero empezar ahora
      </a>
    </div>
  );
}
