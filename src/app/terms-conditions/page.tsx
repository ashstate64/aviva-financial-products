import Header from '@/components/Header';
import Image from 'next/image';

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-aviva-neutral-100">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-aviva-wealth-800 py-16 lg:py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-aviva-wealth-800 via-aviva-wealth-700 to-aviva-wealth-800"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block bg-aviva-yellow-500 text-aviva-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            LEGAL INFORMATION
          </div>
          <h1 className="text-4xl lg:text-6xl font-aviva-display font-display-bold text-white mb-6">
            Terms & Conditions
          </h1>
          <p className="text-xl text-aviva-blue-100 leading-relaxed">
            Important terms governing your use of our services
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            
            {/* Introduction */}
            <div className="bg-aviva-blue-50 rounded-aviva-lg p-8 mb-12">
              <h2 className="text-2xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-4">
                Important Information
              </h2>
              <p className="text-aviva-neutral-700 text-lg">
                These terms and conditions govern your use of Aviva's financial products and services. Please read them carefully before proceeding with any investment.
              </p>
            </div>

            {/* Regulatory Information */}
            <div className="mb-12">
              <h2 className="text-3xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
                Regulatory Information
              </h2>
              <div className="bg-white rounded-aviva-lg shadow-aviva-card border-l-4 border-aviva-blue-600 p-6 mb-6">
                <p className="text-aviva-neutral-700 text-lg leading-relaxed">
                  Aviva PLC is authorised by the Prudential Regulation Authority and regulated by the Financial Conduct Authority and the Prudential Regulation Authority. Our registered office is at St Helen's, 1 Undershaft, London EC3P 3DQ.
                </p>
              </div>
              <div className="bg-aviva-green-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-aviva-neutral-900 mb-3">FCA Registration</h3>
                <p className="text-aviva-neutral-700">
                  You can verify our regulatory status on the <a href="https://www.fca.org.uk/" className="text-aviva-blue-600 hover:text-aviva-blue-800 font-semibold" target="_blank" rel="noopener noreferrer">Financial Conduct Authority website</a>.
                </p>
              </div>
            </div>

            {/* Investment Risks */}
            <div className="mb-12">
              <h2 className="text-3xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
                Investment Risks
              </h2>
              <div className="bg-aviva-yellow-50 border border-aviva-yellow-500/30 rounded-lg p-6">
                <div className="flex items-start space-x-3">
                  <svg className="w-6 h-6 text-aviva-yellow-600 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path>
                  </svg>
                  <div>
                    <h3 className="text-lg font-semibold text-aviva-neutral-900 mb-2">Important Risk Warning</h3>
                    <p className="text-aviva-neutral-700">
                      The value of investments can go down as well as up and you may get back less than you invested. Past performance is not a reliable indicator of future results.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* FSCS Protection */}
            <div className="mb-12">
              <h2 className="text-3xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
                FSCS Protection
              </h2>
              <div className="bg-aviva-green-50 rounded-lg p-6">
                <p className="text-aviva-neutral-700 text-lg leading-relaxed">
                  Eligible deposits with Aviva are protected by the Financial Services Compensation Scheme (FSCS) up to £85,000 per person, per institution. For more information about FSCS protection, please visit <a href="https://www.fscs.org.uk/" className="text-aviva-blue-600 hover:text-aviva-blue-800 font-semibold" target="_blank" rel="noopener noreferrer">www.fscs.org.uk</a>.
                </p>
              </div>
            </div>

            {/* Website Terms */}
            <div className="mb-12">
              <h2 className="text-3xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
                Website Terms of Use
              </h2>
              <div className="space-y-6 text-aviva-neutral-700">
                <p>
                  By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.
                </p>
                <p>
                  The information on this website is for UK residents only and should not be relied upon by residents of any other country.
                </p>
                <p>
                  All information is provided in good faith but we make no representation or warranty of any kind regarding the accuracy, adequacy, validity, reliability, availability or completeness of any information.
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-aviva-wealth-800 rounded-aviva-lg p-8 text-white">
              <h2 className="text-2xl font-aviva-display font-display-bold mb-4">Contact Us</h2>
              <div className="space-y-4">
                <div>
                  <strong>Customer Services:</strong> 0800 285 1088
                </div>
                <div>
                  <strong>Email:</strong> <a href="mailto:customer.services@aviva.com" className="text-aviva-yellow-500 hover:text-aviva-yellow-400">customer.services@aviva.com</a>
                </div>
                <div>
                  <strong>Address:</strong> Aviva, Pitheavlis, Perth, PH2 0NH
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-aviva-wealth-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Image
              src="/images/aviva-logo.svg"
              alt="Aviva"
              width={140}
              height={27}
              className="h-8 w-auto mx-auto mb-6 filter invert"
            />
            <div className="text-sm text-white/70">
                              © 2025 Aviva PLC. All rights reserved. FCA Regulated.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
