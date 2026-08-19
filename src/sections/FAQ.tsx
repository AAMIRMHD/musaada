import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: 1,
    question: 'What makes Musaada different from standard travel agencies?',
    answer: 'Musaada is a luxury travel atelier. We customize every single detail of your journey, maintain direct relationships with elite five-star hotel properties, and provide personal concierge access to make your travel seamless and exquisite.',
  },
  {
    id: 2,
    question: 'How does your global visa assistance service work?',
    answer: 'Our dedicated visa specialists handle appointment scheduling, verify financial and personal documents, arrange matching hotel vouchers and flight itineraries, and manage portal uploads to maximize approval probability.',
  },
  {
    id: 3,
    question: 'Are the Hajj & Umrah packages fully customizable?',
    answer: 'Yes, we specialize in premium bespoke pilgrimage packages. You can choose from top-tier hotels near the Haram (e.g., Fairmont, Oberoi), VIP private transfers, and special scholarly guides to accompany you.',
  },
  {
    id: 4,
    question: 'Do you manage business corporate travel and incentive programs?',
    answer: 'Absolutely. Our corporate MICE desk handles executive travel logistics, flight ticketing in Business/First-class, premium conference spaces, and high-end incentive reward programs for global enterprises.',
  },
  {
    id: 5,
    question: 'How can I initiate the bespoke trip design process?',
    answer: 'Simply click "Book Journey" to send an inquiry or fill out our contact form. A dedicated travel relations manager will reach out within 24 hours to schedule a consultation and begin drafting your bespoke proposal.',
  },
];

export default function FAQ() {
  const [activeId, setActiveId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-white border-b border-[#ECECEC]/60">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center mb-20 space-y-3">
          <span className="font-heading text-[10px] tracking-[0.25em] text-[#C8A45C] uppercase font-semibold">
            Questions & Answers
          </span>
          <h2 className="text-3xl md:text-5xl font-light font-serif tracking-tight text-[#111111]">
            Frequently Asked Queries
          </h2>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = activeId === faq.id;
            return (
              <div
                key={faq.id}
                className="border-b border-[#ECECEC] last:border-b-0 pb-4 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between py-4 text-left group cursor-pointer focus:outline-none"
                >
                  <span className="font-serif text-base md:text-lg text-[#111111] group-hover:text-[#C8A45C] transition-colors duration-300">
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-[#ECECEC] flex items-center justify-center text-[#666666] group-hover:text-[#C8A45C] group-hover:border-[#C8A45C] transition-all duration-300 ml-4 flex-shrink-0">
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="font-sans text-xs md:text-sm text-[#666666] leading-relaxed pt-2 pb-4 font-light max-w-3xl">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
