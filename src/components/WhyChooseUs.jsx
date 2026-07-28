import React from 'react';
import { ShieldCheck, Tag, Sparkles, ShoppingCart, Lock, Truck, Headphones, ThumbsUp } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      title: "Premium Quality Fabrics",
      desc: "Combed 240+ GSM cotton, pre-shrunk, breathable weaves built to last.",
      icon: ShieldCheck,
      color: "text-orange-500 bg-orange-500/10"
    },
    {
      title: "Affordable Prices",
      desc: "Direct-to-consumer pricing starting at ₹499 without middleman markups.",
      icon: Tag,
      color: "text-amber-500 bg-amber-500/10"
    },
    {
      title: "Latest Fashion Trends",
      desc: "Weekly style drops inspired by global streetwear and urban aesthetics.",
      icon: Sparkles,
      color: "text-orange-500 bg-orange-500/10"
    },
    {
      title: "Easy Shopping Experience",
      desc: "Seamless browsing, quick cart checkout, and instant order placement.",
      icon: ShoppingCart,
      color: "text-amber-500 bg-amber-500/10"
    },
    {
      title: "Secure Payments",
      desc: "Full support for UPI, GPay, Credit/Debit cards, Net Banking & Cash on Delivery.",
      icon: Lock,
      color: "text-orange-500 bg-orange-500/10"
    },
    {
      title: "Fast Delivery",
      desc: "Express shipping in Vellore and fast courier dispatched within 24 hours.",
      icon: Truck,
      color: "text-amber-500 bg-amber-500/10"
    },
    {
      title: "Friendly Customer Support",
      desc: "Dedicated staff ready to assist with sizing, orders, and outfit pairing.",
      icon: Headphones,
      color: "text-orange-500 bg-orange-500/10"
    },
    {
      title: "Customer Satisfaction",
      desc: "Over 5,000+ satisfied buyers in Vellore with 4.9-star average rating.",
      icon: ThumbsUp,
      color: "text-amber-500 bg-amber-500/10"
    }
  ];

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-white transition-colors border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 text-orange-500 font-bold text-xs uppercase tracking-widest mb-3 border border-orange-500/20">
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>The Freakz Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 uppercase">
            Why Choose <span className="text-orange-500">Freakz?</span>
          </h2>
          <p className="text-zinc-500 mt-3 text-base">
            Here is why fashion enthusiasts in Vellore prefer Freakz for their streetwear and daily casuals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-zinc-50 border border-zinc-200 hover:border-orange-300 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-extrabold text-base text-zinc-900 mb-2 group-hover:text-orange-500 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-200 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-orange-500">
                  <span>✔ Verified Promise</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
