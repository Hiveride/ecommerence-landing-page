import React, { useState } from 'react';
import { Flame, Copy, Check, ShoppingBag, Gift } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function SpecialOffer() {
  const [copied, setCopied] = useState(false);
  const { applyCoupon, showToast, setIsCartOpen } = useShop();

  const handleCopy = () => {
    navigator.clipboard.writeText("WELCOME20");
    setCopied(true);
    applyCoupon("WELCOME20");
    showToast("Coupon WELCOME20 copied & applied!", "success");
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="special-offer" className="py-16 bg-orange-500 relative overflow-hidden border-y border-orange-400">
      
      {/* Background Lighting Effects */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-orange-400/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-amber-400/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/15 backdrop-blur-md border border-white/30 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Left Text */}
          <div className="flex-1 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 text-white text-xs font-black uppercase tracking-widest mb-4 border border-white/30 animate-pulse">
              <Flame className="w-4 h-4 text-white" />
              <span>Limited Time First Purchase Deal</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-3">
              Flat <span className="text-amber-200">20% OFF</span>
            </h2>

            <p className="text-lg sm:text-xl text-white/90 font-medium mb-6">
              On Your First Purchase at Freakz Fashion Store!
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-white/80">
              <span className="flex items-center gap-1.5"><Gift className="w-4 h-4 text-white" /> Valid on all Collections</span>
              <span>•</span>
              <span>Instant Checkout Discount</span>
              <span>•</span>
              <span>Vellore Store & Online</span>
            </div>

          </div>

          {/* Right Coupon Code Box */}
          <div className="w-full lg:w-auto flex flex-col items-center lg:items-end gap-4 shrink-0">
            
            <div className="w-full sm:w-80 bg-white p-4 rounded-2xl border-2 border-dashed border-orange-300 flex items-center justify-between shadow-xl">
              <div>
                <span className="text-[10px] uppercase font-bold text-zinc-500 block tracking-widest">
                  Use Coupon Code:
                </span>
                <span className="text-2xl font-black tracking-widest text-orange-500 font-mono">
                  WELCOME20
                </span>
              </div>

              <button
                onClick={handleCopy}
                className={`px-4 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                  copied
                    ? 'bg-emerald-500 text-white'
                    : 'bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/30 active:scale-95'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Applied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex gap-3 w-full sm:w-80">
              <a
                href="#products"
                className="flex-1 py-3.5 px-6 rounded-xl bg-zinc-900 text-white font-black text-xs uppercase tracking-wider text-center shadow-lg hover:shadow-zinc-900/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop Now</span>
              </a>

              <button
                onClick={() => setIsCartOpen(true)}
                className="py-3.5 px-4 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs uppercase border border-white/30 backdrop-blur-sm"
              >
                View Cart
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
