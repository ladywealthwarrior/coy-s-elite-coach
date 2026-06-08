import UtilityBar from '../components/UtilityBar';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import StatsBar from '../components/StatsBar';
import About from '../components/About';
import Services from '../components/Services';
import Fleet from '../components/Fleet';
import OnboardExperience from '../components/OnboardExperience';
import Reviews from '../components/Reviews';
import CTABand from '../components/CTABand';
import Contact from '../components/Contact';
import SiteFooter from '../components/SiteFooter';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-[#d4af6a] focus:text-[#0a0a0a] focus:px-4 focus:py-2 focus:rounded focus:font-semibold focus:text-sm">Skip to main content</a>
      <UtilityBar />
      <Navbar />
      <main id="main-content">
      <Hero />
      <StatsBar />
      <About />
      <Services />
      <Fleet />
      <OnboardExperience />
      <Reviews />
      <CTABand />
      <Contact />
      <SiteFooter />
      </main>
    </div>
  );
}