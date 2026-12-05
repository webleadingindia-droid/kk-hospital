import { specialities } from "./specialities";

/**
 * All links are now set to stay on the homepage ("/") as requested.
 * The '#' anchors and separate routes have been removed.
 */
export interface NavLink {
  label: string;
  href: string;
  fallback: string;
  ready: boolean;
}

export const resolveHref = (l: NavLink) => (l.ready ? l.href : l.fallback);

export const mainNav: NavLink[] = [
  { label: "Home", href: "/", fallback: "/", ready: true },
  { label: "About Us", href: "/", fallback: "/", ready: true },
  { label: "Doctors", href: "/", fallback: "/", ready: true },
  { label: "Infrastructure", href: "/", fallback: "/", ready: true },
  { label: "Blog", href: "/", fallback: "/", ready: true },
  { label: "Contact Us", href: "/", fallback: "/", ready: true },
];

export const specialityMenu: NavLink[] = specialities.map((s) => ({
  label: s.name,
  href: "/",
  fallback: "/",
  ready: true,
}));

export const specialitiesLink: NavLink = {
  label: "All Specialities",
  href: "/",
  fallback: "/",
  ready: true,
};

export const appointmentLink: NavLink = {
  label: "Book Appointment",
  href: "/",
  fallback: "/",
  ready: true,
};

export const footerLinks: { hospital: NavLink[]; patients: NavLink[] } = {
  hospital: [
    { label: "About Us", href: "/", fallback: "/", ready: true },
    { label: "Our Doctors", href: "/", fallback: "/", ready: true },
    { label: "Infrastructure", href: "/", fallback: "/", ready: true },
    { label: "Blog", href: "/", fallback: "/", ready: true },
  ],
  patients: [
    appointmentLink,
    { label: "Contact Us", href: "/", fallback: "/", ready: true },
    { label: "Find Us", href: "/", fallback: "/", ready: true },
  ],
};