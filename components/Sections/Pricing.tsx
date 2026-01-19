import React from 'react';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from '../../constants';
import Button from '../UI/Button';

interface PricingProps {
  onOpenBooking: () => void;
}

const Pricing: React.FC<PricingProps> = ({ onOpenBooking }) => {
  return (
    <section id="membership" className="py-20 md:py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-orange-500 font-bold uppercase tracking-widest mb-2">Membership</h2>
          <h3 className="text-4xl md:text-5xl font-['Oswald'] font-bold text-white uppercase">Simple Pricing</h3>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            No hidden join fees. No complex contracts. Just transparent pricing for serious results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PRICING_PLANS.map((plan, idx) => (
            <div 
              key={idx}
              className={`relative flex flex-col p-8 rounded-2xl border ${
                plan.isPopular 
                  ? 'bg-zinc-900 border-orange-500 shadow-2xl shadow-orange-500/10 transform md:-translate-y-4' 
                  : 'bg-zinc-900/50 border-zinc-800'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-orange-500 text-white text-xs font-bold uppercase px-4 py-1 rounded-full tracking-widest">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h4 className="text-lg font-['Oswald'] font-bold text-gray-300 uppercase tracking-wider">{plan.name}</h4>
                <div className="mt-4 flex items-baseline">
                  <span className="text-5xl font-bold text-white tracking-tight">{plan.price}</span>
                  <span className="ml-1 text-xl text-gray-500">{plan.period}</span>
                </div>
              </div>

              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start">
                    <Check className="w-5 h-5 text-orange-500 shrink-0 mr-3" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.isPopular ? 'primary' : 'outline'} 
                fullWidth
                onClick={onOpenBooking}
              >
                Choose {plan.name}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;