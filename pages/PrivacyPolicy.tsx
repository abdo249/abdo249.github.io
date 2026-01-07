import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-black pt-24 pb-24 px-4">
      <div className="max-w-3xl mx-auto prose prose-invert">
        <h1 className="font-serif text-5xl italic text-white mb-12">Privacy Policy</h1>

        {/* Explicit statement in English - prominently at the top */}
        <div className="bg-gray-900 border border-gold p-8 rounded-lg mb-12 shadow-lg">
          <p className="text-white text-lg leading-relaxed text-center font-medium">
            We respect your privacy and are committed to protecting your personal data.  
            The information collected, such as your name and phone number, is used solely for the purpose of communication and providing the requested service, 
            and your data will not be shared with any third party.  
            <br /><br />
            <strong>By using this advertisement or submitting your information, you agree to this Privacy Policy.</strong>
          </p>
        </div>

        <p className="text-gray-400 leading-relaxed mb-6">
          At Area Watches, we respect your privacy and are committed to protecting it. This policy describes how we collect, use, and handle your information.
        </p>

        <h2 className="text-gold font-serif italic text-2xl mt-12 mb-4">Information We Collect</h2>
        <p className="text-gray-400 mb-6">
          We collect information that you provide directly to us, such as when you create an account, make a purchase, or contact our customer support.
        </p>

        <h2 className="text-gold font-serif italic text-2xl mt-12 mb-4">Security</h2>
        <p className="text-gray-400 mb-6">
          We implement a variety of security measures to maintain the safety of your personal information. All sensitive information is transmitted via Secure Socket Layer (SSL) technology.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
