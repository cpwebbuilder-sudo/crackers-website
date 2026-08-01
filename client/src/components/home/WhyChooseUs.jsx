import { motion } from "framer-motion";
import {
  ShieldCheck,
  BadgeIndianRupee,
  PackageCheck,
  Boxes,
  Headphones,
  Sparkles,
} from "lucide-react";

const features = [
  {
    id: 1,
    icon: ShieldCheck,
    title: "Quality Products",
    description:
      "Carefully selected crackers from trusted Sivakasi manufacturers.",
  },
  {
    id: 2,
    icon: BadgeIndianRupee,
    title: "Best Pricing",
    description:
      "Transparent and competitive pricing across our product range.",
  },
  {
    id: 3,
    icon: PackageCheck,
    title: "Safe Packing",
    description:
      "Products are handled and packed carefully for every enquiry.",
  },
  {
    id: 4,
    icon: Boxes,
    title: "Wide Collection",
    description:
      "A broad selection of categories for different celebrations.",
  },
  {
    id: 5,
    icon: Headphones,
    title: "Customer Support",
    description:
      "Easy assistance through phone and WhatsApp for your enquiries.",
  },
  {
    id: 6,
    icon: Sparkles,
    title: "Wholesale & Retail",
    description:
      "Suitable options available for individual and bulk requirements.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-maroon py-16 sm:py-20 lg:py-24">
      {/* Background Decorations */}
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-festive-red/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
            Why Choose Us
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Everything You Need for a
            <span className="block text-gold">
              Better Celebration
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
            From product selection to enquiry assistance, we focus on making
            your experience simple, transparent and dependable.
          </p>
        </div>

        {/* Features */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                }}
                className="group rounded-2xl border border-white/10 bg-white/[0.07] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-white/[0.1]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-maroon transition duration-300 group-hover:scale-110">
                  <Icon size={23} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-white/60">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Trust Line */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-5 py-2.5 text-xs font-medium text-white/70">
            <ShieldCheck size={16} className="text-gold" />
            Quality • Transparency • Customer Support
          </div>
        </div>
      </div>
    </section>
  );
}