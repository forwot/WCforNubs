import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Hash, Globe, Compass, RefreshCw, Layers } from 'lucide-react';
import { DICTIONARY_ITEMS } from '../data';
import { DictionaryItem, NoobLevel } from '../types';

interface DictionaryProps {
  currentLevel: NoobLevel;
}

export default function Dictionary({ currentLevel }: DictionaryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Rules' | 'Slang' | 'Tactics' | 'Culture'>('All');
  const [expandedTerm, setExpandedTerm] = useState<string | null>(null);

  const filteredItems = DICTIONARY_ITEMS.filter((item) => {
    const matchesSearch = item.term.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.noobTranslation.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.literalMeaning.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories: ('All' | 'Rules' | 'Slang' | 'Tactics' | 'Culture')[] = ['All', 'Rules', 'Slang', 'Tactics', 'Culture'];

  return (
    <section id="dictionary" className="py-24 bg-neutral-900 border-t border-b border-neutral-800 relative z-20">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-16">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase">
              The Slang Decrypter
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white">
              The Soccer-Noob Dictionary
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base font-light">
              Don't stand there blank-faced when they yell "Park the Bus!" inside the pub. Here's a quick cheat-sheet translator filter.
            </p>
          </div>

          {/* Search box overlay */}
          <div className="relative w-full lg:w-96">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500">
              <Search className="w-5 h-5" />
            </span>
            <input
              type="text"
              placeholder="Search terms, concepts, rules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-950/80 border border-neutral-800 text-white rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:border-gold-500 font-sans text-sm transition-all focus:ring-1 focus:ring-gold-500/10 placeholder:text-neutral-650"
            />
          </div>
        </div>

        {/* Category Filters Badge Pills */}
        <div className="flex gap-2.5 overflow-x-auto pb-6 scrollbar-hide shrink-0 mb-8 border-b border-neutral-850">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-display font-bold whitespace-nowrap cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all duration-305 focus:outline-none border ${
                selectedCategory === cat
                  ? 'bg-gold-500 text-neutral-950 border-gold-400 font-extrabold shadow-md shadow-gold-500/10'
                  : 'bg-neutral-950 hover:bg-neutral-850 hover:border-neutral-700 text-neutral-400 border-neutral-800'
              }`}
            >
              {cat === 'All' ? '📂 All Slang' : cat === 'Rules' ? '📐 Rules' : cat === 'Slang' ? '💬 Street Slang' : cat === 'Tactics' ? '🧠 Tactics' : '🌍 Culture'}
            </button>
          ))}
        </div>

        {/* Dynamic Card Grids */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const isExpanded = expandedTerm === item.term;
              return (
                <motion.div
                  layout
                  key={item.term}
                  onClick={() => setExpandedTerm(isExpanded ? null : item.term)}
                  className={`bg-neutral-950 p-6 rounded-2xl border transition-all duration-300 pointer-events-auto cursor-pointer flex flex-col justify-between ${
                    isExpanded 
                      ? 'border-gold-500 shadow-xl shadow-gold-500/5 col-span-1 md:col-span-2 lg:col-span-1' 
                      : 'border-neutral-800/80 hover:border-neutral-700'
                  }`}
                  id={`dict-card-${item.term.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono uppercase bg-neutral-900 border border-neutral-800 text-gold-500 px-3 py-1 rounded-md">
                        {item.category}
                      </span>
                      {item.pronunciation && (
                        <span className="text-[11px] font-mono text-neutral-500 italic">
                          {item.pronunciation}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="font-display font-extrabold text-xl text-white group-hover:text-gold-200">
                        {item.term}
                      </h3>
                      
                      {/* Litral translation */}
                      <p className="text-neutral-500 text-xs font-mono mt-1 mb-3 truncate max-w-full">
                        Literal: "{item.literalMeaning}"
                      </p>
                    </div>

                    {/* Immersive Expanded Description */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        className="overflow-hidden space-y-4"
                        initial={{ height: isExpanded ? 'auto' : 44 }}
                        animate={{ height: isExpanded ? 'auto' : 44 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className={`text-sm text-neutral-300 leading-relaxed font-sans ${isExpanded ? '' : 'line-clamp-2 text-neutral-400/80 font-light'}`}>
                          {item.noobTranslation}
                        </p>

                        {isExpanded && (
                          <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="bg-neutral-900/60 p-3.5 border border-dashed border-neutral-800 rounded-xl space-y-2.5"
                          >
                            <span className="text-[10px] text-gold-500 font-mono tracking-widest uppercase block">🗣️ Practical conversation example:</span>
                            <p className="text-xs text-neutral-300 font-mono italic">
                              {item.example}
                            </p>
                          </motion.div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="pt-4 border-t border-neutral-900/80 flex items-center justify-between text-xs text-neutral-550 mt-4">
                    <span>
                      {isExpanded ? 'Click to compress x' : 'Click to read explanation ➔'}
                    </span>
                    <span className="text-xs">
                      {item.category === 'Tactics' ? '🧠' : item.category === 'Rules' ? '📐' : item.category === 'Culture' ? '🌍' : '💬'}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="bg-neutral-950 p-12 rounded-3xl text-center border border-neutral-850 space-y-3">
            <span className="text-3xl">🧉</span>
            <h4 className="text-white font-display font-bold text-base">No slang terms matched with your search QUERY</h4>
            <p className="text-neutral-450 text-xs font-light max-w-md mx-auto">
              Try searching using generic words like "bus", "clean", "offside", "Goal", or choosing one of our specific category tabs above!
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
