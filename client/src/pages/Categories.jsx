import { Link } from "react-router-dom";
import { ArrowRight, Grid2X2 } from "lucide-react";

import categories from "../data/categories";

export default function Categories() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-maroon py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-gold">
            <Grid2X2 size={18} />

            <p className="text-sm font-bold uppercase tracking-[0.2em]">
              Explore Collection
            </p>
          </div>

          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            All Categories
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
            Browse our cracker categories and discover products for every
            celebration.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-ivory py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.slug}`}
                className="group overflow-hidden rounded-2xl border border-soft-beige bg-white transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl"
              >
                {/* Image */}
                <div className="aspect-[4/3] overflow-hidden bg-white">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-bold text-charcoal transition group-hover:text-maroon">
                        {category.name}
                      </h2>

                      <p className="mt-1 text-xs font-semibold text-maroon">
                        {category.productCount} Products
                      </p>
                    </div>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ivory text-maroon transition group-hover:bg-maroon group-hover:text-white">
                      <ArrowRight size={16} />
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-warm-gray">
                    {category.description}
                  </p>

                  <div className="mt-5 border-t border-soft-beige pt-4">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-maroon">
                      Explore Category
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