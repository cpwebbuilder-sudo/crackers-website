import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import BrandCard from "../brand/BrandCard";

const brands = [
  {
    id: 1,
    name: "Standard",
    slug: "standard",
    productCount: 42,
    logo: "/images/brands/standard.png",
  },
  {
    id: 2,
    name: "Vanitha",
    slug: "vanitha",
    productCount: 28,
    logo: "/images/brands/vanitha.png",
  },
  {
    id: 3,
    name: "Sony",
    slug: "sony",
    productCount: 31,
    logo: "/images/brands/sony.png",
  },
  {
    id: 4,
    name: "Ajanta",
    slug: "ajanta",
    productCount: 25,
    logo: "/images/brands/ajanta.png",
  },
  {
    id: 5,
    name: "National",
    slug: "national",
    productCount: 20,
    logo: "/images/brands/national.png",
  },
  {
    id: 6,
    name: "Kaliswari",
    slug: "kaliswari",
    productCount: 35,
    logo: "/images/brands/kaliswari.png",
  },
];

export default function BrandSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-festive-red">
              Trusted Manufacturers
            </p>

            <h2 className="mt-3 text-3xl font-bold text-charcoal sm:text-4xl">
              Top <span className="text-maroon">Brands</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-warm-gray sm:text-base">
              Explore crackers from popular Sivakasi manufacturers available
              across our catalogue.
            </p>
          </div>

          <Link
            to="/brands"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-maroon transition hover:gap-3"
          >
            View All Brands
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
}