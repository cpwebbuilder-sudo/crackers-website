import { motion } from "framer-motion";
import { Quote, Star, MapPin } from "lucide-react";

import testimonials from "../../data/testimonials";

export default function Testimonials() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-festive-red">
            Customer Reviews
          </p>

          <h2 className="mt-3 text-3xl font-bold text-charcoal sm:text-4xl">
            What Our{" "}
            <span className="text-maroon">
              Customers Say
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-warm-gray sm:text-base">
            Customer satisfaction and dependable support are at the heart of
            every enquiry we handle.
          </p>
        </div>

        {/* Reviews */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
              }}
              className="relative rounded-[24px] border border-soft-beige bg-ivory p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl sm:p-7"
            >
              {/* Quote */}
              <div className="absolute right-6 top-6 text-gold/25">
                <Quote size={42} fill="currentColor" />
              </div>

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <Star
                    key={index}
                    size={17}
                    className="fill-gold text-gold"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="mt-6 min-h-[96px] text-sm leading-7 text-warm-gray">
                “{testimonial.review}”
              </p>

              {/* Customer */}
              <div className="mt-6 border-t border-soft-beige pt-5">
                <div className="flex items-center gap-3">
                  
                  {/* Avatar */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-maroon text-sm font-bold text-gold">
                    {testimonial.name.charAt(0)}
                  </div>

                  <div>
                    <p className="text-sm font-bold text-charcoal">
                      {testimonial.name}
                    </p>

                    <div className="mt-1 flex items-center gap-1 text-xs text-warm-gray">
                      <MapPin size={12} />
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Trust Footer */}
        <div className="mt-10 text-center">
          <p className="text-sm text-warm-gray">
            Trusted for quality products, transparent pricing and friendly
            customer support.
          </p>
        </div>
      </div>
    </section>
  );
}