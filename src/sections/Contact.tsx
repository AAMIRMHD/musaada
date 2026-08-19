import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '919876543210'; // Replace with actual WhatsApp number

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Luxury Package',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.message) {
      setError('Please fill in your name, phone number, and message.');
      return;
    }

    setIsSubmitting(true);

    const whatsappMessage = encodeURIComponent(
      `✈️ *New Enquiry — Musaada Tourism*\n` +
      `━━━━━━━━━━━━━━━━━━\n\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📧 *Email:* ${formData.email || 'Not provided'}\n` +
      `📞 *Phone:* ${formData.phone}\n` +
      `🧳 *Service Interested In:* ${formData.service}\n\n` +
      `💬 *Message:*\n${formData.message}\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `_Sent via Musaada Tourism website_`
    );

    setTimeout(() => {
      setIsSubmitting(false);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`, '_blank');
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'Luxury Package',
        message: '',
      });
    }, 500);
  };

  return (
    <section id="contact" className="py-24 bg-white border-b border-[#ECECEC]/60">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">

          {/* Left: Info & Map */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div className="space-y-6">
              <span className="font-heading text-[10px] tracking-[0.25em] text-[#C8A45C] uppercase font-semibold">
                Connect With Us
              </span>
              <h2 className="text-3xl md:text-5xl font-light font-serif tracking-tight text-[#111111] leading-tight">
                Plan Your Next Voyage
              </h2>
              <p className="text-xs md:text-sm text-[#666666] leading-relaxed font-sans font-light">
                Whether you need a custom vacation, pilgrimage reservations, visa help, or corporate travel planning, our advisors are here to assist.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4 text-xs text-[#666666]">
              <div className="flex items-center space-x-3.5">
                <div className="w-8 h-8 rounded-full bg-[#FAFAFA] border border-[#ECECEC] flex items-center justify-center text-[#C8A45C]">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span>Yamuna Arcade, Kallai Road, Calicut – 673002, Kerala</span>
              </div>
              <div className="flex items-center space-x-3.5">
                <div className="w-8 h-8 rounded-full bg-[#FAFAFA] border border-[#ECECEC] flex items-center justify-center text-[#C8A45C]">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span>+91 61 999 444 | 0495 4050509</span>
              </div>
              <div className="flex items-center space-x-3.5">
                <div className="w-8 h-8 rounded-full bg-[#FAFAFA] border border-[#ECECEC] flex items-center justify-center text-[#C8A45C]">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span>musaadatourism@gmail.com</span>
              </div>
            </div>

            {/* Google Map */}
            <div className="h-64 rounded-3xl overflow-hidden border border-[#ECECEC] relative bg-[#FAFAFA]">
              <iframe
                title="Musaada Office Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.1118181674483!2d75.78768007584145!3d11.241908450228308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65935af864197%3A0x67399589a037dfc!2sYamuna%20Arcade%2C%20Kallai%20Rd%2C%20Chalappuram%2C%20Kozhikode%2C%20Kerala%20673002!5e0!3m2!1sen!2sin!4v1713400000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Form Panel */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 md:p-12 rounded-[32px] bg-[#FAFAFA] border border-[#ECECEC] shadow-sm h-full flex flex-col justify-center"
            >
              {/* Form header */}
              <div className="mb-8 space-y-1">
                <h3 className="font-serif text-2xl font-bold text-[#111111]">Send an Enquiry</h3>
                <p className="text-xs text-[#999999] font-sans">
                  Fill in the details below and we'll reply on WhatsApp instantly.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="font-heading text-[10px] tracking-wider uppercase text-[#111111] font-semibold">
                      Your Name <span className="text-[#C8A45C]">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Ahmed Al Rashid"
                      className="w-full px-5 py-3.5 rounded-2xl bg-white border border-[#ECECEC] text-sm focus:outline-none focus:border-[#C8A45C] focus:ring-1 focus:ring-[#C8A45C] transition-all duration-300 font-sans font-light placeholder:text-[#999999]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="font-heading text-[10px] tracking-wider uppercase text-[#111111] font-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. ahmed@example.com"
                      className="w-full px-5 py-3.5 rounded-2xl bg-white border border-[#ECECEC] text-sm focus:outline-none focus:border-[#C8A45C] focus:ring-1 focus:ring-[#C8A45C] transition-all duration-300 font-sans font-light placeholder:text-[#999999]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="font-heading text-[10px] tracking-wider uppercase text-[#111111] font-semibold">
                      WhatsApp / Phone <span className="text-[#C8A45C]">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full px-5 py-3.5 rounded-2xl bg-white border border-[#ECECEC] text-sm focus:outline-none focus:border-[#C8A45C] focus:ring-1 focus:ring-[#C8A45C] transition-all duration-300 font-sans font-light placeholder:text-[#999999]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="font-heading text-[10px] tracking-wider uppercase text-[#111111] font-semibold">
                      Service Interested In
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 rounded-2xl bg-white border border-[#ECECEC] text-sm focus:outline-none focus:border-[#C8A45C] focus:ring-1 focus:ring-[#C8A45C] transition-all duration-300 font-sans font-light text-[#666666]"
                    >
                      <option value="Luxury Package">Luxury Tour Package</option>
                      <option value="Visa Assistance">Visa Assistance Desk</option>
                      <option value="Hajj & Umrah">Hajj & Umrah Pilgrimage</option>
                      <option value="Corporate Desk">Corporate Business Travel</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="font-heading text-[10px] tracking-wider uppercase text-[#111111] font-semibold">
                    Your Message <span className="text-[#C8A45C]">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about the journey you have in mind..."
                    className="w-full px-5 py-3.5 rounded-2xl bg-white border border-[#ECECEC] text-sm focus:outline-none focus:border-[#C8A45C] focus:ring-1 focus:ring-[#C8A45C] transition-all duration-300 font-sans font-light placeholder:text-[#999999] resize-none"
                  />
                </div>

                {error && (
                  <p className="text-red-500 text-xs font-sans font-medium">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-8 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-button text-xs tracking-widest uppercase font-semibold transition-all duration-300 cursor-pointer active:scale-[0.98] disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  ) : (
                    <>
                      <MessageCircle className="w-4 h-4 flex-shrink-0" />
                      <span>Send via WhatsApp</span>
                    </>
                  )}
                </button>
                <p className="text-center text-[10px] text-[#999999] font-sans">
                  Your details will be sent directly to our team on WhatsApp.
                </p>
              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
