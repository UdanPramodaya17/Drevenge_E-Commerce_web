import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, Heart, Globe, Users, Award, ShieldCheck } from 'lucide-react';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen font-sans text-gray-900">
      
      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" 
          alt="About Hero" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <span className="block text-white/80 text-xs md:text-sm font-bold tracking-[0.2em] uppercase mb-4 animate-fade-in">
            Since 2025
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
            We Craft Experiences, <br/> Not Just Products.
          </h1>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Redefining modern retail with a focus on quality, sustainability, and timeless design.
          </p>
        </div>
      </section>

      {/* --- OUR STORY SECTION --- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          {/* Left: Text Content */}
          <div className="mb-10 lg:mb-0">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-6">
              Driven by Passion, <br/> Defined by Quality.
            </h2>
            <div className="prose prose-lg text-gray-500 leading-relaxed space-y-4">
              <p>
                Founded with a simple mission: to bridge the gap between premium quality and accessibility. 
                We started as a small team of designers and engineers who believed that everyday essentials 
                shouldn't just function—they should inspire.
              </p>
              <p>
                Today, we serve customers worldwide, but our core philosophy remains unchanged. 
                Every stitch, every material, and every design choice is made with intention.
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-8 mt-10 pt-10 border-t border-gray-100">
              <div>
                <span className="block text-3xl font-extrabold text-gray-900">10k+</span>
                <span className="text-sm text-gray-500 uppercase tracking-wide">Happy Clients</span>
              </div>
              <div>
                <span className="block text-3xl font-extrabold text-gray-900">250+</span>
                <span className="text-sm text-gray-500 uppercase tracking-wide">Products</span>
              </div>
              <div>
                <span className="block text-3xl font-extrabold text-gray-900">15+</span>
                <span className="text-sm text-gray-500 uppercase tracking-wide">Awards Won</span>
              </div>
            </div>
          </div>

          {/* Right: Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop" 
              alt="Team working" 
              className="rounded-2xl shadow-lg w-full h-64 object-cover transform translate-y-8" 
            />
            <img 
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000&auto=format&fit=crop" 
              alt="Meeting" 
              className="rounded-2xl shadow-lg w-full h-64 object-cover" 
            />
          </div>
        </div>
      </section>

      {/* --- VALUES / WHY CHOOSE US --- */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">Why Choose Us?</h2>
            <p className="text-gray-500">
              We hold ourselves to the highest standards. Here is what sets us apart from the rest.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Value 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow duration-300">
              <div className="w-14 h-14 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-6">
                <Target size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Precision Design</h3>
              <p className="text-gray-500 leading-relaxed">
                Obsessive attention to detail ensures that every product meets our rigorous quality control standards.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow duration-300">
              <div className="w-14 h-14 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Sustainable Sourcing</h3>
              <p className="text-gray-500 leading-relaxed">
                We prioritize eco-friendly materials and ethical manufacturing processes to minimize our footprint.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow duration-300">
              <div className="w-14 h-14 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Customer First</h3>
              <p className="text-gray-500 leading-relaxed">
                Your satisfaction is our priority. We offer 24/7 support and a hassle-free return policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-24 px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Ready to experience the difference?
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => navigate('/products')}
            className="px-8 py-4 bg-black text-white font-bold text-sm uppercase tracking-widest hover:bg-gray-800 transition-all rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            Explore Collection
          </button>
          <button 
            onClick={() => navigate('/contact')}
            className="px-8 py-4 bg-white text-black border-2 border-gray-200 font-bold text-sm uppercase tracking-widest hover:border-black transition-all rounded-full"
          >
            Contact Support
          </button>
        </div>
      </section>

    </div>
  );
};

export default About;