import { pageMessage, waLink } from "@/lib/whatsapp";
import PortfolioGallery from "./PortfolioGallery/PortfolioGallery";
import CtaButton from "@/components/common/CtaButton/CtaButton";
import Link from "next/link";
import localFont from "next/font/local";

// Galerías del blog por zona del cuerpo (las que más crecen en Google)
const placementLinks = {
  es: [
    { href: "/es/blog/tatuajes-en-la-mano-galeria", label: "mano" },
    { href: "/es/blog/tatuajes-para-mujer-en-la-muneca-galeria", label: "muñeca" },
    { href: "/es/blog/tatuajes-para-mujer-en-el-brazo-galeria", label: "brazo" },
    { href: "/es/blog/tatuajes-en-la-espalda-galeria", label: "espalda" },
    { href: "/es/blog/tatuajes-en-la-pierna-galeria", label: "pierna" },
  ],
  en: [
    { href: "/en/blog/forearm-tattoos-gallery-inspiration", label: "forearm" },
    { href: "/en/blog/back-tattoos-gallery-inspiration", label: "back" },
    { href: "/en/blog/leg-tattoos-gallery-inspiration", label: "leg" },
    { href: "/en/blog/full-sleeve-tattoo-gallery-inspiration", label: "full sleeve" },
  ],
};

const eagleFont = localFont({
  src: "../../../public/fonts/eagle/EagleHorizonP.ttf",
});

function PortfolioSection({ translations, locale }) {
  const whatsappUrl = waLink(pageMessage(`/${locale}`));
  return (
    <section className="flex flex-col py-20 bg-BgSlate w-full h-full px-4 md:px-16">
      <div className="w-full max-w-[1200px] place-self-center">
        <h2 className="text-[#585858]">{translations.title}</h2>

        {/* Texto Desktop */}
        <div className="hidden md:flex flex-row items-center">
          <span className="text-TextBlack font-bold text-xl sm:text-2xl md:text-3xl">
            {translations.start_text}{" "}
          </span>
          <span className={`font-normal text-BgOrange text-2xl md:text-4xl -mt-4 ml-2 ${eagleFont.className}`}>
            {translations.style_text}
          </span>
          <span className="text-TextBlack ml-2 font-bold text-xl sm:text-2xl md:text-3xl">
            {translations.middle_text}{" "}
          </span>
          <span className={`font-normal text-BgOrange text-2xl md:text-4xl -mt-4 ml-2 ${eagleFont.className}`}>
            {translations.style_text_2}
          </span>
          <span className="text-TextBlack ml-2 font-bold text-xl sm:text-2xl md:text-3xl">
            {translations.end_text}
          </span>
        </div>

        {/* Texto Mobile */}
        <div className="flex md:hidden flex-col items-center">
          {/* First Row */}
          <div className="flex flex-row items-center">
            <span className="text-TextBlack font-bold text-2xl">
              {translations.start_text}{" "}
            </span>
            <span className={`font-normal text-BgOrange text-2xl md:text-4xl -mt-2 ml-2 ${eagleFont.className}`}>
              {translations.style_text}
            </span>
            <span className="text-TextBlack ml-2 font-bold text-2xl">
              {translations.middle_text}{" "}
            </span>
          </div>

          {/* Second Row */}
          <div className="flex flex-row items-center">
            <span className={`font-normal text-BgOrange text-2xl md:text-4xl -mt-2 ml-2 ${eagleFont.className}`}>
              {translations.style_text_2}
            </span>
            <span className="text-TextBlack ml-2 font-bold text-2xl">
              {translations.end_text}
            </span>
          </div>
        </div>

        <div className="my-10">
          {/* Pass the locale prop to PortfolioGallery */}
          <PortfolioGallery locale={locale} />
        </div>

        {/* Enlace a la galería del blog que posiciona "tatuajes pequeños para mujer" */}
        <p className="-mt-4 mb-10 text-center text-TextBlack">
          {locale === "en" ? "Looking for something delicate? " : "¿Buscas algo delicado? "}
          <Link
            href={locale === "en" ? "/en/blog/small-tattoos-for-women-gallery" : "/es/blog/tatuajes-pequenos-para-mujer-galeria"}
            data-cta="home_portfolio_small_tattoos_women"
            className="font-semibold text-BgOrange underline underline-offset-4 hover:opacity-80"
          >
            {locale === "en" ? "See small tattoo ideas for women →" : "Mira ideas de tatuajes pequeños para mujer →"}
          </Link>
          <span className="mt-2 block text-sm">
            {locale === "en" ? "By placement: " : "Por zona: "}
            {(locale === "en" ? placementLinks.en : placementLinks.es).map((link, i) => (
              <span key={link.href}>
                {i > 0 && " · "}
                <Link
                  href={link.href}
                  data-cta="home_portfolio_placement"
                  className="inline-block py-1 underline underline-offset-4 hover:text-BgOrange"
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </span>
        </p>

        <a
          className="mt-20"
          data-cta="home_portfolio_whatsapp"
          href={whatsappUrl}
          target="_blank"
        >
          <CtaButton text={translations.cta_label} buttonText={translations.cta} />
        </a>
      </div>
    </section>
  );
}

export default PortfolioSection;