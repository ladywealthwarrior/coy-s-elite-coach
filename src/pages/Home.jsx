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
      <UtilityBar />
      <Navbar />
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
    </div>
  );
}