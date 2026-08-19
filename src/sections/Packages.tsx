import { motion } from 'framer-motion';
import { Star, Clock, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface TourPackage {
  id: number;
  title: string;
  location: string;
  duration: string;
  rating: number;
  image: string;
  tag: string;
  highlights: string[];
}

const packages: TourPackage[] = [
  {
    id: 1,
    title: 'Dubai Luxury Escape',
    location: 'Dubai, UAE',
    duration: '5 Nights / 6 Days',
    rating: 5.0,
    image: '/pics/dubai.jpeg',
    tag: 'Best Seller',
    highlights: [
      'Burj Khalifa Observation Deck',
      'Desert Safari with BBQ Dinner',
      'Marina Dhow Cruise & Buffet',
      'Dubai Frame & Miracle Garden',
    ],
  },
  {
    id: 2,
    title: 'Malaysia & Singapore Explorer',
    location: 'Kuala Lumpur & Singapore',
    duration: '9 Nights / 10 Days',
    rating: 4.9,
    image: '/pics/malasia and singapore.jpeg',
    tag: 'Twin Country',
    highlights: [
      'Petronas Twin Towers Visit',
      'Genting Highlands Cable Car',
      'Universal Studios Singapore',
      'Gardens by the Bay Night Show',
    ],
  },
  {
    id: 3,
    title: 'Umrah Premium Package',
    location: 'Makkah & Madinah, KSA',
    duration: '9 Nights / 10 Days',
    rating: 5.0,
    image: '/pics/makkah.jpeg',
    tag: '5-Star Hotels',
    highlights: [
      'Guided Umrah Rituals with Scholar',
      '5-Star Hotels Near Haram',
      'Haramain High-Speed Train',
      'Ziyarah Tours in Both Cities',
    ],
  },
];

interface PackagesProps {
  onBookClick: (packageName?: string) => void;
}

export default function Packages({ onBookClick }: PackagesProps) {
  return (
    <section id="packages" className="py-24 bg-white border-b border-[#ECECEC]/60">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="font-heading text-[10px] tracking-[0.25em] text-[#C8A45C] uppercase font-semibold">
            Signature Journeys
          </span>
          <h2 className="text-3xl md:text-5xl font-light font-serif tracking-tight text-[#111111] leading-tight">
            Premium Tour Packages
          </h2>
          <div className="w-12 h-[1px] bg-[#C8A45C] mx-auto" />
          <p className="text-xs md:text-sm text-[#666666] leading-relaxed font-sans font-light">
            Carefully designed itineraries combining premium transfers, elite hospitality, and bespoke excursions.
          </p>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-[#FAFAFA] border border-[#ECECEC] rounded-[28px] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:shadow-luxury hover:border-[#C8A45C]/30"
            >

              {/* Image & Tag */}
              <div className="relative h-60 overflow-hidden bg-zinc-200">
                <motion.div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url('${pkg.image}')` }}
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                {/* Floating Tag */}
                <div className="absolute top-5 left-5 z-10">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#C8A45C] backdrop-blur-md text-[8px] tracking-widest uppercase font-semibold text-white">
                    {pkg.tag}
                  </span>
                </div>
                {/* Rating */}
                <div className="absolute top-5 right-5 z-10 flex items-center space-x-1 bg-white/90 backdrop-blur-md rounded-full px-2.5 py-1">
                  <Star className="w-3 h-3 fill-[#C8A45C] text-[#C8A45C]" />
                  <span className="font-sans text-[10px] text-[#111111] font-semibold">{pkg.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Package Details */}
              <div className="p-7 flex-grow flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <span className="font-heading text-[10px] tracking-widest uppercase text-[#C8A45C] font-semibold">
                    {pkg.location}
                  </span>

                  <h3 className="text-xl font-serif text-[#111111] group-hover:text-[#C8A45C] transition-colors duration-300">
                    {pkg.title}
                  </h3>

                  <div className="flex items-center space-x-4 text-xs text-[#666666] font-light">
                    <div className="flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#999999]" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#999999]" />
                      <span>Daily Departures</span>
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <div className="space-y-2 pt-1">
                  {pkg.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A45C] flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-[#555555] font-sans">{h}</span>
                    </div>
                  ))}
                </div>

                {/* CTA — no pricing */}
                <div className="pt-5 border-t border-[#ECECEC]/60">
                  <Button
                    variant="outline"
                    className="w-full py-2.5 px-5 text-[10px] tracking-widest font-semibold flex items-center justify-center space-x-2 border-[#111111]/30 hover:border-[#111111]"
                    onClick={() => onBookClick(pkg.title)}
                  >
                    <span>Enquire & Book</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
