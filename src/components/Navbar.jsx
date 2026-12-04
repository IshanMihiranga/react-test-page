import { Link, useNavigate } from "react-router-dom";
import { Moon, Search, ShoppingCart, Sun, User } from "lucide-react";
import Logo from "./Logo.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { vendors } from "../data/products.js";

const iconBtn =
  "relative grid h-10 w-10 place-items-center rounded-full text-lora-navy transition-colors duration-200 hover:bg-lora-aqua/40 focus-visible:outline-2 focus-visible:outline-lora-blue dark:text-lora-cream dark:hover:bg-lora-deep";

function SearchBox({ query, onQuery, className = "" }) {
  return (
    <label className={`relative block ${className}`}>
      <span className="sr-only">Search products</span>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-lora-blue dark:text-lora-aqua" />
      <input
        type="search"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        placeholder="Search products across all stores…"
        className="w-full rounded-full bg-white/80 py-2.5 pl-11 pr-4 text-sm text-lora-navy placeholder:text-lora-blue/70 outline-none ring-1 ring-lora-aqua/60 transition focus:ring-2 focus:ring-lora-blue dark:bg-lora-deep dark:text-lora-cream dark:placeholder:text-lora-aqua/60 dark:ring-lora-blue/40 dark:focus:ring-lora-aqua"
      />
    </label>
  );
}

export default function Navbar({ vendor, onVendor, query, onQuery, cartCount = 0 }) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const selectVendor = (id) => {
    onVendor(id);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 animate-nav-in border-b border-lora-aqua/40 bg-lora-cream/85 backdrop-blur-lg dark:border-lora-deep dark:bg-lora-ink/85">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top row */}
        <div className="flex h-16 items-center justify-between gap-4">
          <Logo />

          <SearchBox query={query} onQuery={onQuery} className="hidden max-w-xl flex-1 md:block" />

          <nav className="flex items-center gap-1" aria-label="Account">
            <button
              type="button"
              onClick={toggleTheme}
              className={iconBtn}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button type="button" className={iconBtn} aria-label={`Cart, ${cartCount} items`}>
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-lora-red px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
            <Link to="/profile" className={iconBtn} aria-label="Profile">
              <User className="h-5 w-5" />
            </Link>
          </nav>
        </div>

        {/* Mobile search */}
        <SearchBox query={query} onQuery={onQuery} className="pb-3 md:hidden" />

        {/* Store tabs */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-3" role="tablist" aria-label="Stores">
          {vendors.map((v) => {
            const active = v.id === vendor;
            return (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectVendor(v.id)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-200 ${
                  active
                    ? "bg-lora-navy text-lora-cream dark:bg-lora-aqua dark:text-lora-navy"
                    : "text-lora-blue hover:bg-lora-aqua/40 hover:text-lora-navy dark:text-lora-aqua dark:hover:bg-lora-deep dark:hover:text-lora-cream"
                }`}
              >
                {v.name}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
