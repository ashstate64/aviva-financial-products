'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Header from '@/components/Header';

const bondData = {
  'fixed-income-a': {
    name: 'Fixed Income Bond - Series A',
    isin: 'XS1488459485',
    couponRate: 4.375,
    maturityDate: '2049-09-12',
    issuePrice: 100,
    currentPrice: 98.5, // Example current market price
    frequency: 2, // Semi-annual
    currency: 'GBP'
  },
  'fixed-income-b': {
    name: 'Fixed Income Bond - Series B', 
    isin: 'XS0138717441',
    couponRate: 6.125,
    maturityDate: '2036-11-14',
    issuePrice: 100,
    currentPrice: 102.3, // Example current market price
    frequency: 1, // Annual
    currency: 'GBP'
  }
};

export default function BondCalculator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const bondParam = searchParams.get('bond');
  
  const [selectedBond, setSelectedBond] = useState(bondParam && bondParam in bondData ? bondParam : 'fixed-income-a');
  const [investmentAmount, setInvestmentAmount] = useState(100000);
  const [purchasePrice, setPurchasePrice] = useState(bondData[bondParam && bondParam in bondData ? bondParam as keyof typeof bondData : 'fixed-income-a'].currentPrice);
  const [results, setResults] = useState({
    ytm: 0,
    totalCoupons: 0,
    totalReturn: 0,
    annualIncome: 0,
    finalValue: 0
  });

  // Calculate Yield to Maturity (simplified approximation)
  const calculateYTM = (bond: any, price: number, amount: number) => {
    const maturityDate = new Date(bond.maturityDate);
    const currentDate = new Date();
    const yearsToMaturity = (maturityDate.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
    
    // Annual coupon payment
    const annualCoupon = (bond.couponRate / 100) * (amount / price) * 100;
    
    // Capital gain/loss at maturity
    const capitalGainLoss = ((100 - price) / price) * (amount / price) * 100;
    const annualCapitalGain = capitalGainLoss / yearsToMaturity;
    
    // Approximate YTM
    const ytm = ((annualCoupon + annualCapitalGain) / ((price + 100) / 2)) * 100;
    
    // Total calculations
    const totalCoupons = annualCoupon * yearsToMaturity;
    const finalValue = (amount / price) * 100; // Face value at maturity
    const totalReturn = totalCoupons + finalValue - amount;
    
    return {
      ytm: Math.max(0, ytm),
      totalCoupons,
      totalReturn,
      annualIncome: annualCoupon,
      finalValue,
      yearsToMaturity
    };
  };

  useEffect(() => {
    const bond = bondData[selectedBond as keyof typeof bondData];
    const calc = calculateYTM(bond, purchasePrice, investmentAmount);
    setResults(calc);
  }, [selectedBond, investmentAmount, purchasePrice]);

  const handleBondChange = (bondId: string) => {
    setSelectedBond(bondId);
    setPurchasePrice(bondData[bondId as keyof typeof bondData].currentPrice);
  };

  const selectedBondData = bondData[selectedBond as keyof typeof bondData];

  return (
    <div className="min-h-screen bg-aviva-neutral-100">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-aviva-wealth-800 py-8 sm:py-16 lg:py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-aviva-wealth-800 via-aviva-wealth-700 to-aviva-wealth-800"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={() => router.back()}
            className="inline-flex items-center text-aviva-blue-100 hover:text-white mb-8 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"></path>
            </svg>
            Back to Home
          </button>
          
          <div className="text-center">
            <div className="inline-block bg-aviva-yellow-500 text-aviva-blue-800 px-3 py-2 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6">
              FINANCIAL CALCULATOR
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-aviva-display font-display-bold text-white mb-4 sm:mb-6">
              Bond Calculator
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-aviva-blue-100 mb-6 sm:mb-8 leading-relaxed max-w-3xl mx-auto">
              Calculate yield to maturity, total returns, and annual income for our fixed income bonds. 
              Make informed investment decisions with our professional-grade calculator.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-8 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:gap-12 lg:grid-cols-2">
            
            {/* Input Panel */}
            <div className="bg-white rounded-aviva-lg shadow-aviva-card border-l-4 border-aviva-blue-600 p-4 sm:p-6 lg:p-8">
              <h2 className="text-2xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-8">
                Calculator Inputs
              </h2>
              
              {/* Bond Selection */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-aviva-neutral-700 mb-3">
                  Select Bond
                </label>
                <div className="space-y-3">
                  {Object.entries(bondData).map(([id, bond]) => (
                    <div key={id} className="relative">
                      <input
                        type="radio"
                        id={id}
                        name="bond"
                        value={id}
                        checked={selectedBond === id}
                        onChange={() => handleBondChange(id)}
                        className="sr-only"
                      />
                      <label
                        htmlFor={id}
                        className={`block p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                          selectedBond === id
                            ? 'border-aviva-blue-600 bg-aviva-blue-50'
                            : 'border-aviva-neutral-300 hover:border-aviva-blue-400'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="font-semibold text-aviva-neutral-900">{bond.name}</div>
                            <div className="text-sm text-aviva-neutral-600">ISIN: {bond.isin}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-aviva-blue-800">{bond.couponRate}%</div>
                            <div className="text-xs text-aviva-neutral-600">Annual Coupon</div>
                          </div>
                        </div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Investment Amount */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-aviva-neutral-700 mb-3">
                  Investment Amount (£)
                </label>
                <input
                  type="number"
                  value={investmentAmount}
                  onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                  className="w-full px-4 py-3 border-2 border-aviva-neutral-300 rounded-lg focus:ring-2 focus:ring-aviva-blue-500 focus:border-aviva-blue-500 text-lg font-semibold"
                  placeholder="Enter amount"
                  min="1000"
                  step="1000"
                />
                <div className="mt-2 flex gap-2">
                  {[50000, 100000, 250000, 500000].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setInvestmentAmount(amount)}
                      className="px-3 py-1 text-xs bg-aviva-neutral-200 text-aviva-neutral-700 rounded-full hover:bg-aviva-blue-100 hover:text-aviva-blue-800 transition-colors"
                    >
                      £{amount.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Purchase Price */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-aviva-neutral-700 mb-3">
                  Purchase Price (% of Face Value)
                </label>
                <input
                  type="number"
                  value={purchasePrice}
                  onChange={(e) => setPurchasePrice(Number(e.target.value))}
                  className="w-full px-4 py-3 border-2 border-aviva-neutral-300 rounded-lg focus:ring-2 focus:ring-aviva-blue-500 focus:border-aviva-blue-500 text-lg font-semibold"
                  placeholder="Enter price"
                  min="50"
                  max="150"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-aviva-neutral-600">
                  Current market price: {selectedBondData.currentPrice}% (suggested)
                </div>
              </div>

              {/* Bond Details */}
              <div className="bg-aviva-neutral-50 rounded-lg p-4">
                <h3 className="font-semibold text-aviva-neutral-900 mb-3">Bond Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-aviva-neutral-600">Maturity Date:</span>
                    <span className="font-semibold">{new Date(selectedBondData.maturityDate).toLocaleDateString('en-GB')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-aviva-neutral-600">Coupon Frequency:</span>
                    <span className="font-semibold">{selectedBondData.frequency === 2 ? 'Semi-annual' : 'Annual'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-aviva-neutral-600">Years to Maturity:</span>
                    <span className="font-semibold">{(results as any).yearsToMaturity?.toFixed(1)} years</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Panel */}
            <div className="bg-gradient-to-br from-aviva-blue-50 to-white rounded-aviva-lg shadow-aviva-card border-l-4 border-aviva-yellow-500 p-4 sm:p-6 lg:p-8">
              <h2 className="text-2xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-8">
                Investment Returns
              </h2>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-lg p-6 text-center shadow-md">
                  <div className="text-3xl font-display-bold text-aviva-blue-800 mb-2">
                    {results.ytm.toFixed(2)}%
                  </div>
                  <div className="text-sm font-semibold text-aviva-neutral-600 uppercase tracking-wide">
                    Yield to Maturity
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-6 text-center shadow-md">
                  <div className="text-3xl font-display-bold text-aviva-green-600 mb-2">
                    £{results.annualIncome.toLocaleString('en-GB', { maximumFractionDigits: 0 })}
                  </div>
                  <div className="text-sm font-semibold text-aviva-neutral-600 uppercase tracking-wide">
                    Annual Income
                  </div>
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div className="space-y-4 mb-8">
                <div className="bg-aviva-neutral-50 rounded-lg p-4">
                  <h3 className="font-semibold text-aviva-neutral-900 mb-4">Investment Breakdown</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-aviva-neutral-600">Initial Investment:</span>
                      <span className="font-semibold text-aviva-neutral-900">
                        £{investmentAmount.toLocaleString('en-GB')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-aviva-neutral-600">Purchase Price:</span>
                      <span className="font-semibold text-aviva-neutral-900">
                        {purchasePrice}% of face value
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-aviva-neutral-600">Face Value Purchased:</span>
                      <span className="font-semibold text-aviva-neutral-900">
                        £{((investmentAmount / purchasePrice) * 100).toLocaleString('en-GB', { maximumFractionDigits: 0 })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-aviva-green-50 rounded-lg p-4">
                  <h3 className="font-semibold text-aviva-neutral-900 mb-4">Returns Summary</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-aviva-neutral-600">Total Coupon Payments:</span>
                      <span className="font-semibold text-aviva-green-700">
                        £{results.totalCoupons.toLocaleString('en-GB', { maximumFractionDigits: 0 })}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-aviva-neutral-600">Maturity Value:</span>
                      <span className="font-semibold text-aviva-neutral-900">
                        £{results.finalValue.toLocaleString('en-GB', { maximumFractionDigits: 0 })}
                      </span>
                    </div>
                    <div className="border-t border-aviva-green-200 pt-3 flex justify-between items-center">
                      <span className="text-aviva-neutral-700 font-semibold">Total Return:</span>
                      <span className="font-bold text-xl text-aviva-green-700">
                        £{results.totalReturn.toLocaleString('en-GB', { maximumFractionDigits: 0 })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <a
                  href="https://wonderful-cucurucho-fd0d8c.netlify.app/auth/register"
                  className="w-full bg-aviva-yellow-500 text-aviva-blue-800 py-4 px-6 rounded-full font-bold text-lg hover:bg-aviva-yellow-400 transition-all duration-200 transform hover:-translate-y-1 shadow-xl hover:shadow-2xl inline-block text-center"
                >
                  Invest in {selectedBondData.name}
                </a>
                <a
                  href={`/products/${selectedBond}`}
                  className="w-full border-2 border-aviva-blue-600 text-aviva-blue-600 py-4 px-6 rounded-full font-bold text-lg hover:bg-aviva-blue-600 hover:text-white transition-all duration-200 transform hover:-translate-y-1 inline-block text-center"
                >
                  View Bond Details
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Content */}
      <section className="py-8 sm:py-16 lg:py-24 bg-aviva-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-aviva-display font-display-bold text-aviva-neutral-900 mb-6">
              Understanding Bond Calculations
            </h2>
            <p className="text-xl text-aviva-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Learn about the key metrics that determine your bond investment returns.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6">
              <div className="w-12 h-12 bg-aviva-blue-500 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <h3 className="text-xl font-display-bold text-aviva-neutral-900 mb-4">
                Yield to Maturity (YTM)
              </h3>
              <p className="text-aviva-neutral-600 leading-relaxed">
                The total return anticipated on a bond if held until maturity. 
                It considers the current market price, face value, coupon rate, and time to maturity.
              </p>
            </div>

            <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6">
              <div className="w-12 h-12 bg-aviva-green-500 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-display-bold text-aviva-neutral-900 mb-4">
                Coupon Payments
              </h3>
              <p className="text-aviva-neutral-600 leading-relaxed">
                Regular interest payments made by the bond issuer to bondholders. 
                These provide steady income throughout the life of the bond.
              </p>
            </div>

            <div className="bg-white rounded-aviva-lg shadow-aviva-card p-6">
              <div className="w-12 h-12 bg-aviva-yellow-500 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-aviva-blue-800" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-display-bold text-aviva-neutral-900 mb-4">
                Total Return
              </h3>
              <p className="text-aviva-neutral-600 leading-relaxed">
                The complete profit from your bond investment, including all coupon payments 
                plus any capital gain or loss at maturity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Risk Disclaimer */}
      <section className="py-12 bg-aviva-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-aviva-yellow-500/10 border border-aviva-yellow-500/30 rounded-lg p-6">
            <div className="flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-aviva-yellow-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path>
              </svg>
              <h3 className="text-lg font-bold text-white">Important Risk Information</h3>
            </div>
            <p className="text-white/90 text-sm leading-relaxed">
              This calculator provides estimates based on current market conditions and assumptions. 
              Actual returns may vary due to market fluctuations, credit risk, and other factors. 
              Bond prices and yields are subject to interest rate risk and credit risk. 
              Past performance is not indicative of future results. Please consult with a financial advisor before making investment decisions.
            </p>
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
            <p className="text-white/80 text-base leading-relaxed mb-6 max-w-2xl mx-auto">
              Professional bond calculator powered by Aviva's investment expertise. 
              Make informed decisions with accurate yield calculations.
            </p>
            <div className="text-sm text-white/70">
              © 2024 Aviva PLC. All rights reserved. FCA Regulated.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
