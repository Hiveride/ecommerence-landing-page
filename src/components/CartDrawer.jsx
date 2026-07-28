import React from 'react';
import { useShop } from '../context/ShopContext';
import { X, ShoppingBag, Trash2, Plus, Minus, Tag, Check, ArrowRight } from 'lucide-react';
import CheckoutModal from './CheckoutModal';
import { useState } from 'react';

export default function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateQuantity,
    subtotal,
    discount,
    shipping,
    total,
    appliedCoupon,
    applyCoupon,
    clearCart
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput) return;
    applyCoupon(couponInput);
    setCouponInput('');
  };

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity animate-fadeIn"
          onClick={() => setIsCartOpen(false)}
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <div className="w-screen max-w-md bg-white shadow-2xl border-l border-zinc-200 flex flex-col justify-between animate-slideLeft">
            
            {/* Drawer Header */}
            <div className="p-6 border-b border-zinc-200 flex items-center justify-between bg-zinc-50">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-orange-500" />
                <h3 className="text-lg font-black uppercase text-zinc-900">
                  Your Shopping Cart ({cart.reduce((a, c) => a + c.quantity, 0)})
                </h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full text-zinc-400 hover:text-zinc-600 hover:bg-zinc-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items Scroll Container */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-white">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="flex gap-4 p-3 rounded-2xl bg-zinc-50 border border-zinc-200 relative group"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-24 object-cover rounded-xl shrink-0"
                    />

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs font-bold text-zinc-900 line-clamp-1">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.cartItemId)}
                            className="text-zinc-400 hover:text-red-500 p-1"
                            title="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] font-extrabold uppercase bg-orange-500/10 text-orange-500 px-2 py-0.5 rounded border border-orange-500/20">
                            Size: {item.size}
                          </span>
                          <span className="text-xs text-zinc-400 font-medium">
                            ₹{item.product.price}
                          </span>
                        </div>
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-zinc-200">
                        <div className="flex items-center gap-2 border border-zinc-300 rounded-lg p-0.5 bg-white">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="p-1 text-zinc-500 hover:text-orange-500"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-extrabold px-2 text-zinc-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="p-1 text-zinc-500 hover:text-orange-500"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-black text-zinc-900">
                          ₹{item.product.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <ShoppingBag className="w-16 h-16 text-zinc-300 mb-3 opacity-50" />
                  <h4 className="text-base font-bold text-zinc-900">Your cart is empty</h4>
                  <p className="text-xs text-zinc-500 mt-1 mb-4">Add your favorite streetwear and outfits!</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-5 py-2.5 rounded-xl bg-orange-500 text-white text-xs font-bold uppercase tracking-wider shadow"
                  >
                    Start Shopping
                  </button>
                </div>
              )}
            </div>

            {/* Drawer Footer & Checkout Breakdown */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-zinc-200 bg-zinc-50 space-y-4">
                
                {/* Promo Coupon Form */}
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Coupon Code (e.g. WELCOME20)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="w-full bg-white border border-zinc-300 rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-zinc-900 focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-zinc-900 text-white font-extrabold text-xs uppercase hover:bg-orange-500 transition-colors"
                  >
                    Apply
                  </button>
                </form>

                {/* Applied Coupon Tag */}
                {appliedCoupon && (
                  <div className="flex items-center justify-between text-xs bg-orange-500/10 text-orange-500 p-2.5 rounded-xl border border-orange-500/30">
                    <span className="font-bold flex items-center gap-1">
                      <Check className="w-4 h-4" /> Code {appliedCoupon} Active (20% OFF)
                    </span>
                    <button onClick={() => applyCoupon('')} className="underline text-[10px]">Remove</button>
                  </div>
                )}

                {/* Cost Breakdown */}
                <div className="space-y-1.5 text-xs text-zinc-500">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-zinc-900">₹{subtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-orange-500 font-bold">
                      <span>Discount (20%)</span>
                      <span>-₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Estimated Shipping</span>
                    <span>{shipping === 0 ? <strong className="text-emerald-500">FREE</strong> : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-base font-black text-zinc-900 pt-2 border-t border-zinc-200">
                    <span>Total Amount</span>
                    <span className="text-orange-500">₹{total}</span>
                  </div>
                </div>

                {/* Checkout Trigger */}
                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600 text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-orange-500/30 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>
            )}

          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal onClose={() => setIsCheckoutOpen(false)} />
      )}
    </>
  );
}
