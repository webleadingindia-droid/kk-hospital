import type { FAQ } from "@/types";
import { hospital } from "./hospital";

export const generalFaqs: FAQ[] = [
  { q: "Where is KK Hospital located?", a: `${hospital.address.full}. It is near ${hospital.address.landmark.replace("Near ", "")}.` },
  { q: "What are the hospital timings?", a: "KK Hospital lists its services as open 24 hours, Monday to Sunday." },
  { q: "How can I book an appointment?", a: `Call ${hospital.phones[0].display}, message us on WhatsApp, or use the appointment form on this website. Our team will confirm your slot.` },
  { q: "Which specialities are available?", a: "Cancer Surgery & Treatment, ENT & Hearing, Laparoscopy Surgery, Neurology, Gynecology & Obstetrics, Orthopedics, Medicine, Chest Physician, Skin & V.D., Ophthalmology, Dental Surgery, Physiotherapy and Ultrasound." },
  { q: "What should I bring for my first visit?", a: "Bring a photo ID, previous prescriptions, test reports, scans and a list of medicines you take." },
  { q: "Is emergency care available?", a: `The hospital lists an emergency facility and is open 24 hours. In an emergency call ${hospital.phones[0].display} or come directly to the hospital.` },
  { q: "Are the treatment pages on this website personal medical advice?", a: "No. They are general educational information. Only a doctor who has examined you can advise on diagnosis and treatment. Please call the hospital to confirm that a particular service is available." },
  { q: "Which areas does the hospital serve?", a: `Patients visit from ${hospital.serviceAreas.join(", ")} and nearby areas of West Delhi.` },
];
