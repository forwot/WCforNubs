import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Activity, ShieldEllipsis, Star } from 'lucide-react';
import { UNDERDOG_STORIES } from '../data';
import { UnderdogStory, NoobLevel } from '../types';

interface UnderdogsProps {
  currentLevel: NoobLevel;
}

export default function Underdogs({ currentLevel }: UnderdogsProps) {
  const [selectedStory, setSelectedStory] = useState<UnderdogStory>(UNDERDOG_STORIES[0]);
  
  // Viking Clap Interaction State
  const [vikingClaps, setVikingClaps] = useState(0);
  const [vikingAchievement, setVikingAchievement] = useState<string | null>(null);
  const [isClapping, setIsClapping] = useState(false);

  // Haaland Shot Power State
  const [shotPower, setShotPower] = useState(100);
  const [isKicking, setIsKicking] = useState(false);
  const [powerStreak, setPowerStreak] = useState(0);

  const triggerVikingClap = () => {
    setIsClapping(true);
    const nextCount = vikingClaps + 1;
    setVikingClaps(nextCount);

    if (nextCount === 3) {
      setVikingAchievement('🔊 Sound of Waves: The Stadium is starting to rumble!');
    } else if (nextCount === 7) {
      setVikingAchievement('🏅 Viking Chieftain: The whole defense is trembling!');
    } else if (nextCount === 12) {
      setVikingAchievement('👑 VALHALLA UNLOCKED: You matched the legendary 330,500 population-strength clap!');
    }

    setTimeout(() => {
      setIsClapping(false);
    }, 150);
  };

  const resetVikingClap = () => {
    setVikingClaps(0);
    setVikingAchievement(null);
  };

  const chargePower = () => {
    setIsKicking(true);
    const nextPower = Math.min(shotPower + 10, 160);
    setShotPower(nextPower);
    setPowerStreak(prev => prev + 1);

    setTimeout(() => {
      setIsKicking(false);
    }, 150);
  };

  const resetPower = () => {
    setShotPower(100);
    setPowerStreak(0);
  };

  return (
    <section id="underdogs" className="py-24 bg-neutral-955 relative overflow-hidden z-20">
      {/* Background visual accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-red-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono tracking-widest text-[#ca9816] uppercase">
            Human Drama & Magic
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white">
            The Legendary Underdogs
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-light">
            Giant nations have billions in funding, but World Cup legends are often carved by tiny nations fighting with absolute, pure heart. Here's why we cry.
          </p>
        </div>

        {/* Master-Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* List are on Left */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs text-neutral-500 uppercase tracking-widest font-mono block mb-2">
              Select an Underdog Campaign:
            </span>
            {UNDERDOG_STORIES.map((story) => {
              const isSelected = selectedStory.team === story.team;
              return (
                <button
                  key={story.team}
                  onClick={() => setSelectedStory(story)}
                  className={`w-full p-5 rounded-2xl flex items-center justify-between pointer-events-auto cursor-pointer border text-left transition-all duration-300 ${
                    isSelected
                      ? 'bg-neutral-900 border-gold-500 shadow-xl'
                      : 'bg-neutral-950/60 hover:bg-neutral-950 border-neutral-850 hover:border-neutral-700'
                  }`}
                  id={`underdog-select-${story.team.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-gold-500 font-bold">{story.year}</span>
                      <span className="text-[10px] text-neutral-400 font-sans tracking-wide uppercase">{story.host} Host</span>
                    </div>
                    <h3 className="text-lg font-display font-extrabold text-white mt-1">
                      {story.team}
                    </h3>
                    <p className="text-neutral-500 text-xs mt-0.5 italic">{story.achievement}</p>
                  </div>
                  <span className="text-xl">
                    {story.team === 'Norway' ? '🇳🇴' : story.team === 'Morocco' ? '🇲🇦' : story.team === 'Croatia' ? '🇭🇷' : story.team === 'Iceland' ? '🇮🇸' : '🇰🇷'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detailed Story Display Card */}
          <div className="lg:col-span-7 bg-neutral-900 p-6 sm:p-10 rounded-3xl border border-neutral-800 shadow-2xl space-y-8 flex flex-col justify-between min-h-[440px]">
            
            {/* Upper Content */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-5">
                <div>
                  <span className="text-xs font-mono text-gold-500 uppercase tracking-wider block">CAMPAIGN TITLE</span>
                  <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                    {selectedStory.team} <span className="text-sm font-semibold text-neutral-450 font-sans">({selectedStory.year})</span>
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono text-neutral-500 block">NICKNAME</span>
                  <span className="text-sm text-neutral-300 font-bold font-display uppercase">{selectedStory.nickname}</span>
                </div>
              </div>

              <div className="space-y-4">
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block">🚨 THE DRAMATIC NARRATIVE</span>
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-sans font-light">
                  {selectedStory.narrative}
                </p>
              </div>

              <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-850/60 space-y-1.5">
                <span className="text-xs font-mono text-gold-500 flex items-center gap-1.5 font-bold uppercase">
                  <Sparkles className="w-4 h-4" /> Why you should be inspired:
                </span>
                <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                  {selectedStory.whyCare}
                </p>
              </div>
            </div>

            {/* Simulated Interactive Rhythm Viking Clap Box */}
            <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-850 space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold-600/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex flex-col sm:flex-row items-baseline justify-between gap-2">
                <span className="text-xs text-neutral-500 font-mono uppercase tracking-widest block">🗣️ interactive action: {selectedStory.interactiveAction}</span>
                {selectedStory.team === 'Iceland' && vikingClaps > 0 && (
                  <span className="text-xs font-mono text-gold-550 animate-pulse">Streak: {vikingClaps} Claps</span>
                )}
                {selectedStory.team === 'Norway' && powerStreak > 0 && (
                  <span className="text-xs font-mono text-cyan-400 animate-pulse">Shot Power: {shotPower} km/h ({powerStreak} Taps)</span>
                )}
              </div>

              {/* Special interactive Clap game for Iceland, dynamic visual feedback for others */}
              {selectedStory.team === 'Norway' ? (
                <div className="space-y-5">
                  <p className="text-xs text-neutral-400 leading-relaxed font-light">
                    Erling Haaland is famous for his pure, kinetic, physics-defying striking power. **Tap the trigger to charge Haaland's Shot Power Meter** and see the destructive outcome!
                  </p>

                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <button
                      onClick={chargePower}
                      className={`relative scale-95 pointer-events-auto cursor-pointer focus:outline-none flex items-center justify-center font-display font-black tracking-widest text-sm uppercase px-8 py-3.5 rounded-xl border transition-all duration-100 ${
                        isKicking 
                          ? 'bg-cyan-500 text-neutral-950 border-cyan-400 scale-[1.05] shadow-[0_0_15px_rgba(6,182,212,0.5)]' 
                          : 'bg-neutral-900 text-cyan-400 border-cyan-500/30 hover:border-cyan-550/50'
                      }`}
                      id="haaland-shoot-btn"
                    >
                      ⚡ CHARGE STRIKE!
                    </button>

                    {powerStreak > 0 && (
                      <button
                        onClick={resetPower}
                        className="text-xs text-neutral-500 hover:text-white cursor-pointer bg-neutral-900 px-3.5 py-1.5 rounded-lg border border-neutral-850"
                      >
                        Reset Power
                      </button>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-mono text-neutral-500 uppercase">
                      <span>Baseline Power (100 km/h)</span>
                      <span className="text-cyan-400 font-bold">{shotPower} km/h</span>
                      <span>Legend Power (160 km/h)</span>
                    </div>
                    <div className="w-full h-3.5 bg-neutral-950 rounded-full p-0.5 border border-neutral-850 overflow-hidden">
                      <motion.div 
                        className="h-full bg-linear-to-r from-blue-500 via-cyan-400 to-amber-400 rounded-full" 
                        animate={{ width: `${((shotPower - 90) / 70) * 100}%` }}
                        transition={{ type: 'spring', stiffness: 80 }}
                      />
                    </div>
                  </div>

                  {powerStreak > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-neutral-900/60 rounded-xl border border-neutral-850 mt-1"
                    >
                      <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">📢 STRIKE RATING:</span>
                      <p className="text-xs text-neutral-300 font-sans mt-0.5">
                        {shotPower < 115 ? (
                          "🎯 Precision curve: A beautiful, smart strike curved perfectly around the wall!"
                        ) : shotPower < 135 ? (
                          "⚡ Thunderbolt: A 125 km/h rocket! The keeper got fingertips to it, but the power carried it in!"
                        ) : shotPower < 155 ? (
                          "🚀 Absolute Missile: A 145 km/h lethal bomb! The goalie stood completely frozen in awe!"
                        ) : (
                          "👹 THE NORWEGIAN TERMINATOR: 160 km/h hyperstrike! It literally ripped through the netting and embedded itself in the stadium wall!"
                        )}
                      </p>
                    </motion.div>
                  )}
                </div>
              ) : selectedStory.team === 'Iceland' ? (
                <div className="space-y-5">
                  <p className="text-xs text-neutral-400 leading-relaxed font-light">
                    The legendary **Viking Clap** is slow at first. CLAP.. (Hands wait).. CLAP!. Try tapping the button to build the momentum of Reykjavik.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    {/* Clap Visual Shake Core Trigger */}
                    <button
                      onClick={triggerVikingClap}
                      className={`relative scale-95 pointer-events-auto cursor-pointer focus:outline-none flex items-center justify-center font-display font-black tracking-widest text-sm uppercase px-8 py-3.5 rounded-xl border transition-all duration-100 ${
                        isClapping 
                          ? 'bg-gold-500 text-neutral-950 border-gold-400 scale-[1.05]' 
                          : 'bg-neutral-900 text-gold-500 border-gold-500/30'
                      }`}
                      id="viking-clap-btn"
                    >
                      🙌 CLAP!
                    </button>

                    {vikingClaps > 0 && (
                      <button
                        onClick={resetVikingClap}
                        className="text-xs text-neutral-500 hover:text-white cursor-pointer bg-neutral-900 px-3.5 py-1.5 rounded-lg border border-neutral-850"
                      >
                        Reset Clap
                      </button>
                    )}
                  </div>

                  {vikingClaps > 0 && (
                    <div className="w-full h-2 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800">
                      <motion.div 
                        className="h-full bg-linear-to-r from-emerald-500 via-gold-500 to-rose-600" 
                        animate={{ width: `${Math.min((vikingClaps / 12) * 105, 100)}%` }}
                        transition={{ ease: 'easeOut' }}
                      />
                    </div>
                  )}

                  {/* Shaking display feedback text */}
                  <AnimatePresence mode="wait">
                    {isClapping && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1.1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="text-center font-display font-black text-2xl tracking-[0.2em] text-white flex items-center justify-center gap-2 uppercase select-none h-8"
                      >
                        📢 HUH!
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Achievement unlocks banner */}
                  <AnimatePresence>
                    {vikingAchievement && (
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs text-emerald-400 font-mono font-semibold"
                      >
                        {vikingAchievement}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              ) : selectedStory.team === 'Morocco' ? (
                <div className="space-y-3">
                  <p className="text-xs text-neutral-400 font-light leading-relaxed">
                    Underdog key fact: The Moroccan defense was so pristine that <strong className="text-white">absolutely no opponent player scored against them</strong> in the entire tournament until the semis. The only goal they conceded was an accidental own-goal from their own defender!
                  </p>
                  <p className="text-xs text-[#ca9816] font-mono italic">
                    💡 "Yeah, Morocco didn't park the bus. They were a mechanical brick wall of sheer focus." (Sound expert with this).
                  </p>
                </div>
              ) : selectedStory.team === 'Croatia' ? (
                <div className="space-y-4">
                  <p className="text-xs text-neutral-400 font-light leading-relaxed">
                    Croatia literally became the first nation to survive three consecutive extra-time matches. That represents playing **an additional 90 whole minutes of high-stress running** under intense pressure back-to-back.
                  </p>
                  <div className="flex items-center gap-3 bg-neutral-900/60 p-3 rounded-xl border border-neutral-800">
                    <Activity className="w-4 h-4 text-rose-500 shrink-0 mt-0.5 animate-pulse" />
                    <span className="text-xs font-mono text-neutral-300">
                      Average athlete heart rate in extra-times: <strong className="text-white">178 BPM</strong>
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-neutral-400 font-light leading-relaxed">
                    The Guus Hiddink campaign is universally recognized for creating streets drowned in scarlet. Over **7 million citizens** crowded open squares across Seoul to synchronize cheer, generating actual minor tectonic tremors caught by local seismometers.
                  </p>
                  <p className="text-xs text-rose-400 font-mono font-semibold">
                    🔥 Conversational Quote: “South Korea in 2002 was basically stadium energy injected directly into human veins.”
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
