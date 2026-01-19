import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const CountUp = ({ end, decimals = 2, prefix = "" }: { end: number, decimals?: number, prefix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 2000; // 2 seconds

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function for smooth effect
      const easeOutQuart = (x: number): number => 1 - Math.pow(1 - x, 4);
      
      setCount(progress * end);
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    window.requestAnimationFrame(step);
  }, [end]);

  return (
    <span>{prefix}{count.toFixed(decimals)}</span>
  );
};

export const Ticker = () => {
  return (
    <div className="hidden md:flex items-center bg-gray-100/80 border border-gray-200 rounded-full px-4 py-2 space-x-6 shadow-sm backdrop-blur-sm">
        {/* Item 1 */}
        <div className="flex items-center space-x-2 border-r border-gray-300 pr-6">
            <span className="font-industrial font-bold text-brand-navy text-sm tracking-wide">ULP 95</span>
            <span className="font-mono text-gray-800 font-medium">
                <CountUp end={24.96} prefix="R" />
            </span>
            <TrendingUp className="w-4 h-4 text-green-600" />
        </div>

        {/* Item 2 */}
        <div className="flex items-center space-x-2">
            <span className="font-industrial font-bold text-brand-navy text-sm tracking-wide">DSL 50</span>
            <span className="font-mono text-gray-800 font-medium">
                <CountUp end={22.10} prefix="R" />
            </span>
            <TrendingDown className="w-4 h-4 text-red-500" />
        </div>
    </div>
  );
};