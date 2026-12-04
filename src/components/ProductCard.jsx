import { Link } from "react-router-dom";
import SmartImage from "./SmartImage.jsx";
import { formatPrice, vendors } from "../data/products.js";

const vendorName = Object.fromEntries(vendors.map((v) => [v.id, v.name]));

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lora-blue rounded-2xl">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-lora-aqua/30 dark:bg-lora-deep">
        <SmartImage
          src={product.image}
          alt={product.name}
          seed={product.id}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {product.discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-lora-red px-2 py-0.5 text-xs font-bold text-white">
            -{product.discount}%
          </span>
        )}
      </div>

      <div className="mt-3 px-0.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-lora-blue dark:text-lora-aqua">
          {vendorName[product.vendor]}
        </p>
        <h3 className="mt-0.5 line-clamp-2 min-h-10 text-sm font-medium leading-5 transition-colors duration-200 group-hover:text-lora-red">
          {product.name}
        </h3>
        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
          <span className="text-base font-extrabold text-lora-red sm:text-lg">{formatPrice(product.price)}</span>
          {product.oldPrice && (
            <span className="text-xs text-lora-blue/80 line-through dark:text-lora-aqua/60">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
