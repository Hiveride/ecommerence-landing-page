import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { X, Star, ShoppingBag, Plus, Minus, Check, ShieldCheck } from 'lucide-react';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useShop();

  if (!quickViewProduct) return null;

  const [selectedSize, setSelectedSize] = useState(
    quickViewProduct.sizes ? quickViewProduct.sizes[0] : 'M'
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(quickViewProduct, selectedSize, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-3xl overflow-hidden border border-zinc-200 shadow-2xl relative my-8 text-zinc-900">
        
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 bg-zinc-100 text-zinc-700 hover:bg-orange-500 hover:text-white p-2 rounded-full z-10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Product Image */}
          <div className="relative aspect-[4/5] bg-zinc-100">
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover"
            />
            {quickViewProduct.tag && (
              <span className="absolute top-4 left-4 bg-orange-500 text-white font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow">
                {quickViewProduct.tag}
              </span>
            )}
          </div>

          {/* Product Info */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase font-extrabold text-orange-500 tracking-widest">
                {quickViewProduct.category}
              </span>

              <h3 className="text-xl sm:text-2xl font-black uppercase text-zinc-900 mt-1 mb-3 leading-tight">
                {quickViewProduct.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-bold text-zinc-500">
                  {quickViewProduct.rating} ({quickViewProduct.reviewsCount} customer reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-black text-zinc-900">
                  ₹{quickViewProduct.price}
                </span>
                {quickViewProduct.originalPrice && (
                  <span className="text-base text-zinc-400 line-through font-medium">
                    ₹{quickViewProduct.originalPrice}
                  </span>
                )}
                <span className="text-xs font-extrabold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  Save ₹{quickViewProduct.originalPrice - quickViewProduct.price}
                </span>
              </div>

              <p className="text-xs text-zinc-600 leading-relaxed mb-6">
                {quickViewProduct.description}
              </p>

              {/* Size Selector */}
              {quickViewProduct.sizes && (
                <div className="mb-6">
                  <label className="block text-xs font-extrabold uppercase text-zinc-400 mb-2">
                    Select Size:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-black transition-all ${
                          selectedSize === sz
                            ? 'bg-orange-500 text-white border-orange-500 shadow-md'
                            : 'border-zinc-300 text-zinc-700 hover:border-orange-500'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Picker */}
              <div className="mb-6">
                <label className="block text-xs font-extrabold uppercase text-zinc-400 mb-2">
                  Quantity:
                </label>
                <div className="flex items-center gap-3 w-fit border border-zinc-300 rounded-xl p-1 bg-zinc-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 text-zinc-500 hover:text-orange-500"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-extrabold text-sm px-3">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1 text-zinc-500 hover:text-orange-500"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-zinc-100">
              <button
                onClick={handleAdd}
                className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/20 active:scale-95'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4 animate-bounce" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart (₹{quickViewProduct.price * quantity})</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-400 font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
                <span>100% Authentic Freakz Streetwear • 7 Days Exchange</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
