import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import ProductCard from "../product/ProductCard";

const featuredProducts = [
  {
    id: 1,
    name: "7cm Electric Sparklers",
    slug: "7cm-electric-sparklers",
    brand: "Standard",
    mrp: 150,
    price: 110,
    image: "/images/products/7cm-electric-sparklers.jpg",
  },
  {
    id: 2,
    name: "Flower Pot Big",
    slug: "flower-pot-big",
    brand: "Vanitha",
    mrp: 350,
    price: 275,
    image: "/images/products/flower-pot-big.jpg",
  },
  {
    id: 3,
    name: "Ground Chakkar Special",
    slug: "ground-chakkar-special",
    brand: "Standard",
    mrp: 280,
    price: 210,
    image: "/images/products/ground-chakkar-special.jpg",
  },
  {
    id: 4,
    name: "Rocket Deluxe",
    slug: "rocket-deluxe",
    brand: "Sony",
    mrp: 400,
    price: 320,
    image: "/images/products/rocket-deluxe.jpg",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-ivory py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-festive-red">
              Customer Favourites
            </p>

            <h2 className="mt-3 text-3xl font-bold text-charcoal sm:text-4xl">
              Featured{" "}
              <span className="text-maroon">Products</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-warm-gray sm:text-base">
              Explore some of our popular crackers and add the products you
              like to your enquiry list.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-maroon transition hover:gap-3"
          >
            View All Products
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </section>
  );
}