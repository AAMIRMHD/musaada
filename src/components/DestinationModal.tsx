import { motion } from 'framer-motion';
import { X, Calendar, Users, MapPin, Globe, MessageCircle, CheckCircle2 } from 'lucide-react';

interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

interface Destination {
  id: number;
  title: string;
  location: string;
  tag: string;
  image: string;
  duration: string;
  groupSize: string;
  tourType: string;
  highlights: string[];
  itinerary: ItineraryDay[];
}

interface DestinationModalProps {
  isOpen: boolean;
  onClose: () => void;
  destination: Destination | null;
  onBookClick: (destName: string) => void;
}

const WHATSAPP_NUMBER = '919876543210'; // Replace with actual WhatsApp number

export default function DestinationModal({ isOpen, onClose, destination, onBookClick }: DestinationModalProps) {
  if (!isOpen || !destination) return null;

  const handleWhatsAppEnquiry = () => {
    const message = encodeURIComponent(
      `Hello! I'm interested in the *${destination.title}* package.\n\n` +
      `📍 *Destination:* ${destination.location}\n` +
      `🗓️ *Duration:* ${destination.duration}\n` +
      `👥 *Tour Type:* ${destination.tourType}\n\n` +
      `✨ *Highlights:*\n${destination.highlights.map(h => `• ${h}`).join('\n')}\n\n` +
      `Please share more details and pricing. Thank you!`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-10 overflow-y-auto">
      {/* Backdrop overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm cursor-pointer"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 250 }}
        className="relative w-full max-w-5xl bg-white rounded-[32px] shadow-2xl border border-[#ECECEC] overflow-hidden flex flex-col md:flex-row z-10 my-8 max-h-[90vh] md:max-h-[85vh]"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/80 hover:bg-red-50 hover:text-red-500 border border-[#ECECEC] flex items-center justify-center text-[#666666] transition-all duration-300 cursor-pointer z-20"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Column: Itinerary Details */}
        <div className="w-full md:w-[58%] p-6 md:p-12 overflow-y-auto" data-lenis-prevent>
          <div className="space-y-8">
            <div>
              <span className="font-heading text-[10px] tracking-[0.2em] text-[#C8A45C] uppercase font-semibold block mb-2">
                {destination.tag}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#111111] uppercase tracking-wide">
                {destination.title}
              </h2>
              <p className="font-heading text-xs text-[#888888] mt-1 tracking-wide">{destination.location} · {destination.duration}</p>
            </div>

            {/* Day-by-day Itinerary */}
            <div>
              <h3 className="font-heading text-[10px] tracking-[0.2em] text-[#999999] uppercase font-bold mb-5 pb-2 border-b border-[#ECECEC]">
                Day-by-Day Itinerary
              </h3>
              <div className="space-y-6 pr-2">
                {destination.itinerary.map((day) => (
                  <div key={day.day} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#C8A45C]/10 border border-[#C8A45C]/30 flex items-center justify-center">
                      <span className="font-heading text-[10px] font-bold text-[#C8A45C]">{day.day}</span>
                    </div>
                    <div className="space-y-1 pt-0.5">
                      <h4 className="font-heading text-sm font-bold text-[#111111] tracking-wide">
                        {day.title}
                      </h4>
                      <p className="font-sans text-xs md:text-sm text-[#555555] leading-relaxed font-light">
                        {day.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Package Highlights Sidebar */}
        <div className="w-full md:w-[42%] p-6 md:p-8 bg-[#FAFAFA] border-t md:border-t-0 md:border-l border-[#ECECEC] flex flex-col gap-6 overflow-y-auto" data-lenis-prevent>

          {/* Hero Image */}
          <div
            className="w-full h-44 rounded-2xl bg-cover bg-center flex-shrink-0"
            style={{ backgroundImage: `url('${destination.image}')` }}
          />

          {/* Trip Highlights Card */}
          <div className="bg-white border border-[#ECECEC] rounded-2xl p-5 shadow-sm space-y-4 flex-shrink-0">
            <span className="font-heading text-[9px] tracking-[0.25em] text-[#C8A45C] uppercase font-bold block pb-2 border-b border-[#ECECEC]">
              ✨ Trip Highlights
            </span>
            <ul className="space-y-3">
              {destination.highlights.map((highlight, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A45C] flex-shrink-0 mt-0.5" />
                  <span className="font-sans text-xs text-[#444444] leading-relaxed">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Package Info Card */}
          <div className="bg-white border border-[#ECECEC] rounded-2xl p-5 shadow-sm space-y-4 flex-shrink-0">
            <span className="font-heading text-[9px] tracking-[0.25em] text-[#999999] uppercase font-bold block pb-2 border-b border-[#ECECEC]">
              Package Details
            </span>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-[#1b3a82]/5 flex items-center justify-center text-[#1b3a82] flex-shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="block font-heading text-[8px] tracking-wider uppercase text-[#999999]">Duration</span>
                  <span className="text-xs font-bold text-[#111111]">{destination.duration}</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-[#1b3a82]/5 flex items-center justify-center text-[#1b3a82] flex-shrink-0">
                  <Users className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="block font-heading text-[8px] tracking-wider uppercase text-[#999999]">Group Size</span>
                  <span className="text-xs font-bold text-[#111111]">{destination.groupSize}</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-[#1b3a82]/5 flex items-center justify-center text-[#1b3a82] flex-shrink-0">
                  <Globe className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="block font-heading text-[8px] tracking-wider uppercase text-[#999999]">Tour Type</span>
                  <span className="text-xs font-bold text-[#111111]">{destination.tourType}</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-[#1b3a82]/5 flex items-center justify-center text-[#1b3a82] flex-shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="block font-heading text-[8px] tracking-wider uppercase text-[#999999]">Location</span>
                  <span className="text-xs font-bold text-[#111111]">{destination.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3 flex-shrink-0">
            {/* WhatsApp Enquiry */}
            <button
              onClick={handleWhatsAppEnquiry}
              className="w-full py-4 px-6 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5d] active:scale-[0.98] text-white font-heading text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2 shadow-md hover:shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </button>

            {/* Book Now */}
            <button
              onClick={() => onBookClick(destination.title)}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#1b3a82] hover:bg-[#112d75] active:scale-[0.98] text-white font-heading text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>Book This Package</span>
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
