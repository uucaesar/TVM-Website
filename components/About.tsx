import React from 'react';
import FadeIn from './FadeIn';
import { Factory, Truck, Building2, CheckCircle2 } from 'lucide-react';

const SupplyChainNode = ({ Icon, label, delay }: { Icon: any, label: string, delay: number }) => (
  <FadeIn delay={delay} className="flex flex-col items-center z-10">
    <div className="w-16 h-16 md:w-20 md:h-20 bg-brand-navy text-brand-cream rounded-full flex items-center justify-center shadow-xl border-4 border-brand-cream relative">
      <Icon className="w-8 h-8 md:w-10 md:h-10" />
    </div>
    <span className="mt-3 font-industrial font-bold text-brand-navy text-sm md:text-base uppercase tracking-wider">{label}</span>
  </FadeIn>
);

export const About = () => {
  return (
    <section id="trust" className="py-20 md:py-32 bg-brand-cream overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left: Supply Chain Visual */}
          <div className="w-full lg:w-1/2 relative order-2 lg:order-1">
             {/* Dashed connecting line */}
             <div className="absolute top-8 md:top-10 left-10 right-10 h-0.5 border-t-2 border-dashed border-brand-navy/30 -z-0"></div>
             
             <div className="grid grid-cols-3 gap-4 relative">
                <SupplyChainNode Icon={Factory} label="Global Source" delay={0} />
                <SupplyChainNode Icon={Truck} label="JEV Petroleum" delay={150} />
                <SupplyChainNode Icon={Building2} label="TVM Station" delay={300} />
             </div>
             
             <div className="mt-12 p-6 bg-white rounded-2xl shadow-sm border border-brand-navy/5">
                <p className="text-gray-500 text-sm text-center italic">
                  "Direct sourcing through JEV Petroleum eliminates unnecessary handling and ensures strict quality control."
                </p>
             </div>
          </div>

          {/* Right: Content */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <FadeIn>
              <span className="text-brand-accent font-bold tracking-widest uppercase text-xs mb-2 block">Trust & Supply</span>
              <h2 className="text-4xl md:text-5xl font-industrial font-bold text-brand-navy mb-6 leading-tight">
                Backed by <br /> JEV Petroleum
              </h2>
              <div className="w-20 h-1.5 bg-brand-accent mb-8"></div>
              
              <div className="prose prose-lg text-gray-600 font-sans">
                <p className="mb-4">
                  <span className="font-bold text-brand-navy">TVM Petroleum</span> is the retail arm of JEV Petroleum, an established fuel supplier sourcing diesel from vetted and trusted global manufacturers.
                </p>
                <p>
                  This direct supply relationship ensures consistent quality, reliable availability, and strict control over how fuel is handled before it reaches our stations.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                 <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                    <span className="font-bold text-brand-navy">Consistent Quality</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                    <span className="font-bold text-brand-navy">Reliable Availability</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                    <span className="font-bold text-brand-navy">Vetted Global Sources</span>
                 </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};