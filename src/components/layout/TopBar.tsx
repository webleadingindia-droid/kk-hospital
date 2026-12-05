import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { hospital } from "@/data/hospital";

export function TopBar() {
  const phone = hospital.phones[0];
  const email = hospital.emails[0];

  return (
    <div className="bg-brand-900 text-[0.8rem] text-brand-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        {/* Left: hours + location */}
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-teal-400" aria-hidden />
            <span className="hidden sm:inline">{hospital.hours}</span>
            <span className="sm:hidden">Open 24×7</span>
          </span>

          <span className="hidden items-center gap-1.5 md:flex">
            <MapPin className="h-3.5 w-3.5 text-teal-400" aria-hidden />
            {hospital.address.locality}, {hospital.address.city}
          </span>
        </div>

        {/* Right: email + emergency pill */}
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${email}`}
            className="hidden items-center gap-1.5 transition-colors hover:text-white lg:flex"
          >
            <Mail className="h-3.5 w-3.5 text-teal-400" aria-hidden />
            {email}
          </a>

          <a
            href={`tel:${phone.tel}`}
            className="flex items-center gap-2 rounded-full bg-white/10 py-1 pl-1 pr-3.5 font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
          >
            <span className="flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 text-[0.7rem] font-semibold text-white">
              <Phone className="h-3 w-3" aria-hidden />
              Emergency
            </span>
            {phone.display}
          </a>
        </div>
      </div>
    </div>
  );
}