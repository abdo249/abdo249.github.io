
import React from 'react';

const TermsOfUse: React.FC = () => {
  return (
    <div className="bg-black min-h-screen pt-40 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16">
          <span className="text-gold tracking-[0.5em] text-xs uppercase mb-2">Legal Information</span>
          <h1 className="font-serif text-5xl mb-6">Terms of Use</h1>
          <div className="w-24 h-[1px] bg-gold"></div>
        </header>

        <div className="prose prose-invert prose-gold max-w-none text-gray-300 space-y-10 leading-relaxed text-lg font-light">
          <section>
            <h2 className="text-2xl text-gold font-serif italic mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing areawatches.com (the "Site"), you acknowledge that you have read, understood, and agree to be bound by these Terms of Use. These terms constitute a legally binding agreement between you and Area Watches.
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-gold font-serif italic mb-4">2. Use of the Site</h2>
            <p>
              The Site is intended for personal, non-commercial use. You agree not to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Reproduce, duplicate, or exploit any portion of the Site for commercial gain.</li>
              <li>Use any robot, spider, or automated device to access the Site.</li>
              <li>Impersonate any person or entity related to Area Watches.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl text-gold font-serif italic mb-4">3. Intellectual Property</h2>
            <p>
              All content on areawatches.com, including text, graphics, logos, and images, is the exclusive property of Area Watches and is protected by international copyright and trademark laws. Unauthorized use of "Area Watches" or our proprietary designs is strictly prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-gold font-serif italic mb-4">4. Products and Orders</h2>
            <p>
              All descriptions and pricing are subject to change without notice. We reserve the right to refuse or cancel any order for any reason, including limitations on quantities or errors in product or pricing information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-gold font-serif italic mb-4">5. Limitation of Liability</h2>
            <p>
              Area Watches shall not be liable for any direct, indirect, or incidental damages resulting from the use or inability to use the Site or the performance of products purchased through the Site, beyond the purchase price of the specific product in question.
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-gold font-serif italic mb-4">6. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of Switzerland, without regard to its conflict of law provisions.
            </p>
          </section>

          <footer className="pt-12 border-t border-gray-900">
            <p className="text-sm text-gray-500 uppercase tracking-widest">
              Last Updated: March 2024. For inquiries: legal@areawatches.com
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;
