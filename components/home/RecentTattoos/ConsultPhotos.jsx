import Image from "next/image";
import Link from "next/link";
import realismo62 from "@/components/portfolio/thumbs/realismo/realismo62.jpg";
import realismo65 from "@/components/portfolio/thumbs/realismo/realismo65.jpg";
import realismo70 from "@/components/portfolio/thumbs/realismo/realismo70.jpg";

// Tres tatuajes recientes junto al formulario de la consulta
const PHOTOS = [
  { src: realismo70, es: "Tatuaje de manga completa con un ángel y un león rugiendo", en: "Full sleeve tattoo with an angel and a roaring lion" },
  { src: realismo65, es: "Tatuaje en el brazo de una máscara de samurái con casco de dragón", en: "Upper arm tattoo of a samurai mask with a dragon helmet" },
  { src: realismo62, es: "Tatuaje en el pecho de Jesús con ángeles", en: "Chest tattoo of Jesus with angels" },
];

const TILT = ["-rotate-3", "z-10 lg:-translate-y-3", "rotate-3"];

export default function ConsultPhotos({ locale = "es" }) {
  const isEn = locale === "en";
  return (
    <Link
      href={`/${locale}/portfolio`}
      data-cta="home_consult_photos"
      aria-label={isEn ? "See our tattoo portfolio" : "Ver el portafolio de tatuajes"}
      className="mt-12 flex justify-center lg:mt-10 lg:shrink-0"
    >
      {PHOTOS.map((photo, i) => (
        <span
          key={photo.es}
          className={`relative -mx-1.5 block aspect-[3/4] w-[34%] max-w-[210px] overflow-hidden rounded-xl shadow-xl ring-2 ring-white transition-transform duration-300 hover:z-20 hover:rotate-0 hover:scale-105 lg:w-[200px] ${TILT[i]}`}
        >
          <Image src={photo.src} alt={`${isEn ? photo.en : photo.es}, Legassy Studio, Cali`} fill sizes="(max-width: 1023px) 34vw, 200px" className="object-cover" />
        </span>
      ))}
    </Link>
  );
}
