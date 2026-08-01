import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function BrandCard({ brand }) {
  return (
    <Link
      to={`/brand/${brand.slug}`}
      className="group flex min-h-40 flex-col items-center justify-center rounded-2xl border border-soft-beige bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg"
    >
      <div className="flex h-20 w-full items-center justify-center">
        <img
          src={brand.logo}
          alt={`${brand.name} logo`}
          className="max-h-16 max-w-[140px] object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="mt-4 flex items-center gap-1.5">
        <h3 className="text-sm font-bold text-charcoal transition group-hover:text-maroon">
          {brand.name}
        </h3>

        <ArrowUpRight
          size={14}
          className="text-maroon opacity-0 transition duration-300 group-hover:opacity-100"
        />
      </div>

      <p className="mt-1 text-xs text-warm-gray">
        {brand.productCount} Products
      </p>
    </Link>
  );
}