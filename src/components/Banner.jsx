import { ArrowRight, ShieldCheck, Store, Truck } from "lucide-react";
import SmartImage from "./SmartImage.jsx";
import { LogoMark } from "./Logo.jsx";

const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=300&q=70`;

const floating = [
  { src: u("photo-1505740420928-5e560c06d30e"), alt: "Headphones", pos: "left-2 top-6 h-28 w-28 lg:h-32 lg:w-32", delay: "0s" },
  { src: u("photo-1542291026-7eec264c27ff"), alt: "Sneaker", pos: "right-0 top-16 h-24 w-24 lg:h-28 lg:w-28", delay: "1.2s" },
  { src: u("photo-1523275335684-37898b6baf30"), alt: "Watch", pos: "bottom-4 left-12 h-24 w-24 lg:h-28 lg:w-28", delay: "2.1s" },
  { src: u("photo-1572635196237-14b3f281503f"), alt: "Sunglasses", pos: "bottom-10 right-8 h-20 w-20 lg:h-24 lg:w-24", delay: "0.6s" },
];

const perks = [
  { icon: Store, label: "120+ trusted stores" },
  { icon: Truck, label: "Island-wide delivery" },
  { icon: ShieldCheck, label: "Secure checkout" },
];

export default function Banner({ onShop }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-lora-navy via-lora-navy to-lora-blue px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 dark:from-lora-deep dark:via-lora-deep dark:to-lora-navy">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-lora-aqua/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-16 -z-10 h-72 w-72 rounded-full bg-lora-red/25 blur-3xl" />
        <svg className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.07]" aria-hidden="true">
          <defs>
            <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="#f1faee" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>

        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
          {/* Copy */}
          <div className="text-lora-cream">
            <span className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-lora-aqua ring-1 ring-white/15">
              <span className="h-1.5 w-1.5 rounded-full bg-lora-red" />
              Multi-vendor marketplace
            </span>

            <h1 className="mt-5 flex animate-fade-up items-center gap-4 [animation-delay:120ms]">
              <LogoMark className="h-14 w-14 shrink-0 drop-shadow-lg sm:h-20 sm:w-20" />
              <span className="animate-shine bg-gradient-to-r from-lora-cream via-lora-aqua to-lora-cream bg-[length:200%_auto] bg-clip-text text-6xl font-extrabold tracking-[0.12em] text-transparent sm:text-8xl">
                LORA
              </span>
              <span className="sr-only"> — one cart, every store</span>
            </h1>

            <p className="mt-5 animate-fade-up text-2xl font-bold sm:text-3xl [animation-delay:240ms]">
              One cart. <span className="text-lora-red">Every store.</span>
            </p>
            <p className="mt-3 max-w-lg animate-fade-up text-base leading-relaxed text-lora-aqua/90 [animation-delay:320ms]">
              Shop Daraz, AliExpress, Amazon and more in one place. Compare prices across sellers and check out once.
            </p>

            <div className="mt-8 flex animate-fade-up flex-wrap gap-3 [animation-delay:420ms]">
              <button
                type="button"
                onClick={onShop}
                className="group inline-flex items-center gap-2 rounded-full bg-lora-red px-6 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#d62f3c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lora-cream"
              >
                Start shopping
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                className="rounded-full px-6 py-3 text-sm font-bold text-lora-cream ring-1 ring-lora-cream/40 transition-colors duration-200 hover:bg-white/10"
              >
                Become a seller
              </button>
            </div>

            <ul className="mt-8 flex animate-fade-up flex-wrap gap-x-6 gap-y-3 text-sm text-lora-cream/90 [animation-delay:520ms]">
              {perks.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-lora-aqua" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Visual */}
          <div className="relative mx-auto hidden aspect-square w-full max-w-md animate-fade-up [animation-delay:300ms] sm:block">
            <div className="absolute inset-8 animate-spin-slow rounded-full border-2 border-dashed border-lora-aqua/30" />
            <div className="absolute inset-20 rounded-full bg-gradient-to-br from-lora-aqua/30 to-lora-blue/20" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="rounded-3xl bg-lora-cream/95 px-6 py-5 text-center text-lora-navy">
                <p className="text-xs font-semibold uppercase tracking-wider text-lora-blue">Mega deals</p>
                <p className="text-4xl font-extrabold">
                  Up to <span className="text-lora-red">50%</span>
                </p>
                <p className="text-xs font-medium text-lora-blue">this week only</p>
              </div>
            </div>
            {floating.map((f, i) => (
              <div
                key={f.alt}
                className={`absolute ${f.pos} animate-float overflow-hidden rounded-full bg-lora-aqua/40 ring-4 ring-white/15`}
                style={{ animationDelay: f.delay }}
              >
                <SmartImage src={f.src} alt={f.alt} seed={`banner-${i}`} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
