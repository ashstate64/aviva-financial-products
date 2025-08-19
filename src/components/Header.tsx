'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="bg-aviva-wealth-800 text-white relative overflow-hidden">
      {/* Decorative skewed background element */}
      <div className="absolute inset-0 bg-aviva-wealth-800 transform -skew-x-12 scale-110 origin-top-left"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Image
              src="/images/aviva-logo.svg"
              alt="Aviva"
              width={120}
              height={23}
              className="h-6 w-auto lg:h-7 filter invert"
            />
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#products" onClick={(e) => handleNavClick(e, '#products')} className="text-white hover:text-aviva-yellow-500 transition-colors duration-200 font-medium">
              Products
            </a>
            <a href="#savings" onClick={(e) => handleNavClick(e, '#savings')} className="text-white hover:text-aviva-yellow-500 transition-colors duration-200 font-medium">
              Savings
            </a>
            <a href="#products" onClick={(e) => handleNavClick(e, '#products')} className="text-white hover:text-aviva-yellow-500 transition-colors duration-200 font-medium">
              Investments
            </a>
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="text-white hover:text-aviva-yellow-500 transition-colors duration-200 font-medium">
              Contact
            </a>
          </nav>
          
          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="https://wonderful-cucurucho-fd0d8c.netlify.app/auth/login"
              className="text-white hover:text-aviva-yellow-500 transition-colors duration-200 font-medium"
            >
              Sign In
            </a>
            <a 
              href="https://wonderful-cucurucho-fd0d8c.netlify.app/auth/register"
              className="bg-aviva-yellow-500 text-aviva-blue-800 px-6 py-2 rounded-full font-semibold hover:bg-aviva-yellow-400 transition-all duration-200 transform hover:-translate-y-0.5 shadow-aviva"
            >
              Register
            </a>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-aviva-wealth-800 border-t border-aviva-wealth-700 shadow-lg">
            <nav className="px-4 py-4 space-y-4">
              <a href="#products" onClick={(e) => handleNavClick(e, '#products')} className="block text-white hover:text-aviva-yellow-500 transition-colors duration-200 font-medium py-2">
                Products
              </a>
              <a href="#savings" onClick={(e) => handleNavClick(e, '#savings')} className="block text-white hover:text-aviva-yellow-500 transition-colors duration-200 font-medium py-2">
                Savings
              </a>
              <a href="#products" onClick={(e) => handleNavClick(e, '#products')} className="block text-white hover:text-aviva-yellow-500 transition-colors duration-200 font-medium py-2">
                Investments
              </a>
              <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="block text-white hover:text-aviva-yellow-500 transition-colors duration-200 font-medium py-2">
                Contact
              </a>
              <div className="pt-4 border-t border-aviva-wealth-700 mt-4 space-y-3">
                <a 
                  href="https://wonderful-cucurucho-fd0d8c.netlify.app/auth/login"
                  className="block text-center text-white hover:text-aviva-yellow-500 transition-colors duration-200 font-medium py-2"
                >
                  Sign In
                </a>
                <a 
                  href="https://wonderful-cucurucho-fd0d8c.netlify.app/auth/register"
                  className="block w-full bg-aviva-yellow-500 text-aviva-blue-800 px-6 py-3 rounded-full font-semibold hover:bg-aviva-yellow-400 transition-all duration-200 text-center"
                >
                  Register
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
