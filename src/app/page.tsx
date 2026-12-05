import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/homepage/Hero";
import { AboutIntro } from "@/components/homepage/AboutIntro";
import { Specialities } from "@/components/homepage/Specialities";
import { KeyServices } from "@/components/homepage/KeyServices";
import { WhyChoose } from "@/components/homepage/WhyChoose";
import { Doctors } from "@/components/homepage/Doctors";
import { Infrastructure } from "@/components/homepage/Infrastructure";
import { Testimonials } from "@/components/homepage/Testimonials";
import { LatestBlogs } from "@/components/homepage/LatestBlogs";
import { AppointmentContact } from "@/components/homepage/AppointmentContact";

export const metadata = buildMetadata({
  title: "KK Hospital, Peera Garhi, West Delhi | Multi-Speciality Hospital",
  description:
    "KK Hospital in Peera Garhi, West Delhi: 13 specialities including ENT, laparoscopy, gynaecology, orthopaedics and cancer surgery. Open 24 hours. Book an appointment today.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <Specialities />
      <KeyServices />
      <WhyChoose />
      <Doctors />
      <Infrastructure />
      <Testimonials />
      <LatestBlogs />
      <AppointmentContact />
    </>
  );
}
