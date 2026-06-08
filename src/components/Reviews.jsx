import { Star } from 'lucide-react';

const reviews = [
  { name: 'Phillip', role: 'Wedding Client', initial: 'P', text: "Coy's Elite Coach took care of me and my bride on our big night, including a photo session of our Sparkling Send Off. I am recommending Coy's Coach to everyone I know." },
  { name: 'Steven', role: 'Prom Night', initial: 'S', text: "Coy's Elite Coach took care of my daughter's prom this year and did an excellent job. Mike was very professional." },
  { name: 'Andria', role: 'Airport Transfer', initial: 'A', text: 'Mike picked me up from the airport in Charlotte and brought me home to Bermuda Run. It was a very enjoyable ride. Mike was very friendly.' },
];

export default function Reviews() {
  return (
    <section id="reviews" className="bg-[#1e1a14] py-24 relative overflow-hidden">
      {/* Decorative quote */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 font-cormorant italic text-[#d4af6a]/[0.07] text-[300px] leading-none select-none pointer-events-none" aria-hidden="true">"</div>
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#d4af6a]" />
            <span className="text-[#d4af6a] text-xs uppercase tracking-[0.25em] font-inter">Client Reviews</span>
            <div className="w-8 h-px bg-[#d4af6a]" />
          </div>
          <h2 className="font-cinzel text-[#f5f1e8] text-3xl md:text-4xl">What Our Riders Are Saying.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-[#2a2318] border border-[#d4af6a]/10 rounded-lg p-8 hover:border-[#d4af6a]/30 hover:-translate-y-1 transition-all duration-300">
              <div className="flex gap-0.5 mb-5">{[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-[#d4af6a] text-[#d4af6a]" />)}</div>
              <p className="font-cormorant italic text-[#f5f1e8] text-lg leading-relaxed mb-6">"{r.text}"</p>
              <div className="h-px bg-[#d4af6a]/15 mb-5" />
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#d4af6a]/10 border border-[#d4af6a]/30 flex items-center justify-center">
                  <span className="font-cinzel text-[#d4af6a] text-sm">{r.initial}</span>
                </div>
                <div>
                  <div className="font-cinzel text-[#f5f1e8] text-sm">{r.name}</div>
                  <div className="text-[#d4af6a] text-[10px] uppercase tracking-[0.2em] font-inter">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}