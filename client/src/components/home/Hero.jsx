import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  FileDown,
  MessageCircle,
  ShieldCheck,
  BadgeIndianRupee,
  PackageCheck,
  Sparkles,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ivory">
      {/* Decorative Background */}
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-festive-red/10 blur-3xl" />

      <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-4 py-2 text-sm font-semibold text-maroon shadow-sm">
            <Sparkles size={16} className="text-gold" />
            Premium Quality from Sivakasi
          </div>

          {/* Heading */}
          <h1 className="max-w-2xl text-4xl font-bold leading-[1.1] text-charcoal sm:text-5xl lg:text-6xl">
            Celebrate Every
            <span className="block text-maroon">
              Moment with Sparkle.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-7 text-warm-gray sm:text-lg">
            Explore a wide range of quality Sivakasi crackers for your
            celebrations. Wholesale and retail enquiries available with
            transparent pricing and dedicated customer support.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-maroon px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-maroon/15 transition hover:-translate-y-0.5 hover:bg-maroon-hover"
            >
              Explore Products
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/price-list"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-maroon/20 bg-white px-6 py-3.5 text-sm font-semibold text-maroon transition hover:border-maroon"
            >
              <FileDown size={18} />
              View Price List
            </Link>

            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-success/20 bg-success/10 px-6 py-3.5 text-sm font-semibold text-success transition hover:bg-success hover:text-white"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>

          {/* Trust Points */}
          <div className="mt-10 grid max-w-xl grid-cols-1 gap-4 border-t border-soft-beige pt-7 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-maroon/5 text-maroon">
                <ShieldCheck size={20} />
              </div>

              <div>
                <p className="text-sm font-bold text-charcoal">
                  Quality
                </p>
                <p className="text-xs text-warm-gray">
                  Trusted Products
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
                <BadgeIndianRupee size={20} />
              </div>

              <div>
                <p className="text-sm font-bold text-charcoal">
                  Best Price
                </p>
                <p className="text-xs text-warm-gray">
                  Clear Pricing
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success">
                <PackageCheck size={20} />
              </div>

              <div>
                <p className="text-sm font-bold text-charcoal">
                  Safe Packing
                </p>
                <p className="text-xs text-warm-gray">
                  Careful Handling
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="relative mx-auto aspect-[4/5] max-w-[500px] overflow-hidden rounded-[32px] border border-soft-beige bg-white p-4 shadow-2xl shadow-maroon/10">
            
            {/* Temporary Visual */}
            <div className="relative flex h-full items-center justify-center overflow-hidden rounded-[24px] bg-gradient-to-br from-maroon via-[#851d32] to-festive-red">
              <div className="absolute left-10 top-10 h-32 w-32 rounded-full bg-gold/20 blur-2xl" />
              <div className="absolute bottom-10 right-8 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

              <div className="relative px-8 text-center">
                <Sparkles
                  size={58}
                  className="mx-auto text-gold"
                />

                <p className="mt-5 text-sm font-semibold uppercase tracking-[0.3em] text-gold">
                  Sivakasi
                </p>

                <h2 className="mt-3 text-4xl font-bold text-white">
                  Festival
                  <br />
                  Collection
                </h2>

                <p className="mx-auto mt-4 max-w-xs text-sm leading-6 text-white/70">
                  Premium festive products for memorable celebrations.
                </p>
              </div>
            </div>
          </div>

          {/* Floating Card */}
          <div className="absolute -bottom-5 left-0 rounded-2xl border border-soft-beige bg-white px-5 py-4 shadow-xl sm:-left-6">
            <p className="text-xs font-medium text-warm-gray">
              Available for
            </p>
            <p className="mt-1 font-bold text-maroon">
              Wholesale & Retail
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}