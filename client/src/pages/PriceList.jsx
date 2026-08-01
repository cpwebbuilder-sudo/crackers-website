import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Search,
  Download,
  FileText,
  ClipboardPlus,
  X,
  Info,
} from "lucide-react";

import products from "../data/products";
import useEnquiry from "../hooks/useEnquiry";

export default function PriceList() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const { addToEnquiry } = useEnquiry();

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    []
  );

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      const matchesCategory =
        category === "all" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const hasFilters = search.trim() !== "" || category !== "all";

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
  };

  const handleAdd = (product) => {
    addToEnquiry(product, 1);

    toast.success(`${product.name} added to enquiry`);
  };

  return (
    <>
      {/* Header */}
      <section className="bg-maroon py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-gold">
            <FileText size={18} />

            <p className="text-sm font-bold uppercase tracking-[0.2em]">
              Latest Pricing
            </p>
          </div>

          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            Crackers Price List
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
            Browse our product prices and add the required items directly to
            your enquiry list.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="/documents/price-list.pdf"
              download
              className="inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-bold text-maroon transition hover:brightness-105"
            >
              <Download size={18} />
              Download PDF
            </a>

            <Link
              to="/enquiry"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              <ClipboardPlus size={18} />
              View My Enquiry
            </Link>
          </div>
        </div>
      </section>

      {/* Main */}
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Notice */}
          <div className="flex gap-3 rounded-2xl border border-gold/30 bg-gold/10 p-4 sm:p-5">
            <Info
              size={20}
              className="mt-0.5 shrink-0 text-maroon"
            />

            <p className="text-sm leading-6 text-warm-gray">
              Prices shown on this page are for reference. Final availability,
              quantity and order details will be confirmed by our team after
              receiving your enquiry.
            </p>
          </div>

          {/* Filters */}
          <div className="mt-6 rounded-2xl border border-soft-beige bg-white p-4 shadow-sm sm:p-5">
            <div className="grid gap-3 sm:grid-cols-[1fr_240px_auto]">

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
                  placeholder="Search product or brand..."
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
                  <option
                    key={item}
                    value={item}
                  >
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

          {/* Count */}
          <div className="mt-7">
            <p className="text-sm text-warm-gray">
              Showing{" "}
              <span className="font-bold text-charcoal">
                {filteredProducts.length}
              </span>{" "}
              products
            </p>
          </div>

          {/* Desktop Table */}
          <div className="mt-5 hidden overflow-hidden rounded-2xl border border-soft-beige bg-white shadow-sm md:block">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead className="bg-maroon text-left">
                  <tr>
                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-white">
                      Product
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-white">
                      Category
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-white">
                      Brand
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-white">
                      MRP
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-white">
                      Our Price
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-white">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.map((product) => (
                    <tr
                      key={product.id}
                      className="border-b border-soft-beige last:border-b-0 hover:bg-ivory/70"
                    >
                      <td className="px-5 py-4">
                        <Link
                          to={`/product/${product.slug}`}
                          className="font-semibold text-charcoal transition hover:text-maroon"
                        >
                          {product.name}
                        </Link>
                      </td>

                      <td className="px-5 py-4 text-sm text-warm-gray">
                        {product.category}
                      </td>

                      <td className="px-5 py-4 text-sm text-warm-gray">
                        {product.brand}
                      </td>

                      <td className="px-5 py-4 text-sm text-warm-gray line-through">
                        ₹{product.mrp}
                      </td>

                      <td className="px-5 py-4 text-base font-bold text-maroon">
                        ₹{product.price}
                      </td>

                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => handleAdd(product)}
                          className="inline-flex items-center gap-2 rounded-lg bg-maroon px-4 py-2.5 text-xs font-bold text-white transition hover:bg-maroon-hover"
                        >
                          <ClipboardPlus size={15} />
                          Add
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="mt-5 grid gap-3 md:hidden">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-2xl border border-soft-beige bg-white p-5"
              >
                <div className="flex gap-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-ivory p-2">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0">
                    <Link
                      to={`/product/${product.slug}`}
                      className="font-bold text-charcoal"
                    >
                      {product.name}
                    </Link>

                    <p className="mt-1 text-xs text-warm-gray">
                      {product.brand} • {product.category}
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <span className="font-bold text-maroon">
                        ₹{product.price}
                      </span>

                      <span className="text-xs text-warm-gray line-through">
                        ₹{product.mrp}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleAdd(product)}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-maroon px-4 py-3 text-sm font-semibold text-white"
                >
                  <ClipboardPlus size={17} />
                  Add to Enquiry
                </button>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="mt-5 rounded-2xl border border-soft-beige bg-white px-6 py-16 text-center">
              <h2 className="text-xl font-bold text-charcoal">
                No Products Found
              </h2>

              <p className="mt-2 text-sm text-warm-gray">
                Try changing your search or category filter.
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