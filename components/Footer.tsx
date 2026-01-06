
import React from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_LINKS, NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white border-t border-gray-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Column */}
        <div className="space-y-6">
          <Link to="/" className="flex flex-col items-start">
            <span className="font-serif text-3xl tracking-[0.2em] text-gold font-bold">AREA</span>
            <span className="text-[0.8rem] tracking-[0.5em] text-gray-400 -mt-1 uppercase">Watches</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Crafting elegance since 1994. Area Watches represents the pinnacle of luxury, precision, and personalized heritage in horology.
          </p>
          <div className="flex space-x-4">
            {['facebook', 'instagram', 'twitter', 'linkedin'].map(social => (
              <a key={social} href="#" className="text-gray-400 hover:text-gold transition-colors">
                <span className="capitalize text-xs">{social}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <div>
          <h4 className="font-serif text-lg text-gold mb-6 italic">Explore</h4>
          <ul className="space-y-4">
            {NAV_LINKS.map(link => (
              <li key={link.path}>
                <Link to={link.path} className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-widest">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Assistance */}
        <div>
          <h4 className="font-serif text-lg text-gold mb-6 italic">Assistance</h4>
          <ul className="space-y-4">
            {FOOTER_LINKS.map(link => (
              <li key={link.path}>
                <Link to={link.path} className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-widest">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-serif text-lg text-gold mb-6 italic">Newsletter</h4>
          <p className="text-gray-400 text-sm mb-4">Subscribe to receive updates on new collections and private events.</p>
          <form className="space-y-3">
            <input 
              type="email" 
              placeholder="YOUR EMAIL" 
              className="w-full bg-transparent border-b border-gray-700 py-2 text-sm focus:border-gold outline-none transition-colors tracking-widest uppercase"
            />
            <button className="w-full bg-gold py-3 text-black text-xs font-bold tracking-[0.2em] hover:bg-[#F1D382] transition-colors">
              SUBSCRIBE
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-900 text-center">
        <p className="text-gray-600 text-xs tracking-[0.3em] uppercase">
          &copy; {new Date().getFullYear()} AREA WATCHES. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
