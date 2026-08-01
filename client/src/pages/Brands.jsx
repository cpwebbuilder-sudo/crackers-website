import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
} from "lucide-react";

import brands from "../data/brands";

export default function Brands() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-maroon py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-gold">
            <BadgeCheck size={18} />

            <p className="text-sm font-bold uppercase tracking-[0.2em]">
              Trusted Manufacturers
            </p>
          </div>

          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            All Brands
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
            Explore crackers from popular manufacturers available across our
            product catalogue.
          </p>
        </div>
      </section>

      {/* Brand Grid */}
      <section className="bg-ivory py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                to={`/brand/${brand.slug}`}
                className="group rounded-[24px] border border-soft-beige bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl sm:p-7"
              >
                {/* Top */}
                <div className="flex items-start justify-between gap-5">
                  {/* Logo */}
                  <div className="flex h-24 w-32 items-center justify-center rounded-2xl border border-soft-beige bg-ivory p-4">
                    <img
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-maroon transition duration-300 group-hover:bg-maroon group-hover:text-white">
                    <ArrowRight size={17} />
                  </div>
                </div>

                {/* Content */}
                <div className="mt-6">
                  <h2 className="text-xl font-bold text-charcoal transition group-hover:text-maroon">
                    {brand.name}
                  </h2>

                  <p className="mt-1 text-xs font-bold text-maroon">
                    {brand.productCount} Products
                  </p>

                  <p className="mt-4 text-sm leading-6 text-warm-gray">
                    {brand.description}
                  </p>

                  <div className="mt-5 border-t border-soft-beige pt-4">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-maroon">
                      View Brand Products
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}