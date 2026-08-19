import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '../components/ui/Button';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });

  // Parallax: background moves slower than scroll, text drifts up
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8], [0.95, 0.6]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.22, delayChildren: 0.4 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 1.3, ease: [0.16, 1, 0.3, 1] as any },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black select-none"
    >

      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat will-change-transform"
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.95 }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] as any }}
        style={{
          scale: bgScale,
          opacity: bgOpacity,
          backgroundImage: `linear-gradient(to bottom, rgba(14,14,24,0.7) 0%, rgba(14,14,24,0.35) 50%, rgba(14,14,24,0.88) 100%), url('https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2560')`,
        } as any}
      />

      {/* Ambient Glow Blobs */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[18%] left-[8%] w-[400px] h-[400px] rounded-full bg-[#C8A45C]/6 blur-[110px]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-[25%] right-[12%] w-[500px] h-[500px] rounded-full bg-[#1b3a82]/6 blur-[130px]"
        />
      </div>

      {/* Content — drifts up while scrolling */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-12"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="inline-block">
            <span className="px-5 py-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md text-[10px] tracking-[0.35em] text-[#C8A45C] uppercase font-heading font-semibold">
              Musaada Tourism & Travel
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-8xl font-light font-serif tracking-tight text-white leading-none drop-shadow-2xl"
          >
            Move Your{' '}
            <span className="font-serif italic font-normal text-shimmer-light">
              Imagination
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="max-w-xl mx-auto text-sm md:text-lg text-white/85 font-light leading-relaxed font-sans drop-shadow-md"
          >
            Discover extraordinary journeys crafted with elegance, comfort, and unforgettable experiences. Designed for the discerning traveler.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <motion.a
              href="#packages"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <Button variant="gold" className="w-48 sm:w-auto shadow-lg">
                Explore Packages
              </Button>
            </motion.a>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Button
                variant="outline"
                className="w-48 sm:w-auto border-white/60 text-white hover:bg-white hover:text-[#111111]"
                onClick={onBookClick}
              >
                Book Your Journey
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

    </section>
  );
}
