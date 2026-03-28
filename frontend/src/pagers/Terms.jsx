import React from 'react';
import { FileText, AlertCircle, CheckSquare } from 'lucide-react';

const Terms = () => {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-900 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4">Terms of Service</h1>
          <p className="text-gray-500">Last updated: January 8, 2026</p>
        </div>

        <div className="space-y-12">
          
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gray-100 text-gray-700 rounded-lg"><FileText size={20} /></div>
              <h2 className="text-xl font-bold">1. Overview</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              This website is operated by [Company Name]. Throughout the site, the terms "we", "us", and "our" refer to [Company Name]. By visiting our site and/or purchasing something from us, you engage in our "Service" and agree to be bound by the following terms and conditions.
            </p>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gray-100 text-gray-700 rounded-lg"><CheckSquare size={20} /></div>
              <h2 className="text-xl font-bold">2. User Responsibilities</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              You agree not to reproduce, duplicate, copy, sell, resell or exploit any portion of the Service, use of the Service, or access to the Service without express written permission by us. You must not transmit any worms or viruses or any code of a destructive nature.
            </p>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gray-100 text-gray-700 rounded-lg"><AlertCircle size={20} /></div>
              <h2 className="text-xl font-bold">3. Products and Services</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              We reserve the right to limit the sales of our products or Services to any person, geographic region, or jurisdiction. We may exercise this right on a case-by-case basis. We reserve the right to limit the quantities of any products or services that we offer. All descriptions of products or product pricing are subject to change at anytime without notice.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4">4. Governing Law</h2>
            <p className="text-gray-600 leading-relaxed">
              These Terms of Service and any separate agreements whereby we provide you Services shall be governed by and construed in accordance with the laws of Sri Lanka.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Terms;