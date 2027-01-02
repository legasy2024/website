import Image from "next/image";
import Link from "next/link";
import realismo60 from "@/components/portfolio/thumbs/realismo/realismo60.jpg";
import realismo61 from "@/components/portfolio/thumbs/realismo/realismo61.jpg";
import realismo63 from "@/components/portfolio/thumbs/realismo/realismo63.jpg";
import realismo64 from "@/components/portfolio/thumbs/realismo/realismo64.jpg";
import realismo66 from "@/components/portfolio/thumbs/realismo/realismo66.jpg";
import realismo67 from "@/components/portfolio/thumbs/realismo/realismo67.jpg";
import realismo68 from "@/components/portfolio/thumbs/realismo/realismo68.jpg";
import realismo69 from "@/components/portfolio/thumbs/realismo/realismo69.jpg";
import "./TattooRibbon.css";

// Cinta de tatuajes recientes: corre sola y se detiene al pasar el cursor o enfocarla
const PHOTOS = [
  { src: realismo69, es: "Tatuaje de manga completa con Al Capone, un auto clásico y un reloj roto", en: "Full sleeve tattoo with Al Capone, a classic car and a broken clock" },
  { src: realismo64, es: "Tatuaje en el brazo de un rostro con barba y un águila", en: "Upper arm tattoo of a bearded face and an eagle" },
  { src: realismo66, es: "Tatuaje de manga completa con el Joker y una mujer con maquillaje de payaso", en: "Full sleeve tattoo with the Joker and a woman in clown makeup" },
  { src: realismo68, es: "Tatuaje en realismo del rostro de Jesús y el Cristo Redentor", en: "Realism tattoo of Jesus above Christ the Redeemer" },
  { src: realismo60, es: "Tatuaje de manga completa con un guerrero con casco, un escudo y un rostro con barba", en: "Full sleeve tattoo with a helmeted warrior, a shield and a bearded face" },
  { src: realismo63, es: "Tatuaje en la pantorrilla con Jesús, un felino rugiendo y un reloj", en: "Calf tattoo with Jesus, a roaring big cat and a clock" },
  { src: realismo67, es: "Tatuaje de manga completa con un caballero abrazando a una dama", en: "Full sleeve tattoo with a knight embracing a woman" },
  { src: realismo61, es: "Tatuaje de manga completa con Jesús, una cruz y un ángel con espada", en: "Full sleeve tattoo with Jesus, a cross and an angel with a sword" },
];

export default function TattooRibbon({ locale = "es" }) {
  const isEn = locale === "en";
  const group = (copy) => (
    <span className="tattoo-ribbon-group" aria-hidden={copy || undefined}>
      {PHOTOS.map((photo) => (
        <span key={photo.es} className="tattoo-ribbon-item">
          <Image src={photo.src} alt={copy ? "" : `${isEn ? photo.en : photo.es}, Legassy Studio, Cali`} fill sizes="(max-width: 767px) 170px, 240px" className="object-cover" />
        </span>
      ))}
    </span>
  );
  return (
    <Link
      href={`/${locale}/portfolio`}
      data-cta="home_ribbon_portfolio"
      aria-label={isEn ? "See our tattoo portfolio" : "Ver el portafolio de tatuajes"}
      className="tattoo-ribbon"
    >
      <span className="tattoo-ribbon-track">
        {group(false)}
        {group(true)}
      </span>
    </Link>
  );
}
