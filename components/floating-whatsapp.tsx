import { MessageCircle } from "lucide-react";
import { clinicData } from "@/lib/clinicData";

export default function FloatingWhatsApp() {
  return (
    <a
      href={clinicData.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-24 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1fb65a] sm:bottom-6"
    >
      <MessageCircle size={24} />
    </a>
  );
}
