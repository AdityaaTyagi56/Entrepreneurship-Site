import React from 'react';
import { TrendingUp, Heart, Smartphone, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import { BenefitProps } from '../types';

const benefits: BenefitProps[] = [
  {
    title: "Economic Benefits",
    icon: TrendingUp,
    colorClass: "bg-emerald-500",
    items: [
      "Lower household expenses",
      "Reduced electricity and water bills",
      "Free up income for education",
      "Government subsidies and tax benefits"
    ]
  },
  {
    title: "Health Benefits",
    icon: Heart,
    colorClass: "bg-rose-500",
    items: [
      "Cleaner air and water",
      "Reduced respiratory diseases",
      "Safer drinking water",
      "Healthier lifestyle for family"
    ]
  },
  {
    title: "Technology Benefits",
    icon: Smartphone,
    colorClass: "bg-blue-500",
    items: [
      "Smart monitoring apps",
      "Automated control systems",
      "Remote access from anywhere",
      "Data-driven insights"
    ]
  },
  {
    title: "Environmental Impact",
    icon: Leaf,
    colorClass: "bg-orange-500",
    items: [
      "Lower carbon footprint",
      "Conservation of natural resources",
      "Protection of local biodiversity",
      "Sustainable legacy for future"
    ]
  }
];

export const Benefits: React.FC = () => {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-brand-accent font-bold tracking-wider text-sm uppercase mb-2 block">Benefits</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Transform Your Home & Life</h2>
          <p className="text-xl text-emerald-100/60 max-w-3xl mx-auto">
            Sustainability isn't just good for the planet—it's great for your wallet and health too.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-brand-primary/20 backdrop-blur-md rounded-[2rem] p-10 border border-white/5 hover:border-brand-accent/50 transition-colors duration-300"
            >
              <div className={`w-14 h-14 ${benefit.colorClass} rounded-2xl flex items-center justify-center mb-8 text-white shadow-lg`}>
                <benefit.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">{benefit.title}</h3>
              <ul className="space-y-4">
                {benefit.items.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-emerald-100/70 font-medium">
                    <span className="w-2 h-2 rounded-full bg-brand-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};