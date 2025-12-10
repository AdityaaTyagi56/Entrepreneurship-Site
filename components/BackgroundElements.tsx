import React from 'react';

export const BackgroundElements: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Main Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-emerald-950/40 to-brand-dark" />

      {/* Central Spotlight for Hero */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[800px] bg-gradient-to-b from-emerald-500/10 via-brand-accent/5 to-transparent blur-[100px] opacity-60 rounded-b-full" />

      {/* Large Abstract Leaf 1 - Top Left */}
      <div className="absolute -top-20 -left-20 opacity-10 animate-float text-brand-accent w-[600px] h-[600px] blur-sm">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-current">
          <path d="M45.7,-76.3C58.9,-69.3,69.1,-58.3,77.8,-46.3C86.5,-34.3,93.6,-21.3,92.6,-8.6C91.6,4.1,82.5,16.5,73.1,28.2C63.7,39.9,54,50.9,42.9,60.1C31.8,69.3,19.3,76.7,5.6,79.1C-8.1,81.5,-23,78.9,-36.5,72.2C-50,65.5,-62.1,54.7,-71.4,41.9C-80.7,29.1,-87.2,14.3,-86.3,0C-85.4,-14.3,-77.1,-28.1,-66.6,-39.8C-56.1,-51.5,-43.4,-61.1,-30,-67.9C-16.6,-74.7,-2.5,-78.7,10.9,-77.9C24.3,-77.1,45.7,-76.3,45.7,-76.3Z" transform="translate(100 100)" />
        </svg>
      </div>

      {/* Large Abstract Leaf 2 - Bottom Right */}
      <div className="absolute top-[40%] -right-32 opacity-10 animate-float-delayed text-emerald-400 w-[800px] h-[800px] blur-3xl">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-current">
          <path d="M41.7,-68.8C54.6,-62.1,66.1,-53,74.5,-41.8C82.9,-30.6,88.2,-17.3,87.3,-4.3C86.4,8.7,79.3,21.4,70.6,32.3C61.9,43.2,51.6,52.3,40.1,60.2C28.6,68.1,15.9,74.8,2,72.3C-11.9,69.8,-27,58.1,-39.5,47.8C-52,37.5,-61.9,28.6,-68.6,17.2C-75.3,5.8,-78.8,-8.1,-75.1,-21.2C-71.4,-34.3,-60.5,-46.6,-48.6,-53.8C-36.7,-61,-23.8,-63.1,-11.2,-64.1C1.4,-65.1,14,-65,28.8,-75.5Z" transform="translate(100 100)" />
        </svg>
      </div>

      {/* Floating Particles/Orbs */}
      <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-brand-accent rounded-full opacity-30 animate-pulse-slow blur-md" />
      <div className="absolute bottom-1/3 right-1/3 w-6 h-6 bg-brand-highlight rounded-full opacity-20 animate-pulse-slow blur-md" />
      <div className="absolute top-20 right-20 w-48 h-48 bg-emerald-500/20 rounded-full opacity-20 blur-[60px]" />
    </div>
  );
};