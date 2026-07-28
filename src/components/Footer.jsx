import React, { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, ArrowUp, Maximize2, ExternalLink, X } from 'lucide-react';

export default function Footer() {
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-zinc-900 text-white border-t border-zinc-800 pt-16 pb-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
            
            {/* Column 1: Brand Info */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2">
                <img
                  src="/freakz-logo.png"
                  alt="Freakz Fashion"
                  className="h-10 w-auto object-contain brightness-0 invert"
                />
              </div>

              <p className="text-orange-400 font-bold text-sm tracking-wider uppercase">
                Fashion That Defines You
              </p>

              <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
                Freakz brings premium quality, affordable streetwear, casual wear, and fashion clothing to the heart of Vellore. Express your identity with confidence.
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-3 pt-2">
                {/* Instagram SVG */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-zinc-800 border border-zinc-700 hover:border-orange-500 text-zinc-400 hover:text-orange-400 flex items-center justify-center transition-colors"
                  title="Instagram"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>

                {/* Facebook SVG */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-zinc-800 border border-zinc-700 hover:border-orange-500 text-zinc-400 hover:text-orange-400 flex items-center justify-center transition-colors"
                  title="Facebook"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.592 9 4.889V8z"/>
                  </svg>
                </a>

                {/* WhatsApp Direct */}
                <a
                  href="https://wa.me/919500703290?text=Hi%20Freakz%20Fashion!%20I%20want%20to%20inquire%20about%20your%20collection."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-all shadow-md"
                  title="WhatsApp Direct"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-black uppercase tracking-widest text-orange-400 mb-4">
                Quick Navigation
              </h4>
              <ul className="space-y-2 text-xs font-semibold text-zinc-400">
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Freakz</a></li>
                <li><a href="#collections" className="hover:text-white transition-colors">Our Collections</a></li>
                <li><a href="#products" className="hover:text-white transition-colors">New Arrivals</a></li>
                <li><a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a></li>
                <li><a href="#special-offer" className="hover:text-white transition-colors">Special Offer (WELCOME20)</a></li>
                <li><a href="#store-info" className="hover:text-white transition-colors">Store Info & Order</a></li>
              </ul>
            </div>

            {/* Column 3: Contact & Address */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-xs font-black uppercase tracking-widest text-orange-400 mb-4">
                Vellore Store Location
              </h4>

              <div className="space-y-3 text-xs text-zinc-400">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <span>No. 5, First Floor, Officer's Line, Anna Salai, Vellore, Tamil Nadu – 632001</span>
                    
                    {/* Small Click to View Big Map Button */}
                    <button
                      onClick={() => setIsMapModalOpen(true)}
                      className="mt-2 text-[11px] font-bold text-orange-400 hover:text-orange-300 bg-orange-500/10 hover:bg-orange-500/20 px-3 py-1.5 rounded-lg border border-orange-500/30 flex items-center gap-1.5 transition-all group cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                      <span>Click to view large map 🗺️</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pt-1">
                  <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                  <a href="tel:+919500703290" className="hover:text-white font-bold text-zinc-200">+91 95007 03290</a>
                </div>

                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>info@freakzfashion.in (Demo)</span>
                </div>
              </div>
            </div>

          </div>

          {/* Footer Bottom Bar */}
          <div className="pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>© 2026 Freakz Fashion Store. All Rights Reserved.</p>

            <div className="flex items-center gap-6">
              <a href="#home" className="hover:text-zinc-300">Privacy Policy</a>
              <a href="#home" className="hover:text-zinc-300">Terms & Conditions</a>

              <button
                onClick={scrollToTop}
                className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-orange-500 text-zinc-400 hover:text-white flex items-center justify-center transition-colors"
                title="Scroll to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* FULL SCREEN / LARGE GOOGLE MAP MODAL OVERLAY */}
      {isMapModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
          onClick={() => setIsMapModalOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden border border-zinc-200 shadow-2xl animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 bg-zinc-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold text-lg shadow-md">
                  📍
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-white">Freakz Flagship Store Location</h3>
                  <p className="text-xs text-zinc-400">Officer's Line, Anna Salai, Vellore, Tamil Nadu – 632001</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="https://maps.google.com/?q=Officer's+Line,+Anna+Salai,+Vellore,+Tamil+Nadu+632001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider shadow"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open in Maps App</span>
                </a>

                <button
                  onClick={() => setIsMapModalOpen(false)}
                  className="p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white hover:bg-orange-500 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Large Interactive Google Map Iframe */}
            <div className="w-full h-[500px] sm:h-[600px] relative">
              <iframe
                title="Freakz Fashion Store Large Map Vellore"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.7512803138884!2d79.1311!3d12.9165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad38e555555555%3A0x123456789abcdef!2sOfficer's%20Line%2C%20Anna%20Salai%2C%20Vellore%2C%20Tamil%20Nadu%20632001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Modal Bottom Bar */}
            <div className="p-4 bg-zinc-50 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-600">
              <span className="font-semibold">📍 Officer's Line, Anna Salai, Vellore (Opposite Anna Auditorium)</span>
              <div className="flex gap-2">
                <a
                  href="tel:+919500703290"
                  className="px-4 py-2 rounded-xl bg-zinc-900 text-white font-bold text-xs"
                >
                  Call Store: +91 95007 03290
                </a>
                <button
                  onClick={() => setIsMapModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-200 hover:bg-zinc-300 font-bold text-xs text-zinc-800"
                >
                  Close
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
