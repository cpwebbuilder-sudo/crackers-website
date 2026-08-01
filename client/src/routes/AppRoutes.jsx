import { Route, Routes } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import About from "../pages/About";
import Products from "../pages/Products";
import Categories from "../pages/Categories";
import CategoryDetails from "../pages/CategoryDetails";
import Brands from "../pages/Brands";
import BrandDetails from "../pages/BrandDetails";
import ProductDetails from "../pages/ProductDetails";
import PriceList from "../pages/PriceList";
import Gallery from "../pages/Gallery";
import Enquiry from "../pages/Enquiry";
import Blog from "../pages/Blog";
import BlogDetails from "../pages/BlogDetails";
import Contact from "../pages/Contact";

import PrivacyPolicy from "../pages/legal/PrivacyPolicy";
import Terms from "../pages/legal/Terms";
import DeliveryInformation from "../pages/legal/DeliveryInformation";
import ReturnRefundPolicy from "../pages/legal/ReturnRefundPolicy";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />

        {/* Categories */}
        <Route path="/categories" element={<Categories />} />
        <Route
          path="/category/:slug"
          element={<CategoryDetails />}
        />

        {/* Brands */}
        <Route path="/brands" element={<Brands />} />
        <Route
          path="/brand/:slug"
          element={<BrandDetails />}
        />

        {/* Product Details */}
        <Route
          path="/product/:slug"
          element={<ProductDetails />}
        />

        {/* Price List */}
        <Route path="/price-list" element={<PriceList />} />

        {/* Gallery */}
        <Route path="/gallery" element={<Gallery />} />

        {/* Enquiry */}
        <Route path="/enquiry" element={<Enquiry />} />

        {/* Blog */}
        <Route path="/blog" element={<Blog />} />
        <Route
          path="/blog/:slug"
          element={<BlogDetails />}
        />

        {/* Contact */}
        <Route path="/contact" element={<Contact />} />

        {/* Legal */}
        <Route
          path="/privacy-policy"
          element={<PrivacyPolicy />}
        />
        <Route path="/terms" element={<Terms />} />
        <Route
          path="/delivery-information"
          element={<DeliveryInformation />}
        />
        <Route
          path="/return-refund-policy"
          element={<ReturnRefundPolicy />}
        />
      </Route>
    </Routes>
  );
}