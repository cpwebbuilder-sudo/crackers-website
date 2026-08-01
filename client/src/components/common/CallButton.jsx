import { Phone } from "lucide-react";

export default function CallButton() {
  return (
    <a
      href="tel:+91XXXXXXXXXX"
      aria-label="Call us"
      className="fixed bottom-8 right-4 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-maroon text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-maroon-hover hover:shadow-xl md:flex"
    >
      <Phone size={23} />
    </a>
  );
}