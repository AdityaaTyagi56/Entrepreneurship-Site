import React from 'react';
import { Leaf, Twitter, Facebook, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-dark/90 pt-10 pb-10 border-t border-white/10 backdrop-blur-lg relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Bold Newsletter Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-brand-accent/10 to-transparent border border-brand-accent/10 rounded-3xl p-8 md:p-12 mb-20 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
        >
          {/* Decorative blur */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <div className="md:w-1/2 relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Subscribe to our <span className="text-brand-accent">Newsletter</span>
            </h3>
            <p className="text-emerald-100/70 text-lg">
              Join 10,000+ eco-warriors and get the latest sustainability tips and exclusive offers delivered to your inbox.
            </p>
          </div>

          <div className="w-full md:w-auto md:flex-1 max-w-md relative z-10">
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter email" 
                className="w-full bg-brand-dark/50 border border-white/10 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent text-white placeholder-emerald-100/30 transition-all backdrop-blur-sm"
              />
              <button className="bg-brand-accent text-brand-dark px-8 py-4 rounded-xl hover:bg-white transition-all font-bold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 whitespace-nowrap shadow-[0_0_20px_rgba(45,212,191,0.2)]">
                Join
                <ArrowRight size={20} />
              </button>
            </div>
            <p className="text-emerald-100/30 text-xs mt-4 text-center sm:text-left">
              Unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </motion.div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16 border-b border-white/10 pb-16">
          <div className="col-span-1 md:col-span-5">
            <div className="flex items-center gap-2 mb-6">
              <div className="text-brand-accent">
                <Leaf size={24} fill="currentColor" />
              </div>
              <span className="text-xl font-bold text-white">GreenHome</span>
            </div>
            <p className="text-emerald-100/50 leading-relaxed mb-8 max-w-sm">
              Empowering homes with sustainable energy solutions for a greener, cleaner future. Join the revolution today.
            </p>
            <div className="flex gap-4">
              {[Twitter, Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-emerald-100/70 hover:bg-brand-accent hover:text-brand-dark transition-all hover:scale-110">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 md:col-start-7">
            <h4 className="font-bold text-white mb-6 text-lg">Products</h4>
            <ul className="space-y-4 text-emerald-100/60">
              <li><a href="#" className="hover:text-brand-accent transition-colors">Solar Panels</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Water Filters</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Smart Lighting</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Energy Meters</a></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 className="font-bold text-white mb-6 text-lg">Company</h4>
            <ul className="space-y-4 text-emerald-100/60">
              <li><a href="#" className="hover:text-brand-accent transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Contact</a></li>
            </ul>
          </div>
          
           <div className="col-span-1 md:col-span-2">
            <h4 className="font-bold text-white mb-6 text-lg">Legal</h4>
            <ul className="space-y-4 text-emerald-100/60">
              <li><a href="#" className="hover:text-brand-accent transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Security</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-emerald-100/40">
          <p>© 2025 GreenHome Solutions. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};