import React from 'react';
import FadeIn from './FadeIn';
import { MapPin } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="locations" className="bg-brand-cream pt-10">
      <div className="bg-white rounded-t-[40px] md:rounded-t-[60px] py-20 border-t border-gray-200">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left Info: Locations */}
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-industrial font-bold mb-6 text-brand-navy">
                Serving Local <br/>
                <span className="text-brand-accent">Communities</span>
              </h2>
              <p className="text-gray-600 mb-10 text-lg font-light max-w-md">
                TVM Petroleum is a local fuel brand focused on delivering better value and cleaner diesel to the communities we operate in across Mpumalanga.
              </p>

              <div className="space-y-4">
                <h3 className="font-industrial font-bold text-xl text-brand-navy mb-4">Our Locations</h3>
                
                {[
                    "White River",
                    "Nelspruit",
                    "Alkmaar",
                    "Barberton"
                ].map((town, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-brand-navy/30 transition-colors">
                        <div className="p-2 bg-white rounded-full shadow-sm text-brand-accent">
                            <MapPin className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-brand-navy text-lg">{town}</span>
                    </div>
                ))}
              </div>
            </FadeIn>

            {/* Right Form: Request Barcode */}
            <FadeIn delay={200} className="relative" id="contact">
              <div className="bg-brand-navy text-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
                {/* Decorative circle */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-accent/20 rounded-full blur-3xl"></div>
                
                <h3 className="text-2xl font-industrial font-bold mb-2 relative z-10">Get Your TVM Barcode</h3>
                <p className="text-white/60 mb-8 text-sm relative z-10">Fill in your details to receive your discount barcode via WhatsApp.</p>

                <form className="relative z-10 space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-white/50 mb-2 font-industrial">First Name</label>
                      <input type="text" className="w-full bg-white/10 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent focus:bg-white/20 transition-colors" placeholder="John" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-white/50 mb-2 font-industrial">Last Name</label>
                      <input type="text" className="w-full bg-white/10 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent focus:bg-white/20 transition-colors" placeholder="Doe" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-white/50 mb-2 font-industrial">WhatsApp Number</label>
                    <input type="tel" className="w-full bg-white/10 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent focus:bg-white/20 transition-colors" placeholder="+27 82 123 4567" />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-white/50 mb-2 font-industrial">Town</label>
                    <select className="w-full bg-white/10 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent focus:bg-white/20 transition-colors appearance-none">
                        <option className="text-brand-navy" value="">Select your nearest town</option>
                        <option className="text-brand-navy" value="White River">White River</option>
                        <option className="text-brand-navy" value="Nelspruit">Nelspruit</option>
                        <option className="text-brand-navy" value="Alkmaar">Alkmaar</option>
                        <option className="text-brand-navy" value="Barberton">Barberton</option>
                    </select>
                  </div>

                  <button type="button" className="w-full bg-brand-accent text-brand-navy font-industrial font-bold uppercase tracking-widest py-4 rounded-xl hover:bg-white transition-all duration-300 mt-4 shadow-lg">
                    Request Barcode
                  </button>
                  <p className="text-center text-xs text-white/40 mt-4">By clicking Request, you agree to receive your barcode via WhatsApp.</p>
                </form>
              </div>
            </FadeIn>

          </div>
          
          <div className="mt-20 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-center items-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} TVM Petroleum (PTY) Ltd. All rights reserved.</p>
          </div>
        </div>
      </div>
    </section>
  );
};