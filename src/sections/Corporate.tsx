import { motion } from 'framer-motion';
import { Briefcase, Landmark, Handshake, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface CorporateService {
  icon: React.ComponentType<any>;
  title: string;
  desc: string;
}

const services: CorporateService[] = [
  {
    icon: Briefcase,
    title: 'Executive Business Travel',
    desc: 'Business and First-class ticketing, executive hotel bookings, airport lounge access, and premium airport fast-track services.',
  },
  {
    icon: Landmark,
    title: 'MICE Services',
    desc: 'End-to-end event planning for Meetings, Incentives, Conferences, and Exhibitions at world-class convention hotels globally.',
  },
  {
    icon: Handshake,
    title: 'Incentive Travel Programs',
    desc: 'Aesthetic reward itineraries for your top executives, employees, or high-value partners to motivate and celebrate excellence.',
  },
  {
    icon: ShieldCheck,
    title: '24/7 Corporate Desk',
    desc: 'Dedicated corporate account managers handling real-time flight changes, cancellations, group visas, and priority assistance.',
  },
];

interface CorporateProps {
  onBookClick: (packageName?: string) => void;
}

export default function Corporate({ onBookClick }: CorporateProps) {
  return (
    <section className="py-24 bg-[#FAFAFA] border-b border-[#ECECEC]/60">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Title & Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6 space-y-4">
            <span className="font-heading text-[10px] tracking-[0.25em] text-[#C8A45C] uppercase font-semibold">
              Corporate Desk & MICE
            </span>
            <h2 className="text-3xl md:text-5xl font-light font-serif tracking-tight text-[#111111] leading-tight">
              Premium Corporate Travel Management
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs md:text-sm text-[#666666] leading-relaxed font-sans font-light">
              Musaada elevates corporate travel from standard logistics to curated executive experiences. We streamline corporate booking, optimize transit budgets, and design grand incentive trips that reflect your company’s brand values.
            </p>
          </div>
        </div>

        {/* Layout: Grid and Cover Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Executive Services Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {services.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="p-8 rounded-3xl bg-white border border-[#ECECEC] hover:border-[#0F52BA]/30 hover-glow transition-all duration-500 group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-[#F5F7FA] border border-[#ECECEC] flex items-center justify-center text-[#111111] group-hover:text-[#0F52BA] group-hover:bg-[#0F52BA]/5 transition-colors duration-500">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-serif text-[#111111] font-semibold">{svc.title}</h3>
                    <p className="text-[11px] text-[#666666] leading-relaxed font-light">{svc.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Luxury Executive Cover Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative rounded-3xl overflow-hidden shadow-luxury bg-[#ECECEC] min-h-[300px]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(17,17,17,0.3) 0%, rgba(17,17,17,0.85) 100%), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200')`,
              }}
            />
            <div className="absolute inset-0 flex flex-col justify-end p-8 text-white space-y-4">
              <h4 className="font-serif text-2xl font-light leading-snug">
                Optimized Corporate Operations
              </h4>
              <p className="text-[11px] text-white/80 font-sans font-light leading-relaxed">
                Connect with our corporate travel relations managers to establish a priority account for your enterprise, facilitating seamless global transit.
              </p>
              <div>
                <Button
                  variant="white"
                  className="text-[10px] py-2.5 px-6 font-semibold"
                  onClick={() => onBookClick('Corporate Executive Account Inquiry')}
                >
                  Connect with Manager
                </Button>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
