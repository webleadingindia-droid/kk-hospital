import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { hospital } from "@/data/hospital";

export function TopBar() {
  return (
    <div className="bg-brand-900 text-xs sm:text-[0.8rem] text-brand-100 border-b border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-2.5 sm:flex-row sm:px-6 lg:px-8">
        
        {/* Left Side: Phone & Hours */}
        <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-start sm:gap-6">
          <a 
            href={`tel:${hospital.phones[0].tel}`} 
            className="group flex items-center gap-2 font-medium text-white transition-colors hover:text-teal-400"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-teal-500/20">
              <Phone className="h-3 w-3" aria-hidden />
            </span>
            {hospital.phones[0].display}
          </a>
          
          <span className="flex items-center gap-2 text-brand-200">
            <Clock className="h-3.5 w-3.5 text-teal-500" aria-hidden /> 
            <span className="hidden sm:inline">{hospital.hours}</span>
            <span className="sm:hidden">24×7 Open</span> {/* Mobile ke liye chota text */}
          </span>
        </div>

        {/* Right Side: Email & Address */}
        <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end sm:gap-6">
          <a 
            href={`mailto:${hospital.emails[0]}`} 
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 text-teal-500" aria-hidden /> 
            <span className="hidden md:inline">{hospital.emails[0]}</span>
            <span className="md:hidden">Email Us</span> {/* Mobile ke liye chota text */}
          </a>
          
          <span className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-teal-500" aria-hidden /> 
            <span className="hidden md:inline">
              {hospital.address.locality}, {hospital.address.city}
            </span>
            <span className="md:hidden">West Delhi</span> {/* Mobile ke liye chota text */}
          </span>
        </div>

      </div>
    </div>
  );
}