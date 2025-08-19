import Header from '@/components/Header';
import Image from 'next/image';

export default function CookiePolicy() {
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
            Cookie Policy
          </h1>
          <p className="text-xl text-aviva-blue-100 leading-relaxed">
            How we collect and use your data
          </p>
          <div className="mt-4 text-sm text-aviva-blue-200">
            Updated 02/06/2025
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            
            {/* Cookie Management */}
            <div className="bg-aviva-blue-50 rounded-aviva-lg p-8 mb-12">
              <h2 className="text-2xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-4">
                Cookie Management
              </h2>
              <p className="text-aviva-neutral-700 mb-6">
                You can change your cookie preferences at any time via our Cookie Preference Centre.
              </p>
              <button className="bg-aviva-yellow-500 text-aviva-blue-800 px-6 py-3 rounded-full font-semibold hover:bg-aviva-yellow-400 transition-all duration-200">
                Manage Cookie Preferences
              </button>
            </div>

            {/* What are Cookies */}
            <div className="mb-12">
              <h2 className="text-3xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
                What are Cookies?
              </h2>
              <p className="text-aviva-neutral-700 text-lg leading-relaxed mb-6">
                Cookies are small text files placed on your device when you visit a website. Cookies are useful because they allow a website to recognise your visit, collect information about your use of that website and to provide you with a more personalised web experience.
              </p>
            </div>

            {/* Types of Cookies */}
            <div className="mb-12">
              <h2 className="text-3xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-8">
                Types of Cookies We Use
              </h2>
              
              <div className="space-y-8">
                <div className="bg-white rounded-aviva-lg shadow-aviva-card border-l-4 border-aviva-blue-600 p-6">
                  <h3 className="text-xl font-semibold text-aviva-neutral-900 mb-3">Strictly Necessary Cookies</h3>
                  <p className="text-aviva-neutral-700">
                    Essential cookies that enable basic website functionality, security, and user authentication. These cannot be disabled.
                  </p>
                </div>

                <div className="bg-white rounded-aviva-lg shadow-aviva-card border-l-4 border-aviva-green-600 p-6">
                  <h3 className="text-xl font-semibold text-aviva-neutral-900 mb-3">Performance Cookies</h3>
                  <p className="text-aviva-neutral-700">
                    Analytics cookies that help us understand how visitors use our website to improve performance and user experience.
                  </p>
                </div>

                <div className="bg-white rounded-aviva-lg shadow-aviva-card border-l-4 border-aviva-teal-600 p-6">
                  <h3 className="text-xl font-semibold text-aviva-neutral-900 mb-3">Functionality Cookies</h3>
                  <p className="text-aviva-neutral-700">
                    Cookies that remember your choices and preferences to provide enhanced, personalized features.
                  </p>
                </div>

                <div className="bg-white rounded-aviva-lg shadow-aviva-card border-l-4 border-aviva-yellow-500 p-6">
                  <h3 className="text-xl font-semibold text-aviva-neutral-900 mb-3">Targeting/Advertising Cookies</h3>
                  <p className="text-aviva-neutral-700">
                    Cookies used to deliver relevant advertisements and measure advertising campaign effectiveness.
                  </p>
                </div>
              </div>
            </div>

            {/* How to Manage Cookies */}
            <div className="mb-12">
              <h2 className="text-3xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
                How to Manage Cookies
              </h2>
              <p className="text-aviva-neutral-700 text-lg leading-relaxed mb-8">
                Most browsers allow you to disable cookies if you would like to. However, disabling cookies may impact your experience on our websites and certain parts may not work correctly.
              </p>
              
              <div className="bg-aviva-neutral-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-aviva-neutral-900 mb-4">Browser Settings</h3>
                <ul className="space-y-2 text-aviva-neutral-700">
                  <li><strong>Chrome:</strong> <a href="https://support.google.com/chrome/answer/95647" className="text-aviva-blue-600 hover:text-aviva-blue-800">Cookie Settings</a></li>
                  <li><strong>Firefox:</strong> <a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" className="text-aviva-blue-600 hover:text-aviva-blue-800">Cookie Settings</a></li>
                  <li><strong>Safari:</strong> <a href="https://support.apple.com/en-gb/guide/safari/sfri11471/mac" className="text-aviva-blue-600 hover:text-aviva-blue-800">Cookie Settings</a></li>
                  <li><strong>Edge:</strong> <a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" className="text-aviva-blue-600 hover:text-aviva-blue-800">Cookie Settings</a></li>
                </ul>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-aviva-wealth-800 rounded-aviva-lg p-8 text-white">
              <h2 className="text-2xl font-aviva-display font-display-bold mb-4">Contact Us</h2>
              <p className="text-white/90 mb-4">
                If you have any queries relating to this Cookie Policy, please email us at:
              </p>
              <a href="mailto:DATAPRT@aviva.com" className="text-aviva-yellow-500 hover:text-aviva-yellow-400 font-semibold">
                DATAPRT@aviva.com
              </a>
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
