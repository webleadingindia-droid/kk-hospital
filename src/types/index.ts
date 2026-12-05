export interface Hospital {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  address: { line1: string; line2: string; locality: string; city: string; pincode: string; landmark: string; full: string };
  phones: { label: string; display: string; tel: string }[];
  whatsapp: { display: string; number: string };
  emails: string[];
  hours: string;
  serviceAreas: string[];
  social: { label: string; href: string }[];
  siteUrl: string;
}

export interface Speciality {
  slug: string;
  name: string;
  short: string;
  icon: string; // key into the icon map
  image: string | null;
  featured?: boolean;
}

export interface Doctor {
  slug: string;
  name: string;
  role: string;
  speciality: string;
  bio: string;
  photo: string | null;
}

export interface Blog {
  slug: string;
  title: string;
  date: string; // ISO
  category: string;
  excerpt: string;
  image: string | null;
}

export interface Testimonial {
  name: string;
  context: string;
  quote: string;
}

export interface NavItem {
  label: string;
  href: string;
}
