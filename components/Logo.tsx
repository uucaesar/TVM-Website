import React from 'react';
import { Droplet } from 'lucide-react';

export const Logo = () => {
  return (
    <div className="flex items-center select-none">
      <h1 className="font-industrial font-bold text-2xl md:text-3xl tracking-tight text-brand-navy flex items-baseline">
        <span>t</span>
        <span className="text-red-600 mx-px">.</span>
        <span>v</span>
        <span className="text-red-600 mx-px">.</span>
        <span>m</span>
        <span className="text-red-600 mx-px">.</span>
        <span className="ml-1">petr</span>
        <span className="relative inline-flex items-center justify-center mx-px self-center">
            {/* The Droplet replacing 'o' */}
            <Droplet className="w-5 h-5 md:w-6 md:h-6 text-brand-accent fill-brand-accent transform rotate-12 drop-shadow-sm" />
        </span>
        <span>leum</span>
      </h1>
      <span className="font-industrial text-sm md:text-base text-gray-500 ml-2 pt-1 hidden sm:inline-block">
        (pty) ltd
      </span>
    </div>
  );
};