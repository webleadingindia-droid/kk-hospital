import { MessageCircle, Phone } from "lucide-react";
import { hospital } from "@/data/hospital";
import { whatsappUrl } from "@/lib/utils";

/** Mobile only: the two things a patient needs at any moment, always one tap away. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={`tel:${hospital.phones[0].tel}`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-crimson-600 py-3.5 text-[0.95rem] font-semibold text-white active:bg-crimson-700"
        >
          <Phone className="h-[1.1rem] w-[1.1rem]" aria-hidden /> Call now
        </a>
        <a
          href={whatsappUrl(hospital.whatsapp.number, "Hello KK Hospital, I would like to book an appointment.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1fa855] py-3.5 text-[0.95rem] font-semibold text-white active:bg-[#178a45]"
        >
          <MessageCircle className="h-[1.1rem] w-[1.1rem]" aria-hidden /> WhatsApp
        </a>
      </div>
    </div>
  );
}
