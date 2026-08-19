import { motion } from 'framer-motion';
import { Shield, Sparkles, UserCheck, Building } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface PilgrimageHighlight {
  icon: React.ComponentType<any>;
  title: string;
  desc: string;
}

const highlights: PilgrimageHighlight[] = [
  {
    icon: Building,
    title: '5-Star Haram Front Stays',
    desc: 'Accommodations in premium hotels such as Fairmont Clock Royal Tower (Makkah) and The Oberoi (Madinah) just steps from the holy sites.',
  },
  {
    icon: Sparkles,
    title: 'VIP Private Transfers',
    desc: 'Hassle-free transfers in luxury SUVs and Haramain High-Speed Train VIP Class tickets for absolute transit comfort.',
  },
  {
    icon: UserCheck,
    title: 'Dedicated Guides & Scholars',
    desc: 'Qualified scholars provide spiritual guidance throughout your journey, leading rituals with correct historical context.',
  },
  {
    icon: Shield,
    title: 'Bespoke Private Groups',
    desc: 'Fully customized, independent itineraries tailored for families, ensuring private schedules and personalized catering.',
  },
];

interface HajjUmrahProps {
  onBookClick: (packageName?: string) => void;
}

export default function HajjUmrah({ onBookClick }: HajjUmrahProps) {
  return (
    <section className="py-24 bg-white border-b border-[#ECECEC]/60">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Full Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Interactive Image Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative h-[480px] rounded-[28px] overflow-hidden bg-[#ECECEC] shadow-luxury"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 60%), url('/pics/makkah.jpeg')`,
              }}
            />
            
            {/* Inner Floating Badge */}
            <div className="absolute bottom-8 left-8 right-8 p-6 rounded-2xl glass-panel border-white/20 text-black max-w-sm space-y-2">
              <span className="font-heading text-[8px] tracking-widest uppercase text-[#C8A45C] font-semibold">
                Spiritual Luxury
              </span>
              <h4 className="font-serif text-lg font-bold text-[#111111]">
                Umrah Premium Custom Packages
              </h4>
              <p className="font-sans text-[10px] text-[#666666] leading-relaxed">
                Experience the ultimate pilgrimage. Tailored stays, private transit, and scholarly assistance to make your rituals serene.
              </p>
            </div>
          </motion.div>

          {/* Right: Content Column */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="font-heading text-[10px] tracking-[0.25em] text-[#C8A45C] uppercase font-semibold">
                Sacred Journeys
              </span>
              <h2 className="text-3xl md:text-5xl font-light font-serif tracking-tight text-[#111111] leading-tight">
                Premium Hajj & Umrah Services
              </h2>
              <p className="text-xs md:text-sm text-[#666666] leading-relaxed font-sans font-light">
                Musaada delivers pilgrimage services characterized by grace, dignity, and superior comfort. We handle every details of your spiritual journey, allowing you to focus completely on your devotion.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((hl, idx) => {
                const Icon = hl.icon;
                return (
                  <div key={idx} className="space-y-3">
                    <div className="flex items-center space-x-2.5 text-[#111111]">
                      <div className="w-7 h-7 rounded-lg bg-[#FAFAFA] border border-[#ECECEC] flex items-center justify-center text-[#C8A45C]">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <h4 className="font-serif text-sm font-semibold">{hl.title}</h4>
                    </div>
                    <p className="text-[11px] text-[#666666] leading-relaxed font-light">{hl.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="pt-4 border-t border-[#ECECEC]">
              <Button variant="gold" className="px-8" onClick={() => onBookClick('Umrah & Hajj Luxury Packages')}>
                Inquire For Package Details
              </Button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
