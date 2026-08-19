import { useEffect, useState, useRef } from 'react';
import { useInView, motion } from 'framer-motion';

interface CountUpProps {
  end: number;
  duration?: number;
  suffix?: string;
}

function CountUp({ end, duration = 2.2, suffix = '' }: CountUpProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const totalFrames = duration * 60;
    const increment = end / totalFrames;
    let currentFrame = 0;

    const timer = setInterval(() => {
      currentFrame++;
      start += increment;
      if (currentFrame >= totalFrames) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [end, duration, isInView]);

  return (
    <span ref={ref} className="font-serif tabular-nums">
      {count}{suffix}
    </span>
  );
}

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  desc: string;
}

const stats: StatItem[] = [
  { value: 12, suffix: 'k+', label: 'Elite Travelers', desc: 'Discerning guests who trust our signature travel design.' },
  { value: 120, suffix: '+', label: 'Global Destinations', desc: 'Curated luxury retreats mapped across six continents.' },
  { value: 15, suffix: '+', label: 'Years of Experience', desc: 'Crafting premium private tours and spiritual travel.' },
  { value: 99, suffix: '.8%', label: 'Satisfaction Rate', desc: 'Five-star feedback from verified corporate & private clients.' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const statVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any },
  },
};

export default function Stats() {
  return (
    <section className="py-24 bg-white border-b border-[#ECECEC]/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 space-y-2"
        >
          <span className="font-heading text-[10px] tracking-[0.25em] text-[#C8A45C] uppercase font-semibold">
            Our Track Record
          </span>
          <h2 className="text-3xl md:text-4xl font-light font-serif tracking-tight text-[#111111]">
            Numbers That Speak
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={statVariants}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="relative text-center space-y-3 p-8 rounded-3xl bg-[#FAFAFA] border border-[#ECECEC] hover:border-[#C8A45C]/30 transition-colors duration-500 cursor-default group"
            >
              {/* Gold accent line that grows on hover */}
              <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] bg-[#C8A45C] rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: '40px' }}
                transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
                viewport={{ once: true }}
              />

              <div className="text-5xl md:text-6xl font-light text-[#C8A45C] tracking-tight pt-2">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </div>
              <h4 className="font-heading text-xs font-semibold tracking-widest uppercase text-[#111111]">
                {stat.label}
              </h4>
              <p className="text-[11px] text-[#666666] leading-relaxed max-w-[200px] mx-auto font-light font-sans">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
