import Header from '@/components/Header';
import Image from 'next/image';

export default function PrivacyPolicy() {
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
            Privacy Policy
          </h1>
          <p className="text-xl text-aviva-blue-100 leading-relaxed">
            How we protect and use your personal information
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            
            {/* Your Privacy Matters */}
            <div className="bg-aviva-blue-50 rounded-aviva-lg p-8 mb-12">
              <h2 className="text-2xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-4">
                Your Privacy Matters
              </h2>
              <p className="text-aviva-neutral-700 text-lg">
                We take your personal privacy seriously and are committed to protecting your data in accordance with UK data protection laws.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="mb-12">
              <h2 className="text-3xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
                Information We Collect
              </h2>
              <p className="text-aviva-neutral-700 text-lg leading-relaxed mb-8">
                To provide you with products and financial services that are relevant to your needs, we must be provided with accurate information. We collect and process personal data in accordance with applicable data protection laws.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6">
                  <h3 className="text-xl font-semibold text-aviva-neutral-900 mb-4">What We Collect</h3>
                  <ul className="space-y-2 text-aviva-neutral-700">
                    <li>• Contact information</li>
                    <li>• Financial information</li>
                    <li>• Website usage data</li>
                    <li>• Device information</li>
                  </ul>
                </div>

                <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6">
                  <h3 className="text-xl font-semibold text-aviva-neutral-900 mb-4">How We Use It</h3>
                  <ul className="space-y-2 text-aviva-neutral-700">
                    <li>• Provide services</li>
                    <li>• Improve user experience</li>
                    <li>• Comply with regulations</li>
                    <li>• Prevent fraud</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* How We Protect It */}
            <div className="mb-12">
              <h2 className="text-3xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
                How We Protect It
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center space-x-4 bg-aviva-green-50 rounded-lg p-4">
                  <div className="w-12 h-12 bg-aviva-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-aviva-neutral-900">Encryption in transit</div>
                    <div className="text-sm text-aviva-neutral-600">All data encrypted during transmission</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 bg-aviva-blue-50 rounded-lg p-4">
                  <div className="w-12 h-12 bg-aviva-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-aviva-neutral-900">Secure data centers</div>
                    <div className="text-sm text-aviva-neutral-600">Protected infrastructure and storage</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 bg-aviva-teal-50 rounded-lg p-4">
                  <div className="w-12 h-12 bg-aviva-teal-500 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 8a6 6 0 01-7.743 5.743L10 14l-1 1-1 1H6v2H2v-4l4.257-4.257A6 6 0 1118 8zm-6-4a1 1 0 100 2 2 2 0 012 2 1 1 0 102 0 4 4 0 00-4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-aviva-neutral-900">Access controls</div>
                    <div className="text-sm text-aviva-neutral-600">Restricted access to authorized personnel only</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 bg-aviva-yellow-50 rounded-lg p-4">
                  <div className="w-12 h-12 bg-aviva-yellow-500 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-aviva-blue-800" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-aviva-neutral-900">Regular security audits</div>
                    <div className="text-sm text-aviva-neutral-600">Continuous monitoring and assessment</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Your Rights */}
            <div className="mb-12">
              <h2 className="text-3xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
                Your Rights
              </h2>
              <p className="text-aviva-neutral-700 text-lg leading-relaxed">
                Under UK data protection laws, you have rights regarding your personal data including the right to access, correct, delete, or restrict processing of your data.
              </p>
            </div>

            {/* Contact */}
            <div className="bg-aviva-wealth-800 rounded-aviva-lg p-8 text-white">
              <h2 className="text-2xl font-aviva-display font-display-bold mb-4">Contact Our Data Protection Team</h2>
              <div className="space-y-4">
                <div>
                  <strong>Email:</strong> <a href="mailto:DATAPRT@aviva.com" className="text-aviva-yellow-500 hover:text-aviva-yellow-400">DATAPRT@aviva.com</a>
                </div>
                <div>
                  <strong>Post:</strong> The Data Protection Team, Aviva, Pitheavlis, Perth, PH2 0NH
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
