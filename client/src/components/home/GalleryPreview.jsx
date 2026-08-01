import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Images, Play } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    image: "/images/gallery/gallery-1.jpg",
    title: "Festival Collection",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    image: "/images/gallery/gallery-2.jpg",
    title: "Sparklers",
    className: "",
  },
  {
    id: 3,
    image: "/images/gallery/gallery-3.jpg",
    title: "Flower Pots",
    className: "",
  },
  {
    id: 4,
    image: "/images/gallery/gallery-4.jpg",
    title: "Sky Shots",
    className: "",
  },
  {
    id: 5,
    image: "/images/gallery/gallery-5.jpg",
    title: "Gift Collections",
    className: "",
  },
];

export default function GalleryPreview() {
  return (
    <section className="bg-ivory py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-festive-red">
              <Images size={18} />

              <p className="text-sm font-bold uppercase tracking-[0.2em]">
                Our Gallery
              </p>
            </div>

            <h2 className="mt-3 text-3xl font-bold text-charcoal sm:text-4xl">
              Explore the{" "}
              <span className="text-maroon">
                Celebration
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-warm-gray sm:text-base">
              Take a closer look at our products, festive collections and
              celebration moments.
            </p>
          </div>

          <Link
            to="/gallery"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-maroon transition hover:gap-3"
          >
            View Full Gallery
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid auto-rows-[190px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
          {galleryImages.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: index * 0.05,
              }}
              className={`group relative overflow-hidden rounded-2xl bg-maroon ${item.className}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                <p className="text-sm font-bold text-white sm:text-base">
                  {item.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video CTA */}
        <div className="mt-6 flex flex-col items-center justify-between gap-5 rounded-2xl bg-white px-6 py-5 shadow-sm sm:flex-row">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-maroon text-gold">
              <Play size={18} fill="currentColor" />
            </div>

            <div>
              <p className="font-bold text-charcoal">
                Want to see product videos?
              </p>

              <p className="mt-1 text-sm text-warm-gray">
                Explore demonstration videos in our complete gallery.
              </p>
            </div>
          </div>

          <Link
            to="/gallery"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-maroon/20 px-5 py-3 text-sm font-semibold text-maroon transition hover:bg-maroon hover:text-white"
          >
            Watch Videos
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}