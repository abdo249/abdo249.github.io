
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative flex flex-col h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          {product.badgeText ? (
             <span className="bg-gold text-black text-[10px] font-bold px-3 py-1.5 tracking-widest uppercase shadow-lg border border-white/20">{product.badgeText}</span>
          ) : (
            <>
              {product.isNew && (
                <span className="bg-gold text-black text-[10px] font-bold px-2 py-1 tracking-widest uppercase">New</span>
              )}
              {product.isBestSeller && (
                <span className="bg-white text-black text-[10px] font-bold px-2 py-1 tracking-widest uppercase">Bestseller</span>
              )}
            </>
          )}
        </div>

        {/* Quick Add Overlay */}
        <div className={`absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-6 space-y-3`}>
          <Link 
            to={`/product/${product.id}`}
            className="w-full bg-white text-black py-3 text-[10px] font-bold tracking-[0.2em] text-center uppercase hover:bg-gold transition-colors"
          >
            Discover More
          </Link>
          <button 
            onClick={() => addToCart(product)}
            className="w-full border border-white text-white py-3 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-colors"
          >
            Quick Add
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center text-center space-y-2">
        <span className="text-[10px] text-gray-500 tracking-[0.3em] uppercase">{product.category}</span>
        <h3 className="font-serif text-lg font-medium group-hover:text-gold transition-colors">{product.name}</h3>
        <p className="text-gold font-medium tracking-widest">{product.price.toLocaleString()} AED</p>
      </div>
    </div>
  );
};

export default ProductCard;
