import React, { useState, useMemo } from 'react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { useShop } from '../context/ShopContext';
import { Star, ShoppingBag, Eye, Search, Sparkles, Check } from 'lucide-react';
import CategoryIcon from './CategoryIcon';

export default function Products({ selectedCategory, setSelectedCategory, searchQuery, setSearchQuery }) {
  const { addToCart, setQuickViewProduct } = useShop();

  const [sizeSelectionMap, setSizeSelectionMap] = useState({});
  const [sortBy, setSortBy] = useState('popular');
  const [addedItemAnimation, setAddedItemAnimation] = useState({});

  const handleSelectSize = (productId, size) => {
    setSizeSelectionMap(prev => ({ ...prev, [productId]: size }));
  };

  const handleAddToCart = (product) => {
    const size = sizeSelectionMap[product.id] || (product.sizes ? product.sizes[0] : 'M');
    addToCart(product, size);
    
    // Set checkmark feedback animation for 1.5s
    setAddedItemAnimation(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItemAnimation(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return a.id - b.id;
    });
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <section id="products" className="py-20 lg:py-28 bg-zinc-50 border-t border-zinc-200 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 text-orange-500 font-bold text-xs uppercase tracking-widest mb-3 border border-orange-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Weekly Fresh Styles</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 uppercase">
            New <span className="text-orange-500">Arrivals</span>
          </h2>
          <p className="text-zinc-600 mt-2 text-base">
            Discover our latest collection of premium oversized t-shirts, cargo pants, denim jackets, and accessories.
          </p>
        </div>

        {/* Filter Tabs & Search Bar Header */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-12 bg-white p-4 rounded-2xl border border-zinc-200 shadow-sm">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-2 ${
                  selectedCategory === cat.id
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                <CategoryIcon categoryId={cat.id} className="w-4 h-4" />
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          {/* Search & Sort Actions */}
          <div className="flex items-center gap-3 w-full lg:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 lg:w-64">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search outfits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 text-zinc-900 rounded-xl pl-9 pr-4 py-2 text-xs font-medium focus:outline-none focus:border-orange-500 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-zinc-50 border border-zinc-200 text-zinc-800 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:border-orange-500 cursor-pointer"
            >
              <option value="popular">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

        </div>

        {/* 4-COLUMN PRODUCT GRID */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const activeSize = sizeSelectionMap[product.id] || (product.sizes ? product.sizes[0] : 'M');
              const isAdded = addedItemAnimation[product.id];

              return (
                <div
                  key={product.id}
                  className="group bg-white rounded-3xl overflow-hidden border border-zinc-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Top Image Box */}
                  <div className="relative aspect-[4/5] bg-zinc-100 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Tag Badge */}
                    {product.tag && (
                      <span className="absolute top-3 left-3 bg-orange-500 text-white font-extrabold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow">
                        {product.tag}
                      </span>
                    )}

                    {/* Quick View Button on Hover */}
                    <button
                      onClick={() => setQuickViewProduct(product)}
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white text-zinc-900 hover:bg-orange-500 hover:text-white text-xs font-bold py-2 px-4 rounded-xl flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg translate-y-2 group-hover:translate-y-0 border border-zinc-200"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                  </div>

                  {/* Product Details Section */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Rating & Category */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-extrabold text-orange-500 uppercase tracking-widest">
                          {product.category}
                        </span>
                        <div className="flex items-center gap-1 text-amber-400">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span className="text-xs font-bold text-zinc-600">
                            {product.rating} ({product.reviewsCount})
                          </span>
                        </div>
                      </div>

                      {/* Product Name */}
                      <h3 className="font-bold text-sm sm:text-base text-zinc-900 line-clamp-1 mb-2 group-hover:text-orange-500 transition-colors">
                        {product.name}
                      </h3>

                      {/* Size Pills Selector */}
                      {product.sizes && product.sizes.length > 0 && (
                        <div className="mb-4">
                          <span className="text-[10px] text-zinc-400 uppercase font-semibold block mb-1">
                            Select Size:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {product.sizes.map((sz) => (
                              <button
                                key={sz}
                                onClick={() => handleSelectSize(product.id, sz)}
                                className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md border transition-all ${
                                  activeSize === sz
                                    ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
                                    : 'border-zinc-200 text-zinc-500 hover:border-orange-500 hover:text-orange-500'
                                }`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Price and Add to Cart Button */}
                    <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-lg font-black text-zinc-900">
                          ₹{product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-zinc-400 line-through ml-1.5 font-medium">
                            ₹{product.originalPrice}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => handleAddToCart(product)}
                        className={`py-2.5 px-4 rounded-xl text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-300 shadow-md ${
                          isAdded
                            ? 'bg-emerald-600 text-white shadow-emerald-600/30 scale-95'
                            : 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/20 active:scale-95'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4 animate-bounce" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-zinc-200">
            <Search className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-zinc-900">No products found</h3>
            <p className="text-xs text-zinc-500 mt-1 mb-4">Try clearing your search or filter options.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
