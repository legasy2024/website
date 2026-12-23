"use client";

import { usePathname } from "next/navigation";

// Landings de campaña: sin menú ni botón flotante general, para que la única acción sea escribir por WhatsApp.
const LANDING_PATHS = ["/curso-de-tatuaje-cali"];

export default function HideOnLanding({ children }) {
  const pathname = usePathname() || "";
  return LANDING_PATHS.some((path) => pathname.replace(/\/$/, "").endsWith(path)) ? null : children;
}
