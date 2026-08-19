import { motion } from 'framer-motion';

const brands = [
  'Emirates',
  'Qatar Airways',
  'Aman Resorts',
  'Four Seasons',
  'Ritz-Carlton',
  'Virtuoso Member',
  'Conde Nast Traveler',
  'Travel + Leisure',
];

export default function Trusted() {
  // Duplicate list to achieve infinite marquee scroll effect
  const marqueeBrands = [...brands, ...brands];

  return (
    <section className="bg-white py-12 border-y border-[#ECECEC]/70 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 mb-6 text-center">
        <span className="font-heading text-[10px] tracking-[0.25em] text-[#999999] uppercase font-semibold">
          Affiliated with Global Luxury Leaders
        </span>
      </div>
      <div className="relative w-full flex items-center">
        {/* Left/Right Glass Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Marquee Track */}
        <div className="flex w-full overflow-hidden">
          <motion.div
            animate={{ x: [0, -1030] }}
            transition={{
              ease: 'linear',
              duration: 25,
              repeat: Infinity,
            }}
            className="flex space-x-16 md:space-x-24 whitespace-nowrap py-4"
          >
            {marqueeBrands.map((brand, index) => (
              <span
                key={index}
                className="font-serif text-lg md:text-2xl font-light tracking-widest text-[#999999] hover:text-[#111111] transition-colors cursor-default select-none"
              >
                {brand}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
