import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Search, Menu, X, Phone, MapPin, Sparkles } from 'lucide-react';

export default function Navbar({ onOpenSearch }) {
  const { totalItemsCount, setIsCartOpen } = useShop();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Collections', href: '#collections' },
    { name: 'New Arrivals', href: '#products' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Special Offer', href: '#special-offer' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Store Info & Order', href: '#store-info' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600 text-white text-xs py-1.5 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
        <span>Vellore's #1 Premium Fashion Store | Flat 20% OFF Code: <strong>WELCOME20</strong></span>
        <span className="hidden md:inline-block bg-black/20 px-2 py-0.5 rounded text-[10px] ml-2">Free Delivery Above ₹1000</span>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-zinc-200'
            : 'bg-white border-b border-zinc-200/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Authentic Freakz Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <img
              src="/freakz-logo.png"
              alt="Freakz Fashion Store Logo"
              className="h-10 sm:h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
            <div className="hidden sm:flex flex-col border-l border-zinc-200 pl-2 ml-1">
              <span className="text-[10px] font-black text-zinc-900 uppercase tracking-tight">FREAKZ</span>
              <span className="text-[8px] uppercase tracking-widest text-orange-500 font-bold -mt-0.5">
                Vellore
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-wider font-bold text-zinc-600 hover:text-orange-500 transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Actions Bar */}
          <div className="flex items-center gap-3">
            
            {/* Search Trigger Button */}
            <button
              onClick={onOpenSearch}
              className="p-2 rounded-xl text-zinc-600 hover:bg-orange-50 hover:text-orange-500 transition-colors"
              title="Search products"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Shopping Cart Drawer Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-all shadow-md shadow-orange-500/30 flex items-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden sm:inline-block text-xs font-bold uppercase tracking-wider">Cart</span>
              {totalItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-zinc-900 text-orange-400 font-extrabold text-xs w-5 h-5 rounded-full flex items-center justify-center border-2 border-orange-500 shadow">
                  {totalItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-zinc-600 hover:bg-zinc-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>

        </div>

        {/* Mobile Dropdown Nav Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-zinc-200 px-4 pt-3 pb-6 space-y-2 animate-fadeIn shadow-lg">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-semibold text-zinc-800 hover:bg-orange-500 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3 border-t border-zinc-200 flex items-center justify-between text-xs text-zinc-500">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-orange-500" /> Officer's Line, Vellore</span>
              <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-orange-500" /> +91 95007 03290</span>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
