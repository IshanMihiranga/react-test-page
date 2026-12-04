import { Link } from "react-router-dom";

/** LORA brand mark: a rounded tile with a stylised "L" and a red accent dot. */
export function LogoMark({ className = "h-9 w-9" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lora-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#457b9d" />
          <stop offset="100%" stopColor="#1d3557" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill="url(#lora-mark)" />
      <path d="M13 10v17a3 3 0 0 0 3 3h11" fill="none" stroke="#f1faee" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="27.5" cy="13.5" r="4" fill="#e63946" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="LORA home">
      <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:-rotate-6" />
      <span className="text-2xl font-extrabold tracking-[0.18em] text-lora-navy dark:text-lora-cream">
        LORA
      </span>
    </Link>
  );
}
