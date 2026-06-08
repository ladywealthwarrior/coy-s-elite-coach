import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#1e1a14]/95 backdrop-blur-md border-b border-[#d4af6a]/20" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 h-20">
        <a href="#home" className="flex flex-col items-center">
          <img src="https://media.base44.com/images/public/6a125735136531f7d1829c8c/fbd631614_CoysEliteCoachv31.png" alt="Coy's Elite Coach" className="h-16 w-auto" />
          <span className="font-cinzel text-[#d4af6a] text-[10px] font-semibold tracking-wider">COY'S ELITE COACH</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className="relative text-[13px] uppercase tracking-[0.15em] text-[#c8c8c8] font-inter hover:text-[#d4af6a] transition-colors group">
              {l.label}
              <span className="absolute left-0 -bottom-1 h-px w-0 bg-[#d4af6a] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden text-[#d4af6a] focus:outline-none focus:ring-2 focus:ring-[#d4af6a] rounded" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu">
          {open ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
        </button>
      </div>
      {open && (
        <div id="mobile-menu" className="md:hidden bg-[#1e1a14] border-t border-[#d4af6a]/10 px-4 pb-4" role="navigation" aria-label="Mobile navigation">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="block py-3 text-[13px] uppercase tracking-[0.15em] text-[#c8c8c8] font-inter hover:text-[#d4af6a] border-b border-[#1c1c1c]">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}