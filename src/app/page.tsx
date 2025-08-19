import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import ComparisonToggle from '@/components/ComparisonToggle';
import Image from 'next/image';

export default function Home() {
  const products = [
    {
      title: "Fixed Income Bond - Series A",
      productType: "Fixed Income",
      primaryRate: "4.375%",
      rateLabel: "Annual Coupon",
      productId: "fixed-income-a",
      heroImage: "/images/male-financial-advisor-taking-photo-of-account-document-on-desk-at-home-office.2880x1620px.$16x9-mobile-4cols$.jpg",
      keyHighlights: [
        "Competitive 4.375% annual coupon",
        "Long-term investment until 2049",
        "Strong A- credit rating",
        "Semi-annual interest payments"
      ],
      features: [
        { label: "ISIN", value: "XS1488459485" },
        { label: "Min Investment", value: "£100,000" },
        { label: "Coupon frequency", value: "Semi-annual" },
        { label: "Redemption date", value: "12 September 2049" },
        { label: "Credit Rating", value: "A- (AM Best)" },
        { label: "Outstanding", value: "£400.0M" }
      ],
      bgColor: "bg-gradient-to-br from-aviva-blue-50 to-white",
      accentColor: "border-aviva-blue-600"
    },
    {
      title: "Fixed Income Bond - Series B",
      productType: "Fixed Income",
      primaryRate: "6.125%",
      rateLabel: "Annual Coupon",
      productId: "fixed-income-b",
      heroImage: "/images/man-using-laptop-holding-mug-sitting-coach.2880x1620px.$16x9-mobile-4cols$.jpg",
      keyHighlights: [
        "Higher yield at 6.125% annually",
        "Lower minimum investment £10,000",
        "Established since 2001",
        "Strong liquidity with £200M outstanding"
      ],
      features: [
        { label: "ISIN", value: "XS0138717441" },
        { label: "Min Investment", value: "£10,000" },
        { label: "Coupon frequency", value: "Annually" },
        { label: "Redemption date", value: "14 November 2036" },
        { label: "Credit Rating", value: "A- (AM Best)" },
        { label: "Outstanding", value: "£200.0M" }
      ],
      bgColor: "bg-gradient-to-br from-aviva-teal-50 to-white",
      accentColor: "border-aviva-teal-600"
    },
    {
      title: "High Interest Savings Account",
      productType: "Savings Account",
      primaryRate: "4.24%",
      rateLabel: "AER (FSCS Protected)",
      productId: "savings-account",
      heroImage: "/images/happy-young-woman-with-breakfast-at-sunny-campsite.2880x1620px.$16x9-mobile-4cols$.jpg",
      keyHighlights: [
        "Competitive 4.24% AER fixed rate",
        "FSCS protected up to £85,000",
        "Monthly interest payments",
        "14-day cooling-off period"
      ],
      features: [
        { label: "Rate type", value: "Fixed 1 Year" },
        { label: "Min amount", value: "£25,000" },
        { label: "Max amount", value: "£2,000,000" },
        { label: "Interest payments", value: "Monthly" },
        { label: "FSCS protection", value: "Up to £85,000" },
        { label: "Cooling-off period", value: "14 days" }
      ],
      bgColor: "bg-gradient-to-br from-aviva-green-50 to-white",
      accentColor: "border-aviva-green-600"
    }
  ];

  return (
    <div className="min-h-screen bg-aviva-neutral-100">
      <Header />
      <Hero />
      
      {/* Products Section */}
      <section id="products" className="py-8 sm:py-16 lg:py-24 bg-aviva-neutral-100 relative">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-aviva-blue-300 rounded-full transform -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-aviva-yellow-300 rounded-full transform translate-y-1/2"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-4 sm:mb-6">
              Premium Financial Products
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-aviva-neutral-600 max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8">
              Choose from our carefully selected range of fixed income bonds and high-yield savings accounts, 
              designed to deliver competitive returns while maintaining the security you expect from Aviva.
            </p>
            
            <ComparisonToggle products={products} />
          </div>
          
          {/* Products Grid - Mobile Optimized */}
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 md:gap-8 xl:gap-12">
            {products.map((product, index) => (
              <div 
                key={index} 
                className="animate-slide-up" 
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <ProductCard {...product} productId={product.productId} heroImage={product.heroImage} keyHighlights={product.keyHighlights} />
              </div>
            ))}
          </div>
          
          {/* Performance Metrics */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h3 className="text-2xl lg:text-3xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-4">
                Market Performance
              </h3>
              <p className="text-lg text-aviva-neutral-600">
                Real-time performance data for our financial products
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 bg-aviva-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-aviva-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z"></path>
                  </svg>
                </div>
                <div className="text-3xl font-display-bold text-aviva-blue-800 mb-2">£1.2B+</div>
                <div className="text-sm text-aviva-neutral-600 uppercase tracking-wide">Assets Under Management</div>
              </div>
              <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 bg-aviva-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-aviva-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                </div>
                <div className="text-3xl font-display-bold text-aviva-green-600 mb-2">A-</div>
                <div className="text-sm text-aviva-neutral-600 uppercase tracking-wide">Credit Rating (AM Best)</div>
              </div>
              <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 bg-aviva-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-aviva-teal-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path>
                  </svg>
                </div>
                <div className="text-3xl font-display-bold text-aviva-teal-600 mb-2">25+</div>
                <div className="text-sm text-aviva-neutral-600 uppercase tracking-wide">Years Experience</div>
              </div>
              <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 bg-aviva-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-aviva-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"></path>
                    <path d="M6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path>
                  </svg>
                </div>
                <div className="text-3xl font-display-bold text-aviva-yellow-600 mb-2">33M+</div>
                <div className="text-sm text-aviva-neutral-600 uppercase tracking-wide">Global Customers</div>
              </div>
            </div>
          </div>
          
          {/* Trust Section - Improved */}
          <div className="mt-20 text-center">
            <h3 className="text-2xl lg:text-3xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-8">
              Trusted by Leading Financial Institutions
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-70 hover:opacity-100 transition-opacity duration-300">
              <Image
                src="/images/Logos_Banks_UK_Specs_Prodtable_Aldermore.png"
                alt="Aldermore Bank"
                width={120}
                height={60}
                className="h-10 w-auto filter grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105"
              />
              <Image
                src="/images/Logos_Banks_UK_Specs_Prodtable_HTB.png"
                alt="HTB Bank"
                width={120}
                height={60}
                className="h-10 w-auto filter grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105"
              />
              <Image
                src="/images/Logos_Banks_UK_Specs_Prodtable_Paragon.png"
                alt="Paragon Bank"
                width={120}
                height={60}
                className="h-10 w-auto filter grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105"
              />
              <Image
                src="/images/MBS_CS.png"
                alt="MBS"
                width={120}
                height={60}
                className="h-10 w-auto filter grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* New to Investing Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
              New to Investing?
            </h2>
            <p className="text-xl text-aviva-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Get started with our comprehensive guides and tools to help you make informed investment decisions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Investment Guide */}
            <div className="bg-aviva-wealth-800 rounded-aviva-lg shadow-aviva-card overflow-hidden">
              <div className="relative h-48">
                <Image
                  src="/images/grandpa-playing-with-granddaugther-2880x1620px.$16x9-mobile-4cols$.jpg"
                  alt="Investment guidance"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-aviva-wealth-800/40"></div>
              </div>
              <div className="p-6 text-white">
                <h3 className="text-xl font-display-bold mb-4">Your Guide to Investing</h3>
                <p className="text-white/90 mb-6 leading-relaxed">
                  Learn the fundamentals of fixed income bonds, coupon rates, credit ratings, and how to build a diversified portfolio.
                </p>
                <a 
                  href="https://wonderful-cucurucho-fd0d8c.netlify.app/auth/register"
                  className="bg-aviva-yellow-500 text-aviva-blue-800 px-6 py-3 rounded-full font-bold hover:bg-aviva-yellow-400 transition-all duration-200 transform hover:-translate-y-0.5 text-sm inline-block text-center"
                >
                  Start Learning
                </a>
              </div>
            </div>
            
            {/* SIPP or ISA */}
            <div className="bg-aviva-wealth-800 rounded-aviva-lg shadow-aviva-card overflow-hidden">
              <div className="relative h-48">
                <Image
                  src="/images/woman-typing-on-smartphone-in-metro-2880x1620px.$16x9-mobile-4cols$.jpg"
                  alt="SIPP and ISA options"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-aviva-wealth-800/40"></div>
              </div>
              <div className="p-6 text-white">
                <h3 className="text-xl font-display-bold mb-4">SIPP or ISA?</h3>
                <p className="text-white/90 mb-6 leading-relaxed">
                  Compare tax-efficient investment wrappers and discover which option works best for your financial goals and circumstances.
                </p>
                <a 
                  href="https://wonderful-cucurucho-fd0d8c.netlify.app/auth/login"
                  className="bg-aviva-yellow-500 text-aviva-blue-800 px-6 py-3 rounded-full font-bold hover:bg-aviva-yellow-400 transition-all duration-200 transform hover:-translate-y-0.5 text-sm inline-block text-center"
                >
                  Compare Options
                </a>
              </div>
            </div>
            
            {/* Financial Advice */}
            <div className="bg-aviva-wealth-800 rounded-aviva-lg shadow-aviva-card overflow-hidden">
              <div className="relative h-48">
                <Image
                  src="/images/mother-feeding-son-sitting-with-family-in-kitchen.2880x1620px.$16x9-mobile-4cols$.jpg"
                  alt="Financial advice"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-aviva-wealth-800/40"></div>
              </div>
              <div className="p-6 text-white">
                <h3 className="text-xl font-display-bold mb-4">Financial Advice</h3>
                <p className="text-white/90 mb-6 leading-relaxed">
                  Get personalized advice from our qualified financial advisors to help you choose the right investment strategy for your needs.
                </p>
                <a 
                  href="https://wonderful-cucurucho-fd0d8c.netlify.app/auth/register"
                  className="bg-aviva-yellow-500 text-aviva-blue-800 px-6 py-3 rounded-full font-bold hover:bg-aviva-yellow-400 transition-all duration-200 transform hover:-translate-y-0.5 text-sm inline-block text-center"
                >
                  Book Consultation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Market Insights Section */}
      <section className="py-16 lg:py-24 bg-aviva-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
              Market Insights & Analysis
            </h2>
            <p className="text-xl text-aviva-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Stay informed with our latest market analysis and investment insights from our expert research team.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-3">
            <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-aviva-blue-500 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                  </svg>
                </div>
                <h3 className="text-xl font-display-bold text-aviva-neutral-900">Bond Market Outlook</h3>
              </div>
              <p className="text-aviva-neutral-600 mb-6 leading-relaxed">
                UK gilt yields remain attractive with current 10-year rates around 4.2%. Our fixed income bonds offer competitive spreads over government securities. Credit markets show stability with corporate bond spreads tightening across investment-grade issuers.
              </p>
              <div className="inline-flex items-center px-3 py-1 bg-aviva-blue-100 text-aviva-blue-800 rounded-full text-xs font-semibold">
                Updated Aug 19, 2025
              </div>
            </div>
            
            <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-aviva-green-500 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-display-bold text-aviva-neutral-900">Savings Rate Trends</h3>
              </div>
              <p className="text-aviva-neutral-600 mb-6 leading-relaxed">
                Savings rates have stabilized with our 4.24% AER remaining competitive. FSCS protection ensures your deposits are secure up to £85,000. The Bank of England's current monetary policy supports sustained attractive rates for savers throughout 2025.
              </p>
              <div className="inline-flex items-center px-3 py-1 bg-aviva-green-100 text-aviva-green-800 rounded-full text-xs font-semibold">
                Updated Aug 19, 2025
              </div>
            </div>
            
            <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-aviva-yellow-500 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-aviva-blue-800" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-display-bold text-aviva-neutral-900">Economic Calendar</h3>
              </div>
              <p className="text-aviva-neutral-600 mb-6 leading-relaxed">
                Next BoE meeting: 19 Sep 2025. Current base rate: 5.25%. Monitor key economic indicators affecting our product performance. Inflation data and employment figures remain critical for future rate decisions and investment planning.
              </p>
              <div className="inline-flex items-center px-3 py-1 bg-aviva-yellow-100 text-aviva-yellow-800 rounded-full text-xs font-semibold">
                Next Update Sep 19, 2025
              </div>
            </div>
          </div>
                </div>
      </section>
      
      {/* Trust & Credibility Section */}
      <section className="py-16 lg:py-24 bg-aviva-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
              Award-Winning Financial Services
            </h2>
            <p className="text-xl text-aviva-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Recognized by leading industry bodies and protected by comprehensive regulatory frameworks.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 lg:gap-12 lg:grid-cols-2 items-center">
            {/* Awards & Recognition */}
            <div>
              <h3 className="text-2xl font-display-bold text-aviva-neutral-900 mb-8">Awards & Recognition</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6 text-center">
                  <div className="w-16 h-16 bg-aviva-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-aviva-blue-800" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <div className="text-lg font-bold text-aviva-blue-800 mb-2">A- Rating</div>
                  <div className="text-sm text-aviva-neutral-600">AM Best Credit Rating</div>
                </div>
                
                <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6 text-center">
                  <div className="w-16 h-16 bg-aviva-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <div className="text-lg font-bold text-aviva-green-600 mb-2">FSCS Protected</div>
                  <div className="text-sm text-aviva-neutral-600">Up to £85,000 per person</div>
                </div>
                
                <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6 text-center">
                  <div className="w-16 h-16 bg-aviva-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <div className="text-lg font-bold text-aviva-blue-600 mb-2">FCA Regulated</div>
                  <div className="text-sm text-aviva-neutral-600">Prudential Regulation Authority</div>
                </div>
                
                <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6 text-center">
                  <div className="w-16 h-16 bg-aviva-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <div className="text-lg font-bold text-aviva-teal-600 mb-2">25+ Years</div>
                  <div className="text-sm text-aviva-neutral-600">Investment Experience</div>
                </div>
              </div>
            </div>
            
            {/* Tools & Calculators */}
            <div>
              <h3 className="text-2xl font-display-bold text-aviva-neutral-900 mb-8">Tools & Calculators</h3>
              <div className="space-y-6">
                <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6 flex items-center space-x-4 hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 bg-aviva-yellow-100 rounded-full flex items-center justify-center">
                    <Image
                      src="/images/icon-functional-calculator-black.svg"
                      alt="Calculator"
                      width={24}
                      height={24}
                      className="w-6 h-6"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-aviva-neutral-900 mb-1">Bond Calculator</h4>
                    <p className="text-sm text-aviva-neutral-600">Calculate yield to maturity and total returns</p>
                  </div>
                                  <a 
                  href="/calculator"
                  className="text-aviva-blue-600 hover:text-aviva-blue-800 font-semibold text-sm transition-colors"
                >
                  Calculate →
                </a>
                </div>
                
                <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6 flex items-center space-x-4 hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 bg-aviva-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-aviva-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-aviva-neutral-900 mb-1">Maturity Timeline</h4>
                    <p className="text-sm text-aviva-neutral-600">Visualize your investment timeline</p>
                  </div>
                  <button className="text-aviva-blue-600 hover:text-aviva-blue-800 font-semibold text-sm">
                    Explore →
                  </button>
                </div>
                
                <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6 flex items-center space-x-4 hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 bg-aviva-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-aviva-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"></path>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-aviva-neutral-900 mb-1">Risk Assessment</h4>
                    <p className="text-sm text-aviva-neutral-600">Understand your risk tolerance</p>
                  </div>
                  <button className="text-aviva-blue-600 hover:text-aviva-blue-800 font-semibold text-sm">
                    Assess →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section id="savings" className="py-16 lg:py-24 bg-white relative overflow-hidden">
        {/* Aviva-style skewed background */}
        <div className="absolute top-0 left-0 w-full h-32 bg-aviva-wealth-800 transform -skew-y-1 scale-110 origin-top-left"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="lg:order-1">
              <h2 className="text-3xl lg:text-4xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
                Why Choose Aviva Financial Products?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-aviva-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-aviva-neutral-900 mb-2">Competitive Returns</h3>
                    <p className="text-aviva-neutral-600">Market-leading rates across our fixed income and savings products.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-aviva-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-aviva-neutral-900 mb-2">Secure & Protected</h3>
                    <p className="text-aviva-neutral-600">Your investments are protected by Aviva's strong financial foundation.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-aviva-yellow-500 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-aviva-blue-800" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-aviva-neutral-900 mb-2">Flexible Terms</h3>
                    <p className="text-aviva-neutral-600">Choose from various terms and structures to match your financial goals.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Image */}
            <div className="lg:order-2">
              <div className="relative">
                <div className="relative overflow-hidden rounded-aviva-lg shadow-2xl">
                  <Image
                    src="/images/senior-couple-browsing-through-old-photo-album-having-morning-tea.2880x1620px.$16x9-mobile-4cols$.jpg"
                    alt="Senior couple planning their financial future"
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section id="contact" className="py-16 lg:py-24 bg-aviva-wealth-800 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-aviva-wealth-800 via-aviva-wealth-700 to-aviva-wealth-800"></div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-aviva-blue-300 opacity-10 transform skew-x-12 scale-110"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-aviva-display font-display-bold text-white mb-6">
            Ready to Start Investing?
          </h2>
          <p className="text-xl text-aviva-blue-100 mb-8 leading-relaxed">
            Speak with our financial experts to find the perfect product for your investment goals.
          </p>
          <div className="flex flex-col gap-4 justify-center sm:flex-row">
            <a 
              href="https://wonderful-cucurucho-fd0d8c.netlify.app/auth/register"
              className="w-full sm:w-auto bg-aviva-yellow-500 text-aviva-blue-800 px-6 sm:px-8 py-4 rounded-full font-bold text-base sm:text-lg hover:bg-aviva-yellow-400 transition-all duration-200 transform hover:-translate-y-1 shadow-xl hover:shadow-2xl border-2 border-aviva-yellow-500 inline-block text-center"
            >
              Start Investing Today
            </a>
            <a 
              href="/aviva-2024-supplementary-prospectus.pdf"
              download
              className="w-full sm:w-auto border-2 border-white text-white px-6 sm:px-8 py-4 rounded-full font-bold text-base sm:text-lg hover:bg-white hover:text-aviva-wealth-800 transition-all duration-200 transform hover:-translate-y-1 flex items-center gap-2 justify-center"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2zM3 7a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V7zM4 3a2 2 0 00-2 2v1a1 1 0 001 1h14a1 1 0 001-1V5a2 2 0 00-2-2H4z" clipRule="evenodd"></path>
              </svg>
              <span className="hidden sm:inline">Download Prospectus</span>
              <span className="sm:hidden">Download</span>
              <span className="text-xs opacity-80 hidden sm:inline">(2.4 MB PDF)</span>
            </a>
          </div>
        </div>
      </section>
      
      {/* Sticky CTA Button - Mobile Optimized */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
        <a 
          href="https://wonderful-cucurucho-fd0d8c.netlify.app/auth/register"
          className="bg-aviva-yellow-500 text-aviva-blue-800 px-4 sm:px-6 py-3 rounded-full font-bold text-xs sm:text-sm hover:bg-aviva-yellow-400 transition-all duration-200 transform hover:-translate-y-1 shadow-2xl border-2 border-aviva-yellow-500 animate-pulse hover:animate-none inline-block"
        >
          💬 <span className="hidden sm:inline">Get Started</span><span className="sm:hidden">Start</span>
        </a>
      </div>

      {/* Footer - Aviva Style */}
      <footer className="bg-aviva-wealth-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 lg:gap-12">
            {/* Company Info */}
            <div className="sm:col-span-2 md:col-span-2">
              <Image
                src="/images/aviva-logo.svg"
                alt="Aviva"
                width={140}
                height={27}
                className="h-8 w-auto mb-6 filter invert"
              />
              <p className="text-white/80 text-base leading-relaxed mb-6">
                Aviva is a leading international insurance, wealth and retirement services business, serving 33 million customers across 16 markets.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-aviva-yellow-500 rounded-full flex items-center justify-center transition-all duration-200 hover:text-aviva-blue-800">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-aviva-yellow-500 rounded-full flex items-center justify-center transition-all duration-200 hover:text-aviva-blue-800">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-aviva-yellow-500 rounded-full flex items-center justify-center transition-all duration-200 hover:text-aviva-blue-800">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            {/* Products */}
            <div>
              <h4 className="font-bold text-aviva-yellow-500 mb-6 text-lg">Products</h4>
              <ul className="space-y-3 text-sm text-white/80">
                <li><a href="#products" className="hover:text-aviva-yellow-400 transition-colors">Fixed Income Bonds</a></li>
                <li><a href="#products" className="hover:text-aviva-yellow-400 transition-colors">Savings Accounts</a></li>
                <li><a href="#" className="hover:text-aviva-yellow-400 transition-colors">Investment Funds</a></li>
                <li><a href="#" className="hover:text-aviva-yellow-400 transition-colors">Pension Plans</a></li>
                <li><a href="#" className="hover:text-aviva-yellow-400 transition-colors">ISAs & SIPPs</a></li>
              </ul>
            </div>
            
            {/* Useful Info */}
            <div>
              <h4 className="font-bold text-aviva-yellow-500 mb-6 text-lg">Regulatory Info</h4>
              <ul className="space-y-3 text-sm text-white/80">
                <li><a href="https://www.fca.org.uk/" target="_blank" rel="noopener noreferrer" className="hover:text-aviva-yellow-400 transition-colors">Financial Conduct Authority</a></li>
                <li><a href="https://www.fscs.org.uk/" target="_blank" rel="noopener noreferrer" className="hover:text-aviva-yellow-400 transition-colors">FSCS Protection</a></li>
                <li><a href="https://www.fca.org.uk/consumers/fca-firm-checker" target="_blank" rel="noopener noreferrer" className="hover:text-aviva-yellow-400 transition-colors">FCA Firm Checker</a></li>
                <li><a href="https://www.bankofengland.co.uk/prudential-regulation" target="_blank" rel="noopener noreferrer" className="hover:text-aviva-yellow-400 transition-colors">Prudential Regulation Authority</a></li>
                <li><a href="#" className="hover:text-aviva-yellow-400 transition-colors">Risk Warnings</a></li>
              </ul>
            </div>
            
            {/* Support */}
            <div>
              <h4 className="font-bold text-aviva-yellow-500 mb-6 text-lg">Legal</h4>
              <ul className="space-y-3 text-sm text-white/80">
                <li><a href="/terms-conditions" className="hover:text-aviva-yellow-400 transition-colors">Terms & Conditions</a></li>
                <li><a href="/privacy-policy" className="hover:text-aviva-yellow-400 transition-colors">Privacy Policy</a></li>
                <li><a href="/cookie-policy" className="hover:text-aviva-yellow-400 transition-colors">Cookie Policy</a></li>
                <li><a href="#contact" className="hover:text-aviva-yellow-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-aviva-yellow-400 transition-colors">Complaints</a></li>
              </ul>
            </div>
          </div>
          
          {/* Regulatory Disclaimers */}
          <div className="border-t border-white/20 mt-12 pt-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                            <div className="text-sm text-white/70 leading-relaxed">
                <p className="mb-4">
                  © 2025 Aviva PLC. All rights reserved. Aviva is authorised by the <a href="https://www.bankofengland.co.uk/prudential-regulation" target="_blank" rel="noopener noreferrer" className="hover:text-aviva-yellow-400 transition-colors">Prudential Regulation Authority</a> and regulated by the <a href="https://www.fca.org.uk/" target="_blank" rel="noopener noreferrer" className="hover:text-aviva-yellow-400 transition-colors">Financial Conduct Authority</a> and the Prudential Regulation Authority.
                </p>
                <p className="mb-4">
                  Registered Office: St Helen's, 1 Undershaft, London EC3P 3DQ. Registered in England and Wales No. 2468686.
                </p>
                <p>
                  <a href="/terms-conditions" className="hover:text-aviva-yellow-400 transition-colors">Terms & Conditions</a> |
                  <a href="/privacy-policy" className="hover:text-aviva-yellow-400 transition-colors ml-1">Privacy Policy</a> |
                  <a href="/cookie-policy" className="hover:text-aviva-yellow-400 transition-colors ml-1">Cookie Policy</a>
                </p>
              </div>
              
              <div className="flex justify-start lg:justify-end items-center space-x-4">
                <Image
                  src="/images/powered_by_logo.svg"
                  alt="Powered by"
                  width={100}
                  height={30}
                  className="h-6 w-auto opacity-60"
                />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}