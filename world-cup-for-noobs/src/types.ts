export type NoobLevel = 'level0' | 'level1' | 'level2';

export interface LevelConfig {
  id: NoobLevel;
  title: string;
  badge: string;
  subtitle: string;
  description: string;
}

export interface DictionaryItem {
  term: string;
  pronunciation?: string;
  literalMeaning: string;
  noobTranslation: string;
  category: 'Rules' | 'Slang' | 'Tactics' | 'Culture';
  example: string;
}

export interface UnderdogStory {
  year: string;
  host: string;
  team: string;
  nickname: string;
  achievement: string;
  narrative: string;
  whyCare: string;
  interactiveAction?: string;
}

export interface WorldCupLegend {
  name: string;
  country: string;
  era: string;
  trophies: number;
  vibe: string;
  claimToFame: string;
  noobFact: string;
  cheatSheetQuote: string; // A quote the noob can say to sound like an absolute expert
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: {
    text: string;
    teamKey: string; // brazil, germany, argentina, croatia, japan
    vibe: string; // creative, disciplined, passionate, resilient, tactical
  }[];
}

export interface RecommendedTeam {
  key: string;
  name: string;
  nickname: string;
  vibeDescription: string;
  whySupport: string;
  signaturePlayer: string;
  colors: string; // tailwind classes
  bgGradient: string;
  badge: string;
}
