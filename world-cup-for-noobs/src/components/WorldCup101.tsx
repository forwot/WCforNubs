import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Globe, Award, ShieldAlert, Zap, AlertCircle } from 'lucide-react';
import { NoobLevel } from '../types';

interface WorldCup101Props {
  currentLevel: NoobLevel;
}

export default function WorldCup101({ currentLevel }: WorldCup101Props) {
  // Penalty Shootout Interactive State
  const [playerScore, setPlayerScore] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [shootResult, setShootResult] = useState<string | null>(null);
  const [isShooting, setIsShooting] = useState(false);
  const [goalieAction, setGoalieAction] = useState<string | null>(null);
  const [targetHit, setTargetHit] = useState<string | null>(null);

  const handleShoot = (target: 'left' | 'center' | 'right') => {
    if (isShooting) return;
    setIsShooting(true);
    setTargetHit(target);
    setShootResult(null);

    // Calculate goalie action
    const actions: ('left' | 'center' | 'right')[] = ['left', 'center', 'right'];
    // High probability the goalie dives left or right, stand ground in center is less common
    const goalieChoices: ('left' | 'center' | 'right')[] = ['left', 'left', 'right', 'right', 'center'];
    const randomAction = goalieChoices[Math.floor(Math.random() * goalieChoices.length)];
    
    // Animate and resolve
    setTimeout(() => {
      setGoalieAction(randomAction);
      setTotalAttempts((prev) => prev + 1);

      if (target === 'center' && randomAction === 'center') {
        setShootResult('SAVED! The goalkeeper stood like a frozen statue and caught your gentle chip. Embarrassing!');
      } else if (target === randomAction) {
        setShootResult(`SAVED! You shot ${target} and the goalkeeper made a miraculous flying dive to keep it out!`);
      } else {
        if (target === 'center') {
          setShootResult('GOAL! You dinked it right down the middle (PANENKA!) while the goalkeeper flew sideways! Absolutely brilliant!');
        } else {
          setShootResult(`GOAL! You sent the ball into the ${target} corner! The goalkeeper took a wrong guess!`);
        }
        setPlayerScore((prev) => prev + 1);
      }
      setIsShooting(false);
    }, 1100);
  };

  const resetShootout = () => {
    setPlayerScore(0);
    setTotalAttempts(0);
    setShootResult(null);
    setGoalieAction(null);
    setTargetHit(null);
  };

  return (
    <section id="world-cup-101" className="py-24 bg-neutral-900 overflow-hidden relative border-t border-b border-neutral-800">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase">
            Tournament Breakdown
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white">
            World Cup 101: The Basics
          </h2>
          <p className="text-neutral-400 font-sans max-w-xl mx-auto text-sm sm:text-base">
            Before jumping into deep stories, let's look at how the tournament actually operates. It is much easier than it sounds!
          </p>
        </div>

        {/* 3 Pillars of World Cup */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-neutral-950 p-8 rounded-3xl border border-neutral-800 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-semibold text-white">The Four-Year Cycle</h3>
              <p className="text-neutral-450 text-sm leading-relaxed">
                Why does it happen only every 4 years? Because qualifying over 200 nations takes years of regional group qualifiers. This rarity is what makes it so prestigious. It is soccer's holy week.
              </p>
            </div>
            {currentLevel === 'level0' && (
              <div className="mt-4 p-3.5 bg-neutral-900 border border-neutral-800/80 rounded-xl flex items-start gap-2.5">
                <Zap className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <p className="text-xs text-neutral-400">
                  <strong className="text-white font-mono">Noob Hint:</strong> It's NOT a league. Think of it as a global summer Olympic bracket exclusively for soccer.
                </p>
              </div>
            )}
            {currentLevel === 'level2' && (
              <div className="mt-4 p-3.5 bg-gold-500/5 border border-gold-500/10 rounded-xl flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <p className="text-xs text-gold-300">
                  <strong className="text-gold-500 font-mono">Expert Tip:</strong> Mention how FIFA is expanding from 32 teams to 48 teams in 2026, meaning many more surprise nations!
                </p>
              </div>
            )}
          </div>

          <div className="bg-neutral-950 p-8 rounded-3xl border border-neutral-800 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-gold-500/10 border border-gold-500/20 rounded-2xl flex items-center justify-center text-gold-500">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-semibold text-white">The Qualification</h3>
              <p className="text-neutral-450 text-sm leading-relaxed">
                Nations don't just "show up." Over 200 countries play qualifying matches in six continents (America, Europe, Asia, Africa, Oceania). Only the top elite qualify for the final tournament month.
              </p>
            </div>
            {currentLevel !== 'level2' ? (
              <div className="mt-4 p-3.5 bg-neutral-900 border border-neutral-800/80 rounded-xl flex items-start gap-2.5">
                <Zap className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-xs text-neutral-450">
                  Countries like Italy (four-time winners!) missed the entire 2018 and 2022 World Cups simply because they failed regional qualifiers. Nobody is safe!
                </p>
              </div>
            ) : (
              <div className="mt-4 p-3.5 bg-gold-500/5 border border-gold-500/10 rounded-xl flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <p className="text-xs text-gold-300">
                  <strong className="text-gold-500 font-mono">Conversational Ammo:</strong> "It is absolutely insane that Italy won the European Championship but couldn't even qualify for the actual World Cup."
                </p>
              </div>
            )}
          </div>

          <div className="bg-neutral-950 p-8 rounded-3xl border border-neutral-800 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-semibold text-white">Groups vs Knockouts</h3>
              <p className="text-neutral-450 text-sm leading-relaxed">
                The final tournament is divided into two distinct halves: **The Group Stage** (3 points for a win, top 2 of each 4-team group progress) and **Knockouts** (where the loser pack their bags immediately).
              </p>
            </div>
            <div className="mt-4 p-3.5 bg-neutral-900 border border-neutral-800/80 rounded-xl flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <p className="text-xs text-neutral-400">
                In knockouts, games CANNOT end in a tie. If tied after 120 minutes, the match goes to... <strong className="text-white">The Penalty Shootout</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Shootout Arena */}
        <div className="bg-linear-to-b from-neutral-950 to-neutral-900 rounded-3xl p-6 sm:p-10 border border-emerald-500/20 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-[50px] pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Explainer Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full inline-block">
                🎮 Interactive Shootout Simulator
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                The Ultimate Duel of Nerves
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed font-light">
                When 120 minutes of grueling football cannot separate two nations, they enter a penalty shootout. Five kickers from each team step up in front of millions of screaming fans. 
              </p>
              <p className="text-neutral-455 text-sm leading-relaxed font-light">
                The distance is exactly **12 yards**. Goalkeepers react too fast for kickers to react to them, so both must choose a spot <span className="text-gold-500 font-semibold uppercase">before the kick</span>. It is pure sports psychology.
              </p>

              {/* Live Score Tracker */}
              <div className="flex items-center justify-between p-4 bg-neutral-950/80 rounded-2xl border border-neutral-800">
                <div>
                  <span className="text-xs text-neutral-500 font-mono block">YOUR RECORD</span>
                  <span className="text-2xl font-display font-bold text-white">
                    {playerScore} <span className="text-neutral-600">/</span> {totalAttempts}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-neutral-500 font-mono block">SUCCES RATE</span>
                  <span className="text-xl font-display font-bold text-emerald-400">
                    {totalAttempts > 0 ? Math.round((playerScore / totalAttempts) * 100) : 0}%
                  </span>
                </div>
                <button
                  onClick={resetShootout}
                  className="text-xs bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* Interactive Stadium Soccer Canvas */}
            <div className="lg:col-span-7 bg-neutral-950/80 border border-neutral-800 p-6 rounded-2xl flex flex-col justify-between min-h-[400px]">
              {/* Soccer Goal Framework */}
              <div className="relative w-full h-[220px] bg-neutral-950 border-b-4 border-emerald-800 rounded-lg flex items-center justify-center overflow-hidden">
                {/* Net Texture Pattern */}
                <div className="absolute inset-x-4 top-2 bottom-0 border-t border-x border-dashed border-neutral-800/40 opacity-40 grid grid-cols-12 grid-rows-6">
                  {Array.from({ length: 72 }).map((_, i) => (
                    <div key={i} className="border border-neutral-800/20" />
                  ))}
                </div>

                {/* Left/Right Goalposts */}
                <div className="absolute inset-x-8 top-4 bottom-0 border-y-0 border-x-4 border-t-4 border-white/80 rounded-t shadow-inner z-10" />

                {/* Animated Goalkeeper */}
                <motion.div
                  className="absolute bottom-0 z-20 flex flex-col items-center"
                  animate={
                    isShooting
                      ? { x: 0, scale: [1, 1.05, 1] }
                      : goalieAction === 'left'
                      ? { x: -80, y: -20, rotate: -45 }
                      : goalieAction === 'right'
                      ? { x: 80, y: -20, rotate: 45 }
                      : { x: 0, y: 0, rotate: 0 }
                  }
                  transition={{
                    default: { type: 'spring', stiffness: 180, damping: 15 },
                    scale: { type: 'tween', ease: 'easeInOut', duration: 1.1 }
                  }}
                >
                  {/* Keeper Avatar Visual */}
                  <div className="w-10 h-10 rounded-full bg-linear-to-b from-rose-500 to-rose-700 border border-rose-300 shadow-md flex items-center justify-center" />
                  <div className="w-14 h-16 bg-rose-600 rounded-t-xl mt-0.5 border-x border-rose-450 relative flex items-center justify-center text-[10px] font-mono text-white font-bold select-none">
                    1
                    {/* Animated Outstretched Arms */}
                    <div className="absolute left-[-10px] top-2 w-3 h-10 bg-rose-600 rounded-lg origin-right -rotate-12" />
                    <div className="absolute right-[-10px] top-2 w-3 h-10 bg-rose-600 rounded-lg origin-left rotate-12" />
                  </div>
                </motion.div>

                {/* Animated Football */}
                <motion.div
                  className="absolute bottom-6 z-30"
                  initial={{ x: 0, scale: 1, y: 30 }}
                  animate={
                    targetHit === 'left'
                      ? { x: -75, y: -110, scale: 0.55, rotate: 360 }
                      : targetHit === 'right'
                      ? { x: 75, y: -110, scale: 0.55, rotate: -360 }
                      : targetHit === 'center'
                      ? { x: 0, y: -80, scale: 0.50, rotate: 180 }
                      : { x: 0, y: 15, scale: 1, rotate: 0 }
                  }
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                >
                  <div className="w-8 h-8 rounded-full bg-white text-neutral-950 font-bold border-2 border-dashed border-neutral-950 shadow-lg flex items-center justify-center">
                    ⚽
                  </div>
                </motion.div>

                {/* Live Shootout Banner Output overlay */}
                <AnimatePresence mode="wait">
                  {shootResult && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="absolute inset-0 z-40 bg-neutral-950/90 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center"
                    >
                      <span className={`text-3xl font-display font-black tracking-wider uppercase mb-2 ${shootResult.startsWith('GOAL') ? 'text-emerald-400' : 'text-red-500'}`}>
                        {shootResult.startsWith('GOAL') ? '🎉 GOAL!' : '❌ SAVED'}
                      </span>
                      <p className="text-neutral-300 text-xs sm:text-sm max-w-md font-sans mb-4">
                        {shootResult}
                      </p>
                      <button
                        onClick={() => {
                          setShootResult(null);
                          setTargetHit(null);
                          setGoalieAction(null);
                        }}
                        className="bg-neutral-900 border border-neutral-800 hover:border-neutral-700 hover:bg-neutral-850 px-4 py-1.5 rounded-xl text-xs font-semibold text-white cursor-pointer"
                      >
                        Kick Again
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Selector Controls for Shot placement */}
              <div className="space-y-4 pt-4">
                <p className="text-center text-xs text-neutral-450 font-mono">
                  Select shot trajectory:
                </p>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => handleShoot('left')}
                    disabled={isShooting || !!shootResult}
                    className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 disabled:opacity-50 text-xs font-semibold text-white cursor-pointer text-center"
                  >
                    ↙️ Shoot Left
                  </button>
                  <button
                    onClick={() => handleShoot('center')}
                    disabled={isShooting || !!shootResult}
                    className="p-3 rounded-xl bg-linear-to-b from-gold-500/10 to-gold-600/10 hover:from-gold-500/20 hover:to-gold-600/20 border border-gold-500/30 text-gold-500 disabled:opacity-50 text-xs font-bold cursor-pointer text-center"
                  >
                    👑 Mid Panenka
                  </button>
                  <button
                    onClick={() => handleShoot('right')}
                    disabled={isShooting || !!shootResult}
                    className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 disabled:opacity-50 text-xs font-semibold text-white cursor-pointer text-center"
                  >
                    ↘️ Shoot Right
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
