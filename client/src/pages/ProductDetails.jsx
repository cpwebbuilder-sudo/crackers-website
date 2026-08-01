import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  BadgeIndianRupee,
  CheckCircle2,
  ClipboardPlus,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Tag,
} from "lucide-react";

import products from "../data/products";
import QuantitySelector from "../components/product/QuantitySelector";
import useEnquiry from "../hooks/useEnquiry";

export default function ProductDetails() {
  const { slug } = useParams();
  const [quantity, setQuantity] = useState(1);
  const { addToEnquiry } = useEnquiry();

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-ivory px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-charcoal">
            Product Not Found
          </h1>

          <p className="mt-3 text-sm text-warm-gray">
            The product you're looking for is not available.
          </p>

          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-maroon px-5 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft size={17} />
            Back to Products
          </Link>
        </div>
      </section>
    );
  }

  const discount =
    product.mrp > product.price
      ? Math.round(
          ((product.mrp - product.price) / product.mrp) * 100
        )
      : 0;

  const savings = product.mrp - product.price;

  const handleAddToEnquiry = () => {
    addToEnquiry(product, quantity);

    toast.success(
      `${quantity} × ${product.name} added to enquiry`
    );

    setQuantity(1);
  };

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
              to="/products"
              className="transition hover:text-maroon"
            >
              Products
            </Link>

            <span>/</span>

            <Link
              to={`/category/${product.categorySlug}`}
              className="transition hover:text-maroon"
            >
              {product.category}
            </Link>

            <span>/</span>

            <span className="font-semibold text-charcoal">
              {product.name}
            </span>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="bg-ivory py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">

          {/* Image */}
          <div>
            <div className="relative overflow-hidden rounded-[28px] border border-soft-beige bg-white p-6 shadow-sm sm:p-10">
              {discount > 0 && (
                <span className="absolute left-5 top-5 z-10 rounded-full bg-festive-red px-4 py-2 text-xs font-bold text-white">
                  {discount}% OFF
                </span>
              )}

              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-ivory">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain p-4"
                />
              </div>
            </div>
          </div>

          {/* Information */}
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap gap-2">
              <Link
                to={`/category/${product.categorySlug}`}
                className="rounded-full bg-maroon/5 px-3 py-1.5 text-xs font-bold text-maroon"
              >
                {product.category}
              </Link>

              <Link
                to={`/brand/${product.brandSlug}`}
                className="rounded-full bg-gold/15 px-3 py-1.5 text-xs font-bold text-maroon"
              >
                {product.brand}
              </Link>
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-tight text-charcoal sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <span className="text-3xl font-bold text-maroon">
                ₹{product.price}
              </span>

              {product.mrp > product.price && (
                <>
                  <span className="pb-1 text-base text-warm-gray line-through">
                    ₹{product.mrp}
                  </span>

                  <span className="mb-1 rounded-full bg-success/10 px-3 py-1 text-xs font-bold text-success">
                    Save ₹{savings}
                  </span>
                </>
              )}
            </div>

            <p className="mt-6 max-w-xl text-sm leading-7 text-warm-gray sm:text-base">
              Quality {product.category.toLowerCase()} from{" "}
              {product.brand}. Add the required quantity to your enquiry
              list and our team will confirm availability and final order
              details.
            </p>

            {/* Features */}
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-xl border border-soft-beige bg-white p-4">
                <ShieldCheck
                  size={20}
                  className="shrink-0 text-maroon"
                />

                <span className="text-xs font-semibold text-charcoal">
                  Quality Product
                </span>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-soft-beige bg-white p-4">
                <PackageCheck
                  size={20}
                  className="shrink-0 text-maroon"
                />

                <span className="text-xs font-semibold text-charcoal">
                  Safe Packing
                </span>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-soft-beige bg-white p-4">
                <BadgeIndianRupee
                  size={20}
                  className="shrink-0 text-maroon"
                />

                <span className="text-xs font-semibold text-charcoal">
                  Clear Pricing
                </span>
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-8 border-y border-soft-beige py-6">
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div>
                  <p className="text-sm font-bold text-charcoal">
                    Select Quantity
                  </p>

                  <p className="mt-1 text-xs text-warm-gray">
                    Choose how many packs you require.
                  </p>
                </div>

                <QuantitySelector
                  quantity={quantity}
                  onDecrease={() =>
                    setQuantity((current) =>
                      Math.max(1, current - 1)
                    )
                  }
                  onIncrease={() =>
                    setQuantity((current) => current + 1)
                  }
                />
              </div>
            </div>

            {/* Total */}
            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm text-warm-gray">
                Estimated Total
              </span>

              <span className="text-2xl font-bold text-maroon">
                ₹{product.price * quantity}
              </span>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToEnquiry}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-maroon px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-maroon-hover"
              >
                <ClipboardPlus size={19} />
                Add to Enquiry
              </button>

              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-success px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:opacity-90"
              >
                <MessageCircle size={19} />
                Ask on WhatsApp
              </a>
            </div>

            {/* Note */}
            <div className="mt-5 flex gap-3 rounded-xl border border-gold/25 bg-gold/10 p-4">
              <Tag
                size={18}
                className="mt-0.5 shrink-0 text-maroon"
              />

              <p className="text-xs leading-5 text-warm-gray">
                Prices shown are for reference. Final product availability,
                quantity and order details will be confirmed by our team
                after receiving your enquiry.
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-success">
              <CheckCircle2 size={15} />
              Available for retail and bulk enquiries
            </div>
          </div>
        </div>
      </section>
    </>
  );
}