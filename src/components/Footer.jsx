import { Headphones, Mail, MapPin, Phone, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { LogoMark } from "./Logo.jsx";

const columns = [
  { title: "Customer Care", links: ["Help Center", "How to Buy", "Track Your Order", "Returns & Refunds", "Contact Us"] },
  { title: "LORA", links: ["About LORA", "Careers", "Affiliate Program", "Terms & Conditions", "Privacy Policy"] },
  { title: "Make Money with Us", links: ["Sell on LORA", "Seller Center", "Seller Guidelines", "Advertise Your Products", "LORA University"] },
];

const features = [
  { icon: Truck, title: "Fast delivery", text: "Island-wide in 2–5 days" },
  { icon: RotateCcw, title: "Easy returns", text: "14-day free returns" },
  { icon: ShieldCheck, title: "Buyer protection", text: "100% secure payments" },
  { icon: Headphones, title: "24/7 support", text: "We're here to help" },
];

const payments = ["VISA", "Mastercard", "PayPal", "Amex", "Cash on Delivery"];

function StoreBadge({ top, bottom }) {
  return (
    <a
      href="#"
      className="flex items-center gap-2.5 rounded-xl bg-white/10 px-4 py-2 ring-1 ring-white/15 transition-colors duration-200 hover:bg-white/20"
    >
      <LogoMark className="h-7 w-7" />
      <span className="leading-tight">
        <span className="block text-[10px] uppercase tracking-wide text-lora-aqua">{top}</span>
        <span className="block text-sm font-bold">{bottom}</span>
      </span>
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="mt-20 bg-lora-navy text-lora-cream dark:bg-lora-deep">
      {/* Feature strip */}
      <div className="border-b border-white/10">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lora-red/90">
                <Icon className="h-5 w-5 text-white" />
              </span>
              <span>
                <span className="block text-sm font-bold">{title}</span>
                <span className="block text-xs text-lora-aqua">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-10 w-10" />
            <span className="text-2xl font-extrabold tracking-[0.18em]">LORA</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-lora-aqua">
            LORA brings your favourite online stores together in one simple marketplace. Browse, compare and buy from
            trusted sellers — all with a single cart.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-lora-cream/85">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-lora-aqua" /> Colombo, Sri Lanka</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-lora-aqua" /> +94 11 234 5678</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-lora-aqua" /> support@lora.example</li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <StoreBadge top="Get it on" bottom="Google Play" />
            <StoreBadge top="Download on the" bottom="App Store" />
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-bold uppercase tracking-wider text-lora-aqua">{col.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-lora-cream/85 transition-colors duration-200 hover:text-lora-red">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:px-6 md:flex-row lg:px-8">
          <p className="text-xs text-lora-aqua">© {new Date().getFullYear()} LORA Marketplace. All rights reserved.</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {payments.map((p) => (
              <li key={p} className="rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-bold tracking-wide">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
