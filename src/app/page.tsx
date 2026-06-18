import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { SolutionWeb } from "@/components/sections/SolutionWeb";
import { SolutionAI } from "@/components/sections/SolutionAI";
import { Testimonial } from "@/components/sections/Testimonial";
import { Pricing } from "@/components/sections/Pricing";
import { Footer } from "@/components/Footer";
import { FloatingWA } from "@/components/FloatingWA";

export default function Home() {
  return (
    <main className="w-full overflow-clip">
      <Navbar />
      <Hero />
      <Services />
      <SolutionAI />
      <SolutionWeb />
      <Testimonial />
      <Pricing />
      <Footer />
      <FloatingWA />
    </main>
  );
}
