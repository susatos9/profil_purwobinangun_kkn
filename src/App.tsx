import Hero from "@/components/templates/ai-customer-support-landing-page-kelo/Hero";
import Features from "@/components/templates/ai-customer-support-landing-page-kelo/Features";
import HowItWorks from "@/components/templates/ai-customer-support-landing-page-kelo/How it Works";
import Integration from "@/components/templates/ai-customer-support-landing-page-kelo/Integration";
import Pricing from "@/components/templates/ai-customer-support-landing-page-kelo/Pricing";
import FAQ from "@/components/templates/ai-customer-support-landing-page-kelo/FAQ";
import Blog from "@/components/templates/ai-customer-support-landing-page-kelo/Blog";
import Footer from "@/components/templates/ai-customer-support-landing-page-kelo/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <HowItWorks />
      <Integration />
      <Pricing />
      <FAQ />
      <Blog />
      <Footer />
    </main>
  );
}
