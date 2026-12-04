import { categories } from "../data/products.js";
import SmartImage from "./SmartImage.jsx";

export default function Categories({ active, onSelect }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8" aria-labelledby="cat-title">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 id="cat-title" className="text-2xl font-extrabold sm:text-3xl">Shop by category</h2>
          <p className="mt-1 text-sm text-lora-blue dark:text-lora-aqua">Find what you love, faster.</p>
        </div>
        {active && (
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="text-sm font-semibold text-lora-red hover:underline"
          >
            Clear filter
          </button>
        )}
      </div>

      <ul className="grid grid-cols-4 gap-x-3 gap-y-6 sm:gap-x-5 md:grid-cols-8">
        {categories.map((c) => {
          const selected = active === c.id;
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onSelect(selected ? null : c.id)}
                aria-pressed={selected}
                className="group flex w-full flex-col items-center gap-2 text-center"
              >
                <span
                  className={`block aspect-square w-full max-w-28 overflow-hidden rounded-full bg-lora-aqua/40 transition-transform duration-300 group-hover:-translate-y-1 dark:bg-lora-deep ${
                    selected ? "outline-3 outline-offset-3 outline-lora-red" : ""
                  }`}
                >
                  <SmartImage
                    src={c.image}
                    alt=""
                    seed={c.id}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </span>
                <span
                  className={`text-xs font-semibold leading-tight transition-colors duration-200 sm:text-sm ${
                    selected ? "text-lora-red" : "group-hover:text-lora-red"
                  }`}
                >
                  {c.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
