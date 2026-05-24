export default function CTABand() {
  return (
    <section className="relative py-24 bg-[#0a0a0a] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#141414] to-[#0a0a0a]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#d4af6a]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="relative text-center max-w-3xl mx-auto px-4">
        <h2 className="font-cinzel text-[#f5f1e8] text-3xl md:text-5xl mb-6">Ready to Ride in Style?</h2>
        <p className="text-[#c8c8c8] font-inter text-lg mb-10 max-w-xl mx-auto">
          Experience the difference with Coy's Elite Coach. Call or text us today and let us take you where you need to go.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="tel:3369097894" className="bg-[#d4af6a] text-[#0a0a0a] px-8 py-4 rounded-full font-inter font-semibold text-sm uppercase tracking-wider hover:bg-[#e8c989] transition-all shadow-[0_4px_20px_rgba(212,175,106,0.25)] hover:shadow-[0_6px_30px_rgba(212,175,106,0.4)]">
            Call (336) 909-7894
          </a>
          <a href="sms:3369097894" className="border border-[#d4af6a]/40 text-[#d4af6a] px-8 py-4 rounded-full font-inter font-medium text-sm uppercase tracking-wider hover:border-[#d4af6a] hover:bg-[#d4af6a]/5 transition-all">
            Text Us
          </a>
        </div>
      </div>
    </section>
  );
}