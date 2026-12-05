import type { Doctor } from "@/types";

// Source: kk-hospital.com "Meet Our Team" and ENT & Hearing page. Where the site gives no qualifications
// or biography, none is shown. Photos stay null until the originals are added (see images.ts).
export const doctors: Doctor[] = [
  {
    slug: "dr-ak-singh",
    name: "Dr. A.K. Singh",
    role: "Executive Director · ENT Surgeon",
    speciality: "ENT & Hearing",
    specialities: ["ent-hearing", "cancer-surgery-treatment"],
    qualifications: "MBBS (Govt. Medical College, Patiala), MS (DMC, Ludhiana)",
    bio: "An otorhinolaryngologist with more than 25 years of experience who established KK Hospital with dedicated ENT facilities. According to the hospital, he and his team have performed more than 10,000 ENT surgeries around Delhi/NCR.",
    photo: "https://plain-apac-prod-public.komododecks.com/202612/05/7Otbai5cXgWeMcoiib4x/image.webp",
    featured: true,
  },
  {
    slug: "dr-renu-singh",
    name: "Dr. Renu Singh",
    role: "Gynaecologist",
    speciality: "Gynecology & Obstetrics",
    specialities: ["gynecology-obstetrics"],
    bio: "Listed as the gynaecology consultant on the KK Hospital team.",
    photo: "https://plain-apac-prod-public.komododecks.com/202612/05/pr4clDKcTXQrbEsfechB/image.webp",
    featured: true,
  },
  {
    slug: "dr-r-grover",
    name: "Dr. R. Grover",
    role: "Surgeon",
    speciality: "Surgery",
    specialities: [],
    bio: "Listed as a surgeon on the KK Hospital team.",
    photo: null,
    featured: true,
  },
  {
    slug: "dr-kharbanda",
    name: "Dr. Kharbanda",
    role: "Laparoscopy & Urology",
    speciality: "Laparoscopy Surgery",
    specialities: ["laparoscopy-surgery"],
    bio: "Named in the Laparoscopy (Stone) Surgeries & Urology section of the KK Hospital website.",
    photo: null,
  },
  {
    slug: "dr-arora",
    name: "Dr. Arora",
    role: "Laparoscopy & Urology",
    speciality: "Laparoscopy Surgery",
    specialities: ["laparoscopy-surgery"],
    bio: "Named in the Laparoscopy (Stone) Surgeries & Urology section of the KK Hospital website.",
    photo: null,
  },
  {
    slug: "dr-nirupam",
    name: "Dr. Nirupam",
    role: "Laparoscopy & Urology",
    speciality: "Laparoscopy Surgery",
    specialities: ["laparoscopy-surgery"],
    bio: "Named in the Laparoscopy (Stone) Surgeries & Urology section of the KK Hospital website.",
    photo: null,
  },
];

export const featuredDoctors = doctors.filter((d) => d.featured);
export const getDoctor = (slug: string) => doctors.find((d) => d.slug === slug);
