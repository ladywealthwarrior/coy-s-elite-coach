const navLinks = ['Home', 'About', 'Services', 'Fleet', 'Reviews'];
const serviceLinks = ['Black Tie', 'Airport', 'Weddings', 'Ride Share', 'All Occasions'];

export default function SiteFooter() {
  return (
    <footer className="bg-[#2a2318] border-t border-[#d4af6a]/15">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <img src="https://media.base44.com/images/public/6a125735136531f7d1829c8c/fbd631614_CoysEliteCoachv31.png" alt="Coy's Elite Coach" className="h-20 w-auto mb-4" />
            <p className="text-[#c8c8c8] font-inter text-sm leading-relaxed mb-6">Luxury SUV limousine service. The best service at the best rates — across North Carolina.</p>
            <div className="flex gap-3">
              {['Facebook', 'Instagram'].map(s => (
                <div key={s} className="w-9 h-9 rounded-full border border-[#d4af6a]/30 flex items-center justify-center text-[#d4af6a] hover:bg-[#d4af6a] hover:text-[#0a0a0a] transition-all cursor-pointer">
                  <span className="text-xs font-inter font-semibold">{s[0]}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-cinzel text-[#f5f1e8] text-sm mb-4 tracking-wider">NAVIGATION</h4>
            {navLinks.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="block text-[#c8c8c8] font-inter text-sm mb-2 hover:text-[#d4af6a] transition-colors">{l}</a>
            ))}
          </div>
          <div>
            <h4 className="font-cinzel text-[#f5f1e8] text-sm mb-4 tracking-wider">SERVICES</h4>
            {serviceLinks.map(l => (
              <a key={l} href="#services" className="block text-[#c8c8c8] font-inter text-sm mb-2 hover:text-[#d4af6a] transition-colors">{l}</a>
            ))}
          </div>
          <div>
            <h4 className="font-cinzel text-[#f5f1e8] text-sm mb-4 tracking-wider">CONTACT</h4>
            <a href="tel:3369097894" className="block text-[#c8c8c8] font-inter text-sm mb-2 hover:text-[#d4af6a] transition-colors">Call: (336) 909-7894</a>
            <a href="sms:3369097894" className="block text-[#c8c8c8] font-inter text-sm mb-2 hover:text-[#d4af6a] transition-colors">Text: (336) 909-7894</a>
            <a href="mailto:Coyselitecoach@gmail.com" className="block text-[#c8c8c8] font-inter text-sm mb-2 hover:text-[#d4af6a] transition-colors">Email Us</a>
            <span className="block text-[#c8c8c8] font-inter text-sm">Mocksville, NC</span>
          </div>
        </div>
      </div>
      <div className="border-t border-[#d4af6a]/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-2">
          <span className="text-[#666] text-[10px] uppercase tracking-[0.2em] font-inter">© 2026 COY'S ELITE COACH · ALL RIGHTS RESERVED</span>
          <span className="text-[#666] text-[10px] uppercase tracking-[0.2em] font-inter">LICENSED &amp; INSURED · MOBILE SERVICE</span>
        </div>
      </div>
    </footer>
  );
}