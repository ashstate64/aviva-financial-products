'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface ProductCardProps {
  title: string;
  productType: string;
  primaryRate: string;
  rateLabel: string;
  features: Array<{
    label: string;
    value: string;
  }>;
  bgColor?: string;
  accentColor?: string;
  productId?: string;
  heroImage?: string;
  keyHighlights?: string[];
}

export default function ProductCard({ 
  title, 
  productType, 
  primaryRate, 
  rateLabel, 
  features, 
  bgColor = "bg-white",
  accentColor = "border-aviva-blue-600",
  productId,
  heroImage,
  keyHighlights = []
}: ProductCardProps) {
  const router = useRouter();
  
  const handleViewDetails = () => {
    if (productId) {
      router.push(`/products/${productId}`);
    }
  };

  const handleInvestNow = () => {
    // Navigate to registration for investment
    window.open('https://wonderful-cucurucho-fd0d8c.netlify.app/auth/register', '_blank');
  };

  // Extract key features for better hierarchy
  const isin = features.find(f => f.label === 'ISIN')?.value;
  const maturityOrTerm = features.find(f => f.label === 'Redemption date' || f.label === 'Rate type')?.value;
  const otherFeatures = features.filter(f => f.label !== 'ISIN' && f.label !== 'Redemption date' && f.label !== 'Rate type');

  return (
    <div className="bg-aviva-wealth-800 rounded-aviva-lg shadow-aviva-card overflow-hidden h-full flex flex-col transform hover:-translate-y-1 transition-all duration-300 hover:shadow-2xl group">
      {/* Hero Image */}
      {heroImage && (
        <div className="relative h-48 overflow-hidden">
          <Image
            src={heroImage}
            alt={`${title} - Investment illustration`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-aviva-wealth-800/60 to-transparent"></div>
          
          {/* Product Type Badge */}
          <div className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-aviva-yellow-500 text-aviva-blue-800">
            {productType}
          </div>
        </div>
      )}
      
      {/* Content */}
      <div className="p-6 lg:p-8 flex-1 flex flex-col text-white">
        {/* Main Rate Display - Hero Element */}
        <div className="mb-6 text-center">
          <div className="text-4xl sm:text-5xl lg:text-6xl font-display-bold text-aviva-yellow-500 mb-3 group-hover:text-aviva-yellow-400 transition-colors">
            {primaryRate}
          </div>
          <div className="text-sm font-semibold text-white/80 uppercase tracking-wider">
            {rateLabel}
          </div>
        </div>
        
        {/* Product Title */}
        <h3 className="text-xl lg:text-2xl font-display-bold text-white mb-6 leading-tight text-center">
          {title}
        </h3>
      
        {/* Key Highlights - Simplified */}
        <div className="mb-6 space-y-3">
          {keyHighlights.length > 0 ? (
            keyHighlights.map((highlight, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-aviva-yellow-500 rounded-full"></div>
                <span className="text-sm text-white/90">{highlight}</span>
              </div>
            ))
          ) : (
            <>
              {isin && (
                <div className="flex justify-between items-center py-2 border-b border-white/20">
                  <span className="text-sm font-medium text-white/70">ISIN</span>
                  <span className="text-sm font-bold text-aviva-yellow-400 font-mono">{isin}</span>
                </div>
              )}
              {maturityOrTerm && (
                <div className="flex justify-between items-center py-2 border-b border-white/20">
                  <span className="text-sm font-medium text-white/70">
                    {productType === 'Savings Account' ? 'Term' : 'Maturity'}
                  </span>
                  <span className="text-sm font-bold text-white">{maturityOrTerm}</span>
                </div>
              )}
              {otherFeatures.slice(0, 2).map((feature, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-white/20 last:border-b-0">
                  <span className="text-sm font-medium text-white/70">
                    {feature.label}
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {feature.value}
                  </span>
                </div>
              ))}
            </>
          )}
        </div>
      
        {/* CTA Section - Aviva Style */}
        <div className="mt-auto space-y-3">
          <button 
            onClick={handleViewDetails}
            className="w-full bg-aviva-yellow-500 text-aviva-blue-800 py-3 px-6 rounded-full font-bold hover:bg-aviva-yellow-400 transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl text-sm"
          >
            {productType === 'Savings Account' ? 'View Account Details' : 'View Bond Details'}
          </button>
          <button 
            onClick={handleInvestNow}
            className="w-full border-2 border-aviva-yellow-500 text-aviva-yellow-500 py-3 px-6 rounded-full font-bold hover:bg-aviva-yellow-500 hover:text-aviva-blue-800 transition-all duration-200 transform hover:-translate-y-0.5 text-sm"
          >
            {productType === 'Savings Account' ? 'Open Account' : 'Invest Now'}
          </button>
        </div>
      </div>
    </div>
  );
}
