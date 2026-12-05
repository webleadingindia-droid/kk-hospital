import type { Hospital } from "@/types";

// Source: https://www.kk-hospital.com/ (contact, address, timings, social links)
export const hospital: Hospital = {
  name: "KK Hospital",
  shortName: "KK Hospital",
  tagline: "Multi-speciality care in West Delhi",
  description:
    "KK Hospital is a multi-speciality hospital in Peera Garhi, West Delhi, offering medical, surgical and diagnostic care across 13 specialities, open 24 hours a day.",
  address: {
    line1: "2, Inder Enclave, Main Rohtak Road",
    line2: "Opposite Pillar No. 316",
    locality: "Peera Garhi",
    city: "New Delhi",
    pincode: "110087",
    landmark: "Near Udyog Nagar Metro Station",
    full: "2, Inder Enclave, Main Rohtak Road, Opposite Pillar No. 316, Peera Garhi, New Delhi - 110087",
  },
  phones: [
    { label: "Appointments & WhatsApp", display: "+91 96544 51104", tel: "+919654451104" },
    { label: "Reception", display: "+91 97111 83413", tel: "+919711183413" },
    { label: "Enquiries", display: "+91 96544 51102", tel: "+919654451102" },
  ],
  whatsapp: { display: "+91 96544 51104", number: "919654451104" },
  emails: ["info@kk-hospital.com", "kk_hospital@rediffmail.com"],
  hours: "Open 24 hours, Monday to Sunday",
  serviceAreas: ["Peera Garhi", "Mangolpuri", "Nangloi", "Prem Nagar", "Khayala", "Shakurpur", "Budh Vihar"],
  social: [
    { label: "Facebook", href: "https://www.facebook.com/kkhospital87" },
    { label: "Instagram", href: "https://www.instagram.com/k.k_hospital/" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UCcXTL-yjjmApAnYneGdOfuw" },
  ],
  siteUrl: "https://www.kk-hospital.com",
};
