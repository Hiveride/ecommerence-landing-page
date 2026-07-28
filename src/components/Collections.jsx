import React from 'react';
import { CATEGORIES } from '../data/products';
import { ArrowRight, Tag } from 'lucide-react';
import CategoryIcon from './CategoryIcon';

export default function Collections({ onSelectCategory }) {
  const collectionList = CATEGORIES.filter(c => c.id !== 'all');

  const categoryImages = {
    "T-Shirts": "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800",
    "Shirts": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=800",
    "Jeans": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800",
    "Cargo Pants": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=800",
    "Hoodies": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800",
    "Accessories": "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800"
  };

  const handleClickCategory = (catId) => {
    onSelectCategory(catId);
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="collections" className="py-20 lg:py-28 bg-zinc-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 text-orange-500 font-bold text-xs uppercase tracking-widest mb-3 border border-orange-500/20">
              <Tag className="w-3.5 h-3.5" />
              <span>Explore Categories</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 uppercase">
              Our <span className="text-orange-500">Collections</span>
            </h2>
            <p className="text-zinc-600 mt-2 text-base max-w-xl">
              Curated menswear for every occasion — from street-ready cargo fits to classic Oxford shirts.
            </p>
          </div>

          <a
            href="#products"
            className="inline-flex items-center gap-2 font-bold text-sm text-orange-500 hover:text-orange-600 uppercase tracking-wider group"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* 6 Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {collectionList.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleClickCategory(cat.id)}
              className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 border border-zinc-200 flex flex-col justify-between p-8"
            >
              {/* Background Image with Zoom & Dark Gradient */}
              <div className="absolute inset-0 z-0">
                <img
                  src={categoryImages[cat.name]}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
              </div>

              {/* Category Icon Badge */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="p-3.5 bg-white/90 backdrop-blur-md text-orange-500 rounded-2xl border border-orange-200 shadow-lg">
                  <CategoryIcon categoryId={cat.id} className="w-6 h-6" />
                </div>
                <span className="bg-orange-500 text-white text-xs font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow">
                  From {cat.startPrice}
                </span>
              </div>

              {/* Category Details at Bottom */}
              <div className="relative z-10">
                <p className="text-xs uppercase tracking-widest font-extrabold text-orange-400 mb-1">
                  {cat.sub || "Men's Collection"}
                </p>
                <h3 className="text-2xl font-black text-white group-hover:text-orange-400 transition-colors uppercase tracking-tight flex items-center justify-between">
                  <span>{cat.name}</span>
                  <ArrowRight className="w-5 h-5 text-white opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
