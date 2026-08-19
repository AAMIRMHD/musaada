import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Logo from './ui/Logo';

interface NavbarProps {
  onBookClick: () => void;
}

const menuItems = [
  { label: 'Destinations', href: '#destinations', id: 'destinations' },
  { label: 'Packages', href: '#packages', id: 'packages' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ onBookClick }: NavbarProps) {
  const { scrollY } = useScroll();
  const [isTop, setIsTop] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const tickingRef = useRef(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsTop(latest < 30);
  });

  // Scroll-position based active section (no IntersectionObserver bugs)
  useEffect(() => {
    const updateActive = () => {
      const scrollPos = window.scrollY + 120; // offset for navbar height

      let current = '';
      for (const item of menuItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
      tickingRef.current = false;
    };

    const onScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true;
        requestAnimationFrame(updateActive);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateActive(); // set on mount
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed left-0 right-0 top-0 z-50 px-4 md:px-8 py-4"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            animate={{
              backgroundColor: isTop ? 'rgba(0,0,0,0)' : 'rgba(255,255,255,0.90)',
              backdropFilter: isTop ? 'blur(0px)' : 'blur(28px)',
              borderColor: isTop ? 'rgba(236,236,236,0)' : 'rgba(236,236,236,0.7)',
              boxShadow: isTop ? '0 0 0 0 rgba(0,0,0,0)' : '0 8px 32px -8px rgba(0,0,0,0.07)',
            }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full flex items-center justify-between px-6 md:px-10 py-3.5 rounded-full border"
          >
            {/* Logo */}
            <a href="#" className="flex items-center select-none flex-shrink-0">
              <Logo className="h-7 md:h-9 w-auto" />
            </a>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-7">
              {menuItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`font-heading text-[11px] tracking-widest uppercase relative py-1.5 font-medium transition-colors duration-200 group ${
                      isTop
                        ? 'text-white/75 hover:text-white'
                        : isActive
                        ? 'text-[#111111]'
                        : 'text-[#777777] hover:text-[#111111]'
                    }`}
                  >
                    {item.label}
                    {/* Underline bar */}
                    <span
                      style={{ width: isActive && !isTop ? '100%' : '' }}
                      className={`absolute bottom-0 left-0 h-[1.5px] bg-[#C8A45C] transition-all duration-300 ${
                        isActive && !isTop ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>
                );
              })}
            </div>

            {/* Book button + mobile toggle */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                onClick={onBookClick}
                className={`hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full font-heading text-[10px] tracking-widest uppercase font-semibold transition-all duration-300 cursor-pointer select-none active:scale-[0.97] ${
                  isTop
                    ? 'bg-[#C8A45C] text-white border border-[#C8A45C] hover:bg-[#b8944c]'
                    : 'bg-transparent text-[#111111] border border-[#111111]/30 hover:bg-[#111111] hover:text-white'
                }`}
              >
                <span>Book Journey</span>
                <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0" />
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden p-1 transition-colors ${
                  isTop ? 'text-white hover:text-[#C8A45C]' : 'text-[#111111] hover:text-[#C8A45C]'
                }`}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </motion.div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <motion.div
        initial={false}
        animate={mobileMenuOpen ? { opacity: 1, y: 0, pointerEvents: 'auto' } : { opacity: 0, y: -16, pointerEvents: 'none' }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="fixed inset-x-0 top-[84px] z-40 bg-white border-b border-[#ECECEC] px-6 py-8 shadow-xl lg:hidden"
      >
        <div className="flex flex-col space-y-4">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`font-heading text-sm tracking-widest uppercase font-medium transition-colors flex items-center gap-2.5 py-1 ${
                  isActive ? 'text-[#C8A45C]' : 'text-[#666666] hover:text-[#111111]'
                }`}
              >
                {isActive && <span className="w-5 h-[1.5px] bg-[#C8A45C] flex-shrink-0" />}
                {item.label}
              </a>
            );
          })}
          <div className="pt-4 border-t border-[#ECECEC]">
            <button
              onClick={() => { setMobileMenuOpen(false); onBookClick(); }}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-[#C8A45C] text-white font-heading text-[11px] tracking-widest uppercase font-semibold cursor-pointer active:scale-[0.97] transition-all"
            >
              <span>Book Journey</span>
              <ArrowUpRight className="w-4 h-4 flex-shrink-0" />
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
}
