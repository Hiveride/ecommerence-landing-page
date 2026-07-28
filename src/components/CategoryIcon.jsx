import React from 'react';
import { Shirt, Layers, Sparkles, Watch, ShoppingBag, Box, Scissors } from 'lucide-react';

export default function CategoryIcon({ categoryId, className = "w-5 h-5" }) {
  switch (categoryId) {
    case 'T-Shirts':
      return <Shirt className={className} />;
    case 'Shirts':
      return <Shirt className={className} />;
    case 'Jeans':
      return <Layers className={className} />;
    case 'Cargo Pants':
      return <Scissors className={className} />;
    case 'Hoodies':
      return <Box className={className} />;
    case 'Accessories':
      return <Watch className={className} />;
    case 'all':
    default:
      return <ShoppingBag className={className} />;
  }
}
