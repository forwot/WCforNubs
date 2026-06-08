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

export default function App() {
  const [currentLevel, setCurrentLevel] = useState<NoobLevel>('level0');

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
