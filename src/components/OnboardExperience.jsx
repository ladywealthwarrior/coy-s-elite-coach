import { Music, Droplets, Shield, Clock } from 'lucide-react';

const items = [
  { icon: Music, title: 'Premium Audio / Video', desc: 'State-of-the-art entertainment systems with movie selection on request.' },
  { icon: Droplets, title: 'Complimentary Water', desc: 'Cold beverages always on hand for your comfort and refreshment.' },
  { icon: Shield, title: 'Fully Insured', desc: 'Licensed, insured, and bound by strict safety protocols on every trip.' },
  { icon: Clock, title: '15 Min. Early', desc: 'We arrive ahead of schedule — every ride, every time, without fail.' },
];

export default function OnboardExperience() {
  return (
    <section className="bg-[#141414] py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#d4af6a]" />
            <span className="text-[#d4af6a] text-xs uppercase tracking-[0.25em] font-inter">Every Detail, Considered</span>
            <div className="w-8 h-px bg-[#d4af6a]" />
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 mx-auto mb-5 rounded-full border border-[#d4af6a]/30 flex items-center justify-center">
                <item.icon className="w-7 h-7 text-[#d4af6a]" />
              </div>
              <h3 className="font-cinzel text-[#f5f1e8] text-sm md:text-base mb-2">{item.title}</h3>
              <p className="text-[#c8c8c8] font-inter text-xs md:text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}