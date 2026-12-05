import { MessageCircle } from "lucide-react";
import { hospital } from "@/data/hospital";
import { whatsappUrl } from "@/lib/utils";

export function FloatingWhatsAppButton() {
  return (
    <a
      href={whatsappUrl(hospital.whatsapp.number, "Hello KK Hospital, I would like to book an appointment.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with KK Hospital on WhatsApp"
      className="pulse-ring fixed bottom-5 left-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition hover:scale-105 sm:left-6"
    >
      <MessageCircle className="h-7 w-7" aria-hidden />
    </a>
  );
}
