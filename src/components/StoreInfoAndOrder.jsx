import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { useShop } from '../context/ShopContext';
import { MapPin, Clock, Phone, Mail, Send, ShoppingBag, CheckCircle, Sparkles } from 'lucide-react';
import OrderSuccessModal from './OrderSuccessModal';

export default function StoreInfoAndOrder() {
  const { setCompletedOrder, showToast } = useShop();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    productId: PRODUCTS[0].id,
    quantity: 1,
    size: 'L'
  });

  const [orderModalData, setOrderModalData] = useState(null);

  const selectedProduct = PRODUCTS.find(p => p.id === Number(formData.productId)) || PRODUCTS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      showToast('Please fill in all required contact details.', 'error');
      return;
    }

    const orderReceipt = {
      orderId: `FRK-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: formData.name,
      phone: formData.phone,
      address: formData.address,
      items: [
        {
          product: selectedProduct,
          size: formData.size,
          quantity: Number(formData.quantity)
        }
      ],
      totalAmount: selectedProduct.price * Number(formData.quantity),
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      paymentMethod: 'Direct Store Order (COD / UPI)'
    };

    setOrderModalData(orderReceipt);
    showToast(`Order #${orderReceipt.orderId} submitted!`, 'success');

    // Reset form
    setFormData({
      name: '',
      phone: '',
      address: '',
      productId: PRODUCTS[0].id,
      quantity: 1,
      size: 'L'
    });
  };

  return (
    <section id="store-info" className="py-20 lg:py-28 bg-zinc-50 border-t border-zinc-200 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 text-orange-500 font-bold text-xs uppercase tracking-widest mb-3 border border-orange-500/20">
            <MapPin className="w-3.5 h-3.5" />
            <span>Visit Us & Place Direct Orders</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 uppercase">
            Store Information & <span className="text-orange-500">Order Now</span>
          </h2>
          <p className="text-zinc-600 mt-2 text-base">
            Visit our store in Vellore or fill out the quick order form below for instant home delivery!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Left Column: Store Details */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-lg space-y-6">
              
              <h3 className="text-xl font-black text-zinc-900 uppercase flex items-center gap-2 border-b border-zinc-100 pb-4">
                <Sparkles className="w-5 h-5 text-orange-500" />
                <span>Freakz Flagship Store</span>
              </h3>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-orange-500 mb-1">Address</h4>
                  <p className="text-sm font-semibold text-zinc-800 leading-relaxed">
                    No. 5, First Floor,<br />
                    Officer's Line, Anna Salai,<br />
                    Vellore, Tamil Nadu – 632001
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0 mt-1">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-orange-500 mb-1">Working Hours</h4>
                  <p className="text-sm font-semibold text-zinc-800">
                    Monday – Sunday<br />
                    <span className="text-orange-500 font-bold">10:00 AM – 10:00 PM</span>
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0 mt-1">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-orange-500 mb-1">Phone</h4>
                  <a
                    href="tel:+919500703290"
                    className="text-base font-extrabold text-zinc-900 hover:text-orange-500 transition-colors"
                  >
                    +91 95007 03290
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0 mt-1">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-orange-500 mb-1">Email</h4>
                  <a
                    href="mailto:info@freakzfashion.in"
                    className="text-sm font-semibold text-zinc-800 hover:text-orange-500"
                  >
                    info@freakzfashion.in <span className="text-[10px] text-zinc-400 font-normal">(Demo)</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Quick Note Box */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-xl">
              <h4 className="text-sm font-black uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4" /> Fast Home Delivery in Vellore
              </h4>
              <p className="text-xs opacity-90 leading-relaxed">
                Order directly using the form or WhatsApp us at +91 95007 03290 for instant sizing recommendations and same-day doorstep dispatch!
              </p>
            </div>

          </div>

          {/* Right Column: Direct Order Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-zinc-200 shadow-xl">
            
            <div className="mb-6">
              <h3 className="text-2xl font-black text-zinc-900 uppercase flex items-center gap-2">
                <ShoppingBag className="w-6 h-6 text-orange-500" />
                <span>Quick Order Form</span>
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                Select your item, quantity, and size to request an instant delivery order.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-900 focus:outline-none focus:border-orange-500"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-900 focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                  Delivery Address *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="Full street address, area, Vellore landmark..."
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-500"
                />
              </div>

              {/* Product Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                  Select Product *
                </label>
                <select
                  value={formData.productId}
                  onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-900 focus:outline-none focus:border-orange-500 cursor-pointer"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — ₹{p.price} ({p.category})
                    </option>
                  ))}
                </select>
              </div>

              {/* Quantity and Size */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-900 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                    Size
                  </label>
                  <select
                    value={formData.size}
                    onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-900 focus:outline-none focus:border-orange-500 cursor-pointer"
                  >
                    {["S", "M", "L", "XL", "XXL", "Free Size"].map((sz) => (
                      <option key={sz} value={sz}>{sz}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Calculated Total summary */}
              <div className="p-4 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-zinc-500 font-semibold block">Order Total</span>
                  <span className="text-xl font-black text-orange-500">
                    ₹{selectedProduct.price * Number(formData.quantity)}
                  </span>
                </div>
                <span className="text-xs text-emerald-500 font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                  Free Shipping Eligible
                </span>
              </div>

              {/* Submit Order Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-orange-500/30 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Place Order Now</span>
              </button>

            </form>

          </div>

        </div>

        {/* Direct Order Form & Store Details */}

      </div>

      {/* Order Confirmation Modal */}
      {orderModalData && (
        <OrderSuccessModal order={orderModalData} onClose={() => setOrderModalData(null)} />
      )}
    </section>
  );
}
