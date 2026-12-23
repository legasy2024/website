import dynamic from 'next/dynamic';
import TranslationsProvider from "@/TranslationsProvider";
import initTranslations from "@/i18n";
import localFont from 'next/font/local';
import Script from 'next/script';
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@next/third-parties/google";

//Font
import { DM_Sans } from 'next/font/google';

// Styles
import "@/globals.css";

// Fonts
const dm_sans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
  preload: true,
});

// Components
const Navbar = dynamic(() => import("@/components/common/Navbar/Main"));
import WhatsAppFloatingButton from "@/components/common/WhatsAppFloatingButton";
import MotionProvider from "@/components/common/MotionProvider";
import i18nConfig from "@/i18nConfig";
import { buildLocalBusinessSchema } from "@/lib/localBusinessSchema";
import HideOnLanding from "@/components/common/HideOnLanding";
import CtaTracker from "@/components/common/CtaTracker";

// Lazy load Footer component
const FooterLazyLoading = dynamic(() => import("@/components/common/Footer/Footer"), {
  ssr: true,
  loading: () => <p className="w-full bg-white py-10">Loading Footer...</p>
});

// Namespaces for i18n
const i18nNameSpaces = ["home"];

export const metadata = {
  metadataBase: new URL("https://www.legassystudio.com"),
  openGraph: {
    siteName: "Legassy Studio",
    type: "website",
  },
};

// Sin esto Next renderiza [locale] dinámicamente en cada request (cache-control: no-store)
export function generateStaticParams() {
  return i18nConfig.locales.map((locale) => ({ locale }));
}

export default async function Layout({ children, params: { locale } }) {
  const { t, resources } = await initTranslations(locale, i18nNameSpaces);

  const navbarTranslations = {
    home: t("home:nav_items.home"),
    portfolio: t("home:nav_items.portfolio"),
    about: t("home:nav_items.about"),
    blog: t("home:nav_items.blog"),
    courses: t("home:nav_items.courses"),
    vip: t("home:nav_items.vip"),
    podcast: t("home:nav_items.podcast"),
    academy: t("home:nav_items.academy"),
    contact: t("home:nav_items.contact"),
  }

  const footerTranslations = {
    terms: t("home:footer.terms"),
    privacy: t("home:footer.privacy"),
    address: t("home:footer.address"),
    hours: t("home:footer.hours"),
    maps_url: t("home:footer.maps_url"),
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* Google Search Console Verification */}
        <meta
          name="google-site-verification"
          content="RNDByCq_dRSCpaS4l0BF6Bp01K7RPK5rmkwCOI8jbAw"
        />
        {/* Ahrefs Site Verification */}
        <meta 
          name="ahrefs-site-verification" 
          content="3d7eba9b40dbc368d69901cb93dc90d497e3fa66558cdc3120ccc8f2da6c29bf"
        />
        {/* Ahrefs Analytics */}
        <Script
          id="ahrefs-analytics"
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="eKnA0CCNRBrH8RuXrQ94Ug"
          strategy="lazyOnload"
        />
        {/* Microsoft Clarity (mapas de calor y grabaciones de sesión).
            Solo en producción, igual que GA4, para no grabar localhost ni previews.
            lazyOnload: se carga cuando la página ya terminó, para no frenar el LCP en celular. */}
        {process.env.VERCEL_ENV === "production" && (
          <Script id="microsoft-clarity" strategy="lazyOnload">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zi96j6puor");`}
          </Script>
        )}
        {/* Píxel de Meta (dataset "Legassy Studio" del Business de Meta). Solo en producción.
            PageView al cargar; el píxel registra solo los cambios de página del navegador.
            Los clics a WhatsApp se envían como evento "Contact" desde lib/analytics.js. */}
        {process.env.VERCEL_ENV === "production" && (
          <Script id="meta-pixel" strategy="lazyOnload">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','903349634421360');fbq('track','PageView');`}
          </Script>
        )}
      </head>
      <body className={dm_sans.className}>
        <TranslationsProvider
          resources={resources}
          locale={locale}
          namespaces={i18nNameSpaces}
        >
          <MotionProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-black"
            >
              {locale === "es" ? "Saltar al contenido" : "Skip to content"}
            </a>
            <HideOnLanding><Navbar translations={navbarTranslations} /></HideOnLanding>
            <main id="main">{children}</main>
            <FooterLazyLoading translations={footerTranslations} locale={locale} navLinks={navbarTranslations} />
            <HideOnLanding><WhatsAppFloatingButton /></HideOnLanding>
          </MotionProvider>
          <Analytics />
          <SpeedInsights />
          <CtaTracker />
        </TranslationsProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildLocalBusinessSchema(locale)),
          }}
        />
      </body>
      {/* Google Analytics 4 (gtag.js, carga afterInteractive).
          Solo en el deploy de producción de Vercel: localhost y previews no ensucian los datos. */}
      {process.env.VERCEL_ENV === "production" && <GoogleAnalytics gaId="G-TXNXSBJPZP" />}
    </html>
  );
}