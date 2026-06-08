import { motion } from 'motion/react';
import { Trophy, Compass, Flame, HelpCircle } from 'lucide-react';
import { NOOB_LEVELS } from '../data';
import { NoobLevel } from '../types';

interface HeroProps {
  currentLevel: NoobLevel;
  onLevelChange: (level: NoobLevel) => void;
}

export default function Hero({ currentLevel, onLevelChange }: HeroProps) {
  return (
    <header className="relative min-h-[92vh] bg-neutral-950 text-white flex flex-col items-center justify-center px-4 overflow-hidden py-16">
      {/* Decorative soccer stadium lighting background effect */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gold-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Abstract soccer pitch grid lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none border border-white/10" 
           style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      </div>

      <div className="relative z-10 max-w-4xl w-full text-center space-y-12">
        {/* Floating animated World Cup badge */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
          className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-linear-to-b from-gold-500 to-gold-700 shadow-xl shadow-gold-600/20 mb-2 border border-gold-200/30"
          id="hero-trophy-badge"
        >
          <Trophy className="w-12 h-12 text-neutral-950 stroke-[1.5]" />
        </motion.div>

        {/* Title and Tagline */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="text-xs tracking-[0.3em] text-gold-500 font-mono uppercase bg-gold-500/10 border border-gold-500/20 px-3 py-1.5 rounded-full">
              🏆 The Absolute Beginner's Playbook
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="text-5xl sm:text-7xl font-display font-extrabold tracking-tight bg-clip-text text-transparent bg-linear-to-b from-white via-neutral-100 to-neutral-400"
            id="hero-logo-title"
          >
            WCfornubs
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto font-sans font-light leading-relaxed"
          >
            The biggest sporting spectacle on planet Earth, translated into human English. No complex soccer jargon. No dry stats. Just the raw, beautiful drama.
          </motion.p>
        </div>

        {/* Dynamic selector block container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="bg-neutral-900/85 backdrop-blur-md p-8 rounded-3xl border border-neutral-800 shadow-2xl relative"
        >
          {/* Subtle gold badge helper */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold-600 text-neutral-950 font-display font-bold text-xs uppercase px-4 py-1 rounded-full shadow-lg">
            Step 1: Choose Your Soccer Level Below
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
            {NOOB_LEVELS.map((level) => {
              const isSelected = currentLevel === level.id;
              return (
                <button
                  key={level.id}
                  onClick={() => onLevelChange(level.id)}
                  className={`relative p-6 rounded-2xl flex flex-col items-center text-center transition-all duration-300 pointer-events-auto cursor-pointer border group focus:outline-none ${
                    isSelected
                      ? 'bg-linear-to-b from-neutral-800 to-neutral-900 border-gold-500 shadow-lg shadow-gold-500/10'
                      : 'bg-neutral-950/40 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-950/80'
                  }`}
                  id={`level-btn-${level.id}`}
                >
                  {/* Select Marker Indicator */}
                  {isSelected && (
                    <motion.div
                      layoutId="active-marker"
                      className="absolute -inset-px rounded-2xl border-2 border-gold-500 pointer-events-none"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}

                  <span className="text-3xl mb-3 block transform group-hover:scale-110 transition-transform">{level.badge.split(' ')[0]}</span>
                  <h3 className="font-display font-bold text-base text-white group-hover:text-gold-200 transition-colors">
                    {level.title}
                  </h3>
                  <span className="text-xs text-gold-500 font-mono mt-1 mb-3">
                    {level.badge.split(' ').slice(1).join(' ')}
                  </span>
                  <p className="text-xs text-neutral-400 font-sans font-light leading-relaxed">
                    {level.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Prompt explaining what changes based on chosen level */}
          <div className="mt-6 pt-6 border-t border-neutral-800/60 text-center flex items-center justify-center gap-2">
            <HelpCircle className="w-4 h-4 text-gold-500 shrink-0" />
            <p className="text-xs text-neutral-400 font-sans">
              <span className="font-medium text-gold-500">How it works:</span> Throughout this page, custom definitions and cheat sheet notes will adapt to help <span className="italic text-white">your exact level</span>.
            </p>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-2 pt-4 cursor-pointer"
          onClick={() => {
            const el = document.getElementById('world-cup-101');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="text-xs text-neutral-500 tracking-widest uppercase font-mono">
            Scroll to kick off
          </span>
          <div className="w-5 h-8 rounded-full border border-neutral-700 flex justify-center p-1">
            <motion.div className="w-1.5 h-1.5 rounded-full bg-gold-500" />
          </div>
        </motion.div>
      </div>
    </header>
  );
}
