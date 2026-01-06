
import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';

const Shop: React.FC = () => {
  const { category: paramCategory } = useParams<{ category: string }>();
  const categories = ['All', "Men's Watches", "Women's Watches", "Accessories & Gifts", "Personalized"];
  
  const [activeCategory, setActiveCategory] = useState<string>(paramCategory || 'All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-black min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <h1 className="font-serif text-5xl mb-6 uppercase tracking-widest">
            {activeCategory === 'All' ? 'The Collection' : activeCategory}
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
            Curated pieces defining the intersection of precision craft and artistic legacy. 
            Each item in our {activeCategory.toLowerCase()} collection represents the timeless beauty of classic horology.
          </p>
        </header>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-20 border-b border-gray-900 pb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[10px] tracking-[0.3em] uppercase transition-all pb-2 relative ${activeCategory === cat ? 'text-gold' : 'text-gray-500 hover:text-white'}`}
            >
              {cat}
              {activeCategory === cat && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gold"></div>}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-20 text-center text-gray-500 italic font-serif text-xl">
            Currently refining our latest pieces... Check back soon.
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
