import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Products } from './components/Products';
import { Features } from './components/Features';
import { Contact } from './components/Contact';
import { BarcodePromo } from './components/BarcodePromo';
import { LoadingScreen } from './components/LoadingScreen';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  if (isLoading) {
    return <LoadingScreen onFinished={() => setIsLoading(false)} />;
  }

  return (
    <div className="bg-brand-cream min-h-screen text-gray-800 antialiased selection:bg-brand-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Features /> {/* Why TVM is Cheaper */}
        <Products /> {/* Filtration / Technology */}
        <About />    {/* Trust / JEV Backing */}
        <BarcodePromo /> {/* New Barcode Section */}
        <Contact />  {/* Locations & Form */}
      </main>
    </div>
  );
}

export default App;