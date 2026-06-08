import { useState } from 'react';
import Hero from './components/Hero';
import WorldCup101 from './components/WorldCup101';
import OffsideVisualizer from './components/OffsideVisualizer';
import Dictionary from './components/Dictionary';
import Underdogs from './components/Underdogs';
import TacticsBoard from './components/TacticsBoard';
import IconsRushmore from './components/IconsRushmore';
import NoobQuiz from './components/NoobQuiz';
import { NoobLevel } from './types';
import { Flame, ShieldCheck, Smile } from 'lucide-react';

export default function App() {
  const [currentLevel, setCurrentLevel] = useState<NoobLevel>('level0');

  // Interactive dynamic helper comments depending on selected Noob Level
  const getLevelAdvice = (level: NoobLevel) => {
    switch (level) {
      case 'level0':
        return {
          text: 'Starting from scratch! We highly recommend starting with the "World Cup 101" Penalty Shootout below to learn the pure emotion.',
          icon: <Smile className="w-5 h-5 text-emerald-400 shrink-0" />,
          color: 'border-emerald-500/20 bg-emerald-500/5'
        };
      case 'level1':
        return {
          text: 'Familiar with Messi! Go check out the "Offside Visualizer" and try shifting the sliders to master the hardest rule.',
          icon: <Flame className="w-5 h-5 text-gold-550 shrink-0" />,
          color: 'border-gold-500/20 bg-gold-500/5'
        };
      case 'level2':
        return {
          text: 'Smart Scout Mode active! Head to "The Tactical Whiteboard" — drag the magnets, watch cover shadows form in real time, and steal a pub-ready quote.',
          icon: <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0" />,
          color: 'border-blue-500/20 bg-blue-500/5'
        };
    }
  };

  const advice = getLevelAdvice(currentLevel);

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans antialiased selection:bg-gold-500 selection:text-neutral-950">
      
      {/* Immersive Scroll Sections */}
      <Hero currentLevel={currentLevel} onLevelChange={setCurrentLevel} />
      
      <WorldCup101 currentLevel={currentLevel} />
      
      <OffsideVisualizer currentLevel={currentLevel} />
      
      <Dictionary currentLevel={currentLevel} />
      
      <Underdogs currentLevel={currentLevel} />
      
      <TacticsBoard />
      
      <IconsRushmore currentLevel={currentLevel} />
      
      <NoobQuiz currentLevel={currentLevel} />

      {/* Sticky Bottom Level Indicator Banner */}
      <div className="fixed bottom-4 inset-x-4 z-55 flex justify-center pointer-events-none select-none">
        <div className={`max-w-xl w-full p-4 rounded-2xl border-2 backdrop-blur-md shadow-2xl transition-all duration-300 pointer-events-auto flex items-center gap-3.5 ${advice.color}`}>
          {advice.icon}
          <div className="flex-1">
            <span className="text-[10px] font-mono text-neutral-450 uppercase tracking-wider block">Level Advice Helper:</span>
            <p className="text-xs text-neutral-300 font-sans font-light mt-0.5 leading-relaxed">
              {advice.text}
            </p>
          </div>
          <button 
            onClick={() => {
              const el = document.getElementById('hero-logo-title');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-[10px] font-mono bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white px-3 py-1.5 rounded-lg shrink-0 cursor-pointer"
          >
            Change Level ⚙️
          </button>
        </div>
      </div>

      {/* Simple, Classy, Architecturally Honest Footer */}
      <footer className="bg-neutral-950 py-16 border-t border-neutral-900 text-center space-y-4">
        <h3 className="font-display font-extrabold text-[#ca9816] tracking-wider uppercase text-sm">WCfornubs</h3>
        <p className="text-neutral-500 text-xs font-light max-w-md mx-auto">
          An interactive, visual onboarding platform that welcomes complete beginners to the magic of the FIFA World Cup — and teaches them to see the beautiful game beyond the ball, through an interactive tactical whiteboard.
        </p>
        <p className="text-neutral-600 text-[10px] font-mono select-none">
          WCfornubs © 2026. Made with true football passion.
        </p>
      </footer>
    </div>
  );
}
