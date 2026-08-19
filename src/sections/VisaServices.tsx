import { motion } from 'framer-motion';
import { Globe, Fingerprint, CalendarCheck } from 'lucide-react';

interface VisaService {
  id: number;
  region: string;
  desc: string;
  duration: string;
}

const visaServices: VisaService[] = [
  {
    id: 1,
    region: 'Schengen Area (Europe)',
    desc: 'Full assistance with appointments, document checking, application filing, flight itineraries, and hotel vouchers.',
    duration: 'Processing: 15-30 days',
  },
  {
    id: 2,
    region: 'United Kingdom (UK)',
    desc: 'Expert compilation of financials, standard visitor applications, and expedited submission assistance.',
    duration: 'Processing: 10-21 days',
  },
  {
    id: 3,
    region: 'United States & Canada',
    desc: 'DS-160 processing, interview coaching for US visa, detailed document folder preparation for Canadian portal.',
    duration: 'Processing: Varies',
  },
  {
    id: 4,
    region: 'UAE & Gulf Countries',
    desc: 'Instant e-visa filing, single/multiple entry tourist permits, and corporate multi-trip visas.',
    duration: 'Processing: 2-5 days',
  },
  {
    id: 5,
    region: 'East Asia & Australia',
    desc: 'Specialized visa submission for Japan, South Korea, Singapore, and Australia online submittals.',
    duration: 'Processing: 5-10 days',
  },
];

const headingVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any } },
};

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as any } },
};

export default function VisaServices() {
  return (
    <section id="services" className="py-24 bg-[#FAFAFA] border-b border-[#ECECEC]/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* Left Text — slides in from left */}
          <motion.div
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="font-heading text-[10px] tracking-[0.25em] text-[#C8A45C] uppercase font-semibold">
              Seamless Documentation
            </span>
            <h2 className="text-3xl md:text-5xl font-light font-serif tracking-tight text-[#111111] leading-tight">
              Global Visa Assistance Desk
            </h2>
            <div className="w-10 h-[1px] bg-[#C8A45C]" />
            <p className="text-xs md:text-sm text-[#666666] leading-relaxed font-sans font-light">
              Musaada makes international travel documentation stress-free. Our visa experts offer end-to-end consulting, ensuring your applications meet every embassy guideline with maximum precision.
            </p>

            <div className="space-y-4 pt-4 border-t border-[#ECECEC]">
              {[
                { title: 'Document Verification', icon: Fingerprint },
                { title: 'Appointment Scheduling', icon: CalendarCheck },
                { title: 'Itinerary Planning', icon: Globe },
              ].map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + idx * 0.1, ease: 'easeOut' }}
                    className="flex items-center space-x-3 text-[#111111]"
                  >
                    <div className="w-8 h-8 rounded-full bg-white border border-[#ECECEC] flex items-center justify-center text-[#C8A45C]">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-heading text-xs tracking-wider uppercase font-medium">{step.title}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Cards — stagger slide from right */}
          <motion.div
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="lg:col-span-7 space-y-4"
          >
            {visaServices.map((visa) => (
              <motion.div
                key={visa.id}
                variants={itemVariants}
                whileHover={{ x: 6, borderColor: 'rgba(200,164,92,0.5)' }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="p-6 rounded-2xl bg-white border border-[#ECECEC] transition-colors duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-default"
              >
                <div className="space-y-1">
                  <h4 className="font-serif text-lg text-[#111111] font-semibold">{visa.region}</h4>
                  <p className="text-xs text-[#666666] font-light leading-relaxed max-w-md">{visa.desc}</p>
                </div>
                <div className="flex-shrink-0">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#F5F7FA] text-[9px] tracking-wider uppercase font-semibold text-[#666666] border border-[#ECECEC]">
                    {visa.duration}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
