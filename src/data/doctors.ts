import type { Doctor } from "@/types";

// Source: https://www.kk-hospital.com/ "Meet Our Team". Qualifications are not given on the original site,
// so none are shown here.
export const doctors: Doctor[] = [
  {
    slug: "dr-ak-singh",
    name: "Dr. A.K. Singh",
    role: "Executive Director · ENT Surgeon",
    speciality: "ENT & Hearing",
    bio: "Eminent ENT specialist with over 25 years of experience, who established KK Hospital with dedicated ENT facilities.",
    // Yahan Dr. A.K. Singh ki image ka URL daalein
    photo: "https://plain-apac-prod-public.komododecks.com/202612/05/7Otbai5cXgWeMcoiib4x/image.webp", 
  },
  {
    slug: "dr-renu-singh",
    name: "Dr. Renu Singh",
    role: "Gynaecologist",
    speciality: "Gynecology & Obstetrics",
    bio: "Consultant for women's health and obstetric care at KK Hospital.",
    // Yahan Dr. Renu Singh ki image ka URL daalein
    photo: "https://plain-apac-prod-public.komododecks.com/202612/05/pr4clDKcTXQrbEsfechB/image.webp",
  },
  {
    slug: "dr-r-grover",
    name: "Dr. R. Grover",
    role: "Surgeon",
    speciality: "Surgery",
    bio: "Surgeon on the KK Hospital team.",
    // Agar image nahi hai, toh isko null hi rehne dein. Yeh automatically initials (RG) dikha dega.
    photo: "https://plain-apac-prod-public.komododecks.com/202612/04/HbVZimYCx8urHKoeHT0d/image.webp",
  },
];