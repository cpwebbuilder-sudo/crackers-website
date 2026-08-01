import { Outlet } from "react-router-dom";

import AnnouncementBar from "../components/common/AnnouncementBar";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import WhatsAppButton from "../components/common/WhatsAppButton";
import CallButton from "../components/common/CallButton";
import BackToTop from "../components/common/BackToTop";
import MobileBottomNav from "../components/common/MobileBottomNav";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      {/* Top Announcement */}
      <AnnouncementBar />

      {/* Main Navigation */}
      <Header />

      {/* Page Content */}
      <main className="min-h-screen">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Actions */}
      <WhatsAppButton />
      <CallButton />
      <BackToTop />

      {/* Mobile Navigation */}
      <MobileBottomNav />
    </div>
  );
}