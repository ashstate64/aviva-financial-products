'use client';

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Header from '@/components/Header';

const productDetails = {
  'fixed-income-a': {
    title: "Fixed Income Bond - Series A",
    productType: "Fixed Income Bond",
    primaryRate: "4.375%",
    rateLabel: "Annual Coupon",
    isin: "XS1488459485",
    maturityDate: "12 September 2049",
    issueDate: "12 September 2016",
    currency: "GBP",
    minInvestment: "£100,000",
    issueSize: "£400.0M",
    outstandingAmount: "£400.0M",
    couponFrequency: "Bi-annually",
    prospectusUrl: "/aviva-2024-supplementary-prospectus.pdf",
    prospectusSize: "2.4 MB",
    description: "This fixed income bond offers a competitive annual coupon of 4.375% with bi-annual payments. Issued by Aviva PLC, this bond provides a secure investment opportunity with a long-term maturity extending to 2049.",
    keyFeatures: [
      "Senior Subordinated Unsecured bond structure",
      "Variable rate with Fix to Float mechanism",
      "Solvency II Tier 2 Capital qualification",
      "Listed on major exchanges for liquidity",
      "Strong credit rating from A.M. Best",
      "Use of proceeds for general corporate purposes"
    ],
    riskFactors: [
      "Credit risk associated with Aviva PLC",
      "Interest rate risk due to long maturity",
      "Currency risk for non-GBP investors",
      "Early redemption provisions may apply"
    ],
    bgColor: "bg-gradient-to-br from-aviva-blue-50 to-white",
    accentColor: "border-aviva-blue-600"
  },
  'fixed-income-b': {
    title: "Fixed Income Bond - Series B",
    productType: "Fixed Income Bond",
    primaryRate: "6.125%",
    rateLabel: "Annual Coupon",
    isin: "XS0138717441",
    maturityDate: "14 November 2036",
    issueDate: "14 November 2001",
    currency: "GBP",
    minInvestment: "£10,000",
    issueSize: "£700.0M",
    outstandingAmount: "£200.0M",
    couponFrequency: "Annually",
    prospectusUrl: "/Final-Terms-Tier-2-Notes-Sept-2024.pdf",
    prospectusSize: "1.8 MB",
    description: "A higher-yielding fixed income bond with an attractive 6.125% annual coupon. This established bond has been performing well since its 2001 issue date and offers excellent returns for conservative investors.",
    keyFeatures: [
      "Higher yield at 6.125% annual coupon",
      "Lower minimum investment of £10,000",
      "Established track record since 2001",
      "Annual coupon payments for simplicity",
      "Strong liquidity with £200M outstanding",
      "Reference rate tied to 5Y UK Gilt"
    ],
    riskFactors: [
      "Credit risk associated with Aviva PLC",
      "Interest rate sensitivity",
      "Market liquidity considerations",
      "Early redemption call options"
    ],
    bgColor: "bg-gradient-to-br from-aviva-teal-50 to-white",
    accentColor: "border-aviva-teal-600"
  },
  'savings-account': {
    title: "High Interest Savings Account",
    productType: "Savings Account",
    primaryRate: "4.24%",
    rateLabel: "AER (Annual Equivalent Rate)",
    isin: "N/A",
    maturityDate: "1 Year Fixed Term",
    issueDate: "Available Now",
    currency: "GBP",
    minInvestment: "£25,000",
    issueSize: "Unlimited",
    outstandingAmount: "£2,000,000 Maximum",
    couponFrequency: "Monthly Interest Payments",
    prospectusUrl: "/aviva-2024-supplementary-prospectus.pdf",
    prospectusSize: "2.4 MB",
    description: "Our High Interest Savings Account offers competitive returns with the security and flexibility you need. With a 4.24% AER and FSCS protection up to £85,000 per person, this account provides peace of mind alongside excellent returns.",
    keyFeatures: [
      "Competitive 4.24% AER fixed for 1 year",
      "FSCS protected up to £85,000 per person",
      "Monthly interest payment options",
      "14-day cooling-off period",
      "No monthly account fees",
      "Online and mobile banking access",
      "Instant access to funds at maturity",
      "Automatic renewal options available"
    ],
    riskFactors: [
      "Fixed rate may become uncompetitive",
      "Early withdrawal restrictions apply",
      "Interest rates subject to change at renewal",
      "FSCS protection limits apply"
    ],
    bgColor: "bg-gradient-to-br from-aviva-green-50 to-white",
    accentColor: "border-aviva-green-600"
  }
};

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;
  const product = productDetails[productId as keyof typeof productDetails];

  if (!product) {
    return (
      <div className="min-h-screen bg-aviva-neutral-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-aviva-neutral-900 mb-4">Product Not Found</h1>
          <button 
            onClick={() => router.push('/')}
            className="aviva-button-primary"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-aviva-neutral-100">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-aviva-wealth-800 py-16 lg:py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-aviva-wealth-800 via-aviva-wealth-700 to-aviva-wealth-800"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={() => router.push('/')}
            className="inline-flex items-center text-aviva-blue-100 hover:text-white mb-8 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Back to Products
          </button>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-aviva-yellow-500 text-aviva-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                {product.productType.toUpperCase()}
              </div>
              <h1 className="text-4xl lg:text-6xl font-aviva-display font-display-bold text-white mb-6">
                {product.title}
              </h1>
              <p className="text-xl text-aviva-blue-100 mb-8 leading-relaxed">
                {product.description}
              </p>
              <div className="flex items-center space-x-8">
                <div>
                  <div className="text-5xl font-display-bold text-aviva-yellow-500 mb-2">
                    {product.primaryRate}
                  </div>
                  <div className="text-sm text-aviva-blue-100 uppercase tracking-wide">
                    {product.rateLabel}
                  </div>
                </div>
                <div className="h-16 w-px bg-aviva-blue-300"></div>
                <div>
                  <div className="text-2xl font-semibold text-white mb-2">
                    {product.minInvestment}
                  </div>
                  <div className="text-sm text-aviva-blue-100 uppercase tracking-wide">
                    Minimum Investment
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className={`${product.bgColor} rounded-aviva-lg shadow-2xl border-l-4 ${product.accentColor} p-8`}>
                <h3 className="text-2xl font-display-bold text-aviva-neutral-900 mb-6">
                  Quick Facts
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="font-medium text-aviva-neutral-700">ISIN:</span>
                    <span className="font-semibold text-aviva-neutral-900">{product.isin}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-aviva-neutral-700">Currency:</span>
                    <span className="font-semibold text-aviva-neutral-900">{product.currency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-aviva-neutral-700">Maturity:</span>
                    <span className="font-semibold text-aviva-neutral-900">{product.maturityDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-aviva-neutral-700">Issue Size:</span>
                    <span className="font-semibold text-aviva-neutral-900">{product.issueSize}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-aviva-neutral-700">Payment Frequency:</span>
                    <span className="font-semibold text-aviva-neutral-900">{product.couponFrequency}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl lg:text-4xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-8">
                Key Features
              </h2>
              <div className="space-y-4">
                {product.keyFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-aviva-green-500 rounded-full flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-aviva-neutral-700 leading-relaxed">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl lg:text-4xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-8">
                Risk Considerations
              </h2>
              <div className="space-y-4">
                {product.riskFactors.map((risk, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-aviva-yellow-500 rounded-full flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-aviva-blue-800" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-aviva-neutral-700 leading-relaxed">{risk}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Calculator Section */}
      <section className="py-16 lg:py-24 bg-aviva-neutral-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
              Investment Calculator
            </h2>
            <p className="text-xl text-aviva-neutral-600">
              Calculate your potential returns with our interactive calculator
            </p>
          </div>
          
          <div className="bg-white rounded-aviva-lg shadow-aviva-card p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-medium text-aviva-neutral-700 mb-2">
                  Investment Amount (£)
                </label>
                <input 
                  type="number" 
                  defaultValue="100000"
                  className="w-full px-4 py-3 border border-aviva-neutral-300 rounded-lg focus:ring-2 focus:ring-aviva-blue-500 focus:border-transparent"
                  placeholder="Enter amount"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-aviva-neutral-700 mb-2">
                  Investment Period
                </label>
                <select className="w-full px-4 py-3 border border-aviva-neutral-300 rounded-lg focus:ring-2 focus:ring-aviva-blue-500 focus:border-transparent">
                  <option>1 Year</option>
                  <option>2 Years</option>
                  <option>5 Years</option>
                  <option>Until Maturity</option>
                </select>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-aviva-blue-50 rounded-lg">
              <h3 className="text-lg font-semibold text-aviva-neutral-900 mb-4">Projected Returns</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-aviva-blue-800">£104,375</div>
                  <div className="text-sm text-aviva-neutral-600">Annual Interest</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-aviva-blue-800">£521,875</div>
                  <div className="text-sm text-aviva-neutral-600">5-Year Total</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-aviva-blue-800">£1,043,750</div>
                  <div className="text-sm text-aviva-neutral-600">10-Year Total</div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 text-center space-y-4">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="https://wonderful-cucurucho-fd0d8c.netlify.app/auth/register"
                  className="bg-aviva-yellow-500 text-aviva-blue-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-aviva-yellow-400 transition-all duration-200 transform hover:-translate-y-1 shadow-xl hover:shadow-2xl inline-block"
                >
                  Invest Now
                </a>
                <a 
                  href={`/calculator?bond=${params.id}`}
                  className="border-2 border-aviva-blue-600 text-aviva-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-aviva-blue-600 hover:text-white transition-all duration-200 transform hover:-translate-y-1 inline-flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Calculate Returns
                </a>
              </div>
              <a 
                href={product.prospectusUrl}
                download
                className="border-2 border-aviva-neutral-400 text-aviva-neutral-600 px-6 py-3 rounded-full font-semibold hover:bg-aviva-neutral-100 transition-all duration-200 inline-flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2zM3 7a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V7zM4 3a2 2 0 00-2 2v1a1 1 0 001 1h14a1 1 0 001-1V5a2 2 0 00-2-2H4z" clipRule="evenodd"></path>
                </svg>
                Download Prospectus ({product.prospectusSize})
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-aviva-wealth-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-aviva-display font-display-bold text-white mb-6">
            Ready to Invest?
          </h2>
          <p className="text-xl text-aviva-blue-100 mb-8">
            Speak with our financial advisors to get started with your investment journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-aviva-yellow-500 text-aviva-blue-800 px-8 py-4 rounded-full font-semibold text-lg hover:bg-aviva-yellow-400 transition-all duration-200 transform hover:-translate-y-1 shadow-aviva hover:shadow-xl">
              Speak to an Advisor
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-aviva-wealth-800 transition-all duration-200 transform hover:-translate-y-1">
              Download Brochure
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
