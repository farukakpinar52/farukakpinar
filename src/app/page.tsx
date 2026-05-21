import { Hero } from "@/components/sections/hero";
import { FeaturedBlog } from "@/components/sections/featured-blog";
import { TestimonialsPreview } from "@/components/sections/testimonials-preview";
import { CtaSection } from "@/components/sections/cta-section";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedBlog />
      <TestimonialsPreview />
      <CtaSection />
    </>
  );
}
