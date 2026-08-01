import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group block overflow-hidden rounded-2xl border border-soft-beige bg-white transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
        <img
          src={category.image}
          alt={category.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-maroon shadow-sm backdrop-blur">
          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:rotate-45"
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-charcoal transition group-hover:text-maroon">
          {category.name}
        </h3>

        <div className="mt-2 flex items-center justify-between">
          <p className="text-sm text-warm-gray">
            {category.productCount} Products
          </p>

          <span className="text-xs font-semibold text-maroon">
            Explore
          </span>
        </div>
      </div>
    </Link>
  );
}