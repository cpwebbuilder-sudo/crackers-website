import { Megaphone, PackageCheck, Sparkles } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="bg-maroon text-white">
      <div className="mx-auto flex min-h-10 max-w-7xl items-center justify-center px-4 py-2">
        {/* Desktop */}
        <div className="hidden items-center justify-center gap-6 text-sm font-medium md:flex">
          <div className="flex items-center gap-2">
            <Sparkles size={15} className="text-gold" />
            <span>Diwali Booking Open</span>
          </div>

          <span className="h-4 w-px bg-white/25" />

          <div className="flex items-center gap-2">
            <PackageCheck size={15} className="text-gold" />
            <span>Wholesale & Retail Available</span>
          </div>

          <span className="h-4 w-px bg-white/25" />

          <div className="flex items-center gap-2">
            <Megaphone size={15} className="text-gold" />
            <span>Contact Us for Bulk Orders</span>
          </div>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 text-center text-xs font-medium md:hidden">
          <Sparkles size={14} className="shrink-0 text-gold" />
          <span>Diwali Booking Open • Wholesale & Retail Available</span>
        </div>
      </div>
    </div>
  );
}