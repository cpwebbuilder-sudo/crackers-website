import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/91XXXXXXXXXX"
      target="_blank"
      rel="noreferrer"
      aria-label="Contact us on WhatsApp"
      className="fixed bottom-24 right-4 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-success text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl md:flex"
    >
      <MessageCircle size={26} />
    </a>
  );
}