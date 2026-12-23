"use client";

import { useEffect, useRef, useState } from "react";
import { FaCalendarAlt, FaClock, FaPencilAlt, FaBoxOpen } from "react-icons/fa";
import "./CourseFacts.css";

const facts = [
  { icon: FaPencilAlt, tone: "light", number: 15, label: "clases presenciales", detail: "Cada una con un paso nuevo", visual: "classes" },
  { icon: FaClock, tone: "graphite", number: 3, suffix: " h", label: "por clase", detail: "Tiempo para practicar de verdad", visual: "hours" },
  { icon: FaCalendarAlt, tone: "steel", number: 5, label: "semanas de formación", detail: "Del papel a la piel real", visual: "path" },
  { icon: FaBoxOpen, tone: "black", text: "Tuya", label: "la máquina con kit", detail: "Te la llevas, incluida en el precio", visual: "kit" },
];

// Dibujo pequeño de cada dato (decorativo: el texto ya lo dice)
function FactVisual({ type }) {
  if (type === "classes") {
    return <span className="grid w-fit grid-cols-5 gap-1.5">{Array.from({ length: 15 }, (_, i) => <span key={i} style={{ "--d": i }} className="fact-dot h-2.5 w-2.5 rounded-full" />)}</span>;
  }
  if (type === "hours") {
    return <span className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} style={{ "--d": i * 4 }} className="fact-dot h-2.5 flex-1 rounded-full" />)}</span>;
  }
  if (type === "path") {
    return <span className="flex items-center gap-1">{[0, 1, 2].map((i) => <span key={i} className={`flex items-center gap-1 ${i ? "flex-1" : ""}`}>{i > 0 && <span className="h-0.5 flex-1 bg-current opacity-30" />}<span style={{ "--d": i * 4 }} className="fact-dot h-3.5 w-3.5 rounded-full" /></span>)}</span>;
  }
  return <span className="inline-block rounded-full bg-[#D8CDBC] px-3 py-1 text-black text-xs font-bold">✓ Incluida</span>;
}

const ticker = ["Dibujo", "Piel sintética", "Piel real", "Máquina incluida", "Estudio activo", "Sur de Cali"];

function CountUp({ to, run }) {
  // El servidor pinta el número final; la cuenta solo corre al entrar en pantalla
  const [value, setValue] = useState(to);
  useEffect(() => {
    if (!run || to < 2) return undefined;
    let frame;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, Math.max(0, (now - start) / 1100));
      setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(frame); setValue(to); };
  }, [run, to]);
  return value;
}

export default function CourseFacts() {
  const ref = useRef(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setRun(true); observer.disconnect(); } },
      { threshold: 0.35 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={`course-facts bg-[#0B0B0B] ${run ? "is-live" : ""}`}>
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-6 pb-10 pt-4 md:grid-cols-4 md:gap-5 md:px-12 md:pb-14 desktop:px-0">
        {facts.map(({ icon: Icon, tone, number, suffix, text, label, detail, visual }, index) => (
          <li
            key={label}
            style={{ "--i": index }}
            className={`course-fact fact-${tone} relative flex flex-col overflow-hidden rounded-3xl p-5 transition duration-300 hover:-translate-y-2 hover:shadow-2xl md:p-6`}
          >
            <Icon aria-hidden="true" className="fact-icon absolute -right-5 -top-5 h-24 w-24 md:h-32 md:w-32" />
            <p className="relative mt-12 whitespace-nowrap text-4xl font-bold leading-none md:mt-16 md:text-6xl">
              {text || <><CountUp to={number} run={run} />{suffix}</>}
            </p>
            <p className="relative mt-3 font-bold leading-tight md:text-lg">{label}</p>
            <p className="relative mb-5 mt-1 text-sm">{detail}</p>
            <span className="relative mt-auto block" aria-hidden="true"><FactVisual type={visual} /></span>
          </li>
        ))}
      </ul>
      <div className="overflow-hidden bg-[#D8CDBC] py-3 text-black" aria-hidden="true">
        <div className="course-ticker flex w-max">
          {[0, 1, 2, 3].map((copy) => (
            <span key={copy} className="flex shrink-0">
              {ticker.map((item) => (
                <span key={item} className="flex items-center whitespace-nowrap text-sm font-bold uppercase tracking-[0.2em]">
                  <span className="px-5">{item}</span>✦
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
