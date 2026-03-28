import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Truck, ShieldCheck, Clock } from 'lucide-react';


const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-white font-sans text-gray-900">
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" 
            alt="Fashion Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
          <span className="block text-white/90 text-sm md:text-base font-bold tracking-[0.2em] uppercase mb-4">
            New Collection 2026
          </span>
          <h1 className="text-4xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Elevate Your <br className="hidden md:block" /> Everyday Style.
          </h1>
          <p className="text-gray-200 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover premium quality essentials designed for the modern individual. 
            Timeless fashion meets contemporary comfort.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/products')}
              className="px-8 py-4 bg-white text-black font-bold text-sm uppercase tracking-widest hover:bg-gray-100 transition-all duration-300 rounded-full"
            >
              Shop Collection
            </button>
            <button 
              onClick={() => navigate('/about')}
              className="px-8 py-4 bg-transparent border border-white text-white font-bold text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 rounded-full"
            >
              Our Story
            </button>
          </div>
        </div>
      </section>

      {/* --- FEATURES STRIP --- */}
      <div className="py-12 border-b border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 bg-white rounded-full shadow-sm text-gray-800"><Truck size={24} /></div>
            <h3 className="font-bold text-sm uppercase tracking-wide">Free Shipping</h3>
            <p className="text-xs text-gray-500">On all orders over LKR 15,000</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 bg-white rounded-full shadow-sm text-gray-800"><ShieldCheck size={24} /></div>
            <h3 className="font-bold text-sm uppercase tracking-wide">Secure Payment</h3>
            <p className="text-xs text-gray-500">100% authenticated transactions</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 bg-white rounded-full shadow-sm text-gray-800"><Clock size={24} /></div>
            <h3 className="font-bold text-sm uppercase tracking-wide">24/7 Support</h3>
            <p className="text-xs text-gray-500">Dedicated support anytime</p>
          </div>
        </div>
      </div>

      {/* --- FEATURED CATEGORIES --- */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">Shop by Category</h2>
            <p className="text-gray-500">Essentials for every occasion.</p>
          </div>
          <button onClick={() => navigate('/products')} className="hidden md:flex items-center gap-2 text-sm font-bold border-b border-black pb-1 hover:text-gray-600 transition-colors">
            View All <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[500px] md:h-[600px]">
          {/* Card 1 */}
          <div className="relative group overflow-hidden rounded-2xl md:col-span-1 h-full cursor-pointer" onClick={() => navigate('/products')}>
            <img 
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" 
              alt="Women" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-2xl font-bold mb-2">Women</h3>
              <span className="text-sm font-medium underline decoration-2 underline-offset-4 group-hover:text-gray-200">Shop Now</span>
            </div>
          </div>

          {/* Card 2 & 3 (Stacked on right) */}
          <div className="md:col-span-2 flex flex-col gap-6 h-full">
             {/* Card 2 */}
            <div className="relative group overflow-hidden rounded-2xl flex-1 cursor-pointer" onClick={() => navigate('/products')}>
               <img 
                src="/me.png"
                alt="Men" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-bold mb-2">Men</h3>
                <span className="text-sm font-medium underline decoration-2 underline-offset-4 group-hover:text-gray-200">Shop Now</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative group overflow-hidden rounded-2xl flex-1 cursor-pointer" onClick={() => navigate('/products')}>
               <img 
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop" 
                alt="Accessories" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-bold mb-2">Accessories</h3>
                <span className="text-sm font-medium underline decoration-2 underline-offset-4 group-hover:text-gray-200">Shop Now</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PROMOTIONAL BANNER --- */}
      <section className="py-20 bg-black text-white text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">Join the Movement</h2>
          <p className="text-gray-400 mb-8 text-lg">
            Sign up for our newsletter to get the latest drops, exclusive offers, and 10% off your first order.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;