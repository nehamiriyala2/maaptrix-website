import Hero from "@/components/landing/Hero";
import Why from "@/components/landing/Why";
import Products from "@/components/landing/Products";
import Process from "@/components/landing/Process";
import About from "@/components/landing/About";
import Commitment from "@/components/landing/Commitment";
import FinalCta from "@/components/landing/FinalCta";
import HomeTestimonials from "@/components/home/HomeTestimonials";
import { SITE_DESCRIPTION, SITE_TITLE, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/", SITE_TITLE, SITE_DESCRIPTION, { absolute: true });

// Section order and copy mirror the live homepage; only the visual design differs.
export default function Home() {
  return (
    <>
      <Hero />
      <Why />
      {/* Our Products, Student Safety at Every Step, School Management */}
      <Products />
      <Process />
      <About />
      {/* Renders nothing until real testimonials are added (no invented quotes). */}
      <HomeTestimonials />
      <Commitment />
      <FinalCta />
    </>
  );
}
