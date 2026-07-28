import React from 'react';
import { CheckCircle2, Sparkles, MapPin, Clock, Star } from 'lucide-react';

export default function AboutUs() {
  const highlights = [
    "Premium Quality Fabrics",
    "Affordable Prices",
    "Latest Fashion Trends",
    "Friendly Customer Service",
    "New Arrivals Every Week"
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white border-y border-zinc-200 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Store Visual & Stats Card */}
          <div className="lg:col-span-6 relative">
            
            {/* Main Visual Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-zinc-200 group">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000"
                alt="Freakz Fashion Store Interior Vellore"
                className="w-full h-[450px] sm:h-[550px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/50 via-zinc-950/10 to-transparent" />

              {/* Floating Badge 1: Store Location */}
              <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md text-zinc-900 px-4 py-2.5 rounded-2xl border border-orange-200 flex items-center gap-2 shadow-lg">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider">Heart of Vellore</span>
              </div>

              {/* Floating Badge 2: Store Hours & Rating */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md text-zinc-900 p-5 rounded-2xl border border-zinc-200 flex items-center justify-between shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center font-black text-xl">
                    4.9
                  </div>
                  <div>
                    <div className="flex text-amber-400 text-xs">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-zinc-600 font-semibold mt-0.5">Customer Satisfaction</p>
                  </div>
                </div>

                <div className="text-right border-l border-zinc-200 pl-4">
                  <span className="text-[10px] text-orange-500 uppercase tracking-widest font-bold block">Open Daily</span>
                  <span className="text-xs text-zinc-800 font-bold flex items-center gap-1 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-zinc-400 inline" /> 10 AM - 10 PM
                  </span>
                </div>
              </div>
            </div>

            {/* Background Accent Frame */}
            <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-gradient-to-br from-orange-500/15 to-amber-500/10 rounded-full blur-3xl -z-10" />
          </div>

          {/* Right Column: About Narrative & Checkmarks */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Section Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 text-orange-500 font-bold text-xs uppercase tracking-widest mb-4 w-fit border border-orange-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About Freakz</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 mb-6 leading-tight">
              Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">Freakz</span>
            </h2>

            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed mb-6">
              <strong>Freakz</strong> is a modern fashion clothing store located in the heart of <strong>Vellore</strong>. We bring stylish, premium-quality, and affordable fashion for every occasion. Whether you're looking for casual wear, streetwear, or the latest fashion trends, Freakz has the perfect collection to elevate your wardrobe.
            </p>

            <p className="text-sm text-zinc-500 leading-relaxed mb-8">
              Founded with a passion for bold style and unmatched comfort, our mission is simple: empower everyone to express themselves through high-grade fabrics, custom streetwear fits, and weekly fresh arrivals.
            </p>

            {/* Checklist items with Orange Check icons */}
            <div className="space-y-3 mb-8">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-200 shadow-sm hover:border-orange-300 transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                  <span className="text-sm sm:text-base font-bold text-zinc-800">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-zinc-200 flex items-center justify-between">
              <div>
                <p className="text-xs text-zinc-500">Visit Store At</p>
                <p className="text-sm font-bold text-zinc-900">Officer's Line, Anna Salai, Vellore</p>
              </div>
              <a
                href="#store-info"
                className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-orange-500/20"
              >
                Get Directions
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
