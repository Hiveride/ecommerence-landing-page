import React, { useState } from 'react';
import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Collections from './components/Collections';
import Products from './components/Products';
import WhyChooseUs from './components/WhyChooseUs';
import SpecialOffer from './components/SpecialOffer';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import StoreInfoAndOrder from './components/StoreInfoAndOrder';
import Faq from './components/Faq';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import QuickViewModal from './components/QuickViewModal';
import SearchModal from './components/SearchModal';
import Toast from './components/Toast';

function AppContent() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-300 font-sans">
      {/* Header Navbar */}
      <Navbar onOpenSearch={() => setIsSearchOpen(true)} />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* About Freakz Section */}
        <AboutUs />

        {/* Our Collections Section */}
        <Collections onSelectCategory={(catId) => setSelectedCategory(catId)} />

        {/* New Arrivals & Product Showcase Grid */}
        <Products
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Why Choose Freakz? */}
        <WhyChooseUs />

        {/* Special Offer Banner (Flat 20% OFF WELCOME20) */}
        <SpecialOffer />

        {/* Customer Reviews */}
        <Reviews />

        {/* Store Gallery */}
        <Gallery />

        {/* Store Information & Direct Order Form & Map */}
        <StoreInfoAndOrder />

        {/* Frequently Asked Questions */}
        <Faq />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Overlays */}
      <CartDrawer />
      <QuickViewModal />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}
