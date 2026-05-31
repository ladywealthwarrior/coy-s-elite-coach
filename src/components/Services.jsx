import { ArrowRight } from 'lucide-react';
import ImagePlaceholder from './ImagePlaceholder';

const BLACK_TIE_IMAGE = 'https://media.base44.com/images/public/6a125735136531f7d1829c8c/b551e600f_ChatGPTImageMay23202610_24_00PM.png';
const AIRPORT_IMAGE = 'https://media.base44.com/images/public/6a125735136531f7d1829c8c/64b8586b8_ChatGPTImageMay23202610_25_19PM.png';
const WEDDING_IMAGE = 'https://media.base44.com/images/public/6a125735136531f7d1829c8c/abffb6739_ChatGPTImageMay31202603_14_51PM.png';
const RIDE_SHARE_IMAGE = 'https://media.base44.com/images/public/6a125735136531f7d1829c8c/691b5eded_ChatGPTImageMay23202610_28_39PM.png';
const ALL_OCCASIONS_IMAGE = 'https://media.base44.com/images/public/6a125735136531f7d1829c8c/5414835ad_ChatGPTImageMay23202610_09_53PM.png';

const services = [
  { num: '01', tag: 'Premium', title: 'Black Tie Service', desc: 'Where luxury meets convenience. Our white-glove service ensures a seamless, elegant travel experience with a personalized journey for every passenger.' },
  { num: '02', tag: 'Everyday', title: 'Ride Share Service', desc: 'Your convenient and affordable transportation solution. Book a ride through our user-friendly service and say goodbye to parking hassles and traffic stress.' },
  { num: '03', tag: 'Travel', title: 'Airport Service', desc: 'Reliable, stress-free airport transportation. Our professional drivers and spacious SUV ensure a comfortable journey to or from any nearby airport.' },
  { num: '04', tag: 'Celebration', title: 'Wedding Service', desc: "Whether it's a seaside beach wedding or a formal affair, Coy's Elite Coach will take detailed care of all your transport needs on your big day." },
  { num: '05', tag: 'All Occasions', title: 'Transportation For All Occasions', desc: "Let Coy's Elite Coach make sure you and your loved ones get wherever you need to be — for the safest, most comfortable ride at the best rates. Birthdays, proms, anniversaries, corporate outings, concerts, sporting events, nights out on the town, or anything in between… Let us do the driving so you can focus on the moment.", full: true },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#141414] py-24 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af6a]/40 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#d4af6a]" />
            <span className="text-[#d4af6a] text-xs uppercase tracking-[0.25em] font-inter">What We Offer</span>
            <div className="w-8 h-px bg-[#d4af6a]" />
          </div>
          <h2 className="font-cinzel text-[#f5f1e8] text-3xl md:text-4xl mb-4">Premium Service for Every Occasion.</h2>
          <p className="text-[#c8c8c8] font-inter max-w-2xl mx-auto">From the airport to the altar, every ride is delivered with the same uncompromising standard of care.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <div key={i} className={`group bg-[#1c1c1c] border border-[#d4af6a]/10 rounded-lg overflow-hidden hover:border-[#d4af6a]/40 hover:-translate-y-1 transition-all duration-300 ${s.full ? 'md:col-span-2' : ''}`}>
              <div className={`grid ${s.full ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-0`}>
                <div className={`overflow-hidden ${s.full ? '' : ''}`}>
                  {i === 0 ? (
                    <img src={BLACK_TIE_IMAGE} alt={s.title} className="w-full aspect-[4/3] md:aspect-auto md:h-full object-cover object-top rounded-none group-hover:scale-105 transition-transform duration-500" />
                  ) : i === 1 ? (
                    <img src={RIDE_SHARE_IMAGE} alt={s.title} className="w-full aspect-[4/3] md:aspect-auto md:h-full object-cover object-top rounded-none group-hover:scale-105 transition-transform duration-500" />
                  ) : i === 2 ? (
                    <img src={AIRPORT_IMAGE} alt={s.title} className="w-full aspect-[4/3] md:aspect-auto md:h-full object-cover object-top rounded-none group-hover:scale-105 transition-transform duration-500" />
                  ) : i === 3 ? (
                    <img src={WEDDING_IMAGE} alt={s.title} className="w-full aspect-[4/3] md:aspect-auto md:h-full object-cover object-top rounded-none group-hover:scale-105 transition-transform duration-500" />
                  ) : i === 4 ? (
                    <img src={ALL_OCCASIONS_IMAGE} alt={s.title} className="w-full aspect-[4/3] object-contain bg-[#1c1c1c] rounded-none group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <ImagePlaceholder label={s.title} aspectClass={s.full ? 'aspect-[3/1] md:aspect-[4/3]' : 'aspect-[4/3]'} className="rounded-none group-hover:scale-105 transition-transform duration-500" />
                  )}
                </div>
                <div className={`p-6 md:p-8 flex flex-col justify-center bg-[#2a2620] ${s.full ? 'md:col-span-2' : ''}`}>
                  <div className="text-[#d4af6a]/60 text-xs font-inter uppercase tracking-widest mb-3">{s.num} / {s.tag}</div>
                  <h3 className="font-cinzel text-[#f5f1e8] text-xl md:text-2xl mb-3">{s.title}</h3>
                  <p className="text-[#c8c8c8] font-inter text-sm leading-relaxed mb-5">{s.desc}</p>
                  <a href="tel:3369097894" className="inline-flex items-center gap-2 text-[#d4af6a] text-sm font-inter font-medium hover:gap-3 transition-all">
                    Call to Book <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}