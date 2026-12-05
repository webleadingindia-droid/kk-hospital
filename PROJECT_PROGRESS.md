# PROJECT_PROGRESS — KK Hospital website

## Status: ALL 6 PHASES BUILT. Production build passes, 80 static pages, 0 broken internal links, 0 console errors.

Stack: Next.js (App Router), TypeScript, Tailwind CSS v4, lucide-react. Static data only, no backend.
Run: `npm install && npm run dev` (http://localhost:3000) | `npm run build && npm start`

## Pages (all server-rendered / statically generated)
Home, About, Departments, Specialities (+13 pages), Treatments (+40 pages), Doctors (+6 profiles), Infrastructure,
Gallery, Blog (+5 articles, +2 category pages), FAQs, Contact, Appointment, Privacy Policy, Terms, 404, sitemap.xml, robots.txt.

## Where content lives (edit these, not the pages)
src/data: hospital.ts, specialities.ts, treatments.ts (+treatment-parts/part1-4.ts), doctors.ts, blogs.ts, faqs.ts,
gallery.ts, images.ts, navigation.ts, testimonials.ts. Theme tokens: src/app/globals.css.

## Theme
Logo-derived: crimson (brand-*), deep maroon (brand-900), saffron orange accent. Tailwind tokens named `teal-*` hold the ORANGE accent.

## KNOWN ISSUES / TO DO BY OWNER
0. MERGED USER IMAGES: hero, about, flagship card, infrastructure, Dr. A.K. Singh, Dr. Renu Singh and 3 blog images come from the user's hosted URLs (komododecks). They are hotlinked via next.config.ts remotePatterns. RUN `node scripts/localize-images.mjs` (needs internet) to save them in public/images and switch to local paths. Dr. R. Grover's photo is null: the user's file reused the About image URL for him, which looked like a placeholder. Gallery is still empty.
1. IMAGES (originally): kk-hospital.com was not reachable from the build sandbox, so only the logo (supplied by user) is real. Hero, about,
   infrastructure, doctor and blog photos use designed fallbacks. Add files under public/images/ and set paths in
   src/data/images.ts, doctors.ts, blogs.ts, gallery.ts (gallery shows a "coming soon" panel until images are added).
2. TREATMENT PAGES: the original speciality pages name no specific treatments. The 40 treatment pages are general patient
   education about conditions each speciality evaluates, with a disclaimer to call and confirm availability. They make no
   claims about KK Hospital equipment, outcomes or procedures. OWNER SHOULD REVIEW and remove any treatment the hospital does
   not offer (delete the entry in treatment-parts/*.ts). Joint replacement / knee replacement pages were NOT created because
   the hospital's orthopaedic surgical capability is not confirmed.
3. DOCTORS: only names on the original site are used. Dr. Kharbanda, Dr. Arora, Dr. Nirupam are listed in the laparoscopy/urology
   section of the original site with no first names or qualifications. Add full details when available.
4. BLOG: titles/dates from the original site; article text written fresh as general awareness content. Review medically.
   Original blog list had more posts than the 5 here; add more in blogs.ts.
5. TESTIMONIALS: none (original site's were identical template text). Section hides until real ones are added.
6. Privacy Policy and Terms are plain-language drafts; have a legal adviser review.
7. Mobile menu opens from top of page (scrolls to top on open) by design.
8. Site URL is set to https://www.kk-hospital.com in src/data/hospital.ts (used for canonicals/sitemap). Change if the new domain differs.
