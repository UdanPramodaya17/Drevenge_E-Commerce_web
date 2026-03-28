import React from 'react';
import { Mail, MapPin, Phone, Clock, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-900">
      
      {/* --- HERO HEADER --- */}
      <div className="bg-gray-50 py-20 px-4 text-center border-b border-gray-100">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-gray-900">
          Get in Touch
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto text-lg">
          Have a question or just want to say hi? We'd love to hear from you.
        </p>
      </div>

      {/* --- MAIN CONTENT SECTION --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16">
          
          {/* LEFT COLUMN: Contact Information */}
          <div className="lg:col-span-5 space-y-10 mb-12 lg:mb-0">
            
            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Fill out the form and our team will get back to you within 24 hours.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-6">
              
              <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-100 transition-all hover:shadow-md">
                <div className="bg-white p-3 rounded-full shadow-sm text-black">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Chat to us</h3>
                  <p className="text-sm text-gray-500 mb-1">Our friendly team is here to help.</p>
                  <a href="mailto:hello@brand.com" className="text-sm font-semibold underline decoration-gray-300 underline-offset-4 hover:decoration-black transition-all">
                    hello@brand.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-100 transition-all hover:shadow-md">
                <div className="bg-white p-3 rounded-full shadow-sm text-black">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Visit us</h3>
                  <p className="text-sm text-gray-500 mb-1">Come say hello at our office HQ.</p>
                  <p className="text-sm font-semibold text-gray-800">
                    100 Smith Street, <br/> Collingwood VIC 3066 AU
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-100 transition-all hover:shadow-md">
                <div className="bg-white p-3 rounded-full shadow-sm text-black">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Call us</h3>
                  <p className="text-sm text-gray-500 mb-1">Mon-Fri from 8am to 5pm.</p>
                  <a href="tel:+1555000000" className="text-sm font-semibold underline decoration-gray-300 underline-offset-4 hover:decoration-black transition-all">
                    +1 (555) 000-0000
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN: Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <MessageSquare className="text-gray-400" size={24} /> 
              Send a Message
            </h2>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">First Name</label>
                  <input 
                    type="text" 
                    placeholder="Jane" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all bg-gray-50 focus:bg-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Last Name</label>
                  <input 
                    type="text" 
                    placeholder="Doe" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all bg-gray-50 focus:bg-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <input 
                  type="email" 
                  placeholder="jane@example.com" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all bg-gray-50 focus:bg-white"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Phone Number (Optional)</label>
                <input 
                  type="tel" 
                  placeholder="+1 (555) 000-0000" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all bg-gray-50 focus:bg-white"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Message</label>
                <textarea 
                  rows={5}
                  placeholder="Tell us how we can help..." 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all bg-gray-50 focus:bg-white resize-none"
                />
              </div>

              <button 
                type="button" // Change to 'submit' when connecting logic
                className="w-full bg-black text-white font-bold text-lg py-4 rounded-xl hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl flex justify-center items-center gap-2 group"
              >
                Send Message 
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* --- FAQ SECTION (Optional but Professional) --- */}
      <div className="bg-gray-50 py-20 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">Frequently Asked Questions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg mb-2">What is your return policy?</h3>
              <p className="text-gray-500 text-sm">We offer a 30-day money-back guarantee on all products. If you're not satisfied, simply return it for a full refund.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg mb-2">How do I track my order?</h3>
              <p className="text-gray-500 text-sm">Once shipped, you’ll receive an email with a tracking number. You can also track it in your "My Orders" page.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Contact;