import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { X, CreditCard, ShieldCheck, Truck, Check, Smartphone, Landmark, Banknote } from 'lucide-react';
import OrderSuccessModal from './OrderSuccessModal';

export default function CheckoutModal({ onClose }) {
  const { cart, total, subtotal, discount, shipping, clearCart, setIsCartOpen, showToast } = useShop();

  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: 'Vellore',
    pincode: '632001'
  });

  const [completedOrder, setCompletedOrder] = useState(null);

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      showToast('Please fill out all required fields', 'error');
      return;
    }

    const orderObj = {
      orderId: `FRK-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: formData.name,
      phone: formData.phone,
      email: formData.email,
      address: `${formData.address}, ${formData.city} - ${formData.pincode}`,
      items: [...cart],
      totalAmount: total,
      subtotal,
      discount,
      shipping,
      paymentMethod,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setCompletedOrder(orderObj);
    clearCart();
    showToast(`Order #${orderObj.orderId} placed successfully!`, 'success');
  };

  if (completedOrder) {
    return (
      <OrderSuccessModal
        order={completedOrder}
        onClose={() => {
          setCompletedOrder(null);
          onClose();
          setIsCartOpen(false);
        }}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-3xl p-6 sm:p-8 border border-zinc-200 shadow-2xl relative my-8">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 p-2 rounded-full"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="mb-6">
          <h3 className="text-2xl font-black uppercase text-zinc-900 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-orange-500" />
            <span>Secure Checkout</span>
          </h3>
          <p className="text-xs text-zinc-500 mt-1">Complete your order details below.</p>
        </div>

        <form onSubmit={handleSubmitOrder} className="space-y-6">
          
          {/* Section 1: Delivery Information */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-orange-500 mb-3 border-b border-zinc-200 pb-2">
              1. Customer & Shipping Address
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-zinc-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-zinc-700 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 95007 03290"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold uppercase text-zinc-700 mb-1">
                  Delivery Address *
                </label>
                <input
                  type="text"
                  required
                  placeholder="House/Door No, Street Name, Area..."
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-zinc-700 mb-1">
                  City
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-zinc-700 mb-1">
                  Pincode
                </label>
                <input
                  type="text"
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Payment Method Selection */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-orange-500 mb-3 border-b border-zinc-200 pb-2">
              2. Select Payment Method
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: 'UPI', label: 'UPI (GPay/PhonePe)', icon: Smartphone },
                { id: 'Card', label: 'Credit/Debit Card', icon: CreditCard },
                { id: 'NetBanking', label: 'Net Banking', icon: Landmark },
                { id: 'COD', label: 'Cash on Delivery', icon: Banknote },
              ].map((pm) => {
                const Icon = pm.icon;
                const isSelected = paymentMethod === pm.id;
                return (
                  <button
                    type="button"
                    key={pm.id}
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`p-3 rounded-2xl border text-left flex flex-col items-center justify-center gap-2 transition-all ${
                      isSelected
                        ? 'bg-orange-500/10 border-orange-500 text-orange-500 font-extrabold shadow-sm'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-600 hover:border-zinc-400'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[11px] text-center">{pm.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Summary Box */}
          <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs text-zinc-500 font-semibold block">Total Payable</span>
              <span className="text-2xl font-black text-orange-500">₹{total}</span>
              {discount > 0 && (
                <span className="text-[10px] text-emerald-500 font-bold block">
                  (Includes ₹{discount} WELCOME20 Discount)
                </span>
              )}
            </div>

            <div className="flex gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-xl border border-zinc-300 text-xs font-bold uppercase text-zinc-700 hover:bg-zinc-100"
              >
                Back
              </button>

              <button
                type="submit"
                className="px-8 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-orange-500/30 flex-1 sm:flex-none"
              >
                Confirm & Place Order
              </button>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
}
