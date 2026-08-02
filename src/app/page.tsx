import { SiteHeader } from "@/components/site/site-header";
import { Hero } from "@/components/site/hero";
import { About } from "@/components/site/about";
import { Amenities } from "@/components/site/amenities";
import { Gallery } from "@/components/site/gallery";
import { Testimonials } from "@/components/site/testimonials";
import { VideoSection } from "@/components/site/video-section";
import { Packages } from "@/components/site/packages";
import { Contact } from "@/components/site/contact";
import { SiteFooter } from "@/components/site/site-footer";
import { FloatingWhatsApp } from "@/components/site/floating-whatsapp";
import { AIAssistant } from "@/components/site/ai-assistant";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf6ec]">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <About />
        <Amenities />
        <Gallery />
        <Testimonials />
        <VideoSection />
        <Packages />
        <Contact />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
      <AIAssistant />
    </div>
  );
}
