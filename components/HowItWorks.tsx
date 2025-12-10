import React from 'react';
import { ClipboardCheck, Calculator, Wrench, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';
import { StepProps } from '../types';

const steps: StepProps[] = [
  {
    number: "01",
    title: "Free Home Audit",
    description: "Our experts visit your home to assess energy consumption and water usage patterns.",
    icon: ClipboardCheck
  },
  {
    number: "02",
    title: "Custom Recommendation",
    description: "Get a personalized plan with ROI calculations and financing options tailored to your budget.",
    icon: Calculator
  },
  {
    number: "03",
    title: "Professional Installation",
    description: "Certified technicians install your solutions with minimal disruption to your daily routine.",
    icon: Wrench
  },
  {
    number: "04",
    title: "Ongoing Support",
    description: "24/7 monitoring, maintenance support, and app-based tracking of your savings.",
    icon: Headphones
  }
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background decoration moved to global, but we add local focus */}
      <div className="absolute inset-0 bg-brand-primary/30 backdrop-blur-sm -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
           <div>
            <span className="text-brand-accent font-bold tracking-wider text-sm uppercase mb-4 block">Simple Process</span>
            <h2 className="text-5xl md:text-6xl font-bold text-white">How It Works</h2>
           </div>
           <p className="text-emerald-100/60 text-lg max-w-md pb-2">Start your sustainability journey in four simple and transparent steps.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative bg-white/[0.03] border border-white/10 rounded-3xl p-8 hover:bg-white/[0.08] hover:border-brand-accent/30 transition-all duration-300 backdrop-blur-sm group"
            >
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6 text-brand-accent group-hover:bg-brand-accent group-hover:text-brand-dark transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-lg group-hover:shadow-brand-accent/20">
                <step.icon size={24} />
              </div>
              
              <div className="absolute top-4 right-6 text-6xl font-bold text-white/[0.03] select-none font-serif italic">
                {step.number}
              </div>

              <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
              <p className="text-emerald-100/50 leading-relaxed text-sm">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};