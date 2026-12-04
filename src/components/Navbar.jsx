import { Link } from "react-router-dom";
import { CircleHelp, Moon, Search, ShoppingCart, Smartphone, Store, Sun, User } from "lucide-react";
import Logo from "./Logo.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const iconBtn =
  "relative grid h-10 w-10 place-items-center rounded-full text-lora-navy transition-colors duration-200 hover:bg-lora-aqua/40 focus-visible:outline-2 focus-visible:outline-lora-blue dark:text-lora-cream dark:hover:bg-lora-deep";

const topLink =
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded px-1 py-0.5 transition-colors duration-200 hover:text-lora-red focus-visible:outline-2 focus-visible:outline-lora-aqua";

function SearchBox({ query, onQuery, className = "" }) {
  return (
    <label className={`relative block ${className}`}>
      <span className="sr-only">Search products</span>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-lora-blue dark:text-lora-aqua" />
      <input
        type="search"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        placeholder="Search in LORA…"
        className="w-full rounded-full bg-white/80 py-2.5 pl-11 pr-4 text-sm text-lora-navy placeholder:text-lora-blue/70 outline-none ring-1 ring-lora-aqua/60 transition focus:ring-2 focus:ring-lora-blue dark:bg-lora-deep dark:text-lora-cream dark:placeholder:text-lora-aqua/60 dark:ring-lora-blue/40 dark:focus:ring-lora-aqua"
      />
    </label>
  );
}

export default function Navbar({ query, onQuery, cartCount = 0 }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 animate-nav-in">
      {/* Utility bar */}
      <div className="bg-lora-navy text-lora-cream dark:bg-lora-deep">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-xs font-medium sm:px-6 lg:px-8">
          <a href="#" className={`${topLink} hidden lg:inline-flex`}>
            <Smartphone className="h-3.5 w-3.5 text-lora-aqua" />
            Save more on the LORA app
          </a>
          <nav className="ml-auto flex items-center gap-3 sm:gap-5" aria-label="Help and account">
            <a href="#" className={`${topLink} hidden md:inline-flex`}>
              <Store className="h-3.5 w-3.5 text-lora-aqua" />
              Sell on LORA
            </a>
            <a href="#" className={topLink}>
              <CircleHelp className="h-3.5 w-3.5 text-lora-aqua" />
              Help &amp; Support
            </a>
            <span className="h-3.5 w-px bg-lora-cream/25" aria-hidden="true" />
            <button type="button" className={topLink}>
              Login
            </button>
            <button
              type="button"
              className="whitespace-nowrap rounded-full bg-lora-red px-3 py-1 font-semibold text-white transition-colors duration-200 hover:bg-[#d62f3c] focus-visible:outline-2 focus-visible:outline-lora-aqua"
            >
              Sign Up
            </button>
          </nav>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-lora-aqua/40 bg-lora-cream/85 backdrop-blur-lg dark:border-lora-deep dark:bg-lora-ink/85">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
        </div>
      </div>
    </header>
  );
}
