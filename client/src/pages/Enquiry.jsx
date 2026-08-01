import toast from "react-hot-toast";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ClipboardList,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  User,
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Info,
} from "lucide-react";

import useEnquiry from "../hooks/useEnquiry";
import { submitEnquiry } from "../services/enquiryService";
export default function Enquiry() {
  const {
    enquiryItems,
    updateQuantity,
    removeFromEnquiry,
    clearEnquiry,
  } = useEnquiry();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const subtotal = enquiryItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalQuantity = enquiryItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

const handleSubmit = async (event) => {
  event.preventDefault();

  console.log("SUBMIT BUTTON CLICKED");

  try {
    const response = await submitEnquiry({
      customer: formData,
      products: enquiryItems,
      subtotal,
    });

    console.log("SERVER RESPONSE:", response);

    toast.success(
      `Enquiry submitted! ${response.enquiryNumber}`
    );
  } catch (error) {
    console.error("ENQUIRY ERROR:", error);

    toast.error(error.message);
  }
};

  // Empty Enquiry
  if (enquiryItems.length === 0) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-ivory px-4 py-16">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-maroon/5 text-maroon">
            <ClipboardList size={30} />
          </div>

          <h1 className="mt-6 text-3xl font-bold text-charcoal">
            Your Enquiry is Empty
          </h1>

          <p className="mt-3 text-sm leading-6 text-warm-gray">
            Browse our products and add the items you're interested in before
            sending your enquiry.
          </p>

          <Link
            to="/products"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-maroon px-6 py-3.5 text-sm font-bold text-white transition hover:bg-maroon-hover"
          >
            <ShoppingBag size={18} />
            Browse Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Page Header */}
      <section className="bg-maroon py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
            Your Selected Products
          </p>

          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            My Enquiry
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
            Review your products, adjust quantities and enter your contact
            details to send your requirement.
          </p>
        </div>
      </section>

      {/* Main */}
      <section className="bg-ivory py-10 sm:py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:px-8">

          {/* LEFT */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-charcoal">
                  Selected Products
                </h2>

                <p className="mt-1 text-sm text-warm-gray">
                  {totalQuantity} item{totalQuantity !== 1 ? "s" : ""} in your
                  enquiry
                </p>
              </div>

              <button
                type="button"
                onClick={clearEnquiry}
                className="inline-flex items-center gap-2 text-xs font-bold text-festive-red"
              >
                <Trash2 size={15} />
                Clear Enquiry
              </button>
            </div>

            {/* Product List */}
            <div className="mt-5 space-y-4">
              {enquiryItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-soft-beige bg-white p-4 sm:p-5"
                >
                  <div className="flex gap-4 sm:gap-5">
                    {/* Image */}
                    <Link
                      to={`/product/${item.slug}`}
                      className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-ivory p-2 sm:h-28 sm:w-28"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-contain"
                      />
                    </Link>

                    {/* Product Info */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
                            {item.brand}
                          </p>

                          <Link
                            to={`/product/${item.slug}`}
                            className="mt-1 block font-bold text-charcoal transition hover:text-maroon"
                          >
                            {item.name}
                          </Link>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromEnquiry(item.id)}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-warm-gray transition hover:bg-festive-red/10 hover:text-festive-red"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>

                      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                        {/* Quantity */}
                        <div>
                          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-warm-gray">
                            Quantity
                          </p>

                          <div className="inline-flex items-center rounded-lg border border-soft-beige">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  Math.max(1, item.quantity - 1)
                                )
                              }
                              disabled={item.quantity <= 1}
                              className="flex h-9 w-9 items-center justify-center text-maroon disabled:opacity-30"
                            >
                              <Minus size={14} />
                            </button>

                            <span className="min-w-9 text-center text-sm font-bold text-charcoal">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  item.quantity + 1
                                )
                              }
                              className="flex h-9 w-9 items-center justify-center text-maroon"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-xs text-warm-gray">
                            ₹{item.price} × {item.quantity}
                          </p>

                          <p className="mt-1 text-lg font-bold text-maroon">
                            ₹{item.price * item.quantity}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/products"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-maroon"
            >
              <ArrowLeft size={16} />
              Continue Browsing
            </Link>
          </div>

          {/* RIGHT */}
          <div>
            <div className="sticky top-24 rounded-[24px] border border-soft-beige bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-maroon text-gold">
                  <ClipboardList size={19} />
                </div>

                <div>
                  <h2 className="font-bold text-charcoal">
                    Enquiry Details
                  </h2>

                  <p className="text-xs text-warm-gray">
                    Enter your contact information
                  </p>
                </div>
              </div>

              {/* Summary */}
              <div className="mt-5 rounded-xl bg-ivory p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-warm-gray">
                    Total Quantity
                  </span>

                  <span className="font-bold text-charcoal">
                    {totalQuantity}
                  </span>
                </div>

                <div className="mt-3 flex items-end justify-between border-t border-soft-beige pt-3">
                  <span className="text-sm font-semibold text-charcoal">
                    Estimated Total
                  </span>

                  <span className="text-2xl font-bold text-maroon">
                    ₹{subtotal}
                  </span>
                </div>
              </div>

              {/* Form */}
             <form
  onSubmit={handleSubmit}
  className="mt-6 space-y-4"
>
                {/* Name */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-charcoal">
                    Full Name *
                  </label>

                  <div className="relative">
                    <User
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-warm-gray"
                    />

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="h-11 w-full rounded-xl border border-soft-beige bg-ivory pl-10 pr-4 text-sm outline-none focus:border-maroon"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-charcoal">
                    Phone Number *
                  </label>

                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-warm-gray"
                    />

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="10 digit mobile number"
                      className="h-11 w-full rounded-xl border border-soft-beige bg-ivory pl-10 pr-4 text-sm outline-none focus:border-maroon"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-charcoal">
                    Email
                  </label>

                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-warm-gray"
                    />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email address"
                      className="h-11 w-full rounded-xl border border-soft-beige bg-ivory pl-10 pr-4 text-sm outline-none focus:border-maroon"
                    />
                  </div>
                </div>

                {/* City */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-charcoal">
                    City / Location *
                  </label>

                  <div className="relative">
                    <MapPin
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-warm-gray"
                    />

                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      placeholder="Your city"
                      className="h-11 w-full rounded-xl border border-soft-beige bg-ivory pl-10 pr-4 text-sm outline-none focus:border-maroon"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-charcoal">
                    Additional Message
                  </label>

                  <div className="relative">
                    <MessageSquare
                      size={17}
                      className="absolute left-3.5 top-3.5 text-warm-gray"
                    />

                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Any additional requirement..."
                      className="w-full resize-none rounded-xl border border-soft-beige bg-ivory py-3 pl-10 pr-4 text-sm outline-none focus:border-maroon"
                    />
                  </div>
                </div>

                {/* Notice */}
                <div className="flex gap-2 rounded-xl bg-gold/10 p-3">
                  <Info
                    size={16}
                    className="mt-0.5 shrink-0 text-maroon"
                  />

                  <p className="text-[11px] leading-5 text-warm-gray">
                    Submitting this form is an enquiry only. No online payment
                    will be collected. Our team will contact you for final
                    confirmation.
                  </p>
                </div>

             <button
  type="submit"
  className="flex w-full items-center justify-center gap-2 rounded-xl bg-maroon px-5 py-3.5 text-sm font-bold text-white transition hover:bg-maroon-hover"
>
  <Send size={18} />
  Submit Enquiry
</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}