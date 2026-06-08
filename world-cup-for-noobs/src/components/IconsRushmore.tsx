import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Quote, Check, Copy, Flame, MessageSquare, ShieldCheck } from 'lucide-react';
import { WORLD_CUP_LEGENDS } from '../data';
import { WorldCupLegend, NoobLevel } from '../types';

interface IconsRushmoreProps {
  currentLevel: NoobLevel;
}

export default function IconsRushmore({ currentLevel }: IconsRushmoreProps) {
  const [activeLegend, setActiveLegend] = useState<WorldCupLegend>(WORLD_CUP_LEGENDS[0]); // Default messi
  const [copiedQuote, setCopiedQuote] = useState<string | null>(null);

  const handleCopyQuote = (quote: string) => {
    navigator.clipboard.writeText(quote);
    setCopiedQuote(quote);
    setTimeout(() => {
      setCopiedQuote(null);
    }, 2000);
  };

  return (
    <section id="legends" className="py-24 bg-neutral-950 border-t border-b border-neutral-800 relative z-20">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase">
              The 2026 Spotlight
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-black text-white">
              The Ones to Watch
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base font-light font-sans">
              To master World Cup conversations, you must understand these high-stakes stories. We feature football royalty playing their potential "Last Dance" alongside the brightest young superstars representing a shifting global guard.
            </p>
          </div>
          
          <div className="shrink-0 font-mono text-xs text-gold-500 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full">
            💡 Cheattip: Drops quotes from these players to sound like a natural scout.
          </div>
        </div>

        {/* Swipe/Grid Navigation Menu on top of profiles */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
          {WORLD_CUP_LEGENDS.map((legend) => {
            const isActive = activeLegend.name === legend.name;
            return (
              <button
                key={legend.name}
                onClick={() => setActiveLegend(legend)}
                className={`p-3 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 pointer-events-auto cursor-pointer focus:outline-none border ${
                  isActive
                    ? 'bg-neutral-900 border-gold-500 shadow-xl scale-[1.03]'
                    : 'bg-neutral-950 hover:bg-neutral-900/60 text-neutral-400 border-neutral-850 hover:border-neutral-750'
                }`}
                id={`legend-nav-${legend.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <span className="text-sm font-sans font-extrabold text-white text-center">
                  {legend.name}
                </span>
                <span className="text-[10px] text-neutral-500 font-mono mt-0.5 uppercase tracking-wider">
                  {legend.country}
                </span>
              </button>
            );
          })}
        </div>

        {/* Display profile of active legend */}
        <div className="bg-neutral-900 p-6 sm:p-10 rounded-3xl border border-neutral-800 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Visual avatar and major facts banner on Left */}
            <div className="lg:col-span-4 flex flex-col justify-center items-center text-center p-6 bg-neutral-950 rounded-2xl border border-neutral-850 space-y-4">
              <div className="w-24 h-24 rounded-full bg-linear-to-b from-neutral-800 to-neutral-900 border-2 border-gold-500/40 flex items-center justify-center text-5xl select-none shadow-lg">
                {activeLegend.name === 'Lionel Messi' ? '🐐' : activeLegend.name === 'Cristiano Ronaldo' ? '🤖' : activeLegend.name === 'Bukayo Saka' ? '🌶️' : activeLegend.name === 'Christian Pulisic' ? '🦅' : activeLegend.name === 'Florian Wirtz' ? '🪄' : '⚽'}
              </div>
              
              <div>
                <h3 className="font-display font-black text-2xl text-white">
                  {activeLegend.name}
                </h3>
                <span className="text-xs text-gold-500 font-mono font-semibold uppercase block mt-0.5 animate-pulse">
                  {activeLegend.country} • {activeLegend.era}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 w-full pt-4 border-t border-neutral-900/80">
                <div className="text-center p-2.5 bg-neutral-900/50 rounded-xl border border-neutral-850">
                  <span className="text-[10px] text-neutral-500 font-mono block">VIBE</span>
                  <span className="text-xs font-display font-extrabold text-white">{activeLegend.vibe}</span>
                </div>
                <div className="text-center p-2.5 bg-neutral-900/50 rounded-xl border border-neutral-850">
                  <span className="text-[10px] text-neutral-500 font-mono block">WC TROPHIES</span>
                  <span className="text-xs font-display font-extrabold text-gold-500 flex items-center justify-center gap-1">
                    <Award className="w-3 h-3 shrink-0" /> {activeLegend.trophies}
                  </span>
                </div>
              </div>
            </div>

            {/* Stories and Cheat sheet on Right */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Claim to fame */}
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-widest block font-bold">🎯 CLAIM TO FAME:</span>
                <p className="text-base text-neutral-200 font-display font-medium">
                  {activeLegend.claimToFame}
                </p>
              </div>

              {/* Entertaining Noob fact */}
              <div className="space-y-1.5 p-4 bg-neutral-950/40 rounded-xl border border-neutral-800">
                <span className="text-[11px] font-mono text-gold-500 uppercase tracking-widest block font-bold">🍔 ENTERTAINING NOOB FACT:</span>
                <p className="text-xs sm:text-sm text-neutral-400 font-sans leading-relaxed font-light">
                  {activeLegend.noobFact}
                </p>
              </div>

              {/* Cheat Sheet Expert Quote section with interactive copy clip */}
              <div className="space-y-3.5 bg-neutral-950/90 rounded-2xl p-5 border border-dashed border-neutral-800">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-white tracking-widest uppercase flex items-center gap-2 font-bold select-none">
                    <MessageSquare className="w-3.5 h-3.5 text-gold-500" /> Watch Party Cheat-Code Quote:
                  </span>
                  
                  <button
                    onClick={() => handleCopyQuote(activeLegend.cheatSheetQuote)}
                    className="flex items-center gap-1 bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white px-3 py-1.5 rounded-lg text-[10px] font-mono transition-all uppercase cursor-pointer"
                    title="Copy to clipboard"
                    id={`copy-btn-${activeLegend.name.toLowerCase()}`}
                  >
                    {copiedQuote === activeLegend.cheatSheetQuote ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" /> COPIED!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copy Quote
                      </>
                    )}
                  </button>
                </div>
                
                <div className="flex gap-3 items-start relative mt-2">
                  <Quote className="w-8 h-8 text-neutral-800 shrink-0 select-none opacity-30 mt-[-4px]" />
                  <p className="text-xs sm:text-sm text-neutral-300 font-mono leading-relaxed italic">
                    {activeLegend.cheatSheetQuote}
                  </p>
                </div>
                <div className="text-[10px] text-neutral-500 font-mono">
                  💡 <span className="text-neutral-450 italic">Say this word-for-word out loud when their name is mentioned to instantly sound like a professional sports tactical scout.</span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
