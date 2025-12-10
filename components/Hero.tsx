import React from 'react';
import { ArrowRight, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="max-w-4xl">
          {/* Animated Badge */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-8"
          >
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 0px rgba(45,212,191,0)",
                  "0 0 20px rgba(45,212,191,0.2)",
                  "0 0 0px rgba(45,212,191,0)"
                ],
                borderColor: [
                  "rgba(45,212,191,0.2)",
                  "rgba(45,212,191,0.6)",
                  "rgba(45,212,191,0.2)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center gap-2 bg-emerald-900/30 px-5 py-2.5 rounded-full border border-brand-accent/20 backdrop-blur-md"
            >
              <motion.div
                animate={{ rotate: [0, 10, 0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Leaf size={16} className="text-brand-accent" />
              </motion.div>
              <span className="text-brand-accent font-bold tracking-wider text-xs uppercase">Sustainable Living Made Simple</span>
            </motion.div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl md:text-8xl font-extrabold text-white leading-[1.1] mb-8 tracking-tight"
          >
            Save Money.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-emerald-400 to-brand-accent animate-pulse-slow drop-shadow-[0_0_30px_rgba(45,212,191,0.3)] bg-[length:200%_auto]">
              Save the Planet.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-emerald-100/70 mb-12 max-w-2xl leading-relaxed"
          >
            Affordable solar solutions, water-saving devices, and smart home technology designed for modern households.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6 mb-20"
          >
            <button className="relative flex items-center justify-center gap-2 bg-brand-accent text-brand-dark px-10 py-5 rounded-full font-bold text-lg overflow-hidden group transition-all hover:scale-105 shadow-[0_0_40px_rgba(45,212,191,0.3)] hover:shadow-[0_0_60px_rgba(45,212,191,0.5)]">
              <span className="relative z-10 flex items-center gap-2">
                Explore Solutions
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </button>
            
            <button className="flex items-center justify-center gap-2 bg-white/5 text-white border border-white/10 px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 hover:border-brand-accent/50 transition-all backdrop-blur-sm group">
              <span>Free Consultation</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};