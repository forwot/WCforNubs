import { useState } from 'react';
import { motion } from 'motion/react';
import { Sliders, HelpCircle, Flame, CheckCircle, XCircle } from 'lucide-react';
import { NoobLevel } from '../types';

interface OffsideVisualizerProps {
  currentLevel: NoobLevel;
}

export default function OffsideVisualizer({ currentLevel }: OffsideVisualizerProps) {
  // 0 is midfield, 100 is Opponent Goal line
  const [defenderPos, setDefenderPos] = useState(65);
  const [attackerPos, setAttackerPos] = useState(60);

  const isOffside = attackerPos > defenderPos;

  return (
    <section id="offside-visualizer" className="py-24 bg-neutral-950 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Pitch Title Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-mono tracking-widest text-gold-550 uppercase bg-gold-500/10 border border-gold-500/20 px-3 py-1 rounded-full inline-block">
              ⚽ Solving Football's Ultimate Mystery
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-black text-white leading-tight">
              What Actually Is "Offside"?
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
              It is the most complained-about rule. Non-fans are constantly baffled by goals getting cancelled. But let's explain it with a single, simple concept: **"No Cherry-Picking!"**
            </p>
            <p className="text-neutral-450 text-xs sm:text-sm leading-relaxed">
              To prevent attackers from standing right next to the goalie and waiting for cheap long passes, soccer requires you to earn your position. 
            </p>
            <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-2xl">
              <h4 className="text-xs font-mono text-gold-500 uppercase mb-1 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" /> The Golden Instant
              </h4>
              <p className="text-xs text-neutral-300 leading-relaxed font-light">
                The offside rule ONLY cares about <span className="text-white font-semibold underline">the exact fraction of a second when your teammate passes the ball to you</span>. If you run past the last defender AFTER the kick, you are perfectly fine!
              </p>
            </div>
          </div>

          {/* Interactive tactile controller panel */}
          <div className="lg:col-span-7 bg-neutral-900/40 p-6 sm:p-8 rounded-3xl border border-neutral-800 shadow-2xl space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-800/60 pb-6">
              <div>
                <h3 className="font-display font-bold text-lg text-white">Live Rule Simulation</h3>
                <p className="text-neutral-400 text-xs font-light">Drag the sliders below to move players on the field.</p>
              </div>
              <div className="shrink-0">
                {isOffside ? (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-2 rounded-2xl flex items-center gap-2 shadow-lg animate-pulse">
                    <XCircle className="w-5 h-5 shrink-0" />
                    <span className="font-display font-black text-xs uppercase tracking-widest">OFFSIDE! 🚩</span>
                  </div>
                ) : (
                  <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-2 rounded-2xl flex items-center gap-2 shadow-lg">
                    <CheckCircle className="w-5 h-5 shrink-0" />
                    <span className="font-display font-black text-xs uppercase tracking-widest">ONSIDE! Play On ✅</span>
                  </div>
                )}
              </div>
            </div>

            {/* Simulated Pitch Graphic */}
            <div className="relative w-full h-[200px] bg-emerald-950/90 border-2 border-emerald-800/40 rounded-2xl overflow-hidden flex items-center shadow-inner">
              
              {/* Pitch Grass Grid Lines */}
              <div className="absolute inset-y-0 w-1/2 border-r border-white/20 select-none pointer-events-none" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-24 border border-white/20" /> {/* Penalty box */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-12 bg-white/20" /> {/* Goal post */}

              {/* Defender Line Indicator (Vertical Line) */}
              <motion.div
                className="absolute inset-y-0 w-1 bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)] z-10 flex items-center justify-center select-none"
                style={{ left: `${defenderPos}%` }}
                layout
              >
                <div className="bg-red-500 text-white font-mono text-[9px] px-1.5 py-0.5 rounded-full uppercase absolute -top-1.5 whitespace-nowrap font-bold shadow-md">
                  Offside Boundary (Defender Line)
                </div>
              </motion.div>

              {/* Fixed Goalkeeper (Pos 92) */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-rose-500 border border-white flex items-center justify-center text-[10px]" title="Goalie">🧤</div>
                <span className="text-[9px] font-mono text-neutral-400 mt-1">GK</span>
              </div>

              {/* Tactile Defensive Player Indicator marker */}
              <motion.div
                className="absolute z-20 flex flex-col items-center select-none"
                style={{ left: `${defenderPos - 3}%` }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ type: 'tween', ease: 'easeInOut', repeat: Infinity, duration: 3 }}
              >
                <div className="w-8 h-8 rounded-full bg-blue-600 border-2 border-white shadow-lg flex items-center justify-center font-bold text-xs text-white">
                  🛡️
                </div>
                <span className="text-[10px] font-display font-semibold text-white mt-1 uppercase">Defender</span>
              </motion.div>

              {/* Attacker Player Indicator marker */}
              <motion.div
                className="absolute z-20 flex flex-col items-center select-none"
                style={{ left: `${attackerPos - 3}%` }}
              >
                <div className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center font-bold text-xs text-white transition-colors duration-300 ${isOffside ? 'bg-red-500 shadow-red-500/50' : 'bg-gold-550 shadow-gold-550/30'}`}>
                  ⚡
                </div>
                <span className="text-[10px] font-display font-semibold text-white mt-1 uppercase">Attacker</span>
              </motion.div>

              {/* Teammate Passer at pos 20 (Static) */}
              <div className="absolute left-[8%] top-[25%] z-20 flex flex-col items-center select-none">
                <div className="w-7 h-7 rounded-full bg-emerald-550 border border-white text-xs flex items-center justify-center shadow-md">👟</div>
                <span className="text-[9px] text-neutral-300 font-mono mt-1">Teammate</span>
              </div>
              
              <div className="absolute left-[13%] top-[40%] z-25 text-sm select-none animate-pulse-slow">
                ⚽ ➔ ➔ ➔
              </div>
            </div>

            {/* Control Sliders Panel */}
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-mono text-neutral-400">
                  <span className="flex items-center gap-1.5"><Sliders className="w-3.5 h-3.5 text-blue-400" /> DEFENDER POSITION</span>
                  <span className="text-white font-bold">{defenderPos}m</span>
                </div>
                <input
                  type="range"
                  min="35"
                  max="90"
                  value={defenderPos}
                  onChange={(e) => setDefenderPos(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer h-2 bg-neutral-950 rounded-lg outline-none"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-mono text-neutral-400">
                  <span className="flex items-center gap-1.5"><Sliders className="w-3.5 h-3.5 text-gold-500" /> ATTACKER POSITION</span>
                  <span className="text-white font-bold">{attackerPos}m</span>
                </div>
                <input
                  type="range"
                  min="35"
                  max="90"
                  value={attackerPos}
                  onChange={(e) => setAttackerPos(Number(e.target.value))}
                  className="w-full accent-gold-500 cursor-pointer h-2 bg-neutral-950 rounded-lg outline-none"
                />
              </div>
            </div>

            {/* Intuitive Context Explanation */}
            <div className="p-4 bg-neutral-950/90 rounded-2xl flex items-start gap-4">
              <Flame className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                {isOffside ? (
                  <span>
                    <strong className="text-red-400 uppercase font-mono">Why is this Offside?</strong> At this moment, the Attacker is stood <span className="text-white font-medium">closer to the goal line ({attackerPos}m)</span> than the Defender Line ({defenderPos}m) when the pass is kicked. If the ball is kicked now, the whistle blows!
                  </span>
                ) : (
                  <span>
                    <strong className="text-emerald-400 uppercase font-mono">Why is this Onside?</strong> The Attacker is positioned <span className="text-white font-medium">perfectly behind ({attackerPos}m)</span> or on-line with the Defender ({defenderPos}m). They can now run forward past the defender and score! Excellent timing.
                  </span>
                )}
              </p>
            </div>
            
          </div>
        </div>

      </div>
    </section>
  );
}
