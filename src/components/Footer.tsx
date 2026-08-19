import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import Logo from './ui/Logo';

const WHATSAPP_NUMBER = '919876543210'; // Replace with actual number

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAFAFA] border-t border-[#ECECEC] pt-20 pb-10 text-[#111111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16 border-b border-[#ECECEC]">

          {/* Company Bio Info */}
          <div className="space-y-6">
            <div className="flex items-center select-none">
              <Logo className="h-8 w-auto" />
            </div>
            <p className="font-sans text-xs leading-relaxed text-[#666666] max-w-xs">
              Crafting extraordinary journeys with class, style, and absolute comfort. Explore premium curated travel experiences globally.
            </p>
            {/* WhatsApp only */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all duration-300 text-[10px] font-heading font-semibold tracking-wider uppercase"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-heading text-xs font-semibold tracking-widest uppercase text-[#111111]">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['Destinations', 'Packages', 'Services', 'Gallery', 'FAQ', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="font-sans text-xs text-[#666666] hover:text-[#111111] hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="font-heading text-xs font-semibold tracking-widest uppercase text-[#111111]">
              Our Services
            </h4>
            <ul className="space-y-3">
              {[
                'Visa Services',
                'Hajj & Umrah Services',
                'Corporate Travel',
                'Luxury Tour Packages',
                'Custom Travel Planners',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="font-sans text-xs text-[#666666] hover:text-[#111111] hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h4 className="font-heading text-xs font-semibold tracking-widest uppercase text-[#111111]">
              Contact Us
            </h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-[#C8A45C] mt-0.5 flex-shrink-0" />
                <p className="font-sans text-xs text-[#666666] leading-relaxed">
                  Musaada Tourism & Travel LLP<br />
                  Yamuna Arcade, Kallai Road,<br />
                  Calicut – 673002, Kerala, India
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[#C8A45C] flex-shrink-0" />
                <div className="font-sans text-xs text-[#666666]">
                  <div>+91 61 999 444</div>
                  <div>0495 4050509</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[#C8A45C] flex-shrink-0" />
                <a href="mailto:musaadatourism@gmail.com" className="font-sans text-xs text-[#666666] hover:text-[#111111] transition-colors">
                  musaadatourism@gmail.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 space-y-4 md:space-y-0 text-center md:text-left">
          <p className="font-sans text-[10px] text-[#999999] tracking-wider uppercase">
            &copy; {currentYear} Musaada Tourism & Travel Services LLP. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-[10px] text-[#999999] tracking-wider uppercase">
            <a href="#" className="hover:text-[#111111] transition-colors">Privacy Policy</a>
            <span>&bull;</span>
            <a href="#" className="hover:text-[#111111] transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
