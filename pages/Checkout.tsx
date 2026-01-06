
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout: React.FC = () => {
  const { totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert('Your request has been received. Our concierge will contact you within 24 hours to finalize your luxury acquisition.');
      clearCart();
      navigate('/');
    }, 2000);
  };

  return (
    <div className="bg-black min-h-screen pt-40 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl mb-4">Secure Checkout</h1>
          <p className="text-gray-500 tracking-widest uppercase text-xs">Finalize your selection and define your legacy.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <h3 className="font-serif text-2xl border-b border-gray-900 pb-4 italic text-gold">Concierge Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase text-gray-500">First Name</label>
                <input required type="text" className="w-full bg-transparent border-b border-gray-800 py-2 outline-none focus:border-gold transition-colors text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase text-gray-500">Last Name</label>
                <input required type="text" className="w-full bg-transparent border-b border-gray-800 py-2 outline-none focus:border-gold transition-colors text-white" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] tracking-widest uppercase text-gray-500">Email Address</label>
                <input required type="email" className="w-full bg-transparent border-b border-gray-800 py-2 outline-none focus:border-gold transition-colors text-white" />
              </div>
            </div>
          </div>

          {/* Shipping */}
          <div className="space-y-8">
            <h3 className="font-serif text-2xl border-b border-gray-900 pb-4 italic text-gold">Delivery Address</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] tracking-widest uppercase text-gray-500">Street Address</label>
                <input required type="text" className="w-full bg-transparent border-b border-gray-800 py-2 outline-none focus:border-gold transition-colors text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase text-gray-500">City</label>
                <input required type="text" className="w-full bg-transparent border-b border-gray-800 py-2 outline-none focus:border-gold transition-colors text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase text-gray-500">Postal Code</label>
                <input required type="text" className="w-full bg-transparent border-b border-gray-800 py-2 outline-none focus:border-gold transition-colors text-white" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] tracking-widest uppercase text-gray-500">Country</label>
                <select className="w-full bg-transparent border-b border-gray-800 py-2 outline-none focus:border-gold transition-colors text-white appearance-none">
                  <option className="bg-black">United Arab Emirates</option>
                  <option className="bg-black">Saudi Arabia</option>
                  <option className="bg-black">Switzerland</option>
                  <option className="bg-black">United Kingdom</option>
                  <option className="bg-black">United States</option>
                </select>
              </div>
            </div>
          </div>

          {/* Payment (Simulated) */}
          <div className="space-y-8">
            <h3 className="font-serif text-2xl border-b border-gray-900 pb-4 italic text-gold">Payment Method</h3>
            <div className="p-8 border border-gold/30 bg-gold/5 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center">
                  <span className="text-[8px] font-bold text-gray-400">VISA</span>
                </div>
                <span className="text-sm tracking-widest uppercase">Contact Me for Secure Checkout</span>
              </div>
              <span className="text-[10px] text-gold uppercase tracking-widest font-bold">Recommended</span>
            </div>
            <p className="text-[10px] text-gray-500 leading-relaxed text-center px-12 uppercase tracking-tighter">
              Area Watches utilize secure local and international payment gateways. 
              Our concierge will contact you with specific instructions upon order confirmation.
            </p>
          </div>

          <div className="pt-8 flex flex-col items-center space-y-6">
            <div className="flex justify-between w-full max-w-sm text-2xl tracking-[0.2em] uppercase font-light">
              <span>Order Total</span>
              <span className="text-gold font-bold">{totalPrice.toLocaleString()} د.إ</span>
            </div>
            <button 
              type="submit"
              disabled={loading}
              className={`w-full max-w-sm bg-gold py-6 text-black text-xs font-bold tracking-[0.3em] uppercase transition-all flex items-center justify-center ${loading ? 'opacity-50' : 'hover:bg-[#F1D382]'}`}
            >
              {loading ? (
                <span className="animate-pulse">PROCESSING...</span>
              ) : (
                'CONFIRM ACQUISITION'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
