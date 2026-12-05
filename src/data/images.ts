/**
 * Image manifest.
 *
 * The build environment could not reach kk-hospital.com, so the original photographs
 * have not been downloaded yet. Every slot below is `null`, and components render a
 * designed fallback panel instead of a broken image.
 *
 * To activate an image: save the file at the path shown, then replace `null` with
 * that path. Nothing else needs to change.
 *
 * Original source URLs (from the live site):
 *   logo       https://www.kk-hospital.com/public/images/img/1676626589-kk_hospital_logo.jpg
 *   logoLight  https://www.kk-hospital.com/public/images/img/1675430885-logo-light.png
 *   hero       https://www.kk-hospital.com/public/images/sliders/1678162579-01_header.jpg
 *   hero2      https://www.kk-hospital.com/public/images/sliders/1678162927-02_header.jpg
 *   about      https://www.kk-hospital.com/public/images/about/01_about-man.jpg
 *   drAkSingh  https://www.kk-hospital.com/public/images/doctors/thumb/1676703398-practo%20.jpg
 */
export const images = {
  logo: "/images/branding/kk-hospital-logo.png" as string | null,
  logoLight: null as string | null,
  hero: null as string | null, // e.g. "/images/homepage/hero-main.jpg"
  about: null as string | null, // e.g. "/images/homepage/about-hospital.jpg"
  infrastructure: null as string | null, // e.g. "/images/infrastructure/hospital-building.jpg"
};
