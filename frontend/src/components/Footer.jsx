import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Linkedin, Mail, ArrowRight, CreditCard } from 'lucide-react';


const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-gray-800 font-sans">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Top Section: Brand & Newsletter --- */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 mb-10 lg:mb-0">
            <Link to="/" className="text-2xl font-bold tracking-tight text-white mb-6 inline-block">
              DREVENGE<span className="text-gray-500">.</span>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-sm">
              Elevating everyday essentials with sustainable materials and timeless design. Quality you can feel, style that lasts.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-1"></div>

          {/* Links Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            
            {/* Column 1 */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Shop</h3>
              <ul className="space-y-4">
                <li><Link to="/products" className="text-gray-400 hover:text-white transition-colors text-sm">New Arrivals</Link></li>
                <li><Link to="/products" className="text-gray-400 hover:text-white transition-colors text-sm">Best Sellers</Link></li>
                <li><Link to="/products" className="text-gray-400 hover:text-white transition-colors text-sm">Men</Link></li>
                <li><Link to="/products" className="text-gray-400 hover:text-white transition-colors text-sm">Women</Link></li>
                <li><Link to="/products" className="text-gray-400 hover:text-white transition-colors text-sm">Accessories</Link></li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Support</h3>
              <ul className="space-y-4">
                <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Help Center</Link></li>
                <li><Link to="/shipping" className="text-gray-400 hover:text-white transition-colors text-sm">Shipping & Returns</Link></li>
                <li><Link to="/orders" className="text-gray-400 hover:text-white transition-colors text-sm">Order Status</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact Us</Link></li>
                <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">Size Guide</Link></li>
              </ul>
            </div>

            {/* Column 3: Newsletter */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Stay in the loop</h3>
              <p className="text-gray-400 text-sm mb-4">
                Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
              </p>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-gray-900 border border-gray-800 text-white text-sm rounded px-4 py-3 focus:outline-none focus:border-gray-600 transition-colors placeholder-gray-600"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-white text-black rounded hover:bg-gray-200 transition-colors">
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* --- Bottom Section: Copyright & Legal --- */}
        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <p className="text-gray-600 text-xs">
            &copy; {new Date().getFullYear()} Your Company Name. All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link to="/privacy" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">Terms of Service</Link>
            <Link to="/cookies" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">Cookie Policy</Link>
          </div>

          {/* Payment Icons (Simulated) */}
          <div className="flex items-center gap-3 text-gray-600">
             <CreditCard size={20} />
             <span className="text-xs font-medium">Secure Payment</span>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;