import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  PackageCheck,
  Users,
  MapPin,
  Sparkles,
} from "lucide-react";

export default function AboutPreview() {
  return (
    <section className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        
        {/* Left Visual */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[28px] bg-maroon p-3 shadow-xl shadow-maroon/10">
            <div className="relative min-h-[460px] overflow-hidden rounded-[22px] bg-gradient-to-br from-[#74162a] via-maroon to-[#3e0915]">
              
              {/* Decorative Glow */}
              <div className="absolute -left-12 top-10 h-52 w-52 rounded-full bg-gold/20 blur-3xl" />
              <div className="absolute -right-12 bottom-5 h-60 w-60 rounded-full bg-festive-red/20 blur-3xl" />

              {/* Temporary Visual Content */}
              <div className="relative flex min-h-[460px] flex-col justify-between p-8 sm:p-10">
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-gold backdrop-blur">
                    <Sparkles size={28} />
                  </div>

                  <p className="mt-8 text-sm font-semibold uppercase tracking-[0.25em] text-gold">
                    From Sivakasi
                  </p>

                  <h3 className="mt-3 max-w-sm text-3xl font-bold leading-tight text-white sm:text-4xl">
                    Bringing quality and celebration together.
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                    <p className="text-2xl font-bold text-gold">
                      100+
                    </p>
                    <p className="mt-1 text-xs text-white/65">
                      Products
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                    <p className="text-2xl font-bold text-gold">
                      20+
                    </p>
                    <p className="mt-1 text-xs text-white/65">
                      Categories
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Location Card */}
          <div className="absolute -bottom-5 right-3 flex items-center gap-3 rounded-2xl border border-soft-beige bg-white px-5 py-4 shadow-xl sm:right-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-maroon">
              <MapPin size={19} />
            </div>

            <div>
              <p className="text-xs text-warm-gray">
                Based in
              </p>
              <p className="text-sm font-bold text-maroon">
                Sivakasi, Tamil Nadu
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-festive-red">
            About Us
          </p>

          <h2 className="mt-3 max-w-xl text-3xl font-bold leading-tight text-charcoal sm:text-4xl lg:text-5xl">
            Your Trusted Source for{" "}
            <span className="text-maroon">
              Sivakasi Crackers
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-7 text-warm-gray">
            We offer a carefully selected range of crackers for celebrations,
            family occasions and festive requirements. Our focus is on quality,
            transparent pricing and dependable customer support.
          </p>

          <p className="mt-4 max-w-xl text-base leading-7 text-warm-gray">
            Customers can explore our catalogue, choose the products they need
            and send a complete enquiry directly to our team for confirmation.
          </p>

          {/* Highlights */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-soft-beige bg-ivory p-4">
              <Award
                size={22}
                className="text-maroon"
              />
              <p className="mt-3 text-sm font-bold text-charcoal">
                Quality First
              </p>
              <p className="mt-1 text-xs leading-5 text-warm-gray">
                Carefully selected products
              </p>
            </div>

            <div className="rounded-2xl border border-soft-beige bg-ivory p-4">
              <PackageCheck
                size={22}
                className="text-maroon"
              />
              <p className="mt-3 text-sm font-bold text-charcoal">
                Wide Range
              </p>
              <p className="mt-1 text-xs leading-5 text-warm-gray">
                Products for every celebration
              </p>
            </div>

            <div className="rounded-2xl border border-soft-beige bg-ivory p-4">
              <Users
                size={22}
                className="text-maroon"
              />
              <p className="mt-3 text-sm font-bold text-charcoal">
                Support
              </p>
              <p className="mt-1 text-xs leading-5 text-warm-gray">
                Easy enquiry assistance
              </p>
            </div>
          </div>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-maroon px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-maroon-hover"
          >
            Know More About Us
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}