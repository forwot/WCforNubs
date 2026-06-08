import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, RefreshCw, Trophy, Heart, ArrowRight, CheckCircle2 } from 'lucide-react';
import { QUIZ_QUESTIONS, RECOMMENDED_TEAMS } from '../data';
import { RecommendedTeam, NoobLevel } from '../types';

interface NoobQuizProps {
  currentLevel: NoobLevel;
}

export default function NoobQuiz({ currentLevel }: NoobQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [tallies, setTallies] = useState<Record<string, number>>({});
  const [resultTeam, setResultTeam] = useState<RecommendedTeam | null>(null);

  const handleSelectOption = (teamKey: string) => {
    // Record tally
    const updated = { ...tallies };
    updated[teamKey] = (updated[teamKey] || 0) + 1;
    setTallies(updated);

    // Progress
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      // Resolve highest tally
      let winnerKey = 'brazil'; // default fallback
      let highestCount = -1;

      Object.entries(updated).forEach(([key, val]) => {
        const count = val as number;
        if (count > highestCount) {
          highestCount = count;
          winnerKey = key;
        }
      });

      const matchedTeam = RECOMMENDED_TEAMS.find((t) => t.key === winnerKey) || RECOMMENDED_TEAMS[0];
      setResultTeam(matchedTeam);
    }
  };

  const restartQuiz = () => {
    setCurrentIdx(0);
    setTallies({});
    setResultTeam(null);
  };

  const activeQuestion = QUIZ_QUESTIONS[currentIdx];

  return (
    <section id="support-quiz" className="py-24 bg-neutral-900 border-t border-neutral-800 relative z-20">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono tracking-widest text-[#ca9816] uppercase">
            Team Matcher
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white">
            Which Team Should You Support?
          </h2>
          <p className="text-neutral-450 text-sm sm:text-base font-light font-sans">
            Don't pick blindly. Pick based on your soul. Take this 5-question soccer personality quiz to find your ultimate World Cup soulmate team.
          </p>
        </div>

        {/* Core Quiz Body with transition */}
        <div className="bg-neutral-950 p-6 sm:p-10 rounded-3xl border border-neutral-850/80 shadow-2xl relative min-h-[380px] flex flex-col justify-between">
          
          <AnimatePresence mode="wait">
            {!resultTeam ? (
              // Quiz Question slide layout
              <motion.div
                key={activeQuestion.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 flex flex-col justify-between h-full"
              >
                <div>
                  {/* Step Progress indicators */}
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-500 mb-6">
                    <span className="uppercase tracking-widest text-gold-550">QUESTION {currentIdx + 1} OF 5</span>
                    <span>{Math.round(((currentIdx + 1) / 5) * 100)}% Complete</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-display font-bold text-white mb-6 leading-relaxed">
                    {activeQuestion.text}
                  </h3>

                  <div className="space-y-3.5">
                    {activeQuestion.options.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(option.teamKey)}
                        className="w-full text-left p-4.5 rounded-2xl bg-neutral-900 hover:bg-neutral-850 border border-neutral-800/80 hover:border-neutral-700 font-sans text-sm text-neutral-300 hover:text-white transition-all duration-200 cursor-pointer pointer-events-auto flex items-center gap-3 group"
                        id={`quiz-opt-${activeQuestion.id}-${idx}`}
                      >
                        <span className="w-6 h-6 shrink-0 rounded-full bg-neutral-950 border border-neutral-800 flex items-center justify-center text-xs font-mono text-neutral-500 group-hover:border-gold-500 group-hover:text-gold-250 transition-colors">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="font-light">{option.text}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-2 w-full bg-neutral-900 rounded-full overflow-hidden mt-8">
                  <div 
                    className="h-full bg-linear-to-r from-gold-500 to-green-600 transition-all duration-300"
                    style={{ width: `${((currentIdx) / 5) * 100}%` }}
                  />
                </div>
              </motion.div>
            ) : (
              // Results Display Badge certificate
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="space-y-8 text-center"
              >
                <div className="space-y-3">
                  <span className="text-3xl">🥳</span>
                  <p className="text-xs font-mono text-[#ca9816] uppercase tracking-[0.2em]">Your Football Soulmate Found!</p>
                  <h3 className="text-3xl sm:text-4xl font-display font-black text-white">
                    Unlock Your Supporter Badge
                  </h3>
                </div>

                {/* Badge Card Wrapper */}
                <div className={`p-6 sm:p-8 rounded-3xl border border-dashed relative overflow-hidden bg-gradient-to-br ${resultTeam.colors}`}>
                  {/* Absolute subtle glowing overlays */}
                  <div className="absolute inset-x-2 inset-y-2 border border-white/10 rounded-[22px] pointer-events-none" />

                  <div className="relative z-10 space-y-6">
                    <div className="flex justify-between items-center bg-black/30 p-2.5 rounded-xl border border-white/10 max-w-max mx-auto px-4">
                      <span className="text-xs font-mono tracking-widest text-white uppercase font-bold">
                        🎖️ OFFICIAL FAN BADGE Certificate
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-4xl sm:text-5xl block animate-bounce" title="Team Badge">
                        {resultTeam.badge.split(' ')[0]}
                      </span>
                      <h4 className="text-2xl sm:text-3xl font-display font-black text-white leading-tight">
                        {resultTeam.name}
                      </h4>
                      <span className="text-xs uppercase font-mono text-white/90 tracking-widest block italic font-semibold">
                        Nickname: "{resultTeam.nickname}"
                      </span>
                    </div>

                    <p className="text-neutral-100 text-sm sm:text-base font-sans max-w-xl mx-auto leading-relaxed font-light">
                      {resultTeam.vibeDescription}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left pt-6 border-t border-white/10">
                      <div className="p-4 bg-black/25 rounded-2xl border border-white/5 space-y-1">
                        <span className="text-[10px] text-white/70 font-mono uppercase tracking-widest block font-bold">WHY THEY ARE PERFECT:</span>
                        <p className="text-xs text-neutral-200 font-sans leading-relaxed">
                          {resultTeam.whySupport}
                        </p>
                      </div>

                      <div className="p-4 bg-black/25 rounded-2xl border border-white/5 space-y-1 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] text-white/70 font-mono uppercase tracking-widest block font-bold">LEGENDARY SUPERSTAR:</span>
                          <p className="text-sm text-white font-display font-extrabold mt-0.5">
                            {resultTeam.signaturePlayer}
                          </p>
                        </div>
                        <span className="text-[10px] text-yellow-300 font-mono italic mt-2 block">
                          ★ Wear their colors with extreme pride!
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <button
                    onClick={restartQuiz}
                    className="flex items-center gap-2 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white px-6 py-3.5 rounded-2xl text-xs font-bold transition-all cursor-pointer pointer-events-auto shadow-md"
                  >
                    <RefreshCw className="w-4 h-4" /> Retake Soulmate Quiz
                  </button>
                  <button
                    onClick={() => {
                      const el = document.getElementById('legends');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="flex items-center gap-1 bg-gold-500 hover:bg-gold-600 text-neutral-950 px-6 py-3.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer pointer-events-auto shadow-lg shadow-gold-550/10"
                  >
                    Study the Legends next <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
