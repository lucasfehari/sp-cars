import React, { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Brands from './components/Brands';
import Services from './components/Services';
import Inventory from './components/Inventory';
import Experience from './components/Experience';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import Gallery from './components/Gallery';
import TechSpecs from './components/TechSpecs';
import Stats from './components/Stats';
import Newsletter from './components/Newsletter';
import BodyStyleCarousel from './components/BodyStyleCarousel';
import TrustSection from './components/TrustSection';
import AssistedPurchase from './components/AssistedPurchase';
import { LanguageProvider } from './src/context/LanguageContext';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Prevent scrolling during loading
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isLoading]);

  return (
    <LanguageProvider>
      <div className="bg-black min-h-screen text-white selection:bg-sp-accent selection:text-black">
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}

        {!isLoading && (
          <>
            <Navbar />
            <main>
              <Hero />
              <TrustSection />
              <BodyStyleCarousel />
              <Stats />
              <TechSpecs />
              <Brands />
              <Gallery />
              <AssistedPurchase />
            </main>
            <Footer />
            <FloatingActions />
          </>
        )}
      </div>
    </LanguageProvider>
  );
};

export default App;