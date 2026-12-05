import type { Blog } from "@/types";

// Source: blog list on https://www.kk-hospital.com/. Titles and dates are from the original site.
// Excerpts are short, general-awareness summaries written for the new site; full articles arrive in Phase 5.
export const blogs: Blog[] = [
  {
    slug: "head-neck-cancer-symptoms",
    title: "Head & Neck Cancer Symptoms",
    date: "2024-08-22",
    category: "Cancer Awareness",
    excerpt: "Know the warning signs that deserve a medical check-up.",
    image: "https://plain-apac-prod-public.komododecks.com/202612/05/DDEICFZAC3WzY70kXit4/image.png",
  },
  {
    slug: "mouth-ulcers-or-sores-are-they-a-sign-of-cancer",
    title: "Mouth ulcers or sores: are they a sign of cancer?",
    date: "2024-06-27",
    category: "Cancer Awareness",
    excerpt: "When a mouth ulcer is routine and when it should be examined.",
    image: "https://plain-apac-prod-public.komododecks.com/202612/05/EQdCdUKexYbxplBlAaSL/image.jpg",
  },
  {
    slug: "oral-cancer-prevention",
    title: "Oral Cancer Prevention",
    date: "2024-06-12",
    category: "Prevention",
    excerpt: "Everyday habits that help lower oral cancer risk.",
    image: "https://plain-apac-prod-public.komododecks.com/202612/05/rG8qCW6XVKvlvAEm9DfK/image.jpg",
  },
];