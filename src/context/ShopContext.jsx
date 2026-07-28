import React, { createContext, useContext, useState, useEffect } from 'react';
import { REVIEWS } from '../data/products';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  // Theme State
  const [darkMode, setDarkMode] = useState(() => {
    // Always default to light mode
    const savedTheme = localStorage.getItem('freakz_theme');
    if (savedTheme !== null) {
      return savedTheme === 'dark';
    }
    return false; // Default Light Mode
  });

  // Sync Dark mode with HTML document class — force light mode as default
  useEffect(() => {
    // Always ensure dark class is removed for the new light theme
    document.documentElement.classList.remove('dark');
    localStorage.setItem('freakz_theme', 'light');
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  // Cart State (Persisted in localStorage)
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('freakz_cart');
    return savedCart ? JSON.parse(savedCart) : [
      // Pre-load one bestseller item for quick demo
      {
        cartItemId: "1-L",
        product: {
          id: 1,
          name: "Premium Oversized Heavyweight T-Shirt",
          price: 799,
          originalPrice: 999,
          image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800",
          category: "T-Shirts"
        },
        size: "L",
        quantity: 1
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('freakz_cart', JSON.stringify(cart));
  }, [cart]);

  // Cart Drawer Visibility
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Quick View Modal State
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Coupon System
  const [appliedCoupon, setAppliedCoupon] = useState("WELCOME20"); // Auto-applied 20% discount promo
  const [couponDiscount, setCouponDiscount] = useState(0.20); // 20%

  // Toast Notification System
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Cart Functions
  const addToCart = (product, selectedSize = "M", quantity = 1) => {
    const size = selectedSize || (product.sizes ? product.sizes[0] : "M");
    const cartItemId = `${product.id}-${size}`;

    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { cartItemId, product, size, quantity }];
      }
    });

    showToast(`Added "${product.name}" (${size}) to Cart!`, 'success');
  };

  const removeFromCart = (cartItemId) => {
    setCart(prevCart => prevCart.filter(item => item.cartItemId !== cartItemId));
    showToast(`Item removed from cart`, 'info');
  };

  const updateQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.cartItemId === cartItemId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyCoupon = (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'WELCOME20') {
      setAppliedCoupon('WELCOME20');
      setCouponDiscount(0.20);
      showToast('Coupon WELCOME20 applied! 20% OFF', 'success');
      return true;
    } else if (cleanCode === 'FREAKZ10') {
      setAppliedCoupon('FREAKZ10');
      setCouponDiscount(0.10);
      showToast('Coupon FREAKZ10 applied! 10% OFF', 'success');
      return true;
    } else {
      showToast('Invalid Coupon Code', 'error');
      return false;
    }
  };

  // Cart Calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const discount = appliedCoupon ? Math.round(subtotal * couponDiscount) : 0;
  const shipping = subtotal > 1000 || subtotal === 0 ? 0 : 99;
  const total = subtotal - discount + shipping;
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Reviews System
  const [reviewsList, setReviewsList] = useState(REVIEWS);

  const addReview = (newReview) => {
    const reviewObj = {
      id: Date.now(),
      ...newReview,
      date: "Just now"
    };
    setReviewsList([reviewObj, ...reviewsList]);
    showToast('Thank you! Your review has been submitted.', 'success');
  };

  // Order Receipt Modal
  const [completedOrder, setCompletedOrder] = useState(null);

  return (
    <ShopContext.Provider value={{
      darkMode,
      toggleDarkMode,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isCartOpen,
      setIsCartOpen,
      appliedCoupon,
      couponDiscount,
      applyCoupon,
      subtotal,
      discount,
      shipping,
      total,
      totalItemsCount,
      toast,
      showToast,
      quickViewProduct,
      setQuickViewProduct,
      reviewsList,
      addReview,
      completedOrder,
      setCompletedOrder
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
