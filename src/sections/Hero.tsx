import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Compass, MapPin, ChevronDown, ChevronLeft, ChevronRight, Plane } from 'lucide-react';
import Logo from '../components/ui/Logo';

interface HeroProps {
  onBookClick: () => void;
  onBookFlight: () => void;
}

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2560',
    city: 'Dubai',
    tag: 'Arabian Skyline',
  },
  {
    image: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=2560',
    city: 'Makkah',
    tag: 'Sacred Journey',
  },
  {
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=2560',
    city: 'Kuala Lumpur',
    tag: 'Tropical Glow',
  },
  {
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=2560',
    city: 'Singapore',
    tag: 'Garden City',
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero({ onBookClick, onBookFlight }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [active]);

  const goPrev = () => setActive((i) => (i - 1 + slides.length) % slides.length);
  const goNext = () => setActive((i) => (i + 1) % slides.length);

  const slide = slides[active];

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#05080f] select-none"
    >
      {/* Cinematic slideshow */}
      <motion.div className="absolute inset-0 z-0 will-change-transform" style={{ scale: bgScale }}>
        <AnimatePresence mode="sync">
          <motion.div
            key={slide.image}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${slide.image}')` }}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease }}
          />
        </AnimatePresence>
      </motion.div>

      {/* Layered overlays */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 70% at 20% 50%, rgba(5,8,15,0.15) 0%, transparent 55%),
            linear-gradient(90deg, rgba(5,8,15,0.82) 0%, rgba(5,8,15,0.35) 48%, rgba(5,8,15,0.55) 100%),
            linear-gradient(180deg, rgba(5,8,15,0.55) 0%, rgba(5,8,15,0.08) 38%, rgba(5,8,15,0.2) 62%, rgba(5,8,15,0.94) 100%)
          `,
        }}
      />

      {/* Film grain */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none opacity-[0.12] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Ambient gold / blue glow */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        <motion.div
          animate={{ opacity: [0.35, 0.7, 0.35], x: [0, 40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 right-[8%] h-[520px] w-[520px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(200,164,92,0.28) 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ opacity: [0.25, 0.55, 0.25] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute bottom-[18%] left-[4%] h-[420px] w-[420px] rounded-full blur-[110px]"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)' }}
        />
      </div>

      {/* Desktop photo arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous photo"
        className="absolute left-4 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-all hover:border-[#C8A45C]/70 hover:bg-black/50 lg:flex xl:left-8"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next photo"
        className="absolute right-4 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-all hover:border-[#C8A45C]/70 hover:bg-black/50 lg:flex xl:right-8"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Main editorial content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="absolute inset-0 z-10 flex items-center px-6 pb-20 pt-24 md:px-12 lg:px-20"
      >
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-between gap-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.14, delayChildren: 0.35 } },
            }}
            className="max-w-2xl space-y-6"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
              }}
              className="inline-flex items-center gap-3.5 rounded-full border border-[#C8A45C]/35 bg-white/8 px-5 py-2.5 backdrop-blur-md shadow-[0_0_24px_rgba(200,164,92,0.18)]"
            >
              <Logo className="h-8 w-auto md:h-10" />
              <span className="font-heading text-sm font-semibold uppercase tracking-[0.22em] text-[#C8A45C] md:text-base">
                Travel Luxury
              </span>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 1.05, ease } },
              }}
            >
              <h1
                className="font-serif font-light leading-[0.9] tracking-tight text-white"
                style={{ fontSize: 'clamp(3.25rem, 8.4vw, 7.4rem)' }}
              >
                Move Your
              </h1>
              <h1
                className="font-serif italic font-light leading-[0.9] tracking-tight text-[#C8A45C]"
                style={{ fontSize: 'clamp(3.25rem, 8.4vw, 7.4rem)' }}
              >
                Imagination.
              </h1>
            </motion.div>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
              }}
              className="max-w-md font-sans text-sm font-light leading-relaxed text-white/70 md:text-[15px]"
            >
              Bespoke journeys from Calicut to the world — Hajj &amp; Umrah, Gulf skylines,
              and tropical escapes, composed with quiet luxury.
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
              }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.a
                href="#destinations"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C8A45C] px-7 py-3.5 font-heading text-[11px] font-semibold uppercase tracking-widest text-white shadow-lg transition-colors duration-200 hover:bg-[#b8944c]"
                style={{ boxShadow: '0 0 32px rgba(200,164,92,0.4)' }}
              >
                Explore Destinations
                <ArrowRight className="h-3.5 w-3.5" />
              </motion.a>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onBookClick}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 font-heading text-[11px] font-semibold uppercase tracking-widest text-white/85 backdrop-blur-sm transition-all duration-200 hover:border-white/60 hover:text-white"
              >
                <Compass className="h-3.5 w-3.5" />
                Plan My Trip
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onBookFlight}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 font-heading text-[11px] font-semibold uppercase tracking-widest text-white/85 backdrop-blur-sm transition-all duration-200 hover:border-white/60 hover:text-white"
              >
                <Plane className="h-3.5 w-3.5" />
                Book a Flight Ticket
              </motion.button>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { duration: 0.8, delay: 0.15 } },
              }}
              className="flex items-center gap-7 border-t border-white/10 pt-5"
            >
              {[
                { num: '12k+', label: 'Happy Travelers' },
                { num: '15+', label: 'Years Experience' },
                { num: '120+', label: 'Destinations' },
              ].map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="font-serif text-2xl font-light text-[#C8A45C]">{s.num}</span>
                  <span className="font-heading text-[9px] uppercase tracking-[0.22em] text-white/40">
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Destination polaroid stack — desktop */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 1, ease }}
            className="relative hidden h-[340px] w-[280px] shrink-0 lg:block"
          >
            {slides.map((s, i) => {
              const offset = (i - active + slides.length) % slides.length;
              const isFront = offset === 0;
              return (
                <motion.button
                  key={s.city}
                  type="button"
                  onClick={() => setActive(i)}
                  className="absolute right-0 top-8 cursor-pointer overflow-hidden rounded-2xl border border-white/15 text-left shadow-2xl"
                  animate={{
                    x: offset * 14,
                    y: offset * 18,
                    rotate: offset === 0 ? -2 : offset === 1 ? 4 : offset === 2 ? -6 : 8,
                    scale: 1 - offset * 0.06,
                    zIndex: slides.length - offset,
                    opacity: offset > 2 ? 0 : 1,
                  }}
                  transition={{ duration: 0.7, ease }}
                  style={{ width: 220, height: 280 }}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${s.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="mb-1 flex items-center gap-1 font-heading text-[9px] uppercase tracking-[0.2em] text-[#C8A45C]">
                      <MapPin className="h-3 w-3" />
                      {s.tag}
                    </p>
                    <p className="font-serif text-2xl text-white">{s.city}</p>
                  </div>
                  {isFront && (
                    <span className="absolute right-3 top-3 rounded-full bg-black/40 px-2.5 py-1 font-heading text-[8px] uppercase tracking-widest text-white/80 backdrop-blur-md">
                      Now showing
                    </span>
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </motion.div>

      {/* Slide dots + location + scroll */}
      <div className="absolute bottom-8 left-0 right-0 z-20 flex items-center justify-between px-6 md:px-12 lg:px-20">
        <div className="flex items-center gap-3">
          {slides.map((s, i) => (
            <button
              key={s.city}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show ${s.city}`}
              className={`h-[3px] rounded-full transition-all duration-500 ${
                i === active ? 'w-10 bg-[#C8A45C]' : 'w-4 bg-white/30 hover:bg-white/55'
              }`}
            />
          ))}
          <AnimatePresence mode="wait">
            <motion.span
              key={slide.city}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="ml-2 font-heading text-[10px] uppercase tracking-[0.28em] text-white/55"
            >
              {slide.city}
            </motion.span>
          </AnimatePresence>
        </div>

        <motion.a
          href="#destinations"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden items-center gap-2 font-heading text-[9px] uppercase tracking-[0.28em] text-white/45 md:flex"
        >
          Scroll
          <ChevronDown className="h-3.5 w-3.5" />
        </motion.a>
      </div>
    </section>
  );
}
