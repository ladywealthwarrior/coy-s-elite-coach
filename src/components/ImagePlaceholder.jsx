import { Camera } from 'lucide-react';

export default function ImagePlaceholder({ label = "Photo Here", className = "", aspectClass = "aspect-square" }) {
  return (
    <div className={`relative ${aspectClass} bg-[#141414] border border-[#d4af6a]/20 rounded-lg flex flex-col items-center justify-center overflow-hidden ${className}`}>
      <Camera className="w-10 h-10 text-[#d4af6a]/30 mb-2" />
      <span className="text-[#d4af6a]/40 text-xs font-inter uppercase tracking-widest">{label}</span>
    </div>
  );
}