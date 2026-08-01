import { motion } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
  Phone,
  ClipboardList,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function ContactCTA() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[32px] bg-maroon"
        >
          {/* Decorative Background */}
          <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />

          <div className="absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-festive-red/20 blur-3xl" />

          <div className="absolute right-[10%] top-10 hidden text-gold/10 lg:block">
            <Sparkles size={160} />
          </div>

          <div className="relative grid items-center gap-10 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[1fr_auto] lg:px-14 lg:py-14">
            
            {/* Content */}
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
                Ready to Get Started?
              </p>

              <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Choose Your Products.
                <span className="block text-gold">
                  Send Us Your Enquiry.
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
                Add your required crackers to the enquiry list and send the
                complete requirement to us. Our team will contact you to
                confirm availability, pricing and further order details.
              </p>

              {/* Process */}
              <div className="mt-7 flex flex-wrap gap-3">
                <div className="rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-xs font-medium text-white/75">
                  01 • Select Products
                </div>

                <div className="rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-xs font-medium text-white/75">
                  02 • Add to Enquiry
                </div>

                <div className="rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-xs font-medium text-white/75">
                  03 • Submit Details
                </div>

                <div className="rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-xs font-medium text-white/75">
                  04 • Get Confirmation
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-maroon transition hover:-translate-y-0.5 hover:brightness-105"
                >
                  <ClipboardList size={18} />
                  My Enquiry
                  <ArrowRight size={17} />
                </Link>

                <a
                  href="https://wa.me/91XXXXXXXXXX"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-success px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:opacity-90"
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </a>

                <a
                  href="tel:+91XXXXXXXXXX"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.08] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/[0.14]"
                >
                  <Phone size={18} />
                  Call Us
                </a>
              </div>
            </div>

            {/* Small Info Card */}
            <div className="hidden w-[240px] lg:block">
              <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-6 backdrop-blur">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold text-maroon">
                  <MessageCircle size={21} />
                </div>

                <p className="mt-5 text-xs uppercase tracking-[0.15em] text-white/50">
                  Need Assistance?
                </p>

                <p className="mt-2 text-lg font-bold text-white">
                  Talk to Our Team
                </p>

                <p className="mt-2 text-sm leading-6 text-white/60">
                  We're available to help with product and bulk enquiries.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}