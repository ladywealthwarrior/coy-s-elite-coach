import { CheckCircle } from 'lucide-react';
import ImagePlaceholder from './ImagePlaceholder';

const features = ['Fully Licensed & Insured', 'Professional Chauffeurs', 'Strict Safety Protocols', 'Always On Time'];

export default function About() {
  return (
    <section id="about" className="bg-[#0a0a0a] py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-start">
        <div className="relative">
          <img src="https://media.base44.com/images/public/6a125735136531f7d1829c8c/57d5f0e77_ChatGPTImageMay23202610_46_29PM.png" alt="Chauffeur Photo" className="w-full h-auto aspect-[4/5] object-cover rounded-lg" />
          {/* Gold corner accents */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-[#d4af6a]/40 rounded-tl-lg pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-[#d4af6a]/40 rounded-br-lg pointer-events-none" />
        </div>
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#d4af6a]" />
            <span className="text-[#d4af6a] text-xs uppercase tracking-[0.25em] font-inter">About Us</span>
          </div>
          <h2 className="font-cinzel text-[#f5f1e8] text-3xl md:text-4xl leading-tight mb-6">
            Your reliable transportation partner in{' '}<span className="font-cormorant italic text-[#d4af6a]">North Carolina.</span>
          </h2>
          <div className="space-y-4 text-[#c8c8c8] font-inter leading-relaxed mb-8">
            <p>At Coy's Elite Coach, we are dedicated to providing safe, comfortable, and convenient transportation solutions for our customers across the state. Whether you need a ride to the airport, a special event, or just around town, we are here to ensure you arrive at your destination on time and in style.</p>
            <p>With new SUV Limos and a commitment to exceptional customer service, we strive to exceed your expectations with every ride. We are experienced, courteous, and knowledgeable about the local area, ensuring a pleasant and stress-free journey for you.</p>
          </div>
          <blockquote className="border-l-2 border-[#d4af6a] pl-6 mb-10">
            <p className="font-cormorant italic text-[#e8c989] text-lg md:text-xl leading-relaxed">
              "A black-tie, professionally attired chauffeur will arrive 15 minutes early to serve you — unless otherwise requested."
            </p>
          </blockquote>
          <div className="grid grid-cols-2 gap-4">
            {features.map(f => (
              <div key={f} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#d4af6a] flex-shrink-0" />
                <span className="text-[#f5f1e8] text-sm font-inter">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}