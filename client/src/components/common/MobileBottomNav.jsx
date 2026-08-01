import { NavLink } from "react-router-dom";
import {
  Home,
  Search,
  LayoutGrid,
  ClipboardList,
  MessageCircle,
} from "lucide-react";

import useEnquiry from "../../hooks/useEnquiry";

export default function MobileBottomNav() {
  const { enquiryCount } = useEnquiry();

  const links = [
    {
      name: "Home",
      path: "/",
      icon: Home,
    },
    {
      name: "Products",
      path: "/products",
      icon: Search,
    },
    {
      name: "Categories",
      path: "/categories",
      icon: LayoutGrid,
    },
    {
      name: "Enquiry",
      path: "/enquiry",
      icon: ClipboardList,
      badge: enquiryCount,
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-soft-beige bg-white md:hidden">
      <div className="grid h-16 grid-cols-5">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition ${
                  isActive ? "text-maroon" : "text-warm-gray"
                }`
              }
            >
              <div className="relative">
                <Icon size={20} />

                {link.badge > 0 && (
                  <span className="absolute -right-3 -top-2 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-festive-red px-1 text-[9px] font-bold text-white">
                    {link.badge > 99 ? "99+" : link.badge}
                  </span>
                )}
              </div>

              <span>{link.name}</span>
            </NavLink>
          );
        })}

        {/* WhatsApp */}
        <a
          href="https://wa.me/91XXXXXXXXXX"
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 text-[10px] font-medium text-success"
        >
          <MessageCircle size={21} />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}