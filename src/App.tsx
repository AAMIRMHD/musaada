import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence } from 'framer-motion';

// Global Core Components
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import FlightTicketModal from './components/FlightTicketModal';

// Homepage Sections
import Hero from './sections/Hero';
import Destinations from './sections/Destinations';
import WhyChoose from './sections/WhyChoose';
import Packages from './sections/Packages';
import VisaServices from './sections/VisaServices';
import HajjUmrah from './sections/HajjUmrah';
import Corporate from './sections/Corporate';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import Stats from './sections/Stats';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';

import './App.css';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isFlightOpen, setIsFlightOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('');

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Apple cubic-bezier style
      smoothWheel: true,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleOpenBooking = (packageName = '') => {
    setSelectedPackage(packageName);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedPackage('');
  };

  return (
    <div className="relative min-h-screen bg-white text-[#111111] overflow-hidden antialiased">
      {/* Top sticky scroll indicator progress line */}
      <ScrollProgress />

      {/* Floating Glass Navbar */}
      <Navbar onBookClick={() => handleOpenBooking()} />

      {/* Website Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onBookClick={() => handleOpenBooking()}
          onBookFlight={() => setIsFlightOpen(true)}
        />

        {/* 3. Featured Destinations */}
        <Destinations onBookClick={(pkgName) => handleOpenBooking(pkgName)} />

        {/* 4. Why Choose Musaada values */}
        <WhyChoose />

        {/* 5. Premium Tour Packages list */}
        <Packages onBookClick={(pkgName) => handleOpenBooking(pkgName)} />

        {/* Services Wrapper */}
        <div id="services">
          {/* 6. Visa Desk */}
          <VisaServices />

          {/* 7. Hajj & Umrah pilgrimage */}
          <HajjUmrah onBookClick={(pkgName) => handleOpenBooking(pkgName)} />

          {/* 8. Corporate Travel desk */}
          <Corporate onBookClick={(pkgName) => handleOpenBooking(pkgName)} />
        </div>

        {/* 9. Visual Gallery */}
        <Gallery />

        {/* 10. Testimonials */}
        <Testimonials />

        {/* 11. Statistics Counts */}
        <Stats />

        {/* 12. Frequently Asked Questions */}
        <FAQ />

        {/* 13. Map & Contact Form */}
        <Contact />
      </main>

      {/* 14. Luxury Spaced Footer */}
      <Footer />

      {/* Booking Side Drawer Overlay */}
      <AnimatePresence>
        {isBookingOpen && (
          <BookingModal
            isOpen={isBookingOpen}
            onClose={handleCloseBooking}
            selectedPackage={selectedPackage}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isFlightOpen && (
          <FlightTicketModal
            isOpen={isFlightOpen}
            onClose={() => setIsFlightOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
