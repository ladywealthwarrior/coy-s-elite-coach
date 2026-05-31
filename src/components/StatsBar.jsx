const stats = [
  { num: '8', label: 'Passenger Capacity' },
  { num: '15', label: 'Min. Early Arrival' },
  { num: '24/7', label: 'Available Service' },
  { num: '5★', label: 'Client Rated' },
];

export default function StatsBar() {
  return (
    <section className="bg-[#2a2318] py-10 border-y border-[#d4af6a]/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={i} className={`text-center py-4 ${i > 0 ? 'md:border-l border-[#d4af6a]/15' : ''} ${i === 2 || i === 3 ? 'border-t md:border-t-0 border-[#d4af6a]/15' : ''}`}>
            <div className="font-cinzel text-[#d4af6a] text-3xl md:text-4xl mb-1">{s.num}</div>
            <div className="text-[#c8c8c8] text-[11px] uppercase tracking-[0.2em] font-inter">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}