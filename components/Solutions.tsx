import React from 'react';
import { Sun, Droplet, Lightbulb, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { FeatureCardProps } from '../types';

const features: FeatureCardProps[] = [
  {
    icon: Sun,
    title: "Solar Solutions",
    description: "Affordable rooftop solar panels with government subsidies, reducing electricity bills by up to 80%.",
    colorClass: "bg-orange-500/10",
    iconColorClass: "text-orange-400"
  },
  {
    icon: Droplet,
    title: "Water Conservation",
    description: "Low-flow taps, rainwater harvesting kits, and smart irrigation systems for water scarcity areas.",
    colorClass: "bg-blue-500/10",
    iconColorClass: "text-blue-400"
  },
  {
    icon: Lightbulb,
    title: "Smart LED Lighting",
    description: "Energy-efficient LED solutions that last 25x longer and use 75% less energy than standard bulbs.",
    colorClass: "bg-yellow-500/10",
    iconColorClass: "text-yellow-400"
  },
  {
    icon: Activity,
    title: "IoT Smart Meters",
    description: "Real-time energy monitoring with AI-powered insights to optimize your daily consumption.",
    colorClass: "bg-emerald-500/10",
    iconColorClass: "text-emerald-400"
  }
];

export const Solutions: React.FC = () => {
  return (
    <section id="products" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Complete <span className="text-brand-accent">Solutions</span></h2>
          <p className="text-xl text-emerald-100/70 max-w-2xl mx-auto">
            Tailored products for modern households that balance affordability, sustainability, and convenience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1 
              }}
              className="group relative bg-white/[0.02] backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10 md:p-14 overflow-hidden transition-all duration-500 hover:border-brand-accent/30"
            >
              {/* Gradient Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className={`w-20 h-20 rounded-3xl ${feature.colorClass} flex items-center justify-center mb-8 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 border border-white/5 shadow-inner`}>
                  <feature.icon className={`${feature.iconColorClass} drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]`} size={40} strokeWidth={2} />
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-brand-accent transition-colors duration-300">{feature.title}</h3>
                <p className="text-emerald-100/60 leading-relaxed text-lg group-hover:text-emerald-100/80 transition-colors duration-300">{feature.description}</p>
              </div>

              {/* Decorative Corner */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-brand-accent/5 rounded-full blur-2xl group-hover:bg-brand-accent/10 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};