import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import CategoryCard from "../category/CategoryCard";

const categories = [
  {
    id: 1,
    name: "Sparklers",
    slug: "sparklers",
    productCount: 18,
    image: "/images/categories/sparklers.jpg",
  },
  {
    id: 2,
    name: "Flower Pots",
    slug: "flower-pots",
    productCount: 14,
    image: "/images/categories/flower-pots.jpg",
  },
  {
    id: 3,
    name: "Ground Chakkars",
    slug: "ground-chakkars",
    productCount: 12,
    image: "/images/categories/ground-chakkars.jpg",
  },
  {
    id: 4,
    name: "Rockets",
    slug: "rockets",
    productCount: 16,
    image: "/images/categories/rockets.jpg",
  },
  {
    id: 5,
    name: "Fancy Crackers",
    slug: "fancy-crackers",
    productCount: 24,
    image: "/images/categories/fancy-crackers.jpg",
  },
  {
    id: 6,
    name: "Sky Shots",
    slug: "sky-shots",
    productCount: 20,
    image: "/images/categories/sky-shots.jpg",
  },
  {
    id: 7,
    name: "Kids Crackers",
    slug: "kids-crackers",
    productCount: 15,
    image: "/images/categories/kids-crackers.jpg",
  },
  {
    id: 8,
    name: "Gift Boxes",
    slug: "gift-boxes",
    productCount: 10,
    image: "/images/categories/gift-boxes.jfif",
  },
];

export default function CategorySection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-festive-red">
              Explore Our Range
            </p>

            <h2 className="mt-3 text-3xl font-bold text-charcoal sm:text-4xl">
              Shop by{" "}
              <span className="text-maroon">Category</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-warm-gray sm:text-base">
              Find the right crackers for every celebration from our wide
              range of Sivakasi products.
            </p>
          </div>

          <Link
            to="/categories"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-maroon transition hover:gap-3"
          >
            View All Categories
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Category Grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}
        </div>
      </div>
    </section>
  );
}