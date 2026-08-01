import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Grid2X2,
  PackageSearch,
} from "lucide-react";

import categories from "../data/categories";
import products from "../data/products";
import ProductCard from "../components/product/ProductCard";

export default function CategoryDetails() {
  const { slug } = useParams();

  const category = categories.find(
    (item) => item.slug === slug
  );

  const categoryProducts = products.filter(
    (product) => product.categorySlug === slug
  );

  // Category Not Found
  if (!category) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-ivory px-4">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-maroon/5 text-maroon">
            <Grid2X2 size={26} />
          </div>

          <h1 className="mt-5 text-3xl font-bold text-charcoal">
            Category Not Found
          </h1>

          <p className="mt-3 text-sm text-warm-gray">
            The category you're looking for is not available.
          </p>

          <Link
            to="/categories"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-maroon px-5 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft size={17} />
            View All Categories
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Breadcrumb */}
      <section className="border-b border-soft-beige bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-warm-gray">
            <Link
              to="/"
              className="transition hover:text-maroon"
            >
              Home
            </Link>

            <span>/</span>

            <Link
              to="/categories"
              className="transition hover:text-maroon"
            >
              Categories
            </Link>

            <span>/</span>

            <span className="font-semibold text-charcoal">
              {category.name}
            </span>
          </div>
        </div>
      </section>

      {/* Category Header */}
      <section className="bg-maroon">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-[1fr_320px] lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
              Product Category
            </p>

            <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
              {category.name}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
              {category.description}
            </p>

            <div className="mt-5 inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold text-white/80">
              {categoryProducts.length} products currently listed
            </div>
          </div>

          {/* Category Image */}
          <div className="hidden md:block">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-white/10 p-2">
              <img
                src={category.image}
                alt={category.name}
                className="h-full w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="bg-ivory py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-festive-red">
                Explore Products
              </p>

              <h2 className="mt-2 text-2xl font-bold text-charcoal sm:text-3xl">
                {category.name} Collection
              </h2>
            </div>

            <Link
              to="/categories"
              className="inline-flex items-center gap-2 text-sm font-bold text-maroon"
            >
              <ArrowLeft size={16} />
              All Categories
            </Link>
          </div>

          {categoryProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {categoryProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-soft-beige bg-white px-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-maroon/5 text-maroon">
                <PackageSearch size={26} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-charcoal">
                Products Coming Soon
              </h3>

              <p className="mt-2 max-w-md text-sm leading-6 text-warm-gray">
                Products for this category haven't been added yet.
              </p>

              <Link
                to="/products"
                className="mt-5 rounded-xl bg-maroon px-5 py-3 text-sm font-semibold text-white"
              >
                Browse All Products
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}