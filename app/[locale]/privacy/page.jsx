import Link from "next/link";

const SITE = "https://www.legassystudio.com";
const EMAIL = "contacto@legassystudio.com";

const copy = {
  es: {
    meta: {
      title: "Política de privacidad | Legassy Studio",
      description: "Cómo Legassy Studio trata los datos personales y qué herramientas de medición usa en legassystudio.com.",
    },
    h1: "Política de privacidad",
    updated: "Última actualización: 15 de diciembre de 2026",
    sections: [
      {
        title: "Quién es el responsable",
        body: [
          "Legassy Studio, estudio de tatuajes y piercing ubicado en la Calle 7 # 56 - 55, Pampa Linda, Cali, Colombia, es responsable del tratamiento de los datos personales que se recogen en www.legassystudio.com.",
          `Puedes escribirnos a ${EMAIL} o por WhatsApp al +57 310 311 0611.`,
        ],
      },
      {
        title: "Qué datos recogemos",
        list: [
          "Datos que nos das: nombre, teléfono y correo electrónico cuando llenas un formulario de la web, y lo que nos cuentes cuando nos escribes por WhatsApp o por correo (por ejemplo, la idea de tu tatuaje o las fotos de referencia).",
          "Datos de navegación: páginas que visitas, cuánto tiempo te quedas, desde dónde llegas, tipo de dispositivo y navegador, ciudad o país aproximado y los botones en los que haces clic. Estos datos se recogen con cookies y herramientas similares.",
        ],
      },
      {
        title: "Para qué los usamos",
        list: [
          "Responder tus consultas, enviarte la cotización y agendar tu cita.",
          "Entender cómo se usa la web para mejorarla.",
          "Medir el resultado de nuestros anuncios y mostrar anuncios a personas que ya visitaron la web.",
        ],
        after: ["No vendemos tus datos personales."],
      },
      {
        title: "Herramientas de terceros",
        body: ["Para que la web funcione y para medirla usamos estos servicios, que pueden tratar datos fuera de Colombia, principalmente en Estados Unidos:"],
        list: [
          "Google Analytics 4 (Google): estadísticas de visitas.",
          "Microsoft Clarity (Microsoft): mapas de calor y grabaciones de cómo se navega la web.",
          "Píxel de Meta (Meta Platforms): medición de visitas y contactos que llegan desde nuestros anuncios en Instagram y Facebook.",
          "Vercel Analytics y Speed Insights (Vercel): estadísticas de visitas y de velocidad de la web.",
          "Ahrefs Web Analytics (Ahrefs): estadísticas de visitas.",
          "Formspree: recibe los datos de los formularios y nos los envía.",
          "WhatsApp (Meta Platforms): conversaciones con el estudio.",
        ],
        after: ["Cada uno de estos servicios tiene su propia política de privacidad."],
      },
      {
        title: "Cómo controlar las cookies",
        list: [
          "Puedes borrar o bloquear las cookies desde la configuración de tu navegador.",
          "Puedes desactivar Google Analytics con el complemento oficial de Google: tools.google.com/dlpage/gaoptout.",
          "Puedes ajustar los anuncios que ves en Instagram y Facebook desde las preferencias de anuncios de tu cuenta de Meta.",
        ],
      },
      {
        title: "Tus derechos",
        body: [
          "De acuerdo con la Ley 1581 de 2012 y sus normas reglamentarias, puedes conocer, actualizar y rectificar tus datos, pedir prueba de la autorización que nos diste, saber cómo los usamos, revocar la autorización o pedir que los borremos cuando no haya una obligación legal de conservarlos, y presentar quejas ante la Superintendencia de Industria y Comercio.",
          `Para ejercer estos derechos escríbenos a ${EMAIL}. Respondemos las consultas en un máximo de 10 días hábiles y los reclamos en un máximo de 15 días hábiles.`,
        ],
      },
      {
        title: "Cuánto tiempo guardamos los datos",
        body: [
          "Guardamos los datos de contacto mientras sean necesarios para atenderte y para cumplir obligaciones legales. Los datos de navegación se guardan según los plazos de cada herramienta.",
        ],
      },
      {
        title: "Cambios en esta política",
        body: ["Si cambiamos esta política, publicaremos la nueva versión en esta página con su fecha de actualización."],
      },
    ],
    back: "Volver al inicio",
  },
  en: {
    meta: {
      title: "Privacy Policy | Legassy Studio",
      description: "How Legassy Studio handles personal data and which measurement tools it uses on legassystudio.com.",
    },
    h1: "Privacy Policy",
    updated: "Last updated: December 15, 2026",
    sections: [
      {
        title: "Who is responsible",
        body: [
          "Legassy Studio, a tattoo and piercing studio at Calle 7 # 56 - 55, Pampa Linda, Cali, Colombia, is responsible for the personal data collected on www.legassystudio.com.",
          `You can reach us at ${EMAIL} or on WhatsApp at +57 310 311 0611.`,
        ],
      },
      {
        title: "What data we collect",
        list: [
          "Data you give us: your name, phone number and email when you fill in a form on the website, and anything you tell us when you message us on WhatsApp or by email (for example, your tattoo idea or reference photos).",
          "Browsing data: pages you visit, how long you stay, where you came from, device and browser type, approximate city or country and the buttons you click. This data is collected with cookies and similar tools.",
        ],
      },
      {
        title: "What we use it for",
        list: [
          "To answer your questions, send you a quote and book your appointment.",
          "To understand how the website is used and improve it.",
          "To measure the results of our ads and show ads to people who already visited the website.",
        ],
        after: ["We do not sell your personal data."],
      },
      {
        title: "Third-party tools",
        body: ["We use these services to run and measure the website. They may process data outside Colombia, mainly in the United States:"],
        list: [
          "Google Analytics 4 (Google): visit statistics.",
          "Microsoft Clarity (Microsoft): heatmaps and recordings of how the website is browsed.",
          "Meta Pixel (Meta Platforms): measurement of visits and contacts coming from our Instagram and Facebook ads.",
          "Vercel Analytics and Speed Insights (Vercel): visit and website speed statistics.",
          "Ahrefs Web Analytics (Ahrefs): visit statistics.",
          "Formspree: receives form submissions and forwards them to us.",
          "WhatsApp (Meta Platforms): conversations with the studio.",
        ],
        after: ["Each of these services has its own privacy policy."],
      },
      {
        title: "How to control cookies",
        list: [
          "You can delete or block cookies in your browser settings.",
          "You can opt out of Google Analytics with Google's official add-on: tools.google.com/dlpage/gaoptout.",
          "You can adjust the ads you see on Instagram and Facebook in your Meta account's ad preferences.",
        ],
      },
      {
        title: "Your rights",
        body: [
          "Under Colombian Law 1581 of 2012, you can access, update and correct your data, ask for proof of the consent you gave, know how we use it, withdraw your consent or ask us to delete it when there is no legal obligation to keep it, and file complaints with Colombia's Superintendence of Industry and Commerce.",
          `To exercise these rights, email us at ${EMAIL}. We answer requests within 10 business days and complaints within 15 business days.`,
        ],
      },
      {
        title: "How long we keep data",
        body: [
          "We keep contact data for as long as we need it to serve you and to meet legal obligations. Browsing data is kept according to each tool's retention period.",
        ],
      },
      {
        title: "Changes to this policy",
        body: ["If we change this policy, we will publish the new version on this page with its update date."],
      },
    ],
    back: "Back to home",
  },
};

const pick = (locale) => (locale === "en" ? copy.en : copy.es);

export async function generateMetadata({ params: { locale } }) {
  const t = pick(locale);
  const lang = locale === "en" ? "en" : "es";
  return {
    title: t.meta.title,
    description: t.meta.description,
    robots: "noindex, follow",
    alternates: {
      canonical: `${SITE}/${lang}/privacy`,
      languages: { en: "/en/privacy", es: "/es/privacy", "x-default": "/es/privacy" },
    },
  };
}

export default function PrivacyPage({ params: { locale } }) {
  const t = pick(locale);
  const lang = locale === "en" ? "en" : "es";

  return (
    <div className="bg-[#EDEDED] text-TextBlack">
      <div className="h-16 bg-black md:h-20" />
      <article className="mx-auto w-full max-w-[860px] px-5 py-12 desktop:px-0">
        <h1 className="text-3xl font-bold md:text-5xl">{t.h1}</h1>
        <p className="mt-3 text-sm text-gray-600">{t.updated}</p>

        {t.sections.map((s) => (
          <section key={s.title} className="mt-10">
            <h2 className="text-2xl font-bold">{s.title}</h2>
            {s.body?.map((p) => (
              <p key={p} className="mt-3 leading-relaxed text-gray-800">{p}</p>
            ))}
            {s.list && (
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-gray-800">
                {s.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            )}
            {s.after?.map((p) => (
              <p key={p} className="mt-3 leading-relaxed text-gray-800">{p}</p>
            ))}
          </section>
        ))}

        <Link href={`/${lang}`} className="mt-12 inline-block font-semibold underline underline-offset-4">
          {t.back}
        </Link>
      </article>
    </div>
  );
}
