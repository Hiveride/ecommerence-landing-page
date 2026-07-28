import React from 'react';
import { ShoppingBag, PhoneCall, ShieldCheck, Truck, Award, ArrowRight, Flame } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[95vh] lg:min-h-screen flex items-center justify-center bg-gradient-to-b from-zinc-100 via-zinc-50 to-white overflow-hidden">
      
      {/* Soft warm background fashion texture */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000"
          alt="Freakz Men's Fashion Banner"
          className="w-full h-full object-cover object-center opacity-10 scale-105 transform hover:scale-100 transition-transform duration-1000"
        />
        {/* Soft lighting overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-zinc-50/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-transparent to-white/80" />
      </div>

      {/* Decorative Orange & Red Ambient Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-400/15 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-28 text-center flex flex-col items-center justify-center">
        
        {/* Top Fashion Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-orange-300/80 text-orange-600 text-xs sm:text-sm font-extrabold tracking-widest uppercase mb-8 shadow-xl shadow-orange-500/10 backdrop-blur-md hover:scale-105 transition-transform">
          <Flame className="w-4 h-4 text-red-600 animate-bounce" />
          <span>VELLORE'S OFFICIAL FREAKZ FASHION STORE</span>
        </div>

        {/* HERO PROMINENT BRAND LOGO DISPLAY */}
        <div className="w-full max-w-4xl mx-auto mb-8 flex flex-col items-center justify-center">
          
          {/* Authentic Freakz Gothic Logo Image */}
          <div className="relative group cursor-pointer">
            
            {/* Glowing Accent Ring */}
            <div className="absolute inset-0 bg-red-500/10 rounded-3xl blur-2xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>

          {/* Styled Gothic Vector Backup for Crisp Display */}
          <div className="mt-2 flex items-center justify-center gap-1 sm:gap-2">
            <span className="text-3xl sm:text-6xl lg:text-7xl font-gothic text-zinc-900 tracking-wider">
              freak
            </span>
            {/* Bold Red Star Icon */}
            <svg className="w-8 h-8 sm:w-14 sm:h-14 lg:w-16 lg:h-16 text-red-600 fill-current animate-pulse drop-shadow-md" viewBox="0 0 24 24">
              <path d="M12 1.7L15.09 8.26L22.27 9.27L17.07 14.34L18.3 21.49L12 18.1L5.7 21.49L6.93 14.34L1.73 9.27L8.91 8.26L12 1.7Z" />
            </svg>
            <span className="text-3xl sm:text-6xl lg:text-7xl font-gothic text-zinc-900 tracking-wider">
              z
            </span>
          </div>

        </div>

        {/* Main Tagline */}
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 mb-6 max-w-4xl leading-tight">
          Wear Your Style. <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-500 to-amber-500">Own Your Confidence.</span>
        </h2>

        {/* Sub-tagline */}
        <p className="text-sm sm:text-lg lg:text-xl text-zinc-600 font-bold max-w-3xl mb-10 leading-relaxed">
          Premium Men's Fashion <span className="text-red-500 font-bold">•</span> Casual Wear <span className="text-red-500 font-bold">•</span> Streetwear <span className="text-red-500 font-bold">•</span> Oversized Fits
        </p>

        {/* Call To Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16">
          
          <a
            href="#products"
            className="w-full sm:w-auto px-9 py-4 rounded-2xl bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 text-white font-black text-sm tracking-wider uppercase shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 group"
          >
            <ShoppingBag className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span>Shop Bestsellers</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#store-info"
            className="w-full sm:w-auto px-9 py-4 rounded-2xl bg-white hover:bg-zinc-50 text-zinc-900 font-black text-sm tracking-wider uppercase border-2 border-zinc-200 hover:border-orange-500 shadow-md hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            <PhoneCall className="w-5 h-5 text-orange-500" />
            <span>Contact Store</span>
          </a>

        </div>

        {/* Trust Badges Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl border-t border-zinc-200/80 pt-10 text-left">
          
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-zinc-200 shadow-md hover:border-orange-400 hover:shadow-lg transition-all">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-zinc-900">100% Original Fabric</h4>
              <p className="text-xs text-zinc-500 font-medium">Premium GSM & Stitching</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-zinc-200 shadow-md hover:border-orange-400 hover:shadow-lg transition-all">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-zinc-900">Express Local Shipping</h4>
              <p className="text-xs text-zinc-500 font-medium">Same-Day Vellore Dispatch</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-zinc-200 shadow-md hover:border-orange-400 hover:shadow-lg transition-all">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-zinc-900">5,000+ Happy Customers</h4>
              <p className="text-xs text-zinc-500 font-medium">Rated 4.9 Stars in Vellore</p>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
