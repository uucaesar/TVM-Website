import React, { useEffect, useState } from 'react';
import { Logo } from './Logo';

export const LoadingScreen = ({ onFinished }: { onFinished: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onFinished, 500); // Slight delay before unmounting
          return 100;
        }
        return prev + 2; // Increment speed
      });
    }, 20);

    return () => clearInterval(timer);
  }, [onFinished]);

  return (
    <div className="fixed inset-0 z-[100] bg-brand-cream flex flex-col items-center justify-center">
      <div className="scale-125 mb-8 animate-pulse">
        <Logo />
      </div>
      
      <div className="w-64 md:w-80 h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div 
          className="h-full bg-brand-navy transition-all duration-100 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};