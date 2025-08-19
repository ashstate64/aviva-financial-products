'use client';

import Image from 'next/image';

export default function Hero() {
  const scrollToProducts = () => {
    const element = document.querySelector('#products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <section className="relative overflow-hidden min-h-[500px] sm:min-h-[600px] lg:min-h-[700px] flex items-center">
      {/* Background Image - Full Width */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/family-working-on-allotment-together.2880x1620px.$16x9-mobile-4cols$.jpg"
          alt="Family planning their financial future together"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>
      
      {/* Dark Navy Overlay - Clean Aviva Style */}
      <div className="absolute inset-0 bg-gradient-to-r from-aviva-wealth-800/90 to-aviva-wealth-800/70 z-10"></div>
      
      {/* Content */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 sm:py-12">
        <div className="max-w-full sm:max-w-2xl lg:max-w-3xl text-center sm:text-left mx-auto sm:mx-0">
          {/* Tagline */}
          <div className="inline-block bg-aviva-yellow-500 text-aviva-blue-800 px-3 py-2 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6 animate-slide-up">
            PREMIUM FINANCIAL PRODUCTS
          </div>
          
          {/* Main Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl font-aviva-display font-display-bold text-white mb-4 sm:mb-6 leading-tight animate-content-animation">
            Secure Your 
            <span className="text-aviva-yellow-500"> Financial </span>
            Future
          </h1>
          
          {/* Supporting Subheading */}
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-aviva-yellow-400 mb-3 sm:mb-4 font-semibold animate-content-animation" style={{animationDelay: '0.15s'}}>
            Premium Investment Solutions
          </p>
          
          {/* Description */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mb-6 sm:mb-8 leading-relaxed animate-content-animation" style={{animationDelay: '0.2s'}}>
            Discover our premium fixed income bonds and high-yield savings accounts designed to maximize your returns while protecting your capital.
          </p>
          
          {/* CTA Buttons - Mobile Optimized */}
          <div className="flex flex-col gap-3 sm:gap-4 animate-content-animation sm:flex-row sm:justify-center lg:justify-start" style={{animationDelay: '0.4s'}}>
            <button 
              onClick={scrollToProducts}
              className="w-full sm:w-auto bg-aviva-yellow-500 text-aviva-blue-800 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base lg:text-lg hover:bg-aviva-yellow-400 transition-all duration-200 transform hover:-translate-y-1 shadow-xl hover:shadow-2xl border-2 border-aviva-yellow-500 hover:border-aviva-yellow-400"
            >
              View Investment Options
            </button>
            <a 
              href="/calculator"
              className="w-full sm:w-auto border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base lg:text-lg hover:bg-white hover:text-aviva-wealth-800 transition-all duration-200 transform hover:-translate-y-1 shadow-lg hover:shadow-xl bg-transparent backdrop-blur-sm inline-block text-center"
            >
              Calculate Returns
            </a>
          </div>
        </div>
      </div>
      

    </section>
  );
}
