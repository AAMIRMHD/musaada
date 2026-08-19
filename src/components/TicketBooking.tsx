import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, User, PlaneTakeoff, PlaneLanding, CalendarDays, Users, Search, X } from 'lucide-react';

const WHATSAPP_NUMBER = '919876543210'; // Replace with actual WhatsApp number

export default function TicketBooking({ onClose }: { onClose?: () => void }) {
  const [form, setForm] = useState({
    name: '',
    from: '',
    to: '',
    date: '',
    passengers: '1',
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.from || !form.to) {
      setError('Please fill your name, departure and destination.');
      return;
    }
    setIsSubmitting(true);
    const msg = encodeURIComponent(
      `✈️ *Flight / Trip Booking Request*\n` +
      `━━━━━━━━━━━━━━━━━━\n\n` +
      `👤 *Name:* ${form.name}\n` +
      `🛫 *From:* ${form.from}\n` +
      `🛬 *To:* ${form.to}\n` +
      `📅 *Travel Date:* ${form.date || 'Flexible'}\n` +
      `👥 *Passengers:* ${form.passengers}\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `_Sent via Musaada Tourism & Travel_`
    );
    setTimeout(() => {
      setIsSubmitting(false);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
      setForm({ name: '', from: '', to: '', date: '', passengers: '1' });
    }, 500);
  };

  return (
    <div
      className="rounded-2xl border border-white/12 px-5 py-4"
      style={{
        background: 'rgba(5,8,20,0.75)',
        backdropFilter: 'blur(28px)',
        WebkitBackdropFilter: 'blur(28px)',
        boxShadow: '0 -4px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
      }}
    >

      {/* Label row */}
      <div className="flex items-center gap-3 mb-3">
        <Search className="w-3.5 h-3.5 text-[#C8A45C]" />
        <span className="font-heading text-[9px] tracking-[0.35em] uppercase text-white/40 font-semibold">
          Flight Ticket Booking
        </span>
        <div className="flex-1 h-[1px] bg-white/8" />
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/50 transition-colors hover:border-white/35 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 items-end">

          {/* Name */}
          <Field icon={User} label="Name" name="name" type="text" placeholder="Your Name" value={form.name} onChange={handleChange} />

          {/* From */}
          <Field icon={PlaneTakeoff} label="From" name="from" type="text" placeholder="Departure City" value={form.from} onChange={handleChange} />

          {/* To */}
          <Field icon={PlaneLanding} label="To" name="to" type="text" placeholder="Destination" value={form.to} onChange={handleChange} />

          {/* Date */}
          <Field icon={CalendarDays} label="Date" name="date" type="date" placeholder="" value={form.date} onChange={handleChange} />

          {/* Passengers */}
          <div className="space-y-1">
            <label className="flex items-center gap-1.5 font-heading text-[8px] tracking-widest uppercase text-white/40 font-semibold">
              <Users className="w-2.5 h-2.5 text-[#C8A45C]" />
              Passengers
            </label>
            <select
              name="passengers"
              value={form.passengers}
              onChange={handleChange}
              className="w-full bg-white/6 border border-white/12 hover:border-white/25 text-white/90 rounded-xl px-3 py-2.5 text-xs font-sans focus:outline-none focus:border-[#C8A45C]/50 transition-all duration-200"
              style={{ colorScheme: 'dark' }}
            >
              <option value="1">1 Person</option>
              <option value="2">2 People</option>
              <option value="3-5">3 – 5 People</option>
              <option value="6+">6+ (Group)</option>
            </select>
          </div>

          {/* Submit */}
          <div className="space-y-1">
            <label className="font-heading text-[8px] text-transparent select-none">‎</label>
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-xl px-4 py-2.5 text-[10px] font-heading font-semibold tracking-widest uppercase transition-colors duration-200 cursor-pointer disabled:opacity-60 shadow-lg"
              style={{ boxShadow: '0 4px 20px rgba(37,211,102,0.3)' }}
            >
              {isSubmitting ? (
                <span className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
              ) : (
                <>
                  <MessageCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Book Now</span>
                </>
              )}
            </motion.button>
          </div>

        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-red-400 text-[10px] font-sans mt-2.5 text-center"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}

// Reusable input field
function Field({
  icon: Icon,
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
}: {
  icon: React.ComponentType<any>;
  label: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="space-y-1">
      <label className="flex items-center gap-1.5 font-heading text-[8px] tracking-widest uppercase text-white/40 font-semibold">
        <Icon className="w-2.5 h-2.5 text-[#C8A45C]" />
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-white/6 border border-white/12 hover:border-white/25 text-white/90 placeholder:text-white/25 rounded-xl px-3 py-2.5 text-xs font-sans focus:outline-none focus:border-[#C8A45C]/50 focus:bg-white/10 transition-all duration-200"
        style={{ colorScheme: 'dark' }}
      />
    </div>
  );
}
