import React from 'react';
import { CheckCircle, ShoppingBag, MapPin, Printer, X, Sparkles } from 'lucide-react';

export default function OrderSuccessModal({ order, onClose }) {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="bg-white w-full max-w-xl rounded-3xl p-6 sm:p-8 border border-zinc-200 shadow-2xl relative my-8 text-zinc-900">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 p-2 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 mx-auto flex items-center justify-center mb-3 animate-bounce">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-black uppercase tracking-tight">Order Confirmed!</h3>
          <p className="text-xs text-zinc-500 mt-1">Thank you for shopping at Freakz Vellore.</p>
        </div>

        {/* Receipt Details Box */}
        <div className="bg-zinc-50 p-5 rounded-2xl border border-zinc-200 space-y-4 text-xs mb-6">
          
          <div className="flex justify-between items-center border-b border-zinc-200 pb-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-zinc-400 block">Order Reference</span>
              <span className="font-mono text-sm font-black text-orange-500">{order.orderId}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-zinc-400 block">Date & Time</span>
              <span className="font-semibold text-zinc-700">{order.date}</span>
            </div>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Customer & Shipping Info</span>
            <p className="font-bold text-zinc-800">{order.customerName} ({order.phone})</p>
            <p className="text-zinc-500 font-medium flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-orange-500 shrink-0" /> {order.address}
            </p>
          </div>

          {/* Ordered Items */}
          <div>
            <span className="text-[10px] uppercase font-bold text-zinc-400 block mb-2">Ordered Items</span>
            <div className="space-y-2">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-zinc-200">
                  <div className="flex items-center gap-2">
                    <img src={item.product.image} alt={item.product.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <h5 className="font-bold text-zinc-800 line-clamp-1">{item.product.name}</h5>
                      <span className="text-[10px] text-orange-500 font-bold">Size: {item.size} • Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-black text-zinc-900">₹{item.product.price * item.quantity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-zinc-200 flex justify-between items-center text-sm font-black">
            <span>Total Payable Amount ({order.paymentMethod}):</span>
            <span className="text-orange-500 text-base">₹{order.totalAmount}</span>
          </div>

        </div>

        <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/30 text-xs text-orange-500 font-semibold mb-6 flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>We'll call you at {order.phone} prior to delivery. Same-day Vellore dispatch!</span>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => window.print()}
            className="flex-1 py-3 rounded-xl border border-zinc-300 text-xs font-bold uppercase flex items-center justify-center gap-2 text-zinc-700 hover:bg-zinc-100"
          >
            <Printer className="w-4 h-4" /> Print Receipt
          </button>

          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-orange-500/20"
          >
            Continue Shopping
          </button>
        </div>

      </div>
    </div>
  );
}
