import { images } from "@/data/images";
import { specialities } from "@/data/specialities";

/**
 * Photo pool for speciality and treatment pages.
 * To use your own photos, replace the URLs below with local paths such as "/images/specialities/ent.jpg".
 * Any photo that fails to load falls back to a designed panel, so a bad URL never breaks the page.
 */
const u = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

const pool = [
  "1576091160399-112ba8d25d1d",
  "1579684385127-1ef15d508118",
  "1538108149393-fbbd81895907",
  "1551076805-e1869033e561",
  "1530026405186-ed1f139313f8",
  "1516549655169-df83a0774514",
  "1666214280557-f1b5022eb634",
  "1559757175-5700dde675bc",
  "1631217868264-e5b90bb7e133",
  "1581594693702-fbdc51b2763b",
  "1584982751601-97dcc096659c",
  "1612277795421-9bc7706a4a34",
];

/** Per-speciality overrides (set a slug to your own photo path to replace the default). */
const overrides: Record<string, string> = {};

const indexOf = (slug: string) => Math.max(0, specialities.findIndex((s) => s.slug === slug));

export const specialityPhoto = (slug: string, offset = 0) =>
  offset === 0 && overrides[slug] ? overrides[slug] : u(pool[(indexOf(slug) + offset) % pool.length]);

/** Hospital's own photos (already used on the homepage). */
export const hospitalPhotos = {
  building: images.flagship,
  infrastructure: images.infrastructure,
  about: images.about,
  hero: images.hero,
};
