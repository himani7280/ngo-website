import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { ProgramsGrid } from "@/components/sections/ProgramsGrid";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { WorkProcess } from "@/components/sections/WorkProcess";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CTABanner } from "@/components/sections/CTABanner";
import { EventsPreview } from "@/components/sections/EventsPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { PartnersStrip } from "@/components/sections/PartnersStrip";
import { NewsletterBand } from "@/components/sections/NewsletterBand";
import { seo } from "@/data/siteData";

export const metadata: Metadata = { title: { absolute: seo.home.title }, description: seo.home.description, alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats className="pt-8 sm:pt-10" />
      <AboutIntro />
      <ProgramsGrid />
      <FeaturedProjects />
      <WorkProcess />
      <WhyChooseUs />
      <CTABanner />
      <EventsPreview />
      <Testimonials />
      <BlogPreview />
      <PartnersStrip />
      <NewsletterBand />
    </>
  );
}
