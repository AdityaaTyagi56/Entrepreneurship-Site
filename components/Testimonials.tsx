import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { TestimonialProps } from '../types';

const testimonials: TestimonialProps[] = [
  {
    name: "Priya Sharma",
    location: "Delhi NCR",
    quote: "Our electricity bill dropped from ₹8,000 to ₹1,500 after installing solar panels. The EMI is less than what we used to pay for bills!",
    savings: "₹78,000",
    savingsPeriod: "/year",
    initials: "PS",
    colorClass: "bg-emerald-500"
  },
  {
    name: "Rajesh Kumar",
    location: "Pune",
    quote: "The water-saving kit was a game-changer. We save 40% water monthly, and the installation team was very professional.",
    savings: "15,000L",
    savingsPeriod: "water/month",
    initials: "RK",
    colorClass: "bg-blue-500"
  },
  {
    name: "Anita Patel",
    location: "Ahmedabad",
    quote: "The smart meter app shows exactly where our energy goes. We've become more conscious and our kids are learning sustainability.",
    savings: "₹4,200",
    savingsPeriod: "/month",
    initials: "AP",
    colorClass: "bg-purple-500"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-brand-accent font-bold tracking-wider text-sm uppercase mb-2 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Stories from Happy Families</h2>
          <p className="text-xl text-emerald-100/60 max-w-2xl mx-auto">
            Join thousands of households who have transformed their homes and finances.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-[2rem] p-8 flex flex-col justify-between hover:border-brand-accent/30 transition-all duration-300"
            >
              <div>
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-full ${testimonial.colorClass} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                      {testimonial.initials}
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg leading-tight">{testimonial.name}</h4>
                      <p className="text-emerald-100/50 text-sm">{testimonial.location}</p>
                    </div>
                  </div>
                  <Quote size={40} className="text-white/10" />
                </div>

                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-emerald-100/80 leading-relaxed mb-8 text-lg italic">
                  "{testimonial.quote}"
                </p>
              </div>

              <div className="bg-brand-dark/40 rounded-2xl p-4 border border-white/5">
                <p className="text-emerald-100/50 text-xs uppercase tracking-wider font-bold mb-1">Savings</p>
                <p className="text-2xl font-bold text-brand-accent">
                  {testimonial.savings}
                  <span className="text-lg text-emerald-100/60 font-medium">{testimonial.savingsPeriod}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};