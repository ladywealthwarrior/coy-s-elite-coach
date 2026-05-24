import { Phone, Mail, MapPin, Calendar } from 'lucide-react';

const items = [
  { icon: Phone, label: 'Call or Text', value: '(336) 909-7894', href: 'tel:3369097894' },
  { icon: Mail, label: 'Email', value: 'Coyselitecoach@gmail.com', href: 'mailto:Coyselitecoach@gmail.com' },
  { icon: MapPin, label: 'Service Area', value: 'Mocksville, NC & Surrounding Areas' },
  { icon: Calendar, label: 'Availability', value: '7 Days a Week / By Appointment' },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#141414] py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 md:gap-16">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#d4af6a]" />
            <span className="text-[#d4af6a] text-xs uppercase tracking-[0.25em] font-inter">Get In Touch</span>
          </div>
          <h2 className="font-cinzel text-[#f5f1e8] text-3xl md:text-4xl mb-10">Reach Out Anytime.</h2>
          <div className="space-y-6">
            {items.map((item, i) => {
              const content = (
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#d4af6a]/10 border border-[#d4af6a]/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-[#d4af6a]" />
                  </div>
                  <div>
                    <div className="text-[#c8c8c8] text-xs uppercase tracking-wider font-inter mb-0.5">{item.label}</div>
                    <div className="text-[#f5f1e8] font-inter text-sm">{item.value}</div>
                  </div>
                </div>
              );
              return item.href ? (
                <a key={i} href={item.href} className="block hover:opacity-80 transition-opacity">{content}</a>
              ) : (
                <div key={i}>{content}</div>
              );
            })}
          </div>
        </div>
        <div className="relative bg-gradient-to-br from-[#1c1c1c] to-[#0a0a0a] border border-[#d4af6a]/10 rounded-lg aspect-square flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(#d4af6a 1px, transparent 1px), linear-gradient(90deg, #d4af6a 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          <div className="relative">
            <div className="w-20 h-20 mx-auto rounded-full bg-[#d4af6a]/10 border border-[#d4af6a]/30 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(212,175,106,0.15)]">
              <MapPin className="w-8 h-8 text-[#d4af6a]" />
            </div>
            <div className="text-center">
              <h3 className="font-cinzel text-[#f5f1e8] text-lg tracking-wider mb-2">WE COME TO YOU</h3>
              <p className="text-[#c8c8c8] font-inter text-sm">Mocksville, NC &amp; Surrounding Areas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}