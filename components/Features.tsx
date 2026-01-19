import React from 'react';
import FadeIn from './FadeIn';
import { TrendingDown, Link, QrCode } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
  variant?: 'default' | 'accent';
}

const FeatureCard = ({ icon, title, description, className = "", variant = 'default' }: FeatureCardProps) => (
  <div className={`p-6 rounded-[20px] shadow-sm hover:shadow-md transition-shadow duration-300 border flex flex-col items-start h-full group ${className} ${variant === 'accent' ? 'bg-brand-navy border-brand-navy' : 'bg-white border-brand-gray'}`}>
    <div className={`p-3 rounded-xl mb-4 transition-colors duration-300 ${variant === 'accent' ? 'bg-white/10 text-brand-accent' : 'bg-brand-gray text-brand-navy group-hover:bg-brand-navy group-hover:text-brand-accent'}`}>
      {icon}
    </div>
    <h3 className={`font-industrial font-bold text-xl mb-2 ${variant === 'accent' ? 'text-white' : 'text-brand-navy'}`}>{title}</h3>
    <p className={`text-sm leading-relaxed ${variant === 'accent' ? 'text-gray-300' : 'text-gray-500'}`}>{description}</p>
  </div>
);

export const Features = () => {
  return (
    <section id="why-tvm" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-industrial font-bold text-brand-navy mb-4">Why TVM Diesel Is Cheaper</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">We focus on efficient operations and high throughput to bring you reliable supply at better prices.</p>
          </div>
        </FadeIn>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FadeIn delay={0} className="h-full">
              <FeatureCard 
                icon={<TrendingDown className="w-6 h-6" />}
                title="Consistently Cheaper"
                description="TVM Petroleum offers diesel at consistently lower prices than major fuel brands. By sourcing efficiently, we reduce unnecessary markups and pass real savings on to you."
              />
            </FadeIn>
            
            <FadeIn delay={100} className="h-full">
              <FeatureCard 
                icon={<Link className="w-6 h-6" />}
                title="No Middlemen"
                description="We cut out the middleman by sourcing directly through our partner, JEV Petroleum. This direct line of supply eliminates extra costs associated with complex supply chains."
              />
            </FadeIn>

            <FadeIn delay={200} className="h-full">
              <FeatureCard 
                variant="accent"
                icon={<QrCode className="w-6 h-6" />}
                title="Barcode Savings"
                description="Use a TVM barcode to receive an additional 20 cents per litre off every time you fill up. No apps, no cards—just scan and save instantly."
              />
            </FadeIn>
        </div>
      </div>
    </section>
  );
};