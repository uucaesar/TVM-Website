import React from 'react';
import FadeIn from './FadeIn';
import { QrCode, ArrowRight } from 'lucide-react';

const Step = ({ number, title, description }: { number: string, title: string, description: string }) => (
    <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-brand-accent flex items-center justify-center text-brand-navy font-bold font-industrial text-xl flex-shrink-0">
            {number}
        </div>
        <div>
            <h4 className="text-white font-bold text-lg font-industrial">{title}</h4>
            <p className="text-white/70 text-sm">{description}</p>
        </div>
    </div>
)

export const BarcodePromo = () => {
  return (
    <section id="barcode" className="py-20 bg-brand-navy relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                
                {/* Left Content */}
                <div className="w-full lg:w-1/2 text-white">
                    <FadeIn>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/20 border border-brand-accent/30 text-brand-accent text-xs font-bold uppercase tracking-wider mb-6">
                            <QrCode className="w-4 h-4" />
                            <span>Instant Discount</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-industrial font-bold mb-6">
                            Save 20c Per Litre <br /> on Every Fill Up
                        </h2>
                        <p className="text-lg text-white/80 mb-8 max-w-lg">
                            Get a TVM Barcode today. No apps to download, no loyalty cards to carry. 
                            Just scan your barcode at the pump and enjoy instant savings on our cleaner, filtered diesel.
                        </p>
                        
                        <div className="space-y-6 bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
                            <h3 className="font-industrial font-bold text-xl mb-4 text-brand-accent">How It Works</h3>
                            <Step number="1" title="Request Barcode" description="Fill out the form below or contact us via WhatsApp to get your unique code." />
                            <Step number="2" title="Fill Up" description="Visit any TVM Petroleum station in White River, Nelspruit, Alkmaar, or Barberton." />
                            <Step number="3" title="Scan & Save" description="Show your barcode to the attendant before payment to save 20c/L instantly." />
                        </div>
                    </FadeIn>
                </div>

                {/* Right Visual/Card */}
                <div className="w-full lg:w-5/12">
                    <FadeIn delay={200}>
                        <div className="bg-white rounded-3xl p-2 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                             <div className="bg-gray-100 rounded-2xl p-8 border border-gray-200 flex flex-col items-center text-center h-full">
                                <div className="w-full flex justify-between items-center mb-8 opacity-50">
                                    <span className="font-industrial font-bold text-brand-navy">TVM Petroleum</span>
                                    <span className="text-xs font-mono">DISCOUNT TOKEN</span>
                                </div>
                                
                                <div className="bg-white p-4 rounded-xl shadow-inner mb-6">
                                    <QrCode className="w-48 h-48 text-brand-navy" />
                                </div>

                                <h3 className="text-2xl font-industrial font-bold text-brand-navy mb-2">Save 20c / Litre</h3>
                                <p className="text-sm text-gray-500 mb-8">Scan at pump for instant discount</p>

                                <button 
                                    onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}
                                    className="w-full py-4 bg-brand-accent text-brand-navy font-bold font-industrial uppercase tracking-widest rounded-xl hover:bg-brand-accent/90 transition-colors flex items-center justify-center gap-2"
                                >
                                    Request Yours Now
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                             </div>
                        </div>
                    </FadeIn>
                </div>

            </div>
        </div>
    </section>
  );
};