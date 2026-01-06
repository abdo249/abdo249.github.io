
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { Product } from '../types';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState('');
  const [engraving, setEngraving] = useState('');
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    const found = PRODUCTS.find(p => p.id === id);
    if (found) {
      setProduct(found);
      setActiveImage(found.image);
    }
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return (
    <div className="h-screen flex items-center justify-center bg-black">
      <div className="animate-pulse text-gold tracking-widest uppercase">Initializing discovery...</div>
    </div>
  );

  return (
    <div className="bg-black min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-12 flex items-center space-x-4 text-[10px] tracking-widest uppercase text-gray-500">
          <Link to="/" className="hover:text-gold">Home</Link>
          <span>/</span>
          <Link to={`/shop/${product.category}`} className="hover:text-gold">{product.category}</Link>
          <span>/</span>
          <span className="text-white">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Gallery */}
          <div className="space-y-6">
            <div className="aspect-square bg-zinc-950 overflow-hidden relative group cursor-crosshair">
              <img 
                src={activeImage} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-150" 
              />
              <div className="absolute bottom-4 right-4 bg-black/60 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.thumbnails.map((thumb, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveImage(thumb)}
                  className={`aspect-square overflow-hidden border-2 transition-all ${activeImage === thumb ? 'border-gold opacity-100' : 'border-transparent opacity-50 hover:opacity-80'}`}
                >
                  <img src={thumb} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col space-y-8">
            <div className="border-b border-gray-900 pb-8">
              <span className="text-gold tracking-[0.4em] text-xs uppercase block mb-3">{product.category}</span>
              <h1 className="font-serif text-5xl mb-4 leading-tight">{product.name}</h1>
              <p className="text-2xl text-white font-light tracking-widest">{product.price.toLocaleString()} د.إ</p>
            </div>

            <p className="text-gray-400 leading-relaxed font-light text-lg">
              {product.description}
            </p>

            <div className="space-y-6">
              <h4 className="text-xs tracking-[0.2em] uppercase text-white font-bold">Key Specifications</h4>
              <ul className="grid grid-cols-1 gap-y-3">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-gray-400">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Personalization */}
            <div className="bg-zinc-950 p-6 space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-xs tracking-[0.2em] uppercase text-gold font-bold">Custom Engraving</label>
                <span className="text-[10px] text-gray-500 uppercase">Optional</span>
              </div>
              <input 
                type="text" 
                maxLength={24}
                placeholder="EX: NAME - 2024"
                value={engraving}
                onChange={(e) => setEngraving(e.target.value.toUpperCase())}
                className="w-full bg-transparent border-b border-gray-700 py-3 text-sm focus:border-gold outline-none transition-colors tracking-widest uppercase placeholder:text-gray-700"
              />
              <p className="text-[10px] text-gray-500 italic">Up to 24 characters. Professional laser engraving takes 2 additional business days.</p>
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex items-center border border-gray-800">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-6 py-4 hover:text-gold transition-colors text-lg"
                >-</button>
                <span className="px-6 py-4 text-sm font-bold w-12 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-6 py-4 hover:text-gold transition-colors text-lg"
                >+</button>
              </div>
              <button 
                onClick={() => {
                  addToCart(product, quantity, engraving);
                  setEngraving('');
                  setQuantity(1);
                  alert('Item added to your collection.');
                }}
                className="flex-grow bg-gold text-black py-5 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#F1D382] transition-all transform active:scale-95"
              >
                ADD TO CART
              </button>
            </div>

            <div className="pt-8 grid grid-cols-3 gap-4 border-t border-gray-900">
              <div className="text-center">
                <span className="text-[10px] text-gray-500 uppercase block mb-1">Free Delivery</span>
                <span className="text-[9px] text-gold tracking-widest uppercase">Within UAE</span>
              </div>
              <div className="text-center border-x border-gray-900">
                <span className="text-[10px] text-gray-500 uppercase block mb-1">Warranty</span>
                <span className="text-[9px] text-gold tracking-widest uppercase">Lifetime Policy</span>
              </div>
              <div className="text-center">
                <span className="text-[10px] text-gray-500 uppercase block mb-1">Authenticity</span>
                <span className="text-[9px] text-gold tracking-widest uppercase">Certified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="mt-32 pt-20 border-t border-gray-900">
          <div className="flex justify-between items-center mb-16">
            <h2 className="font-serif text-3xl italic">Client Testimonials</h2>
            <button className="text-[10px] text-gold tracking-widest uppercase border border-gold px-6 py-3 hover:bg-gold hover:text-black transition-all">Write a Review</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { user: "Omar K.", rating: 5, comment: "The quality is simply unrivaled for the price. The gold finish has a deep, rich hue that photographs don't do justice.", date: "Feb 14, 2024" },
              { user: "Sarah A.", rating: 5, comment: "I purchased this for my husband's promotion. The engraving was perfect and the presentation box is a work of art itself.", date: "Jan 28, 2024" }
            ].map((rev, i) => (
              <div key={i} className="bg-zinc-950 p-8 space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex text-gold">
                    {[...Array(rev.rating)].map((_, j) => (
                      <svg key={j} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    ))}
                  </div>
                  <span className="text-[10px] text-gray-600 tracking-widest uppercase">{rev.date}</span>
                </div>
                <p className="text-gray-300 font-light italic leading-relaxed">"{rev.comment}"</p>
                <p className="text-xs text-gold tracking-widest uppercase">— {rev.user}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetail;
