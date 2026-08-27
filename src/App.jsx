import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuickInfoCards } from './components/QuickInfoCards';
import { AboutSection } from './components/AboutSection';
import { Categories } from './components/Categories';
import { WhyChooseUs } from './components/WhyChooseUs';
import { LocationSection } from './components/LocationSection';
import { ContactCTA } from './components/ContactCTA';
import { Footer } from './components/Footer';
import { MobileQuickBar } from './components/MobileQuickBar';
import './styles/main.css';

export function App() {
  useEffect(() => {
    // Add scroll animation reveal effect for sections
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    };

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Hero />
        <QuickInfoCards />
        <div className="reveal-on-scroll">
          <AboutSection />
        </div>
        <div className="reveal-on-scroll">
          <Categories />
        </div>
        <div className="reveal-on-scroll">
          <WhyChooseUs />
        </div>
        <div className="reveal-on-scroll">
          <LocationSection />
        </div>
        <div className="reveal-on-scroll">
          <ContactCTA />
        </div>
      </main>
      <Footer />
      <MobileQuickBar />
    </div>
  );
}

export default App;
