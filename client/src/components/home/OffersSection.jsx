import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgePercent,
  Boxes,
  Gift,
  MessageCircle,
} from "lucide-react";

const offers = [
  {
    id: 1,
    icon: BadgePercent,
    tag: "Festival Special",
    title: "Special Festival Pricing",
    description:
      "Explore selected products available with special seasonal pricing for your celebrations.",
    action: "Explore Products",
    path: "/products",
  },
  {
    id: 2,
    icon: Boxes,
    tag: "Bulk Enquiry",
    title: "Planning a Bulk Purchase?",
    description:
      "Contact our team for wholesale and bulk requirements with dedicated enquiry assistance.",
    action: "Send Enquiry",
    path: "/enquiry",
  },
  {
    id: 3,
    icon: Gift,
    tag: "Celebration Packs",
    title: "Crackers Gift Boxes",
    description:
      "Discover convenient assorted cracker collections suitable for families and celebrations.",
    action: "View Gift Boxes",
    path: "/category/gift-boxes",
  },
];

export default function OffersSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-festive-red">
            Special Highlights
          </p>

          <h2 className="mt-3 text-3xl font-bold text-charcoal sm:text-4xl">
            Offers &{" "}
            <span className="text-maroon">
              Festive Deals
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-warm-gray sm:text-base">
            Explore seasonal offers, bulk enquiry options and celebration
            collections available across our catalogue.
          </p>
        </div>

        {/* Offer Cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {offers.map((offer, index) => {
            const Icon = offer.icon;

            return (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                className="group relative overflow-hidden rounded-[24px] border border-soft-beige bg-ivory p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl sm:p-7"
              >
                {/* Decorative Circle */}
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gold/10 transition duration-500 group-hover:scale-125" />

                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-maroon text-gold">
                      <Icon size={23} />
                    </div>

                    <span className="rounded-full border border-gold/30 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-maroon">
                      {offer.tag}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-charcoal">
                    {offer.title}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-warm-gray">
                    {offer.description}
                  </p>

                  <Link
                    to={offer.path}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-maroon transition hover:gap-3"
                  >
                    {offer.action}
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* WhatsApp Strip */}
        <div className="mt-6 flex flex-col items-center justify-between gap-5 rounded-2xl border border-success/20 bg-success/5 px-6 py-5 sm:flex-row">
          <div>
            <p className="font-bold text-charcoal">
              Looking for a custom bulk quotation?
            </p>

            <p className="mt-1 text-sm text-warm-gray">
              Tell us your requirement and our team will assist you.
            </p>
          </div>

          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-success px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:opacity-90"
          >
            <MessageCircle size={18} />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}