import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Categories from "./pages/Categories";
import CategoryDetails from "./pages/CategoryDetails";
import Brands from "./pages/Brands";
import BrandDetails from "./pages/BrandDetails";
import PriceList from "./pages/PriceList";
import Enquiry from "./pages/Enquiry";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        <Route
          path="/product/:slug"
          element={<ProductDetails />}
        />

        <Route
          path="/categories"
          element={<Categories />}
        />

        <Route
          path="/category/:slug"
          element={<CategoryDetails />}
        />

        <Route
          path="/brands"
          element={<Brands />}
        />

        <Route
          path="/brand/:slug"
          element={<BrandDetails />}
        />
        <Route
  path="/price-list"
  element={<PriceList />}
/>
      </Route>
      <Route path="/enquiry" element={<Enquiry />} />
    </Routes>
  );
}