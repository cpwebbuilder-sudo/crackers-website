import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  HelpCircle,
  MessageCircle,
} from "lucide-react";

const faqs = [
  {
    id: 1,
    question: "How can I place an order?",
    answer:
      "Browse our products and add the required items to your enquiry list. Once your selection is complete, submit the enquiry with your contact details. Our team will contact you to confirm availability, pricing and further details.",
  },
  {
    id: 2,
    question: "Can I order directly through the website?",
    answer:
      "The website does not use direct online checkout or payment. You can select products and send an enquiry, after which our team will contact you to confirm the order.",
  },
  {
    id: 3,
    question: "Do you accept bulk and wholesale enquiries?",
    answer:
      "Yes. We handle both retail and bulk requirements. For larger quantities, you can send your product list through the enquiry form or contact us directly through WhatsApp.",
  },
  {
    id: 4,
    question: "Where can I check the latest product prices?",
    answer:
      "You can visit the Price List page to view the latest available pricing. A downloadable PDF price list will also be provided for easy reference.",
  },
  {
    id: 5,
    question: "Can I change the quantity before sending my enquiry?",
    answer:
      "Yes. You can increase, decrease or remove products from your enquiry list before submitting your final requirement.",
  },
  {
    id: 6,
    question: "How will I know whether the products are available?",
    answer:
      "Product availability will be confirmed by our team after receiving your enquiry. We will contact you with the final availability and order details.",
  },
];

export default function FAQSection() {
  const [openId, setOpenId] = useState(1);

  const toggleFAQ = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section className="bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:px-8">

        {/* Left Content */}
        <div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-maroon text-gold">
            <HelpCircle size={23} />
          </div>

          <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-festive-red">
            Frequently Asked Questions
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
            Have Questions?
            <span className="block text-maroon">
              We Have Answers.
            </span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-warm-gray sm:text-base">
            Find quick answers about product selection, enquiries, pricing and
            bulk requirements.
          </p>

          {/* WhatsApp Help */}
          <div className="mt-8 rounded-2xl border border-soft-beige bg-white p-5">
            <p className="font-bold text-charcoal">
              Still need help?
            </p>

            <p className="mt-2 text-sm leading-6 text-warm-gray">
              Contact our team directly and we'll assist you with your
              requirement.
            </p>

            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-success"
            >
              <MessageCircle size={17} />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id;

            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.04,
                }}
                className={`overflow-hidden rounded-2xl border bg-white transition ${
                  isOpen
                    ? "border-gold/50 shadow-sm"
                    : "border-soft-beige"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-bold text-charcoal sm:text-base">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                      isOpen
                        ? "rotate-180 bg-maroon text-white"
                        : "bg-ivory text-maroon"
                    }`}
                  >
                    <ChevronDown size={17} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.25,
                      }}
                    >
                      <div className="border-t border-soft-beige px-5 py-5 sm:px-6">
                        <p className="text-sm leading-7 text-warm-gray">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}