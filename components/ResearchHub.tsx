import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Search, Loader2, Globe, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export const ResearchHub: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [sources, setSources] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    setResponse(null);
    setSources([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const result = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Find the latest information about: ${query}. Summarize the key government subsidies, policies, or news available in India or globally relevant to this topic.`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      setResponse(result.text || "No information found.");
      
      // Extract grounding chunks if available
      const groundingChunks = result.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (groundingChunks) {
        setSources(groundingChunks);
      }
    } catch (error) {
      console.error(error);
      setResponse("Unable to fetch real-time data at the moment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-brand-dark/50 border-y border-white/5 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="inline-flex items-center gap-2 text-brand-accent font-bold mb-4 bg-brand-accent/5 px-4 py-1.5 rounded-full text-xs uppercase tracking-widest border border-brand-accent/10"
          >
            <Globe size={14} />
            <span>Live Search Grounding</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Find Latest <span className="text-brand-accent">Green Subsidies</span>
          </h2>
          <p className="text-emerald-100/60 max-w-2xl mx-auto text-lg">
            Use our AI Research Hub to find up-to-date government incentives, solar policies, and sustainable news verified by Google Search.
          </p>
        </div>

        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.1 }}
           className="max-w-3xl mx-auto"
        >
          <form onSubmit={handleSearch} className="relative mb-12">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about solar subsidies, EV rebates, or water tax benefits..."
              className="w-full bg-white/5 border border-white/10 rounded-full py-5 pl-8 pr-32 text-white text-lg focus:outline-none focus:border-brand-accent focus:bg-white/10 transition-all placeholder-white/30 shadow-lg"
            />
            <button 
              type="submit"
              disabled={loading}
              className="absolute right-2 top-2 bottom-2 bg-brand-accent text-brand-dark px-8 rounded-full font-bold hover:bg-white transition-all disabled:opacity-70 flex items-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />}
            </button>
          </form>

          {response && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-emerald-950/30 border border-brand-accent/20 rounded-3xl p-8 backdrop-blur-md"
            >
              <h3 className="text-brand-accent font-bold text-lg mb-4 flex items-center gap-2">
                <Globe size={18} />
                Search Results
              </h3>
              <div className="prose prose-invert prose-emerald max-w-none">
                <p className="text-emerald-100/90 whitespace-pre-wrap leading-relaxed">{response}</p>
              </div>

              {sources.length > 0 && (
                <div className="mt-8 pt-6 border-t border-white/10">
                  <h4 className="text-sm font-bold text-emerald-100/50 uppercase tracking-wider mb-4">Sources</h4>
                  <div className="flex flex-wrap gap-3">
                    {sources.map((chunk, idx) => {
                      if (chunk.web?.uri) {
                         return (
                          <a 
                            key={idx} 
                            href={chunk.web.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg text-xs text-brand-accent transition-colors border border-white/5"
                          >
                            <span className="truncate max-w-[150px]">{chunk.web.title || "Source"}</span>
                            <ExternalLink size={12} />
                          </a>
                        );
                      }
                      return null;
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};