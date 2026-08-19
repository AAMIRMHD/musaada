import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah & Thomas Sterling',
    role: 'Private Luxury Travelers, London',
    quote: 'Musaada exceeded every standard of travel we had. From the VIP airport greeting to the breathtaking overwater villa bookings in the Maldives, every detail was perfect.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Dr. Faisal Rahman',
    role: 'Managing Director, Calicut',
    quote: 'Their visa desk managed our complex European travel desk in record time. Also, our customized family Umrah itinerary was beautifully detailed, offering absolute spiritual comfort.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Elena Rostova',
    role: 'VP Operations, FinTech Corp',
    quote: 'Our executive board retreat in Kyoto was organized flawlessly. Business transits, private guide transfers, and dinner arrangements at Michelin-starred temples. Outstanding standard.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as any },
    }),
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[index];

  return (
    <section className="py-24 bg-[#FAFAFA] border-b border-[#ECECEC]/60 overflow-hidden relative">
      {/* Background Soft Blobs */}
      <div className="absolute top-[20%] right-[10%] w-72 h-72 rounded-full bg-[#C8A45C]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-72 h-72 rounded-full bg-[#0F52BA]/5 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-3">
          <span className="font-heading text-[10px] tracking-[0.25em] text-[#C8A45C] uppercase font-semibold">
            Guest Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-light font-serif tracking-tight text-[#111111]">
            Traveler Voices
          </h2>
        </div>

        {/* Testimonial Box */}
        <div className="relative min-h-[320px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={current.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full glass-panel p-8 md:p-16 rounded-[32px] border border-[#ECECEC]/70 shadow-luxury flex flex-col items-center text-center space-y-6"
            >
              <div className="w-12 h-12 rounded-full bg-white border border-[#ECECEC] flex items-center justify-center text-[#C8A45C] shadow-sm mb-2">
                <Quote className="w-5 h-5 fill-[#C8A45C]/10 text-[#C8A45C]" />
              </div>

              <div className="flex items-center space-x-1">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-[#C8A45C] text-[#C8A45C]" />
                ))}
              </div>

              <p className="font-serif text-lg md:text-2xl font-light leading-relaxed text-[#111111] max-w-2xl italic">
                "{current.quote}"
              </p>

              <div className="space-y-1 pt-4">
                <h4 className="font-heading text-xs tracking-wider uppercase font-semibold text-[#111111]">
                  {current.name}
                </h4>
                <p className="font-sans text-[10px] tracking-wide text-[#666666] font-light">
                  {current.role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center space-x-6 mt-8">
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border border-[#ECECEC] bg-white flex items-center justify-center text-[#666666] hover:text-[#111111] hover:border-[#C8A45C] transition-all duration-300 shadow-sm cursor-pointer"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === index ? 'w-6 bg-[#C8A45C]' : 'bg-[#ECECEC]'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full border border-[#ECECEC] bg-white flex items-center justify-center text-[#666666] hover:text-[#111111] hover:border-[#C8A45C] transition-all duration-300 shadow-sm cursor-pointer"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
