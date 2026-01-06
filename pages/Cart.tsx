
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center pt-20 px-4">
        <h2 className="font-serif text-4xl mb-6">Your collection is empty</h2>
        <p className="text-gray-400 mb-10 tracking-widest uppercase text-xs">A single choice can define a lifetime of style.</p>
        <Link to="/shop/Men's Watches" className="bg-gold px-12 py-5 text-black font-bold tracking-[0.2em] text-xs hover:bg-[#F1D382] transition-all">
          BROWSE COLLECTION
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen pt-40 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-start mb-16">
          <h1 className="font-serif text-5xl mb-2">Shopping Bag</h1>
          <p className="text-gold tracking-[0.3em] uppercase text-[10px]">{cart.length} Masterpieces selected</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-8">
            {cart.map(item => (
              <div key={item.id + (item.engraving || '')} className="flex space-x-8 border-b border-gray-900 pb-8">
                <div className="w-32 h-40 bg-zinc-950 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow flex flex-col">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h3 className="font-serif text-xl">{item.name}</h3>
                      <p className="text-gray-500 text-xs tracking-widest uppercase">{item.category}</p>
                      {item.engraving && (
                        <p className="text-[10px] text-gold tracking-widest uppercase mt-2">Engraving: "{item.engraving}"</p>
                      )}
                    </div>
                    <p className="text-lg font-light tracking-widest">{item.price.toLocaleString()} د.إ</p>
                  </div>
                  
                  <div className="mt-auto flex justify-between items-center">
                    <div className="flex items-center border border-gray-800">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 hover:text-gold transition-colors"
                      >-</button>
                      <span className="px-4 py-1 text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 hover:text-gold transition-colors"
                      >+</button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-[10px] text-gray-600 hover:text-white tracking-widest uppercase underline underline-offset-4"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-zinc-950 p-8 sticky top-32 border border-gray-900">
              <h2 className="font-serif text-2xl mb-8">Summary</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-400 text-sm tracking-widest uppercase">
                  <span>Subtotal</span>
                  <span>{totalPrice.toLocaleString()} د.إ</span>
                </div>
                <div className="flex justify-between text-gray-400 text-sm tracking-widest uppercase">
                  <span>Shipping</span>
                  <span className="text-gold uppercase">Complimentary</span>
                </div>
                <div className="flex justify-between text-gray-400 text-sm tracking-widest uppercase">
                  <span>Taxes</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="pt-4 border-t border-gray-900 flex justify-between text-white text-lg tracking-widest uppercase font-bold">
                  <span>Total</span>
                  <span>{totalPrice.toLocaleString()} د.إ</span>
                </div>
              </div>
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-gold py-5 text-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#F1D382] transition-colors"
              >
                PROCEED TO CHECKOUT
              </button>
              <div className="mt-6 flex flex-col items-center space-y-3">
                <div className="flex items-center space-x-2">
                   <svg className="w-3 h-3 text-gold" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h.01a1 1 0 100-2H10zm3 0a1 1 0 000 2h.01a1 1 0 100-2H13zM7 13a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h.01a1 1 0 100-2H10zm3 0a1 1 0 000 2h.01a1 1 0 100-2H13z" clipRule="evenodd"/></svg>
                   <span className="text-[9px] text-gray-500 uppercase tracking-widest">Secure Checkout Powered by Area Group</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
