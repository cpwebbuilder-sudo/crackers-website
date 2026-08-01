import { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  X,
  PackageSearch,
} from "lucide-react";

import ProductCard from "../components/product/ProductCard";
import products from "../data/products";

export default function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [brand, setBrand] = useState("all");

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    []
  );

  const brands = useMemo(
    () => [...new Set(products.map((product) => product.brand))],
    []
  );

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query);

      const matchesCategory =
        category === "all" || product.category === category;

      const matchesBrand =
        brand === "all" || product.brand === brand;

      return matchesSearch && matchesCategory && matchesBrand;
    });
  }, [search, category, brand]);

  const hasFilters =
    search.trim() !== "" || category !== "all" || brand !== "all";

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setBrand("all");
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-maroon py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
            Our Collection
          </p>

          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            All Products
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
            Browse our cracker collection and add the products you need to
            your enquiry list.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Filter Bar */}
          <div className="rounded-2xl border border-soft-beige bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center gap-2 text-maroon">
              <SlidersHorizontal size={18} />

              <p className="text-sm font-bold">
                Find Products
              </p>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-[1.5fr_1fr_1fr_auto]">
              {/* Search */}
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-gray"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search products..."
                  className="h-12 w-full rounded-xl border border-soft-beige bg-ivory pl-11 pr-4 text-sm text-charcoal outline-none transition placeholder:text-warm-gray focus:border-maroon"
                />
              </div>

              {/* Category */}
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-12 rounded-xl border border-soft-beige bg-ivory px-4 text-sm text-charcoal outline-none focus:border-maroon"
              >
                <option value="all">
                  All Categories
                </option>

                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              {/* Brand */}
              <select
                value={brand}
                onChange={(event) => setBrand(event.target.value)}
                className="h-12 rounded-xl border border-soft-beige bg-ivory px-4 text-sm text-charcoal outline-none focus:border-maroon"
              >
                <option value="all">
                  All Brands
                </option>

                {brands.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              {/* Clear */}
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl border border-maroon/15 px-5 text-sm font-semibold text-maroon transition hover:bg-maroon hover:text-white"
                >
                  <X size={17} />
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Result Count */}
          <div className="mt-8 flex items-center justify-between">
            <p className="text-sm text-warm-gray">
              Showing{" "}
              <span className="font-bold text-charcoal">
                {filteredProducts.length}
              </span>{" "}
              products
            </p>
          </div>

          {/* Grid */}
          {filteredProducts.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="mt-6 flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-soft-beige bg-white px-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-maroon/5 text-maroon">
                <PackageSearch size={26} />
              </div>

              <h2 className="mt-5 text-xl font-bold text-charcoal">
                No Products Found
              </h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-warm-gray">
                Try changing your search, category or brand filter.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 rounded-xl bg-maroon px-5 py-3 text-sm font-semibold text-white"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}