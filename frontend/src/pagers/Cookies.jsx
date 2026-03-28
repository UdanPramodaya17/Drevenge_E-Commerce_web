import React from 'react';
import { Cookie, Settings, Info } from 'lucide-react';

const Cookies = () => {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-900 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4">Cookie Policy</h1>
          <p className="text-gray-500">Last updated: January 8, 2026</p>
        </div>

        <div className="space-y-12">
          
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><Cookie size={20} /></div>
              <h2 className="text-xl font-bold">1. What Are Cookies?</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Cookies are small text files that are downloaded to your computer or mobile device when you visit a website. They allow the website to recognize your device and store some information about your preferences or past actions.
            </p>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Info size={20} /></div>
              <h2 className="text-xl font-bold">2. How We Use Cookies</h2>
            </div>
            <ul className="list-disc pl-5 space-y-3 text-gray-600 ml-2">
              <li><strong>Essential Cookies:</strong> Necessary for the website to function (e.g., holding items in your shopping cart).</li>
              <li><strong>Performance Cookies:</strong> Help us understand how visitors interact with our website by collecting anonymous information.</li>
              <li><strong>Functionality Cookies:</strong> Allow the website to remember choices you make (such as your username or language).</li>
            </ul>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gray-100 text-gray-700 rounded-lg"><Settings size={20} /></div>
              <h2 className="text-xl font-bold">3. Managing Cookies</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Most web browsers automatically accept cookies, but you can usually modify your browser setting to decline cookies if you prefer. However, this may prevent you from taking full advantage of the website features, such as the checkout process.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Cookies;