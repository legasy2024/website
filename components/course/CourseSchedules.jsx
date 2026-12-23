import { FaCalendarCheck, FaMoon, FaSun, FaWhatsapp } from "react-icons/fa";
import "./CourseSchedules.css";

const WEEK = ["L", "M", "M", "J", "V", "S", "D"];

const schedules = [
  { id: "manana", name: "Mañana", days: "Lunes a miércoles", plan: "1 clase por día, 5 semanas", from: "9:00 a.m.", to: "12:00 m.", active: [0, 1, 2], icon: FaSun, hook: "Arranca el día con la máquina en la mano", tone: "light", message: "la mañana (lunes a miércoles, 9 a 12)" },
  { id: "noche", name: "Noche", days: "Lunes a miércoles", plan: "1 clase por día, 5 semanas", from: "6:00 p.m.", to: "9:00 p.m.", active: [0, 1, 2], icon: FaMoon, hook: "Sales del trabajo y vienes a tatuar", tone: "black", message: "la noche (lunes a miércoles, 6 a 9)" },
  { id: "sabados", name: "Sábados", days: "Todo el día", plan: "3 clases por día, 5 sábados", from: "9:00 a.m.", to: "7:00 p.m.", active: [5], icon: FaCalendarCheck, hook: "Deja la semana libre y métete de lleno", tone: "steel", message: "los sábados (9 a 7)" },
];

export default function CourseSchedules({ phone }) {
  return (
    <ul className="mt-10 grid gap-5 md:grid-cols-3">
      {schedules.map(({ id, name, days, plan, from, to, active, icon: Icon, hook, tone, message }) => (
        <li key={id}>
          <a
            href={`https://wa.me/${phone}?text=${encodeURIComponent(`¡Quiero empezar ahora! Me interesa el curso de tatuaje en el horario de ${message}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            data-cta={`curso_horario_${id}`}
            className={`schedule-card schedule-${tone} group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-2 hover:shadow-2xl md:p-7`}
          >
            <Icon aria-hidden="true" className="schedule-icon absolute -right-6 -top-6 h-36 w-36" />
            <h3 className="relative text-3xl font-bold md:text-4xl">{name}</h3>
            <p className="relative mt-2 max-w-[75%] text-sm">{hook}</p>
            <p className="relative mt-8 text-2xl font-bold">{from} <span aria-hidden="true">→</span><span className="sr-only">a</span> {to}</p>
            <p className="relative mt-1 text-sm">{days}</p>
            <p className="relative mt-1 text-sm font-bold">{plan}</p>
            <span className="relative mt-4 flex gap-1.5" aria-hidden="true">
              {WEEK.map((day, index) => (
                <span key={index} className={`schedule-day flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${active.includes(index) ? "is-on" : ""}`}>{day}</span>
              ))}
            </span>
            <span className="relative mt-7 inline-flex items-center gap-2 font-bold">
              <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
              <span className="underline underline-offset-4">Quiero este horario</span>
              <span aria-hidden="true" className="transition duration-300 group-hover:translate-x-1.5">→</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
