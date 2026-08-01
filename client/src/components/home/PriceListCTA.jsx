import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  FileText,
  BadgeIndianRupee,
  CheckCircle2,
} from "lucide-react";

export default function PriceListCTA() {
  return (
    <section className="bg-ivory py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[30px] bg-maroon"
        >
          {/* Decorative Glow */}
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-gold/15 blur-3xl" />
          <div className="absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-festive-red/20 blur-3xl" />

          <div className="relative grid items-center gap-10 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[1fr_0.65fr] lg:px-14 lg:py-14">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold text-gold">
                <BadgeIndianRupee size={16} />
                Latest Product Pricing
              </div>

              <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Looking for Our Complete
                <span className="block text-gold">
                  Crackers Price List?
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                Browse our latest product prices in one place or download the
                complete price list for easy reference.
              </p>

              {/* Highlights */}
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <div className="flex items-center gap-2 text-sm text-white/75">
                  <CheckCircle2 size={17} className="text-gold" />
                  Category-wise pricing
                </div>

                <div className="flex items-center gap-2 text-sm text-white/75">
                  <CheckCircle2 size={17} className="text-gold" />
                  Easy product comparison
                </div>

                <div className="flex items-center gap-2 text-sm text-white/75">
                  <CheckCircle2 size={17} className="text-gold" />
                  Downloadable PDF
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/price-list"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-maroon transition hover:-translate-y-0.5 hover:brightness-105"
                >
                  <FileText size={18} />
                  View Price List
                  <ArrowRight size={17} />
                </Link>

                <a
                  href="/documents/price-list.pdf"
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  <Download size={18} />
                  Download PDF
                </a>
              </div>
            </div>

            {/* Right Visual */}
            <div className="hidden justify-center lg:flex">
              <div className="relative w-[260px]">
                {/* Back Sheet */}
                <div className="absolute left-8 top-5 h-[315px] w-[220px] rotate-6 rounded-2xl bg-gold/25" />

                {/* PDF Card */}
                <div className="relative min-h-[315px] rounded-2xl border border-white/15 bg-white p-6 shadow-2xl">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-maroon text-gold">
                      <FileText size={24} />
                    </div>

                    <span className="rounded-full bg-festive-red/10 px-3 py-1 text-[10px] font-bold text-festive-red">
                      PDF
                    </span>
                  </div>

                  <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-warm-gray">
                    Latest Edition
                  </p>

                  <h3 className="mt-2 text-2xl font-bold leading-tight text-maroon">
                    Crackers
                    <br />
                    Price List
                  </h3>

                  <div className="mt-6 space-y-3">
                    <div className="h-2.5 w-full rounded-full bg-soft-beige" />
                    <div className="h-2.5 w-4/5 rounded-full bg-soft-beige" />
                    <div className="h-2.5 w-11/12 rounded-full bg-soft-beige" />
                    <div className="h-2.5 w-3/5 rounded-full bg-soft-beige" />
                  </div>

                  <div className="mt-7 border-t border-soft-beige pt-4">
                    <p className="text-xs text-warm-gray">
                      Wholesale & Retail
                    </p>
                    <p className="mt-1 text-sm font-bold text-maroon">
                      Sivakasi Crackers
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}