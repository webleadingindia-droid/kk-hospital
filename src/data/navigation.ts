import { specialities } from "./specialities";
import { treatments } from "./treatments";

export interface NavLink {
  label: string;
  href: string;
}

/** Kept for compatibility: every page now exists, so links resolve to their real route. */
export const resolveHref = (l: NavLink) => l.href;

export const homeLink: NavLink = { label: "Home", href: "/" };
export const aboutLink: NavLink = { label: "About Us", href: "/about" };
export const departmentsLink: NavLink = { label: "Departments", href: "/departments" };
export const doctorsLink: NavLink = { label: "Doctors", href: "/doctors" };
export const infrastructureLink: NavLink = { label: "Infrastructure", href: "/infrastructure" };
export const blogLink: NavLink = { label: "Blog", href: "/blog" };
export const contactLink: NavLink = { label: "Contact Us", href: "/contact" };

export const specialitiesLink: NavLink = { label: "All Specialities", href: "/specialities" };
export const treatmentsLink: NavLink = { label: "All Treatments", href: "/treatments" };
export const appointmentLink: NavLink = { label: "Book Appointment", href: "/appointment" };

/** Desktop/mobile order. `menu` entries open a dropdown. */
export type NavEntry = { label: string; href: string; menu?: "specialities" | "treatments" };
export const navEntries: NavEntry[] = [
  homeLink,
  aboutLink,
  { label: "Specialities", href: "/specialities", menu: "specialities" },
  { label: "Treatments", href: "/treatments", menu: "treatments" },
  doctorsLink,
  blogLink,
  contactLink,
];

export const specialityMenu: NavLink[] = specialities.map((s) => ({ label: s.name, href: `/specialities/${s.slug}` }));

export const treatmentMenuGroups = specialities
  .map((s) => ({
    speciality: s,
    items: treatments.filter((t) => t.speciality === s.slug).map((t) => ({ label: t.name, href: `/treatments/${t.slug}` })),
  }))
  .filter((g) => g.items.length > 0);

export const footerLinks: { hospital: NavLink[]; patients: NavLink[] } = {
  hospital: [aboutLink, departmentsLink, doctorsLink, infrastructureLink, { label: "Gallery", href: "/gallery" }, { label: "Videos", href: "/videos" }, { label: "Packages", href: "/packages" }, blogLink],
  patients: [
    appointmentLink,
    contactLink,
    { label: "FAQs", href: "/faqs" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
};
