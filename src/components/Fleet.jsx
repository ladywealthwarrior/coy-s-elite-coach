import ImagePlaceholder from './ImagePlaceholder';

const specs = [
  { label: 'Vehicle', value: 'Chevrolet Tahoe' },
  { label: 'Capacity', value: '8 Passengers' },
  { label: 'Audio / Video', value: 'State of the Art' },
  { label: 'Amenities', value: 'Water · Movies' },
  { label: 'Style', value: 'Premium Black' },
];

export default function Fleet() {
  return (
    <section id="fleet" className="bg-[#0a0a0a] py-24 relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[#d4af6a]/3 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-[#d4af6a]/3 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#d4af6a]" />
            <span className="text-[#d4af6a] text-xs uppercase tracking-[0.25em] font-inter">Our Fleet</span>
          </div>
          <h2 className="font-cinzel text-[#f5f1e8] text-3xl md:text-4xl leading-tight mb-6">
            The{' '}<span className="font-cormorant italic text-[#d4af6a]">Chevrolet Tahoe</span>{' '}SUV Limousine.
          </h2>
          <p className="text-[#c8c8c8] font-inter leading-relaxed mb-8">
            An SUV limousine that seats 8, with state-of-the-art audio and video systems, complimentary water, and movies available on request. Whether it's a high-end black-tie affair, business transportation, or a quick rideshare pickup — you'll experience the safest, most comfortable, and friendly ride at the very best rates.
          </p>
          <div className="space-y-0 mb-8">
            {specs.map((s, i) => (
              <div key={i} className={`flex items-center justify-between py-3 ${i < specs.length - 1 ? 'border-b border-[#d4af6a]/10' : ''}`}>
                <span className="text-[#c8c8c8] text-sm font-inter uppercase tracking-wider">{s.label}</span>
                <span className="text-[#f5f1e8] text-sm font-inter font-medium">{s.value}</span>
              </div>
            ))}
          </div>
          <a href="tel:3369097894" className="inline-flex items-center gap-2 bg-[#d4af6a] text-[#0a0a0a] px-7 py-3.5 rounded-full font-inter font-semibold text-sm uppercase tracking-wider hover:bg-[#e8c989] transition-all shadow-[0_4px_20px_rgba(212,175,106,0.25)] hover:shadow-[0_6px_30px_rgba(212,175,106,0.4)]">
            Call to Reserve · (336) 909-7894
          </a>
        </div>
        <div className="relative">
          <img src="https://media.base44.com/images/public/6a125735136531f7d1829c8c/6036e9ba0_ChatGPTImageMay23202610_32_26PM.png" alt="Tahoe Hero Shot" className="w-full h-auto aspect-[4/3] object-cover rounded-lg" />
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#d4af6a]/30 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#d4af6a]/30 pointer-events-none" />
        </div>
      </div>
    </section>
  );
}