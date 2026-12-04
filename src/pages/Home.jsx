import { useEffect, useMemo, useRef, useState } from "react";
import Banner from "../components/Banner.jsx";
import Categories from "../components/Categories.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Pagination from "../components/Pagination.jsx";
import { categories, products, vendors } from "../data/products.js";

const PER_PAGE = 12;

export default function Home({ vendor, query }) {
  const [category, setCategory] = useState(null);
  const [page, setPage] = useState(1);
  const productsRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (vendor === "all" || p.vendor === vendor) &&
        (!category || p.category === category) &&
        (!q || p.name.toLowerCase().includes(q))
    );
  }, [vendor, category, query]);

  useEffect(() => {
    setPage(1);
  }, [vendor, category, query]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const goTo = (p) => {
    setPage(p);
    productsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const vendorLabel = vendors.find((v) => v.id === vendor)?.name;
  const catLabel = categories.find((c) => c.id === category)?.name;

  return (
    <main>
      <Banner onShop={() => productsRef.current?.scrollIntoView({ behavior: "smooth" })} />
      <Categories active={category} onSelect={setCategory} />

      <section ref={productsRef} className="mx-auto max-w-7xl scroll-mt-36 px-4 pt-14 sm:px-6 lg:px-8" aria-labelledby="prod-title">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="prod-title" className="text-2xl font-extrabold sm:text-3xl">
              {catLabel ?? "Just for you"}
            </h2>
            <p className="mt-1 text-sm text-lora-blue dark:text-lora-aqua">
              {filtered.length} products · {vendorLabel}
            </p>
          </div>
        </div>

        {visible.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-lora-aqua/25 px-6 py-16 text-center dark:bg-lora-deep">
            <p className="text-lg font-bold">No products found</p>
            <p className="mt-1 text-sm text-lora-blue dark:text-lora-aqua">Try another store, category or search term.</p>
          </div>
        )}

        <Pagination page={page} total={totalPages} onChange={goTo} />
      </section>
    </main>
  );
}
