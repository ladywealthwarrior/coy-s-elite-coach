import { Phone, Mail, MapPin, Calendar } from 'lucide-react';
import { MapContainer, TileLayer, Circle, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix default marker icon for Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const items = [
  { icon: Phone, label: 'Call or Text', value: '(336) 909-7894', href: 'tel:3369097894' },
  { icon: Mail, label: 'Email', value: 'Coyselitecoach@gmail.com', href: 'mailto:Coyselitecoach@gmail.com' },
  { icon: MapPin, label: 'Service Area', value: 'Mocksville, NC & Surrounding Areas' },
  { icon: Calendar, label: 'Availability', value: '7 Days a Week / By Appointment' },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#2a2318] py-24">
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
        <div className="relative border border-[#d4af6a]/20 rounded-lg overflow-hidden" style={{ height: '420px' }} role="img" aria-label="Map showing service area around Mocksville, NC and Winston-Salem, NC">
          <MapContainer center={[36.0999, -80.2442]} zoom={10} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            <Circle
              center={[36.0999, -80.2442]}
              radius={80000}
              pathOptions={{ color: '#d4af6a', fillColor: '#d4af6a', fillOpacity: 0.08, weight: 1.5 }}
            />
            <Marker position={[35.8876, -80.6534]}>
              <Popup>Mocksville, NC — Home Base</Popup>
            </Marker>
            <Marker position={[36.0999, -80.2442]}>
              <Popup>Winston-Salem, NC</Popup>
            </Marker>
          </MapContainer>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-[1000] bg-[#0a0a0a]/80 backdrop-blur border border-[#d4af6a]/30 rounded-full px-4 py-1.5">
            <span className="text-[#d4af6a] text-xs font-inter uppercase tracking-widest">Serving Winston-Salem, NC &amp; Surrounding Areas</span>
          </div>
        </div>
      </div>
    </section>
  );
}