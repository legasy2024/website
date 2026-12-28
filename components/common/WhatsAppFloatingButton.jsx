"use client";

import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { pageMessage, waLink } from "@/lib/whatsapp";

export default function WhatsAppFloatingButton() {
  const pathname = usePathname() || "";

  return (
    <a
      href={waLink(pageMessage(pathname))}
      data-cta="whatsapp_floating"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={pathname.startsWith("/en") ? "Message us on WhatsApp" : "Contactar por WhatsApp"}
      className="wa-floating-button fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe5d]"
    >
      <FaWhatsapp className="h-8 w-8" />
    </a>
  );
}
