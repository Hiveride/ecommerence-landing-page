import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/products';
import { Camera, Maximize2, X } from 'lucide-react';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeLightbox, setActiveLightbox] = useState(null);

  const categories = ['All', 'Fashion Banner', 'Store Interior', "Men's Collection", 'New Arrivals', 'Accessories'];

  const filteredGallery = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white transition-colors border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 text-orange-500 font-bold text-xs uppercase tracking-widest mb-3 border border-orange-500/20">
            <Camera className="w-3.5 h-3.5" />
            <span>Visual Tour</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 uppercase">
            Store <span className="text-orange-500">Gallery</span>
          </h2>
          <p className="text-zinc-500 mt-2 text-base">
            Take a look inside Freakz Vellore — our modern store layout, curated menswear displays, and flagship banners.
          </p>
        </div>

        {/* Gallery Category Filter Buttons */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 border border-zinc-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveLightbox(item)}
              className="group relative h-72 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 border border-zinc-200"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-95 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent opacity-70 group-hover:opacity-85 transition-opacity" />

              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-xl text-zinc-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Maximize2 className="w-4 h-4 text-orange-500" />
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] uppercase font-black tracking-widest text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded-md border border-orange-500/20 mb-2 inline-block">
                  {item.category}
                </span>
                <h3 className="text-lg font-black text-white group-hover:text-orange-400 transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setActiveLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden border border-zinc-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveLightbox(null)}
              className="absolute top-4 right-4 bg-zinc-100 text-zinc-800 hover:bg-orange-500 hover:text-white p-2 rounded-full z-10 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <img
              src={activeLightbox.image}
              alt={activeLightbox.title}
              className="w-full max-h-[75vh] object-cover"
            />

            <div className="p-6 bg-white text-zinc-900 flex items-center justify-between border-t border-zinc-100">
              <div>
                <span className="text-xs uppercase font-extrabold text-orange-500">
                  {activeLightbox.category}
                </span>
                <h3 className="text-xl font-black text-zinc-900">{activeLightbox.title}</h3>
              </div>
              <span className="text-xs text-zinc-400">Freakz Fashion Store • Vellore</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
