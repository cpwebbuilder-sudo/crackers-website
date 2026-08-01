import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  Search,
  ClipboardList,
  MessageCircle,
} from "lucide-react";

import MobileMenu from "./MobileMenu";
import useEnquiry from "../../hooks/useEnquiry";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Products", path: "/products" },
  { name: "Categories", path: "/categories" },
  { name: "Brands", path: "/brands" },
  { name: "Price List", path: "/price-list" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { enquiryCount } = useEnquiry();

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-soft-beige bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
          
          {/* Logo */}
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-maroon text-lg font-bold text-gold">
              CP
            </div>

            <div className="hidden sm:block">
              <p className="text-lg font-bold leading-tight text-maroon">
                Crackers
              </p>
              <p className="text-xs font-medium tracking-wide text-warm-gray">
                Sivakasi
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 xl:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-maroon/5 text-maroon"
                      : "text-charcoal hover:bg-ivory hover:text-maroon"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            
            {/* Search */}
            <Link
              to="/products"
              aria-label="Search products"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-soft-beige text-charcoal transition hover:border-maroon hover:text-maroon sm:flex"
            >
              <Search size={19} />
            </Link>

            {/* My Enquiry */}
            <Link
              to="/enquiry"
              className="relative flex h-10 items-center gap-2 rounded-full border border-soft-beige px-3 text-sm font-semibold text-maroon transition hover:border-maroon"
            >
              <ClipboardList size={19} />

              <span className="hidden md:inline">
                My Enquiry
              </span>

              {enquiryCount > 0 && (
                <span className="absolute -right-1 -top-2 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-festive-red px-1 text-[10px] font-bold text-white">
                  {enquiryCount > 99 ? "99+" : enquiryCount}
                </span>
              )}
            </Link>

            {/* WhatsApp Desktop */}
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full bg-success px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 lg:flex"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-maroon text-white xl:hidden"
            >
              <Menu size={21} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}