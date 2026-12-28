"use client";

import { useRef, useState } from "react";
import { trackLead } from "@/lib/analytics";
import { waLink } from "@/lib/whatsapp";

// Mismo buzón de Formspree que el formulario de correo de la web.
const ENDPOINT = "https://formspree.io/f/mgakbjaq";

const SIZES = [
  "Small (one session)",
  "Medium (forearm, calf, shoulder)",
  "Half sleeve",
  "Full sleeve",
  "Full back",
  "Not sure yet",
];

const field =
  "mt-1 w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-base font-normal text-white placeholder:text-gray-400 focus:border-[#D8CDBC] focus:outline-none focus:ring-1 focus:ring-[#D8CDBC]";

function Label({ text, optional, children, className = "" }) {
  return (
    <label className={`block text-sm font-semibold text-white ${className}`}>
      {text}
      {optional && <span className="font-normal text-gray-400"> (optional)</span>}
      {children}
    </label>
  );
}

/** Formulario para quien viaja desde el exterior y prefiere escribir por correo. Solo en inglés. */
export default function TripForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onSubmit = async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Tattoo trip request: ${data.size}, from ${data.country}`,
          source: "Web en inglés, formulario de viaje",
          ...data,
        }),
      });
      if (!response.ok) throw new Error(`Formspree ${response.status}`);
      setStatus("sent");
      trackLead("trip_form");
    } catch (error) {
      console.error("Trip form error:", error);
      setStatus("error");
    }
  };

  // Botón y no enlace: así lo que escribió la persona no viaja a Analytics dentro de la URL.
  const sendOnWhatsApp = () => {
    const data = Object.fromEntries(new FormData(formRef.current));
    const lines = [
      "Hi! I'm planning a tattoo trip to Cali and I'd like a free quote.",
      data.idea && `Idea: ${data.idea}`,
      data.size && `Size: ${data.size}`,
      data.placement && `Placement: ${data.placement}`,
      data.dates && `Travel dates: ${data.dates}`,
      data.country && `Coming from: ${data.country}`,
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl bg-white/10 p-6 text-white">
        <p className="text-xl font-bold">Got it, thank you!</p>
        <p className="mt-2 text-gray-300">
          We&apos;ll reply by email in English. If you have reference photos, reply to that email or send them on WhatsApp.
        </p>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Label text="Your tattoo idea" className="sm:col-span-2">
        <textarea
          name="idea"
          required
          rows={3}
          maxLength={1500}
          placeholder="Example: black and grey sleeve with a lion and a compass"
          className={field}
        />
      </Label>
      <Label text="Approximate size">
        <select name="size" required defaultValue="" className={`${field} [&>option]:text-black`}>
          <option value="" disabled>Choose one</option>
          {SIZES.map((size) => <option key={size}>{size}</option>)}
        </select>
      </Label>
      <Label text="Placement">
        <input name="placement" required maxLength={100} placeholder="Left arm, back, calf" className={field} />
      </Label>
      <Label text="Travel dates" optional>
        <input name="dates" maxLength={100} placeholder="March 10 to 20, or not sure yet" className={field} />
      </Label>
      <Label text="Where are you coming from?">
        <input name="country" required maxLength={100} autoComplete="country-name" placeholder="City and country" className={field} />
      </Label>
      <Label text="Name">
        <input name="name" required maxLength={100} autoComplete="name" className={field} />
      </Label>
      <Label text="Email">
        <input name="email" type="email" required maxLength={150} autoComplete="email" placeholder="you@example.com" className={field} />
      </Label>
      {/* Trampa para robots: las personas no la ven. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={sending}
          data-cta="trip_form_submit"
          data-cta-channel="ui"
          className="rounded-full bg-[#D8CDBC] px-6 py-3 font-semibold text-black transition-colors hover:bg-white disabled:opacity-60"
        >
          {sending ? "Sending" : "Get my free quote"}
        </button>
        <button
          type="button"
          onClick={sendOnWhatsApp}
          data-cta="trip_form_whatsapp"
          data-cta-channel="whatsapp"
          className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
        >
          Send it on WhatsApp instead
        </button>
      </div>
      <p className="text-sm text-gray-400 sm:col-span-2" aria-live="polite">
        {status === "error"
          ? "Your request didn't go through. Please try again or send it on WhatsApp."
          : "We only use your details to reply to this request."}
      </p>
    </form>
  );
}
