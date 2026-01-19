import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Ticker } from './Ticker';
import { Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
    <a 
      href={href}
      className="font-industrial font-semibold text-brand-navy hover:text-brand-accent transition-colors tracking-wide text-sm uppercase px-3"
    >
      {children}
    </a>
  );

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3' 
            : 'bg-brand-cream py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Left: Logo */}
            <div className="flex-shrink-0 flex items-center gap-8">
              <a href="#"><Logo /></a>
              
              {/* Desktop Nav Links */}
              <div className="hidden xl:flex items-center space-x-1">
                <NavLink href="#why-tvm">Savings</NavLink>
                <NavLink href="#filtration">Technology</NavLink>
                <NavLink href="#barcode">Get Barcode</NavLink>
                <NavLink href="#locations">Locations</NavLink>
              </div>
            </div>

            {/* Center: Ticker (Desktop) */}
            <div className="hidden lg:block">
              <Ticker />
            </div>

            {/* Right: CTA */}
            <div className="hidden md:flex items-center">
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}
                className="bg-brand-navy text-white font-industrial font-semibold uppercase tracking-wider text-sm px-6 py-2.5 rounded-full hover:bg-blue-900 transition-colors duration-200 shadow-lg hover:shadow-xl"
              >
                Get Barcode
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-brand-navy p-2">
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Ticker (Below logo on mobile) */}
        <div className="lg:hidden border-t border-gray-200 mt-3 py-2 bg-gray-50 flex justify-center">
             <div className="flex items-center space-x-4 text-xs">
                <div className="flex items-center space-x-1">
                    <span className="font-industrial font-bold text-brand-navy">ULP 95</span>
                    <span className="font-mono text-gray-800">R24.96</span>
                    <span className="text-green-600">▲</span>
                </div>
                <div className="w-px h-4 bg-gray-300"></div>
                <div className="flex items-center space-x-1">
                    <span className="font-industrial font-bold text-brand-navy">DSL 50</span>
                    <span className="font-mono text-gray-800">R22.10</span>
                    <span className="text-red-500">▼</span>
                </div>
             </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-brand-cream pt-24 px-6 md:hidden">
           <div className="flex flex-col space-y-6">
              <a href="#why-tvm" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-industrial font-bold text-brand-navy border-b border-gray-200 pb-2">Savings</a>
              <a href="#filtration" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-industrial font-bold text-brand-navy border-b border-gray-200 pb-2">Technology</a>
              <a href="#barcode" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-industrial font-bold text-brand-navy border-b border-gray-200 pb-2">Get Barcode</a>
              <a href="#locations" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-industrial font-bold text-brand-navy border-b border-gray-200 pb-2">Locations</a>
           </div>
        </div>
      )}
    </>
  );
};