import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import ImagePlaceholder from './ImagePlaceholder';

const fade = (delay) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease: 'easeOut' } });

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[92vh] bg-[#1e1a14] overflow-hidden flex items-center">
      {/* Gold radial glow */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#d4af6a]/5 rounded-full blur-[150px] pointer-events-none" />
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#d4af6a 1px, transparent 1px), linear-gradient(90deg, #d4af6a 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      <div className="absolute inset-0 bg-gradient-radial from-transparent to-[#0a0a0a]" style={{ background: 'radial-gradient(circle at 50% 50%, transparent 20%, #0a0a0a 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-20 grid md:grid-cols-2 gap-12 md:gap-16 items-center w-full">
        <div>
          <motion.div {...fade(0)} className="flex items-center gap-3 mb-8">
            <div className="w-8 h-px bg-[#d4af6a]" />
            <span className="text-[#d4af6a] text-xs uppercase tracking-[0.25em] font-inter">Mocksville · North Carolina</span>
          </motion.div>
          <motion.h1 {...fade(0.15)} className="font-cinzel text-[#f5f1e8] text-4xl md:text-5xl lg:text-6xl leading-[1.15] mb-6">
            Arrive in{' '}<span className="font-cormorant italic text-[#d4af6a]">Elegance.</span><br />
            Travel in Comfort.
          </motion.h1>
          <motion.p {...fade(0.3)} className="text-[#c8c8c8] font-inter text-base md:text-lg leading-relaxed mb-8 max-w-lg">
            Luxury SUV limousine service for those who demand more than a ride. From black-tie affairs to airport transfers, Coy's Elite Coach delivers safety, comfort, and refined hospitality — every mile.
          </motion.p>
          <motion.div {...fade(0.45)} className="flex flex-wrap gap-4">
            <a href="tel:3369097894" aria-label="Call to book at (336) 909-7894" className="inline-flex items-center gap-2 bg-[#d4af6a] text-[#0a0a0a] px-7 py-3.5 rounded-full font-inter font-semibold text-sm uppercase tracking-wider hover:bg-[#e8c989] transition-all shadow-[0_4px_20px_rgba(212,175,106,0.25)] hover:shadow-[0_6px_30px_rgba(212,175,106,0.4)] focus:outline-none focus:ring-2 focus:ring-[#d4af6a] focus:ring-offset-2 focus:ring-offset-[#1e1a14]">
              Call to Book · (336) 909-7894
            </a>
            <a href="#services" className="inline-flex items-center gap-2 border border-[#d4af6a]/40 text-[#d4af6a] px-7 py-3.5 rounded-full font-inter font-medium text-sm uppercase tracking-wider hover:border-[#d4af6a] hover:bg-[#d4af6a]/5 transition-all">
              View Services
            </a>
          </motion.div>
        </div>
        <motion.div {...fade(0.5)} className="relative">
          <div className="border border-[#d4af6a]/30 rounded-lg overflow-hidden bg-[#1c1c1c]">
            <img src="https://media.base44.com/images/public/6a125735136531f7d1829c8c/b1f1e1089_ChatGPTImageMay23202610_36_28PM.png" alt="Chevrolet Tahoe SUV Limousine" className="w-full h-auto aspect-[4/3] object-contain" />
          </div>
          <div className="absolute bottom-4 left-4 bg-[#0a0a0a]/90 backdrop-blur border border-[#d4af6a]/20 rounded-lg px-4 py-3 flex items-center gap-3">
            <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-[#d4af6a] text-[#d4af6a]" />)}</div>
            <span className="text-[#f5f1e8] text-xs font-inter">5-Star Service · Fully Licensed &amp; Insured</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}