import { Hero } from "@/components/home/Hero";
import { FeatureSection } from "@/components/home/FeatureSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ProductSection } from "@/components/home/ProductSection";
import { TestimonialSection } from "@/components/home/TestimonialSection";
import { BlogSection } from "@/components/home/BlogSection";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <AboutSection />
      <FeatureSection />
      <ProductSection />
      <div className="py-20 bg-[#3cb815]">
        <div className="container mx-auto flex items-center justify-between px-4">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-100">Visit Our Firm</h2>
            <p className="max-w-xl mx-auto text-gray-100 mb-8 text-md leading-relaxed">
              Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet
            </p>
          </div>
          {/* <Button size="sm" className="bg-[#f65005] text-white px-12 py-6">
            Visit Now
          </Button> */}
          <Button size="sm" className="bg-[#f65005] text-white rounded-lg px-8 py-6 font-bold text-lg transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-300">
            Visit Now
          </Button>
        </div>
      </div>
      <TestimonialSection />
      <BlogSection />
    </main>
  );
}
