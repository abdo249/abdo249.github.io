
import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-black min-h-screen pt-40 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16">
          <span className="text-gold tracking-[0.5em] text-xs uppercase mb-2">Legal Information</span>
          <h1 className="font-serif text-5xl mb-6">Privacy Policy</h1>
          <div className="w-24 h-[1px] bg-gold"></div>
        </header>

        <div className="prose prose-invert prose-gold max-w-none text-gray-300 space-y-10 leading-relaxed text-lg font-light">
          <section>
            <h2 className="text-2xl text-gold font-serif italic mb-4">1. Commitment to Privacy</h2>
            <p>
              At Area Watches (areawatches.com), your privacy is paramount. This policy outlines how we collect, use, and safeguard your personal information when you interact with our luxury platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-gold font-serif italic mb-4">2. Information Collection</h2>
            <p>
              We collect information that identifies you ("Personal Data") only when voluntarily provided. This includes:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Contact details (Name, Email, Phone Number)</li>
              <li>Delivery and billing addresses</li>
              <li>Purchase history and collection preferences</li>
              <li>Engraving and personalization details</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl text-gold font-serif italic mb-4">3. Tracking & Targeted Advertising</h2>
            <p>
              To provide a sophisticated experience, we utilize advanced tracking technologies including:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Google Analytics:</strong> To understand site usage and improve our digital boutique.</li>
              <li><strong>Facebook Pixel:</strong> For targeted advertising and remarketing of specific timepieces.</li>
              <li><strong>Cookies:</strong> To remember your preferences and manage your shopping bag.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl text-gold font-serif italic mb-4">4. Use of Information</h2>
            <p>
              Your data is used exclusively to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Process and fulfill your luxury acquisitions.</li>
              <li>Communicate regarding product maintenance and private events.</li>
              <li>Customize your experience within the Area Watches ecosystem.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl text-gold font-serif italic mb-4">5. Data Security</h2>
            <p>
              We implement industry-standard encryption and physical security measures. All transaction details are processed through secure gateways, and we never store raw credit card data on our servers.
            </p>
          </section>

          <footer className="pt-12 border-t border-gray-900">
            <p className="text-sm text-gray-500 uppercase tracking-widest">
              Last Updated: March 2024. For inquiries: privacy@areawatches.com
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
