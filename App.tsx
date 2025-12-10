import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Solutions } from './components/Solutions';
import { HowItWorks } from './components/HowItWorks';
import { Benefits } from './components/Benefits';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { BackgroundElements } from './components/BackgroundElements';
import { AIAuditSection } from './components/AIAuditSection';
import { ResearchHub } from './components/ResearchHub';
import { AIChatbot } from './components/AIChatbot';

function App() {
  return (
    <div className="min-h-screen relative selection:bg-brand-accent selection:text-brand-dark">
      <BackgroundElements />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <AIAuditSection />
          <Solutions />
          <HowItWorks />
          <ResearchHub />
          <Benefits />
          <Testimonials />
        </main>
        <Footer />
        <AIChatbot />
      </div>
    </div>
  );
}

export default App;