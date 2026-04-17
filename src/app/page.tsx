import AnimatedBackground from '@/components/AnimatedBackground';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import OrbitSection from '@/components/OrbitSection';
import WhoWeAre from '@/components/WhoWeAre';
import OurPhilosophy from '@/components/OurPhilosophy';
import PlatformFeatures from '@/components/PlatformFeatures';
import HowItWorks from '@/components/HowItWorks';
import WhyNexhar from '@/components/WhyNexhar';
import UseCases from '@/components/UseCases';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Pricing from '@/components/Pricing';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative">
      <AnimatedBackground />
      <Navbar />
      <HeroSection />
      <OrbitSection />
      <WhoWeAre />
      <OurPhilosophy />
      <PlatformFeatures />
      <HowItWorks />
      <WhyNexhar />
      <UseCases />
      <Testimonials />
      <FAQ />
      <Pricing />
      <Footer />
    </main>
  );
}