import React, { useState } from 'react';
import { FAQS } from '../data/products';
import { HelpCircle, ChevronDown, CheckCircle } from 'lucide-react';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-zinc-50 transition-colors border-t border-zinc-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 text-orange-500 font-bold text-xs uppercase tracking-widest mb-3 border border-orange-500/20">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 uppercase">
            Frequently Asked <span className="text-orange-500">Questions</span>
          </h2>
          <p className="text-zinc-500 mt-2 text-base">
            Find answers regarding home delivery, exchange policy, payment methods, and size availability.
          </p>
        </div>

        {/* Accordion FAQ List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-zinc-200 overflow-hidden transition-all duration-300 shadow-sm hover:border-orange-200"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-extrabold text-base sm:text-lg text-zinc-900 hover:text-orange-500 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center text-xs shrink-0 font-black">
                      0{idx + 1}
                    </span>
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-orange-500 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-sm sm:text-base text-zinc-600 border-t border-zinc-100 animate-fadeIn space-y-3">
                    <p className="leading-relaxed">{faq.a}</p>

                    {/* Enhanced visual pill options for payment & sizes */}
                    {idx === 2 && (
                      <div className="pt-2 flex flex-wrap gap-2">
                        {['UPI (GPay / PhonePe / Paytm)', 'Credit Card', 'Debit Card', 'Net Banking', 'Cash on Delivery (COD)'].map((mode) => (
                          <span key={mode} className="text-xs font-bold bg-zinc-50 text-zinc-800 px-3 py-1.5 rounded-lg border border-zinc-200 flex items-center gap-1">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> {mode}
                          </span>
                        ))}
                      </div>
                    )}

                    {idx === 3 && (
                      <div className="pt-2 flex flex-wrap gap-2">
                        {['S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                          <span key={sz} className="text-xs font-black bg-orange-500/10 text-orange-500 px-4 py-1.5 rounded-lg border border-orange-500/30">
                            Size {sz}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
