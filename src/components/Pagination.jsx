import { ChevronLeft, ChevronRight } from "lucide-react";

function pageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current, current - 1, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  sorted.forEach((p, i) => {
    if (i && p - sorted[i - 1] > 1) out.push("…");
    out.push(p);
  });
  return out;
}

const base =
  "grid h-10 min-w-10 place-items-center rounded-full px-3 text-sm font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-40";
const idle = "text-lora-navy hover:bg-lora-aqua/40 dark:text-lora-cream dark:hover:bg-lora-deep";

export default function Pagination({ page, total, onChange }) {
  if (total <= 1) return null;
  return (
    <nav className="mt-12 flex items-center justify-center gap-1 sm:gap-2" aria-label="Pagination">
      <button type="button" className={`${base} ${idle}`} onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Previous page">
        <ChevronLeft className="h-4 w-4" />
      </button>
      {pageList(page, total).map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className="px-1 text-lora-blue">…</span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            aria-current={p === page ? "page" : undefined}
            className={`${base} ${p === page ? "bg-lora-navy text-lora-cream dark:bg-lora-aqua dark:text-lora-navy" : idle}`}
          >
            {p}
          </button>
        )
      )}
      <button type="button" className={`${base} ${idle}`} onClick={() => onChange(page + 1)} disabled={page === total} aria-label="Next page">
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
