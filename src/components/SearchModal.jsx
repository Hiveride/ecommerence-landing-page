import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { useShop } from '../context/ShopContext';
import { Search, X, ShoppingBag, Eye } from 'lucide-react';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const { addToCart, setQuickViewProduct } = useShop();

  if (!isOpen) return null;

  const results = query.trim() === ''
    ? []
    : PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/50 backdrop-blur-md animate-fadeIn">
      <div className="bg-white w-full max-w-2xl rounded-3xl p-6 border border-zinc-200 shadow-2xl relative">
        
        {/* Search Header */}
        <div className="flex items-center gap-3 border-b border-zinc-200 pb-4 mb-4">
          <Search className="w-5 h-5 text-orange-500" />
          <input
            type="text"
            autoFocus
            placeholder="Search oversized tees, cargo pants, denim jackets..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-base font-bold text-zinc-900 focus:outline-none placeholder:text-zinc-400"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto space-y-3">
          {query.trim() === '' ? (
            <div className="py-8 text-center text-xs text-zinc-400 font-medium">
              Start typing to search Freakz fashion catalog...
            </div>
          ) : results.length > 0 ? (
            results.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between p-3 rounded-2xl bg-zinc-50 border border-zinc-200 hover:border-orange-400 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img src={product.image} alt={product.name} className="w-12 h-14 object-cover rounded-xl" />
                  <div>
                    <span className="text-[10px] uppercase font-bold text-orange-500">{product.category}</span>
                    <h5 className="font-bold text-sm text-zinc-900">{product.name}</h5>
                    <span className="text-xs font-black text-zinc-700">₹{product.price}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setQuickViewProduct(product); onClose(); }}
                    className="p-2 rounded-xl bg-zinc-100 text-zinc-700 hover:bg-orange-500 hover:text-white transition-colors"
                    title="Quick View"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => { addToCart(product, 'M'); onClose(); }}
                    className="px-3 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider shadow"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="py-8 text-center text-xs text-zinc-400">
              No matching products found for "{query}".
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
