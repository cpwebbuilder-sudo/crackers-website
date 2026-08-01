import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Share2,
} from "lucide-react";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Products", path: "/products" },
  { name: "Price List", path: "/price-list" },
  { name: "Gallery", path: "/gallery" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

const categories = [
  { name: "Sparklers", slug: "sparklers" },
  { name: "Flower Pots", slug: "flower-pots" },
  { name: "Ground Chakkars", slug: "ground-chakkars" },
  { name: "Rockets", slug: "rockets" },
  { name: "Fancy Crackers", slug: "fancy-crackers" },
  { name: "Gift Boxes", slug: "gift-boxes" },
];

const legalLinks = [
  { name: "Privacy Policy", path: "/privacy-policy" },
  { name: "Terms & Conditions", path: "/terms" },
  { name: "Delivery Information", path: "/delivery-information" },
  { name: "Return & Refund Policy", path: "/return-refund-policy" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-maroon pb-20 text-white md:pb-0">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Company */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-lg font-bold text-gold">
                CP
              </div>

              <div>
                <p className="text-xl font-bold">
                  Crackers
                </p>
                <p className="text-xs tracking-wider text-white/60">
                  SIVAKASI
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
              Quality Sivakasi crackers for wholesale and retail customers.
              Explore our wide range of products and send your enquiry
              directly to our team.
            </p>

            {/* Social */}
            <div className="mt-6 flex gap-2">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-gold hover:text-maroon"
              >
                <Share2 size={18} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-gold hover:text-maroon"
              >
                <Share2 size={18} />
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-gold hover:text-maroon"
              >
                <Share2 size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-bold text-gold">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="w-fit text-sm text-white/70 transition hover:translate-x-1 hover:text-white"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-base font-bold text-gold">
              Popular Categories
            </h3>

            <div className="mt-5 flex flex-col gap-3">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  className="w-fit text-sm text-white/70 transition hover:translate-x-1 hover:text-white"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-bold text-gold">
              Contact Us
            </h3>

            <div className="mt-5 space-y-4 text-sm text-white/70">
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-gold"
                />

                <p>
                  Sivakasi,
                  <br />
                  Tamil Nadu, India
                </p>
              </div>

              <a
                href="tel:+91XXXXXXXXXX"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Phone size={18} className="shrink-0 text-gold" />
                +91 XXXXX XXXXX
              </a>

              <a
                href="mailto:info@example.com"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Mail size={18} className="shrink-0 text-gold" />
                info@example.com
              </a>

              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <MessageCircle
                  size={18}
                  className="shrink-0 text-gold"
                />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>

        {/* Legal Links */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {legalLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-xs text-white/60 transition hover:text-gold"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-white/50 sm:px-6 md:flex-row lg:px-8">
          <p>
            © {currentYear} Crackers. All Rights Reserved.
          </p>

          <p>
            Quality Crackers from Sivakasi
          </p>
        </div>
      </div>
    </footer>
  );
}