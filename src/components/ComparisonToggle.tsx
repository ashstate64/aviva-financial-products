'use client';

import { useState } from 'react';

interface Product {
  title: string;
  productType: string;
  primaryRate: string;
  rateLabel: string;
  features: Array<{
    label: string;
    value: string;
  }>;
  productId: string;
}

interface ComparisonToggleProps {
  products: Product[];
}

export default function ComparisonToggle({ products }: ComparisonToggleProps) {
  const [showComparison, setShowComparison] = useState(false);

  if (!showComparison) {
    return (
      <div className="text-center mb-8">
        <button 
          onClick={() => setShowComparison(true)}
          className="inline-flex items-center px-6 py-3 bg-aviva-blue-600 text-white rounded-full font-semibold hover:bg-aviva-blue-700 transition-all duration-200 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
        >
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" clipRule="evenodd"></path>
          </svg>
          Compare Products Side by Side
        </button>
      </div>
    );
  }

  return (
    <div className="mb-12">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-aviva-display font-display-bold text-aviva-neutral-900">
          Product Comparison
        </h3>
        <button 
          onClick={() => setShowComparison(false)}
          className="inline-flex items-center px-4 py-2 bg-aviva-neutral-200 text-aviva-neutral-700 rounded-full font-semibold hover:bg-aviva-neutral-300 transition-all duration-200"
        >
          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path>
          </svg>
          Close Comparison
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <div className="min-w-full">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <div key={index} className="bg-white rounded-aviva-lg shadow-aviva-card border border-aviva-neutral-200 p-6">
                <div className="text-center mb-6">
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-4 ${
                    product.productType === 'Savings Account' 
                      ? 'bg-aviva-green-100 text-aviva-green-800' 
                      : 'bg-aviva-blue-100 text-aviva-blue-800'
                  }`}>
                    {product.productType}
                  </div>
                  <div className="text-4xl font-display-bold text-aviva-blue-800 mb-2">
                    {product.primaryRate}
                  </div>
                  <div className="text-sm font-semibold text-aviva-neutral-700 uppercase tracking-wider">
                    {product.rateLabel}
                  </div>
                  <h4 className="text-lg font-display-bold text-aviva-neutral-900 mt-4">
                    {product.title}
                  </h4>
                </div>
                
                <div className="space-y-3">
                  {product.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex justify-between items-center py-2 border-b border-aviva-neutral-100 last:border-b-0">
                      <span className="text-sm font-medium text-aviva-neutral-700">
                        {feature.label}
                      </span>
                      <span className="text-sm font-semibold text-aviva-neutral-900">
                        {feature.value}
                      </span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6">
                  <button className="w-full bg-aviva-yellow-500 text-aviva-blue-800 py-2 px-4 rounded-full font-semibold hover:bg-aviva-yellow-400 transition-all duration-200 text-sm">
                    {product.productType === 'Savings Account' ? 'Open Account' : 'Invest Now'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
