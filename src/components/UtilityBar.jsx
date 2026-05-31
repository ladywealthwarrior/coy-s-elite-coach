import { MapPin, Phone } from 'lucide-react';

export default function UtilityBar() {
  return (
    <div className="w-full bg-[#2a2318] border-b border-[#d4af6a]/10 py-2 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-inter tracking-wide">
        <div className="flex items-center gap-2 text-[#c8c8c8]">
          <MapPin className="w-3.5 h-3.5 text-[#d4af6a]" />
          <span>Serving Winston-Salem, NC &amp; Surrounding Areas</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="tel:3369097894" className="hidden sm:flex items-center gap-2 text-[#c8c8c8] hover:text-[#d4af6a] transition-colors">
            <Phone className="w-3.5 h-3.5 text-[#d4af6a]" />
            Call / Text: (336) 909-7894
          </a>
          <a href="tel:3369097894" className="bg-[#d4af6a] text-[#0a0a0a] px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#e8c989] transition-colors">
            Book Now
          </a>
        </div>
      </div>
    </div>
  );
}