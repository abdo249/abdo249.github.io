import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';

const Home: React.FC = () => {
  const featured = PRODUCTS.filter(p => p.isBestSeller).slice(0, 4);
  const newArrivals = PRODUCTS.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://marcandsons.de/cdn/shop/files/01-ClassicDiver-6.jpg?v=1689256606&width=1920"
            alt="Area Watches Luxury Hero"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
          <div className="max-w-2xl space-y-6">
            <span className="text-gold tracking-[0.5em] text-sm uppercase block animate-pulse">Steel & Monochrome</span>
            <h1 className="font-serif text-6xl md:text-8xl leading-tight text-white">Steel <br/> <span className="text-gold italic">Precision</span></h1>
            <p className="text-gray-300 text-lg max-w-lg font-light leading-relaxed">
              Discover our signature selection of high-grade stainless steel and black PVD timepieces. Timeless designs crafted for the modern narrative. Starting from 155 د.إ.
            </p>
            <div className="flex space-x-6 pt-4">
              <Link to="/shop/Men's Watches" className="bg-gold px-10 py-4 text-black font-bold tracking-[0.2em] text-xs hover:bg-[#F1D382] transition-colors">
                MEN'S COLLECTION
              </Link>
              <Link to="/shop/Women's Watches" className="border border-white px-10 py-4 text-white font-bold tracking-[0.2em] text-xs hover:bg-white hover:text-black transition-colors">
                WOMEN'S EDITION
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center text-gray-400">
           <span className="text-[10px] tracking-[0.3em] uppercase mb-2">Scroll</span>
           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
           </svg>
        </div>
      </section>

      {/* Categories Spotlight */}
      <section className="py-24 bg-black px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "The Steel Diver", image: 'https://cdn.shopify.com/s/files/1/0278/9723/3501/files/Certina-DS-Action-Diver-Black-PVD-2.jpg?v=1708634340', link: "/shop/Men's Watches" },
            { name: "Iconic Elegance", image: 'https://i.ebayimg.com/00/s/MTIwMFgxNjAw/z/r~QAAOSwoHpkycq1/$_57.PNG?set_id=880000500F', link: "/shop/Women's Watches" },
            { name: "Signature Storage", image: 'http://innovatodesign.com/cdn/shop/articles/box-2567767_960_720_9dba573a-4a9f-4f5e-b6dc-fae1aa3a6845.jpg?v=1591515644', link: '/shop/Accessories & Gifts' }
          ].map((cat, i) => (
            <Link key={i} to={cat.link} className="group relative overflow-hidden aspect-[3/4]">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              <div className="absolute bottom-10 left-10">
                <h3 className="font-serif text-3xl text-white group-hover:text-gold transition-colors">{cat.name}</h3>
                <span className="text-xs text-gold tracking-widest uppercase mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">Explore Category &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 bg-zinc-950 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-gold tracking-[0.5em] text-xs uppercase mb-2">Curated Selection</span>
            <h2 className="font-serif text-4xl md:text-5xl">Signature Timepieces</h2>
            <div className="w-24 h-[1px] bg-gold mt-6"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story (Mid-page Banner) */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://marcandsons.de/cdn/shop/files/01-ClassicDiver-1.png?v=1689256326&width=1920"
            alt="Craftsmanship"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">"Time is the only true luxury."</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-10 font-light">
            Founded on the principles of Swiss precision and personalized craftsmanship, Area Watches creates more than just instruments for time. We create legacies. Every piece is meticulously hand-assembled and inspected to meet the highest standards of the horological world.
          </p>
          <Link to="/about" className="text-gold border-b border-gold pb-2 tracking-[0.3em] text-xs font-bold hover:text-white hover:border-white transition-all uppercase">
            Discover Our Legacy
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-24 bg-black px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div className="text-left">
              <span className="text-gold tracking-[0.5em] text-xs uppercase mb-2">Latest additions</span>
              <h2 className="font-serif text-4xl">New Arrivals</h2>
            </div>
            <Link to="/shop/Men's Watches" className="text-xs text-gray-400 hover:text-gold tracking-widest uppercase border-b border-gray-800 pb-1">
              View All Arrivals &rarr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Accent */}
      <section className="py-32 bg-black border-y border-gray-900 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center relative z-10">
           <h2 className="font-serif text-5xl mb-6">Join the Private Circle</h2>
           <p className="text-gray-400 max-w-xl mb-10 tracking-wide">
             Gain exclusive access to limited edition releases and horological insights.
           </p>
           <div className="w-full max-w-md flex border-b border-gold">
             <input 
               type="email" 
               placeholder="ENTER YOUR EMAIL" 
               className="bg-transparent flex-grow py-4 outline-none text-sm tracking-widest uppercase"
             />
             <button className="text-gold font-bold tracking-[0.2em] text-xs px-6 hover:text-white transition-colors">
               JOIN
             </button>
           </div>
        </div>
        {/* Background Decorative Text */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 select-none pointer-events-none opacity-5">
           <span className="font-serif text-[15vw] leading-none text-white whitespace-nowrap uppercase">Area Watches</span>
        </div>
      </section>
    </div>
  );
};

export default Home;