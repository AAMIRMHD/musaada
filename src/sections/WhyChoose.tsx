import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Compass, ShieldCheck, FileText, PhoneCall } from 'lucide-react';

interface Feature {
  id: number;
  icon: React.ComponentType<any>;
  title: string;
  desc: string;
}

const features: Feature[] = [
  {
    id: 1,
    icon: Compass,
    title: 'Bespoke Journeys',
    desc: 'Each itinerary is meticulously crafted to fit the exact preferences, style, and desires of our elite clientele.',
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: 'Elite Hospitality Partners',
    desc: 'Exclusive rates and upgrades with global luxury brands like Aman, Four Seasons, and premium airlines.',
  },
  {
    id: 3,
    icon: FileText,
    title: 'End-to-End Documentation',
    desc: 'Hassle-free visa facilitation, flight booking, and documentation checks handled by our expert desk.',
  },
  {
    id: 4,
    icon: PhoneCall,
    title: '24/7 Concierge Care',
    desc: 'A dedicated travel assistant available at any hour to manage changes, bookings, or local recommendations.',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as any },
  },
};

const leftVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as any } },
};

export default function WhyChoose() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  return (
    <section ref={sectionRef} className="py-24 bg-white border-b border-[#ECECEC]/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">

          {/* Left sticky text with parallax */}
          <motion.div
            variants={leftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            style={{ y: bgY }}
            className="lg:col-span-1 space-y-6 lg:sticky lg:top-32"
          >
            <span className="font-heading text-[10px] tracking-[0.25em] text-[#C8A45C] uppercase font-semibold">
              The Standard of Excellence
            </span>
            <h2 className="text-3xl md:text-5xl font-light font-serif tracking-tight text-[#111111] leading-tight">
              Why Discerning Travelers Choose Musaada
            </h2>
            <div className="w-10 h-[1px] bg-[#C8A45C]" />
            <p className="text-xs md:text-sm text-[#666666] leading-relaxed font-sans font-light">
              We do not just book trips. We move your imagination by designing experiences that stay with you forever.
            </p>
          </motion.div>

          {/* Right Cards Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8"
          >
            {features.map((feat) => {
              const IconComp = feat.icon;
              return (
                <motion.div
                  key={feat.id}
                  variants={cardVariants}
                  whileHover={{ y: -6, boxShadow: '0 20px 60px -10px rgba(200,164,92,0.15)' }}
                  className="p-8 rounded-3xl bg-[#FAFAFA] border border-[#ECECEC] hover:border-[#C8A45C]/40 transition-colors duration-500 group cursor-default"
                >
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.12 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="w-12 h-12 rounded-2xl bg-white border border-[#ECECEC] flex items-center justify-center text-[#C8A45C] mb-6 shadow-sm"
                  >
                    <IconComp className="w-5 h-5" />
                  </motion.div>
                  <h3 className="text-xl font-serif text-[#111111] mb-3 group-hover:text-[#C8A45C] transition-colors duration-400">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-[#666666] leading-relaxed font-light">{feat.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
