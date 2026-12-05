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
  headline: string;
  overview: string[]; // paragraphs
  conditions: string[]; // concerns commonly evaluated
  services: string[]; // generic service types (no unverified capability claims)
  facilities?: string[]; // only facilities verified on the original website
  faqs: FAQ[];
  doctors: string[]; // doctor slugs
  related: string[]; // speciality slugs
}

export interface Doctor {
  slug: string;
  name: string;
  role: string;
  speciality: string;
  bio: string;
  photo: string | null;
  qualifications?: string;
  featured?: boolean;
  specialities: string[]; // speciality slugs
}

export interface Blog {
  slug: string;
  title: string;
  date: string; // ISO
  category: string;
  excerpt: string;
  image: string | null;
  body: string[]; // paragraphs; lines starting with "## " are subheadings, "- " are bullets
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

export interface FAQ {
  q: string;
  a: string;
}

export interface Treatment {
  slug: string;
  name: string;
  speciality: string; // speciality slug
  tagline: string; // one line, under 140 chars
  intro: string; // 2-3 sentences
  whatIs: string; // "What is the condition?" 2-4 sentences
  symptoms: string[]; // 4-7 items
  causes: string[]; // 4-7 items (causes and risk factors)
  diagnosis: string[]; // 3-6 items
  options: string[]; // 4-6 items, general approaches a doctor may discuss
  whenToConsult: string[]; // 3-5 items
  recovery: string[]; // 3-5 items
  faqs: FAQ[]; // exactly 3
  related: string[]; // 2-3 slugs of other treatments (must exist in the list)
}
