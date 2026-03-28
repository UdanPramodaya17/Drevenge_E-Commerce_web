import React from 'react';
import { Shield, Lock, Eye } from 'lucide-react';

const Privacy = () => {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-900 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4">Privacy Policy</h1>
          <p className="text-gray-500">Last updated: January 8, 2026</p>
        </div>

        {/* Content */}
        <div className="space-y-12">
          
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Shield size={20} /></div>
              <h2 className="text-xl font-bold">1. Introduction</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              We value your trust and are committed to protecting your personal information. This Privacy Policy outlines how we collect, use, and safeguard your data when you visit our website or make a purchase. By using our services, you agree to the terms described in this policy.
            </p>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Eye size={20} /></div>
              <h2 className="text-xl font-bold">2. Information We Collect</h2>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-gray-600 ml-2">
              <li><strong>Personal Information:</strong> Name, email address, phone number, shipping address, and payment details provided during checkout.</li>
              <li><strong>Usage Data:</strong> Information about your device, browser type, IP address, and pages visited to improve our store's performance.</li>
              <li><strong>Cookies:</strong> Small data files stored on your device to enhance your browsing experience (see our Cookie Policy).</li>
            </ul>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-50 text-green-600 rounded-lg"><Lock size={20} /></div>
              <h2 className="text-xl font-bold">3. How We Use Your Information</h2>
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              We use your data solely for the following purposes:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600 ml-2">
              <li>Processing and fulfilling your orders securely.</li>
              <li>Communicating with you regarding order updates and support.</li>
              <li>Improving our website layout and product offerings based on user behavior.</li>
              <li>Sending promotional emails (only if you have opted in).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4">4. Data Security</h2>
            <p className="text-gray-600 leading-relaxed">
              We implement industry-standard security measures, including SSL encryption, to protect your personal information during transmission and storage. We do not sell or trade your data to third parties.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Privacy;