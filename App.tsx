
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { Services } from './components/Services';
import { Location } from './components/Location';
import { AboutMe } from './components/AboutMe';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header scrolled={scrolled} />
      <main className="flex-grow pt-16">
        <Hero />
        <Gallery />
        <Services />
        <Location />
        <AboutMe />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
};

export default App;
