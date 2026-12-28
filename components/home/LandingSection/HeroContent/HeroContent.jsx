'use client';

import { usePathname } from "next/navigation";
import { pageMessage, waLink } from "@/lib/whatsapp";
import Button from "@/components/common/Button/Button";
import Image from "next/image";
import emblemImg from "../assets/emblem.svg";
import { motion } from "framer-motion";
import localFont from "next/font/local";

const eagleFont = localFont({
  src: '../../../../public/fonts/eagle/EagleHorizonP.ttf'
});

function HeroContent( { translations } ) {
  const whatsappUrl = waLink(pageMessage(usePathname() || ""));
  // Variants para las animaciones de texto
  const titleVariants = {
    hidden: { 
      opacity: 0,
      y: -20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.3, // Primer elemento en aparecer
      },
    },
  };

  const subtitleVariants = {
    hidden: { 
      opacity: 0,
      y: -30,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1,
        ease: "easeOut",
        delay: 0.3, // Aparece después del título principal
      },
    },
  };

  const descriptionVariants = {
    hidden: { 
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        delay: 0.5, // Aparece después del subtítulo
      },
    },
  };

  const buttonVariants = {
    hidden: { 
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.7, // Último elemento en aparecer
      },
    },
  };

  const logoVariants = {
    hidden: { 
      opacity: 0,
      scale: 0.8,
      rotate: -10,
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.7,
        delay: 0.1,
        ease: "easeOut",
      },
    },
  };

  return (
    <>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={logoVariants}
        className=""
      >
        <Image src={emblemImg} width={80} height={80} alt="Emblema" />
      </motion.div>
      
      <div className="flex flex-col items-center justify-center p-5 text-center">
        {/* El lema es visual; el H1 es la frase con "estudio de tatuajes en Cali"
            para que Google entienda de qué trata la página (antes el H1 era el lema). */}
        <motion.p 
          className="bg-gradient-to-b from-white to-[#989898] text-transparent bg-clip-text text-2xl   md:text-5xl p-1"
          initial={false}
          animate="visible"
          variants={titleVariants}
        >
          {translations.hero_title}
        </motion.p>
        

        <motion.p 
          className={`text-[#D8CDBC]  text-[40px]  md:text-8xl mb-4 ${eagleFont.className}`}
          initial="hidden"
          animate="visible"
          variants={subtitleVariants}
        >
          {translations.hero_subtitle}
        </motion.p>
        
        <motion.h1 
          className="text-TextSecondary-100 max-w-96 mt-5 text-center text-lg"
          initial="hidden"
          animate="visible"
          variants={descriptionVariants}
        >
          {translations.hero_text}
        </motion.h1>
        
        <motion.a
          initial="hidden"
          animate="visible"
          variants={buttonVariants}
          data-cta="home_hero_whatsapp"
          href={whatsappUrl}
          target="_blank"
        >
          <Button className="mt-6" color="default">
          {translations.cta}
          </Button>
        </motion.a>
      </div>
    </>
  );
}

export default HeroContent;