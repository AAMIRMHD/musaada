import { motion } from 'framer-motion';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
  heightClass: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: 'Alpine Sanctuary',
    category: 'Stays',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=600',
    heightClass: 'h-64 md:h-80',
  },
  {
    id: 2,
    title: 'Arabian Luxury Dunes',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=600',
    heightClass: 'h-80 md:h-[450px]',
  },
  {
    id: 3,
    title: 'Maldivian Hideaway',
    category: 'Wellness',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600',
    heightClass: 'h-72 md:h-96',
  },
  {
    id: 4,
    title: 'Venetian Serenade',
    category: 'Heritage',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=600',
    heightClass: 'h-80 md:h-[400px]',
  },
  {
    id: 5,
    title: 'Amalfi Coastal Cruise',
    category: 'Exclusive',
    image: 'https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?q=80&w=600',
    heightClass: 'h-64 md:h-80',
  },
  {
    id: 6,
    title: 'Seychelles Shorelines',
    category: 'Nature',
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=600',
    heightClass: 'h-72 md:h-96',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white border-b border-[#ECECEC]/60">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-heading text-[10px] tracking-[0.25em] text-[#C8A45C] uppercase font-semibold">
            Visual Journal
          </span>
          <h2 className="text-3xl md:text-5xl font-light font-serif tracking-tight text-[#111111] leading-tight">
            Moments of Wonder
          </h2>
          <div className="w-12 h-[1px] bg-[#C8A45C] mx-auto" />
          <p className="text-xs md:text-sm text-[#666666] leading-relaxed font-sans font-light">
            A curated glance at the scenic wonders, high-end stays, and exclusive travel moments our guests enjoy.
          </p>
        </div>

        {/* Pinterest Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8 [column-fill:_balance]">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`break-inside-avoid relative w-full ${item.heightClass} rounded-3xl overflow-hidden group cursor-pointer bg-[#ECECEC] shadow-sm`}
            >
              {/* Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                style={{ backgroundImage: `url('${item.image}')` }}
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Shine Sweep Overlay */}
              <div className="absolute inset-0 z-10 w-[200%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full skew-x-12 group-hover:animate-shine pointer-events-none" />

              {/* Hover Caption Details */}
              <div className="absolute bottom-6 left-6 right-6 z-20 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[0.16,1,0.3,1]">
                <span className="font-heading text-[9px] tracking-widest uppercase text-[#C8A45C] font-semibold">
                  {item.category}
                </span>
                <h3 className="font-serif text-xl text-white mt-1">
                  {item.title}
                </h3>
              </div>

              {/* Inner thin border */}
              <div className="absolute inset-0 border border-white/5 rounded-3xl pointer-events-none group-hover:border-[#C8A45C]/35 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>

      </div>

      {/* Shine Sweep Animation Style injected locally */}
      <style>{`
        @keyframes shine-anim {
          0% { transform: translate(-100%, 0) skewX(-15deg); }
          100% { transform: translate(100%, 0) skewX(-15deg); }
        }
        .group:hover .group-hover\\:animate-shine {
          animation: shine-anim 0.85s ease-in-out forwards;
        }
      `}</style>
    </section>
  );
}
