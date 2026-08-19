import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, MessageCircle, PlaneTakeoff, PlaneLanding, CalendarDays, User, Users, ArrowRight } from 'lucide-react';

interface FlightTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WHATSAPP_NUMBER = '919876543210';

const inputClass =
  'w-full bg-white/6 border border-white/12 hover:border-white/25 text-white/90 placeholder:text-white/30 rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#C8A45C]/60 focus:bg-white/10 transition-all duration-200';

export default function FlightTicketModal({ isOpen, onClose }: FlightTicketModalProps) {
  const [form, setForm] = useState({
    name: '',
    from: '',
    to: '',
    date: '',
    passengers: '1',
    phone: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const message = encodeURIComponent(
      `✈️ *Flight Ticket Request*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `👤 *Name:* ${form.name}\n` +
      `📞 *Phone:* ${form.phone}\n\n` +
      `🛫 *Departure:* ${form.from}\n` +
      `🛬 *Arrival:* ${form.to}\n` +
      `📅 *Planning Date:* ${form.date || 'Flexible'}\n` +
      `👥 *Passengers:* ${form.passengers}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `_Sent via Musaada Tourism & Travel_`
    );

    setTimeout(() => {
      setIsSubmitting(false);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
      onClose();
      setForm({ name: '', from: '', to: '', date: '', passengers: '1', phone: '' });
    }, 500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 cursor-pointer bg-black/55 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ type: 'spring', damping: 28, stiffness: 240 }}
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-[28px] border border-white/10 shadow-2xl"
        style={{
          background: 'linear-gradient(180deg, #0c1220 0%, #070a12 100%)',
        }}
      >
        {/* Ticket header */}
        <div className="relative px-6 pb-5 pt-6 md:px-8">
          <div className="mb-5 flex items-start justify-between">
            <div>
              <span className="font-heading text-[9px] font-semibold uppercase tracking-[0.32em] text-[#C8A45C]">
                Musaada Airways Desk
              </span>
              <h3 className="mt-1 font-serif text-2xl tracking-tight text-white md:text-[28px]">
                Book a Flight Ticket
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-[#C8A45C] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="font-heading text-[8px] uppercase tracking-[0.22em] text-white/40">Departure</p>
              <p className="truncate font-serif text-lg text-white">{form.from || 'From'}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2 text-[#C8A45C]">
              <span className="hidden h-px w-8 bg-[#C8A45C]/40 sm:block" />
              <PlaneTakeoff className="h-4 w-4" />
              <ArrowRight className="h-3.5 w-3.5 text-white/30" />
              <PlaneLanding className="h-4 w-4" />
              <span className="hidden h-px w-8 bg-[#C8A45C]/40 sm:block" />
            </div>
            <div className="min-w-0 flex-1 text-right">
              <p className="font-heading text-[8px] uppercase tracking-[0.22em] text-white/40">Arrival</p>
              <p className="truncate font-serif text-lg text-white">{form.to || 'To'}</p>
            </div>
          </div>
        </div>

        {/* Perforation */}
        <div className="relative h-5">
          <div className="absolute inset-x-6 top-1/2 border-t border-dashed border-white/15" />
          <span className="absolute left-0 top-1/2 h-8 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#05080f]" />
          <span className="absolute right-0 top-1/2 h-8 w-4 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#05080f]" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 pb-7 pt-2 md:px-8" data-lenis-prevent>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 font-heading text-[9px] font-semibold uppercase tracking-widest text-white/45">
                <PlaneTakeoff className="h-3 w-3 text-[#C8A45C]" />
                Departure Place
              </label>
              <input
                required
                name="from"
                value={form.from}
                onChange={handleChange}
                placeholder="e.g. Calicut"
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 font-heading text-[9px] font-semibold uppercase tracking-widest text-white/45">
                <PlaneLanding className="h-3 w-3 text-[#C8A45C]" />
                Arrival Place
              </label>
              <input
                required
                name="to"
                value={form.to}
                onChange={handleChange}
                placeholder="e.g. Dubai"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 font-heading text-[9px] font-semibold uppercase tracking-widest text-white/45">
                <CalendarDays className="h-3 w-3 text-[#C8A45C]" />
                Planning Date
              </label>
              <input
                required
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className={inputClass}
                style={{ colorScheme: 'dark' }}
              />
            </div>
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 font-heading text-[9px] font-semibold uppercase tracking-widest text-white/45">
                <Users className="h-3 w-3 text-[#C8A45C]" />
                Passengers
              </label>
              <select
                name="passengers"
                value={form.passengers}
                onChange={handleChange}
                className={inputClass}
                style={{ colorScheme: 'dark' }}
              >
                <option value="1">1 Passenger</option>
                <option value="2">2 Passengers</option>
                <option value="3-5">3 – 5 Passengers</option>
                <option value="6+">6+ (Group)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 font-heading text-[9px] font-semibold uppercase tracking-widest text-white/45">
                <User className="h-3 w-3 text-[#C8A45C]" />
                Full Name
              </label>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Passenger name"
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 font-heading text-[9px] font-semibold uppercase tracking-widest text-white/45">
                Phone / WhatsApp
              </label>
              <input
                required
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className={inputClass}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C8A45C] py-3.5 font-heading text-[11px] font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#b8944c] disabled:opacity-60"
          >
            {isSubmitting ? (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <>
                <MessageCircle className="h-4 w-4" />
                Request Flight Ticket
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
