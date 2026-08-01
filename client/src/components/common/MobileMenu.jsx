import { Link, NavLink } from "react-router-dom";
import {
  X,
  Home,
  Info,
  PackageSearch,
  LayoutGrid,
  BadgeCheck,
  FileText,
  Images,
  Phone,
  MessageCircle,
} from "lucide-react";

const mobileLinks = [
  {
    name: "Home",
    path: "/",
    icon: Home,
  },
  {
    name: "About",
    path: "/about",
    icon: Info,
  },
  {
    name: "Products",
    path: "/products",
    icon: PackageSearch,
  },
  {
    name: "Categories",
    path: "/categories",
    icon: LayoutGrid,
  },
  {
    name: "Brands",
    path: "/brands",
    icon: BadgeCheck,
  },
  {
    name: "Price List",
    path: "/price-list",
    icon: FileText,
  },
  {
    name: "Gallery",
    path: "/gallery",
    icon: Images,
  },
  {
    name: "Contact",
    path: "/contact",
    icon: Phone,
  },
];

export default function MobileMenu({ isOpen, onClose }) {
  return (
    <>
      {/* Overlay */}
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-black/45 transition-opacity duration-300 xl:hidden ${
          isOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 xl:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-soft-beige px-5 py-5">
          <Link
            to="/"
            onClick={onClose}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-maroon font-bold text-gold">
              CP
            </div>

            <div>
              <p className="font-bold leading-tight text-maroon">
                Crackers
              </p>
              <p className="text-xs text-warm-gray">
                Sivakasi
              </p>
            </div>
          </Link>

          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory text-maroon"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-5">
          <div className="space-y-1">
            {mobileLinks.map((link) => {
              const Icon = link.icon;

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-maroon text-white"
                        : "text-charcoal hover:bg-ivory hover:text-maroon"
                    }`
                  }
                >
                  <Icon size={19} />
                  {link.name}
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* Bottom CTA */}
        <div className="border-t border-soft-beige p-5">
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-success px-5 py-3 text-sm font-semibold text-white"
          >
            <MessageCircle size={19} />
            WhatsApp Enquiry
          </a>

          <p className="mt-3 text-center text-xs text-warm-gray">
            Wholesale & Retail Enquiries
          </p>
        </div>
      </aside>
    </>
  );
}