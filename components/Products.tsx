import React from 'react';
import FadeIn from './FadeIn';
import { Filter, Droplet, CheckCircle } from 'lucide-react';

export const Products = () => {
  return (
    <section id="filtration" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <FadeIn>
            <span className="text-brand-accent font-bold tracking-widest uppercase text-xs mb-2 block">The Technology</span>
            <h2 className="text-4xl md:text-5xl font-industrial font-bold text-brand-navy mb-6">
              Cleaner Diesel Starts with <br /> <span className="text-brand-accent">Better Filtration</span>
            </h2>
            
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Every TVM Petroleum pump is fitted with an advanced <strong>Icermax filtration system</strong>. As diesel flows through the pump, it is filtered in real time, removing contaminants and impurities before the fuel reaches your vehicle.
            </p>

            <p className="text-gray-600 mb-8 leading-relaxed">
              Unfiltered diesel can contain impurities that impact engine performance and long term reliability. By combining direct supply with inline filtration at the point of dispensing, we deliver cleaner diesel designed to support better engine performance.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-brand-navy">Inline Filtration</h4>
                  <p className="text-sm text-gray-500">Filtered at the point of dispensing.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-brand-navy">Contaminant Removal</h4>
                  <p className="text-sm text-gray-500">Reduces water, dirt, and particles.</p>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Visual Content */}
          <FadeIn delay={200} className="relative h-[500px] w-full bg-brand-gray rounded-[30px] overflow-hidden group shadow-xl border border-gray-200">
             <div className="absolute inset-0 bg-brand-navy/5"></div>
             {/* Abstract representation of filtration or a pump image */}
             <img 
               src="https://images.unsplash.com/photo-1518709414768-a8c79b06a5de?q=80&w=1500&auto=format&fit=crop" 
               alt="Refinery and Filtration Technology" 
               className="w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:scale-105 transition-transform duration-700" 
             />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg max-w-xs text-center border border-white">
                  <div className="bg-blue-100 p-4 rounded-full inline-block mb-4">
                     <Filter className="w-8 h-8 text-brand-navy" />
                  </div>
                  <h3 className="font-industrial font-bold text-xl text-brand-navy">Icermax System</h3>
                  <p className="text-xs text-gray-500 mt-2">Installed on every pump for maximum purity.</p>
                </div>
             </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};