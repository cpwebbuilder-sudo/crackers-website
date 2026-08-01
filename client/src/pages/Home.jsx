import Hero from "../components/home/Hero";
import CategorySection from "../components/home/CategorySection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import AboutPreview from "../components/home/AboutPreview";
import WhyChooseUs from "../components/home/WhyChooseUs";
import BrandSection from "../components/home/BrandSection";
import PriceListCTA from "../components/home/PriceListCTA";
import OffersSection from "../components/home/OffersSection";
import GalleryPreview from "../components/home/GalleryPreview";
import Testimonials from "../components/home/Testimonials";
import FAQSection from "../components/home/FAQSection";
import ContactCTA from "../components/home/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <CategorySection />
      <FeaturedProducts />
      <AboutPreview />
      <WhyChooseUs />
      <BrandSection />
      <PriceListCTA />
      <OffersSection />
      <GalleryPreview />
      <Testimonials />
      <FAQSection />
      <ContactCTA />
    </>
  );
}