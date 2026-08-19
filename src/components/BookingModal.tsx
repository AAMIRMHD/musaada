import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, MessageCircle } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage?: string;
}

const WHATSAPP_NUMBER = '919876543210'; // Replace with actual WhatsApp number

export default function BookingModal({ isOpen, onClose, selectedPackage = '' }: BookingModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: selectedPackage || '',
    date: '',
    guests: '1',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update destination if selectedPackage changes from outside
  React.useEffect(() => {
    if (selectedPackage) {
      setFormData((prev) => ({ ...prev, destination: selectedPackage }));
    }
  }, [selectedPackage]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Build WhatsApp message with all booking details
    const message = encodeURIComponent(
      `🌍 *New Travel Booking Request*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📧 *Email:* ${formData.email}\n` +
      `📞 *Phone:* ${formData.phone}\n\n` +
      `✈️ *Destination / Package:* ${formData.destination}\n` +
      `🗓️ *Departure Date:* ${formData.date || 'Not specified'}\n` +
      `👥 *Number of Guests:* ${formData.guests}\n\n` +
      (formData.notes
        ? `📝 *Special Requests:*\n${formData.notes}\n\n`
        : '') +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `_Sent via Musaada Tourism & Travel website_`
    );

    setTimeout(() => {
      setIsSubmitting(false);
      // Open WhatsApp
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
      // Close and reset
      onClose();
      setFormData({
        name: '',
        email: '',
        phone: '',
        destination: '',
        date: '',
        guests: '1',
        notes: '',
      });
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-end overflow-hidden">
      
      {/* Backdrop overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/30 backdrop-blur-sm cursor-pointer"
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 220 }}
        className="relative w-full max-w-lg h-screen bg-white shadow-2xl border-l border-[#ECECEC] z-10 flex flex-col justify-between"
      >
        {/* Header */}
        <div className="p-6 md:p-8 border-b border-[#ECECEC] flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-heading text-[8px] tracking-[0.25em] text-[#C8A45C] uppercase font-semibold">
              Travel Inquiry
            </span>
            <h3 className="font-serif text-xl md:text-2xl font-bold text-[#111111] uppercase tracking-wide">
              Book Your Journey
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-[#ECECEC] flex items-center justify-center text-[#666666] hover:text-[#111111] hover:border-[#C8A45C] transition-all duration-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-grow p-6 md:p-8 overflow-y-auto" data-lenis-prevent>
          <form onSubmit={handleSubmit} className="space-y-5">
            
            <div className="space-y-2">
              <label className="font-heading text-[10px] tracking-wider uppercase text-[#111111] font-semibold">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Ahmed Al Rashid"
                className="w-full px-5 py-3.5 rounded-2xl bg-[#FAFAFA] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#C8A45C] focus:ring-1 focus:ring-[#C8A45C] transition-all duration-300 font-sans font-light placeholder:text-[#999999]"
              />
            </div>

            <div className="space-y-2">
              <label className="font-heading text-[10px] tracking-wider uppercase text-[#111111] font-semibold">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. ahmed@example.com"
                className="w-full px-5 py-3.5 rounded-2xl bg-[#FAFAFA] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#C8A45C] focus:ring-1 focus:ring-[#C8A45C] transition-all duration-300 font-sans font-light placeholder:text-[#999999]"
              />
            </div>

            <div className="space-y-2">
              <label className="font-heading text-[10px] tracking-wider uppercase text-[#111111] font-semibold">
                Phone / WhatsApp Number
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. +91 98765 43210"
                className="w-full px-5 py-3.5 rounded-2xl bg-[#FAFAFA] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#C8A45C] focus:ring-1 focus:ring-[#C8A45C] transition-all duration-300 font-sans font-light placeholder:text-[#999999]"
              />
            </div>

            <div className="space-y-2">
              <label className="font-heading text-[10px] tracking-wider uppercase text-[#111111] font-semibold">
                Destination or Package
              </label>
              <input
                type="text"
                name="destination"
                required
                value={formData.destination}
                onChange={handleChange}
                placeholder="e.g. Dubai, Umrah Package, Malaysia"
                className="w-full px-5 py-3.5 rounded-2xl bg-[#FAFAFA] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#C8A45C] focus:ring-1 focus:ring-[#C8A45C] transition-all duration-300 font-sans font-light placeholder:text-[#999999]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="font-heading text-[10px] tracking-wider uppercase text-[#111111] font-semibold">
                  Departure Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#FAFAFA] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#C8A45C] focus:ring-1 focus:ring-[#C8A45C] transition-all duration-300 font-sans font-light text-[#666666]"
                />
              </div>

              <div className="space-y-2">
                <label className="font-heading text-[10px] tracking-wider uppercase text-[#111111] font-semibold">
                  No. of Guests
                </label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#FAFAFA] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#C8A45C] focus:ring-1 focus:ring-[#C8A45C] transition-all duration-300 font-sans font-light text-[#666666]"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3-5">3 - 5 Guests</option>
                  <option value="6+">6+ Guests (Group)</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-heading text-[10px] tracking-wider uppercase text-[#111111] font-semibold">
                Special Requests
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                placeholder="E.g., Halal food, wheelchair access, honeymoon setup, business class..."
                className="w-full px-5 py-3.5 rounded-2xl bg-[#FAFAFA] border border-[#ECECEC] text-sm focus:outline-none focus:border-[#C8A45C] focus:ring-1 focus:ring-[#C8A45C] transition-all duration-300 font-sans font-light placeholder:text-[#999999] resize-none"
              />
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-2 py-4 px-8 rounded-full font-button text-xs tracking-widest uppercase transition-all duration-300 font-medium cursor-pointer select-none active:scale-[0.98] bg-[#25D366] hover:bg-[#1ebe5d] text-white disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                ) : (
                  <>
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </>
                )}
              </button>
              <p className="text-center text-[10px] text-[#999999] mt-3 font-sans">
                Clicking will open WhatsApp with your booking details pre-filled.
              </p>
            </div>

          </form>
        </div>

        {/* Footer info inside Drawer */}
        <div className="p-6 bg-[#FAFAFA] border-t border-[#ECECEC] text-center">
          <p className="font-sans text-[10px] text-[#999999] tracking-wider uppercase">
            Musaada Tourism | move your imagination
          </p>
        </div>

      </motion.div>
    </div>
  );
}
