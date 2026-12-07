/**
 * Image manifest.
 *
 * Central image manifest. A slot set to `null` renders a designed fallback panel, never a broken image.
 * Current homepage images are hosted remotely; run `node scripts/localize-images.mjs` to save them locally.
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
  logo: "https://plain-apac-prod-public.komododecks.com/202612/07/bXTHcx8rALdEi8ynzwU0/image.png" as string | null,
  logoLight: null as string | null,
  hero: "https://plain-apac-prod-public.komododecks.com/202612/04/xCPqHewDOPCdDYItlbYs/image.png" as string | null,
  about: "https://plain-apac-prod-public.komododecks.com/202612/04/HbVZimYCx8urHKoeHT0d/image.webp" as string | null,
  infrastructure: "https://plain-apac-prod-public.komododecks.com/202612/07/GPqffnNVhdAUKX1pVj2s/image.webp" as string | null,
  flagship: "https://plain-apac-prod-public.komododecks.com/202612/05/IUNKMgwsFKhd4nkbayMD/image.webp" as string | null,
};
