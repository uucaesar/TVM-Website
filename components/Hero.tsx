import React from 'react';
import FadeIn from './FadeIn';
import { MapPin, QrCode } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background with Parallax-like fixed position */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{
          // Using a more diesel/industrial focused image
          backgroundImage: 'url("https://images.unsplash.com/photo-1596450523098-963b6522c07a?q=80&w=2070&auto=format&fit=crop")',
        }}
      >
        {/* Dark Overlay for Text Contrast */}
        <div className="absolute inset-0 bg-brand-navy/70 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <FadeIn>
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-sm font-industrial tracking-wider uppercase">
            Trusted Local Fuel Brand
          </div>
        </FadeIn>
        
        <FadeIn delay={100}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-industrial font-bold leading-tight mb-6">
            Cheaper, Cleaner Diesel from a <br className="hidden md:block" />
            <span className="text-brand-accent">Local Brand</span> You Can Trust
          </h1>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
            We provide consistently cheaper diesel than major brands without compromising on quality. 
            By cutting out middlemen and using advanced Icermax filtration, we deliver cleaner diesel every time you fill up.
          </p>
        </FadeIn>

        <FadeIn delay={300}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
                onClick={() => document.getElementById('barcode')?.scrollIntoView({behavior: 'smooth'})}
                className="w-full sm:w-auto px-8 py-3.5 bg-brand-navy hover:bg-blue-900 text-white font-industrial font-bold uppercase tracking-wider rounded-md transition-all shadow-lg hover:translate-y-[-2px] flex items-center justify-center gap-2"
            >
              <QrCode className="w-5 h-5" />
              Get Barcode & Save 20c/L
            </button>
            <button 
                onClick={() => document.getElementById('locations')?.scrollIntoView({behavior: 'smooth'})}
                className="w-full sm:w-auto px-8 py-3.5 bg-transparent border-2 border-white hover:bg-white hover:text-brand-navy text-white font-industrial font-bold uppercase tracking-wider rounded-md transition-all flex items-center justify-center gap-2"
            >
              <MapPin className="w-5 h-5" />
              Our Locations
            </button>
          </div>
        </FadeIn>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white/70">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};