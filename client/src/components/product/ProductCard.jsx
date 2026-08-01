import { useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardPlus, ArrowUpRight } from "lucide-react";
import toast from "react-hot-toast";

import QuantitySelector from "./QuantitySelector";
import useEnquiry from "../../hooks/useEnquiry";

export default function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToEnquiry } = useEnquiry();

  const discount =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;

  const handleAddToEnquiry = () => {
    addToEnquiry(product, quantity);

    toast.success(`${product.name} added to enquiry`);

    setQuantity(1);
  };

  return (
    <article className="group overflow-hidden rounded-2xl border border-soft-beige bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-ivory p-4">
        <Link to={`/product/${product.slug}`}>
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
          />
        </Link>

        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-festive-red px-3 py-1 text-xs font-bold text-white">
            {discount}% OFF
          </span>
        )}

        <Link
          to={`/product/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-maroon shadow-sm transition hover:bg-maroon hover:text-white"
        >
          <ArrowUpRight size={17} />
        </Link>
      </div>

      {/* Product Information */}
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
          {product.brand}
        </p>

        <Link to={`/product/${product.slug}`}>
          <h3 className="mt-1 line-clamp-2 min-h-12 text-base font-bold leading-6 text-charcoal transition hover:text-maroon">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="mt-3 flex flex-wrap items-end gap-2">
          <span className="text-xl font-bold text-maroon">
            ₹{product.price}
          </span>

          {product.mrp > product.price && (
            <span className="pb-0.5 text-sm text-warm-gray line-through">
              ₹{product.mrp}
            </span>
          )}
        </div>

        {/* Quantity */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-warm-gray">
            Quantity
          </span>

          <QuantitySelector
            quantity={quantity}
            onDecrease={() =>
              setQuantity((current) => Math.max(1, current - 1))
            }
            onIncrease={() =>
              setQuantity((current) => current + 1)
            }
          />
        </div>

        {/* Add to Enquiry */}
        <button
          type="button"
          onClick={handleAddToEnquiry}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-maroon px-4 py-3 text-sm font-semibold text-white transition hover:bg-maroon-hover"
        >
          <ClipboardPlus size={18} />
          Add to Enquiry
        </button>
      </div>
    </article>
  );
}