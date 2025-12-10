import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Zap, Loader2, ArrowRight, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

export const AIAuditSection: React.FC = () => {
  const [billAmount, setBillAmount] = useState('');
  const [location, setLocation] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAudit = async () => {
    if (!billAmount || !location) return;

    setLoading(true);
    setResult(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-lite',
        contents: `I live in ${location} and my monthly electricity bill is ${billAmount}. 
        Provide a concise, bold list of 3 specific actions to reduce this bill by 30%. 
        Focus on high-impact changes. Keep it under 60 words total. Tone: Energetic and professional.`,
      });

      setResult(response.text || "Could not generate audit. Please try again.");
    } catch (error) {
      console.error(error);
      setResult("System busy. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-emerald-900/40 to-brand-dark border border-brand-accent/20 rounded-[2.5rem] p-8 md:p-12 shadow-[0_0_50px_rgba(45,212,191,0.1)] backdrop-blur-xl relative overflow-hidden"
        >
          {/* Decorative Flash */}
          <div className="absolute top-0 right-0 p-8 opacity-10 text-brand-accent">
             <Zap size={120} />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-1/2">
              <div className="inline-flex items-center gap-2 text-brand-accent font-bold mb-4 bg-brand-accent/10 px-3 py-1 rounded-full text-xs uppercase tracking-widest border border-brand-accent/20">
                <Zap size={14} />
                <span>Powered by Gemini Flash-Lite</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Instant Home <span className="text-brand-accent">Energy Audit</span>
              </h2>
              <p className="text-emerald-100/60 mb-8 leading-relaxed">
                Get a lightning-fast AI assessment of your potential savings. 
                Enter your details to see how much you could save today.
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-emerald-100/50 uppercase tracking-wider mb-2">Monthly Bill</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent" size={18} />
                    <input 
                      type="text" 
                      value={billAmount}
                      onChange={(e) => setBillAmount(e.target.value)}
                      placeholder="e.g. 5000"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-brand-accent focus:bg-white/10 transition-all placeholder-white/20"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-emerald-100/50 uppercase tracking-wider mb-2">City / Location</label>
                  <input 
                    type="text" 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Mumbai"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-brand-accent focus:bg-white/10 transition-all placeholder-white/20"
                  />
                </div>
                
                <button 
                  onClick={handleAudit}
                  disabled={loading}
                  className="w-full bg-brand-accent text-brand-dark font-bold py-4 rounded-xl hover:bg-white transition-all flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(45,212,191,0.2)]"
                >
                  {loading ? <Loader2 className="animate-spin" /> : <>Analyze Instantly <ArrowRight size={18} /></>}
                </button>
              </div>
            </div>

            <div className="md:w-1/2 w-full bg-black/20 rounded-2xl p-6 border border-white/5 min-h-[300px] flex flex-col">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-brand-accent rounded-full animate-pulse"></span>
                AI Analysis Result
              </h3>
              {result ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-emerald-100/90 leading-relaxed text-lg font-medium space-y-2"
                >
                  {/* Simple formatting for the result */}
                  {result.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </motion.div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-emerald-100/20 text-center">
                  <Zap size={48} className="mb-4 opacity-50" />
                  <p>Waiting for your input...</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};