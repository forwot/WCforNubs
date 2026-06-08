import { ReactNode } from 'react';
import type { Pt, PlayerId } from './Pitch';
import { OverlaysContainer } from './Pitch';

/* =========================================================================
   tacticsData.tsx
   - FORMATIONS / base positions for the free "Coach's Whiteboard" sandbox
   - CONCEPTS: off-ball lessons told as short animated step sequences
   - MASTERCLASSES: iconic World Cup systems as step-by-step playbacks
   ========================================================================= */

/* ---------------------------- Base formations ---------------------------- */
// Home (blue) attacks left -> right. Away (red) attacks right -> left.

export const BASE_POSITIONS: Record<PlayerId, Pt> = {
  home_1: { x: 5, y: 50 },
  home_2: { x: 25, y: 15 },
  home_3: { x: 15, y: 35 },
  home_4: { x: 15, y: 65 },
  home_5: { x: 25, y: 85 },
  home_6: { x: 35, y: 50 },
  home_8: { x: 50, y: 30 },
  home_10: { x: 50, y: 70 },
  home_7: { x: 75, y: 15 },
  home_9: { x: 70, y: 50 },
  home_11: { x: 75, y: 85 },

  away_1: { x: 95, y: 50 },
  away_2: { x: 75, y: 85 },
  away_3: { x: 85, y: 65 },
  away_4: { x: 85, y: 35 },
  away_5: { x: 75, y: 15 },
  away_6: { x: 65, y: 65 },
  away_8: { x: 65, y: 35 },
  away_7: { x: 40, y: 85 },
  away_10: { x: 45, y: 50 },
  away_11: { x: 40, y: 15 },
  away_9: { x: 30, y: 50 },

  ball: { x: 50, y: 50 },
};

const clone = (p: Record<PlayerId, Pt>): Record<PlayerId, Pt> =>
  JSON.parse(JSON.stringify(p));

export interface Formation {
  id: string;
  name: string;
  note: string;
  positions: Record<PlayerId, Pt>;
}

// A compact mid-block preset for the away (red) team — invites pressing study.
const MID_BLOCK = (() => {
  const p = clone(BASE_POSITIONS);
  p.away_3 = { x: 74, y: 40 };
  p.away_4 = { x: 74, y: 60 };
  p.away_2 = { x: 72, y: 22 };
  p.away_5 = { x: 72, y: 78 };
  p.away_6 = { x: 60, y: 42 };
  p.away_8 = { x: 60, y: 58 };
  p.away_7 = { x: 58, y: 28 };
  p.away_11 = { x: 58, y: 72 };
  p.away_9 = { x: 50, y: 44 };
  p.away_10 = { x: 50, y: 56 };
  p.home_6 = { x: 34, y: 50 };
  p.ball = { x: 34, y: 50 };
  return p;
})();

// A high defensive line / aggressive press preset.
const HIGH_PRESS = (() => {
  const p = clone(BASE_POSITIONS);
  p.away_9 = { x: 22, y: 50 };
  p.away_11 = { x: 30, y: 22 };
  p.away_7 = { x: 30, y: 78 };
  p.away_10 = { x: 38, y: 50 };
  p.away_8 = { x: 45, y: 36 };
  p.away_6 = { x: 45, y: 64 };
  p.away_4 = { x: 55, y: 38 };
  p.away_3 = { x: 55, y: 62 };
  p.away_2 = { x: 50, y: 18 };
  p.away_5 = { x: 50, y: 82 };
  p.away_1 = { x: 70, y: 50 };
  p.ball = { x: 15, y: 50 };
  p.home_3 = { x: 15, y: 35 };
  return p;
})();

export const FORMATIONS: Formation[] = [
  { id: 'open', name: '4-3-3 vs 4-2-3-1', note: 'Balanced kick-off shape', positions: BASE_POSITIONS },
  { id: 'block', name: 'Mid-Block 4-4-2', note: 'Red compact, central lanes shut', positions: MID_BLOCK },
  { id: 'press', name: 'High Press', note: 'Red squeezes the build-up high', positions: HIGH_PRESS },
];

/* ------------------------ Lesson base: 4-3-3 vs 4-4-2 -------------------- */
// A clean, recognisable shape every concept starts from so a first-time
// viewer can read the formations before anything moves.

export const LESSON_BASE: Record<PlayerId, Pt> = {
  // Blue 4-3-3 (attacking right)
  home_1: { x: 6, y: 50 }, // GK
  home_3: { x: 16, y: 60 }, // LCB
  home_4: { x: 16, y: 40 }, // RCB
  home_2: { x: 22, y: 84 }, // RB
  home_5: { x: 22, y: 16 }, // LB
  home_6: { x: 33, y: 50 }, // DM
  home_8: { x: 43, y: 34 }, // RCM
  home_10: { x: 43, y: 66 }, // LCM
  home_7: { x: 60, y: 82 }, // RW
  home_11: { x: 60, y: 18 }, // LW
  home_9: { x: 64, y: 50 }, // ST

  // Red 4-4-2 (defending right)
  away_1: { x: 94, y: 50 }, // GK
  away_3: { x: 82, y: 58 }, // LCB
  away_4: { x: 82, y: 42 }, // RCB
  away_2: { x: 78, y: 82 }, // RB
  away_5: { x: 78, y: 18 }, // LB
  away_7: { x: 64, y: 82 }, // RM
  away_6: { x: 66, y: 58 }, // RCM
  away_8: { x: 66, y: 42 }, // LCM
  away_11: { x: 64, y: 18 }, // LM
  away_9: { x: 54, y: 56 }, // ST
  away_10: { x: 54, y: 44 }, // ST

  ball: { x: 33, y: 50 },
};

const lb = () => clone(LESSON_BASE);

/* ------------------------------- Concepts -------------------------------- */

export type ConceptCategory = 'Spatial' | 'Defensive' | 'Pressing' | 'Movement';

export type OverlaySpec =
  | { kind: 'channels' }
  | { kind: 'block' }
  | { kind: 'shadow'; defenders: PlayerId[]; teammates: PlayerId[] }
  | { kind: 'custom'; render: () => ReactNode };

export interface ConceptStep {
  label: string; // short step title e.g. "2. The trigger"
  caption: string; // what is happening in this step
  positions: Record<PlayerId, Pt>;
  overlay?: OverlaySpec;
}

export interface Concept {
  id: string;
  num: number;
  title: string;
  category: ConceptCategory;
  shapes: string; // e.g. "Blue 4-3-3  ·  Red 4-4-2"
  summary: string;
  watchFor: string;
  pubQuote: string;
  steps: ConceptStep[];
}

/* --- Per-step custom overlays (tuned to that step's positions) --- */

const PressTrapOverlay = () => (
  <>
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      <div className="absolute left-[16%] right-[50%] top-[58%] bottom-0 bg-rose-500/15 border border-dashed border-rose-400/30 flex items-start justify-center pt-2">
        <span className="font-mono text-rose-300/80 text-[10px] font-bold uppercase tracking-widest">The Trap</span>
      </div>
    </div>
    <OverlaysContainer>
      <g style={{ color: '#f43f5e' }}>
        <line x1="34" y1="82" x2="28" y2="84" stroke="#f43f5e" strokeWidth="0.5" markerEnd="url(#tac-arrow)" opacity="0.75" />
        <line x1="44" y1="70" x2="34" y2="78" stroke="#f43f5e" strokeWidth="0.5" markerEnd="url(#tac-arrow)" opacity="0.75" />
        <line x1="34" y1="66" x2="29" y2="78" stroke="#f43f5e" strokeWidth="0.5" markerEnd="url(#tac-arrow)" opacity="0.75" />
        <line x1="50" y1="52" x2="46" y2="62" stroke="#f43f5e" strokeWidth="0.5" markerEnd="url(#tac-arrow)" opacity="0.6" />
      </g>
    </OverlaysContainer>
  </>
);

const ThirdManDecoyOverlay = () => (
  <OverlaysContainer>
    {/* first pass (bait) */}
    <line x1="41" y1="50" x2="51" y2="35" stroke="#ffffff" strokeWidth="0.6" markerEnd="url(#tac-arrow)" opacity="0.9" style={{ color: '#ffffff' }} />
    {/* decoy run */}
    <line x1="49" y1="58" x2="57" y2="64" stroke="#38bdf8" strokeWidth="0.45" strokeDasharray="1,1" markerEnd="url(#tac-arrow)" opacity="0.8" style={{ color: '#38bdf8' }} />
    {/* defender dragged out */}
    <line x1="64" y1="58" x2="60" y2="61" stroke="#f43f5e" strokeWidth="0.45" strokeDasharray="1,1" markerEnd="url(#tac-arrow)" opacity="0.75" style={{ color: '#f43f5e' }} />
  </OverlaysContainer>
);

const ThirdManArriveOverlay = () => (
  <OverlaysContainer>
    {/* the space that opened */}
    <rect x="54" y="46" width="7" height="8" fill="#38bdf8" opacity="0.16" rx="1" />
    {/* third-man run into space */}
    <line x1="64" y1="50" x2="59" y2="50" stroke="#38bdf8" strokeWidth="0.55" markerEnd="url(#tac-arrow)" opacity="0.9" style={{ color: '#38bdf8' }} />
    {/* the killer pass */}
    <line x1="52" y1="35" x2="57" y2="49" stroke="#ffffff" strokeWidth="0.6" markerEnd="url(#tac-arrow)" opacity="0.9" style={{ color: '#ffffff' }} />
  </OverlaysContainer>
);

export const CONCEPTS: Concept[] = [
  {
    id: 'half_spaces',
    num: 1,
    title: 'The Half-Spaces (Zone 14)',
    category: 'Spatial',
    shapes: 'Blue 4-3-3  ·  Red 4-4-2',
    summary: 'The golden lanes between the wing and the centre.',
    watchFor:
      'A midfielder receiving "between the lines" while two defenders look at each other instead of stepping out. That pause is the half-space doing its work.',
    pubQuote:
      '“He’s not even on the ball — but look where he stands. That half-space position is pulling their whole back line out of shape.”',
    steps: [
      {
        label: '1. Five lanes, two shapes',
        caption:
          'Start simple. The pitch splits into five vertical lanes — two wings, a central spine, and the two gold half-spaces between them. Blue are in a 4-3-3, Red in a flat 4-4-2.',
        positions: lb(),
        overlay: { kind: 'channels' },
      },
      {
        label: '2. Drift into the gold',
        caption:
          'Blue’s 8 and 10 quietly slide into the half-spaces — the seams between Red’s centre-back and full-back. Now neither Red defender is sure whose job it is to step out.',
        positions: (() => {
          const p = lb();
          p.home_8 = { x: 60, y: 30 };
          p.home_10 = { x: 60, y: 70 };
          p.away_7 = { x: 67, y: 74 };
          p.away_11 = { x: 67, y: 26 };
          return p;
        })(),
        overlay: { kind: 'channels' },
      },
      {
        label: '3. Receive between the lines',
        caption:
          'The ball zips into Blue 8 in the right half-space. He’s turned and facing goal between the lines — free to shoot, or to slide the winger in behind. One pass, total panic.',
        positions: (() => {
          const p = lb();
          p.home_8 = { x: 61, y: 30 };
          p.home_10 = { x: 60, y: 70 };
          p.away_4 = { x: 78, y: 38 };
          p.away_2 = { x: 74, y: 72 };
          p.away_7 = { x: 66, y: 68 };
          p.home_9 = { x: 72, y: 46 };
          p.ball = { x: 60, y: 30 };
          return p;
        })(),
        overlay: { kind: 'channels' },
      },
    ],
  },
  {
    id: 'cover_shadows',
    num: 2,
    title: 'Cover Shadows',
    category: 'Defensive',
    shapes: 'Blue 4-3-3  ·  Red 4-4-2',
    summary: 'Defend two players at once — with your body, not a tackle.',
    watchFor:
      'A striker pressing on a curved, arcing run rather than a straight line. He’s using his body to delete a passing option you can’t even see.',
    pubQuote:
      '“Watch his angle — he’s cover-shadowing the pivot. The centre-back literally can’t play forward through him.”',
    steps: [
      {
        label: '1. Playing out from the back',
        caption:
          'Blue build from the back. Their centre-back has the ball and the deep playmaker (6) wants it through the middle. Keep your eye on Red’s near striker.',
        positions: (() => {
          const p = lb();
          p.ball = { x: 16, y: 40 };
          return p;
        })(),
      },
      {
        label: '2. The curved press',
        caption:
          'The striker doesn’t charge straight at the ball. He bends his run so his cover shadow — the shaded wedge — falls right across Blue’s 6. The lane to the pivot turns red: it’s gone.',
        positions: (() => {
          const p = lb();
          p.ball = { x: 16, y: 40 };
          p.away_9 = { x: 32, y: 44 };
          p.home_6 = { x: 46, y: 50 };
          return p;
        })(),
        overlay: { kind: 'shadow', defenders: ['away_9'], teammates: ['home_6', 'home_8', 'home_10'] },
      },
      {
        label: '3. Forced sideways',
        caption:
          'The pass through the middle is dead, so the centre-back has to go backwards or out to the full-back — exactly where Red wanted the ball all along. One run, two players covered.',
        positions: (() => {
          const p = lb();
          p.away_9 = { x: 30, y: 44 };
          p.home_6 = { x: 46, y: 50 };
          p.ball = { x: 22, y: 16 };
          return p;
        })(),
        overlay: { kind: 'shadow', defenders: ['away_9'], teammates: ['home_6', 'home_8', 'home_10'] },
      },
    ],
  },
  {
    id: 'pressing_triggers',
    num: 3,
    title: 'Pressing Triggers',
    category: 'Pressing',
    shapes: 'Blue 4-3-3  ·  Red 4-4-2',
    summary: 'The touchline is an extra defender — so spring the trap.',
    watchFor:
      'A pass to a full-back near the line, then three opponents sprinting at once. The press wasn’t random — the touchline triggered it.',
    pubQuote:
      '“That’s the trigger — ball goes wide, they spring the trap. The line does the marking for them.”',
    steps: [
      {
        label: '1. The waiting block',
        caption:
          'Red sit in a patient, compact 4-4-2. They aren’t chasing — they’re waiting for a cue. The ball in the centre is "safe", so nothing happens yet.',
        positions: lb(),
      },
      {
        label: '2. The trigger',
        caption:
          'Blue play out to the full-back by the touchline. That pass is the trigger: the sideline now works as an extra defender, halving his options before he’s even controlled it.',
        positions: (() => {
          const p = lb();
          p.home_2 = { x: 24, y: 84 };
          p.ball = { x: 24, y: 84 };
          return p;
        })(),
      },
      {
        label: '3. Spring the trap',
        caption:
          'Red explode as a unit: the winger jumps the full-back, a midfielder steps to block the inside pass, the striker cuts the back-pass, and the far winger tucks all the way in. The whole side is caged.',
        positions: (() => {
          const p = lb();
          p.home_2 = { x: 24, y: 84 };
          p.ball = { x: 24, y: 84 };
          p.away_7 = { x: 34, y: 82 };
          p.away_6 = { x: 44, y: 70 };
          p.away_10 = { x: 34, y: 66 };
          p.away_8 = { x: 50, y: 52 };
          p.away_11 = { x: 52, y: 34 };
          p.home_6 = { x: 40, y: 72 };
          p.home_10 = { x: 44, y: 80 };
          return p;
        })(),
        overlay: { kind: 'custom', render: PressTrapOverlay },
      },
    ],
  },
  {
    id: 'third_man',
    num: 4,
    title: 'Third-Man Runs',
    category: 'Movement',
    shapes: 'Blue 4-3-3  ·  Red 4-4-2',
    summary: '“The third man is impossible to defend.”',
    watchFor:
      'A quick one-two near the box where the scorer is a player who wasn’t even involved in the first pass. That’s the third man.',
    pubQuote:
      '“Classic third-man combination — the first pass was just bait to move the marker. The runner was always the plan.”',
    steps: [
      {
        label: '1. Compact and patient',
        caption:
          'Red’s block is compact and there’s no direct pass into Blue’s striker. To break it, Blue have to manufacture the space rather than force it.',
        positions: (() => {
          const p = lb();
          p.home_6 = { x: 40, y: 50 };
          p.ball = { x: 40, y: 50 };
          return p;
        })(),
      },
      {
        label: '2. Pass + decoy run',
        caption:
          'Blue 6 plays wide to 8 — that first pass is bait. At the exact same moment, 10 sprints across on a decoy run, dragging his marker out of the middle.',
        positions: (() => {
          const p = lb();
          p.home_6 = { x: 40, y: 50 };
          p.home_8 = { x: 52, y: 34 };
          p.ball = { x: 52, y: 34 };
          p.home_10 = { x: 58, y: 64 };
          p.away_6 = { x: 58, y: 60 };
          return p;
        })(),
        overlay: { kind: 'custom', render: ThirdManDecoyOverlay },
      },
      {
        label: '3. The third man arrives',
        caption:
          'With the marker gone, Blue 9 — the third man — drops into the vacated channel and receives, facing goal, completely unmarked. Defenders tracked the ball and the obvious runner; nobody saw him.',
        positions: (() => {
          const p = lb();
          p.home_8 = { x: 52, y: 34 };
          p.home_10 = { x: 60, y: 66 };
          p.away_6 = { x: 60, y: 62 };
          p.home_9 = { x: 58, y: 50 };
          p.ball = { x: 58, y: 50 };
          return p;
        })(),
        overlay: { kind: 'custom', render: ThirdManArriveOverlay },
      },
    ],
  },
  {
    id: 'defensive_block',
    num: 5,
    title: 'The Block & Blocking Channels',
    category: 'Defensive',
    shapes: 'Blue 4-3-3  ·  Red 4-4-2 block',
    summary: 'Stay compact, lock the middle, invite them wide.',
    watchFor:
      'A defending team passing up easy tackles to instead hold a tight central shape, shuffling side to side as a block. They’re protecting the channels, not chasing the ball.',
    pubQuote:
      '“They’re not even pressing — they’re just denying the centre. Everything’s being funnelled wide on purpose.”',
    steps: [
      {
        label: '1. The compact block',
        caption:
          'Red hold a tight 4-4-2 block — two banks of four sitting close together. The central corridor (shaded red) is completely shut. There are simply no lanes to play through.',
        positions: (() => {
          const p = lb();
          p.away_9 = { x: 48, y: 44 };
          p.away_10 = { x: 48, y: 56 };
          p.away_7 = { x: 58, y: 28 };
          p.away_6 = { x: 60, y: 42 };
          p.away_8 = { x: 60, y: 58 };
          p.away_11 = { x: 58, y: 72 };
          p.away_4 = { x: 76, y: 42 };
          p.away_3 = { x: 76, y: 58 };
          p.away_5 = { x: 74, y: 24 };
          p.away_2 = { x: 74, y: 76 };
          return p;
        })(),
        overlay: { kind: 'block' },
      },
      {
        label: '2. No way through',
        caption:
          'Blue push up and probe for a central pass — but every lane is occupied. The ball-carrier looks up and there’s no line to thread through the block.',
        positions: (() => {
          const p = lb();
          p.away_9 = { x: 48, y: 44 };
          p.away_10 = { x: 48, y: 56 };
          p.away_7 = { x: 58, y: 28 };
          p.away_6 = { x: 60, y: 42 };
          p.away_8 = { x: 60, y: 58 };
          p.away_11 = { x: 58, y: 72 };
          p.away_4 = { x: 76, y: 42 };
          p.away_3 = { x: 76, y: 58 };
          p.away_5 = { x: 74, y: 24 };
          p.away_2 = { x: 74, y: 76 };
          p.home_6 = { x: 42, y: 50 };
          p.home_8 = { x: 50, y: 38 };
          p.home_10 = { x: 50, y: 62 };
          p.ball = { x: 42, y: 50 };
          return p;
        })(),
        overlay: { kind: 'block' },
      },
      {
        label: '3. Invited wide, then swarmed',
        caption:
          'Blue get funnelled out to the wing — exactly the plan. Now the entire block slides across as one connected unit to suffocate the flank, never breaking its shape.',
        positions: (() => {
          const p = lb();
          p.ball = { x: 44, y: 82 };
          p.home_2 = { x: 42, y: 84 };
          // whole red block slides toward the ball side
          p.away_9 = { x: 48, y: 56 };
          p.away_10 = { x: 50, y: 66 };
          p.away_11 = { x: 54, y: 78 };
          p.away_8 = { x: 58, y: 64 };
          p.away_6 = { x: 60, y: 50 };
          p.away_7 = { x: 60, y: 38 };
          p.away_3 = { x: 72, y: 66 };
          p.away_4 = { x: 74, y: 50 };
          p.away_2 = { x: 70, y: 82 };
          p.away_5 = { x: 74, y: 34 };
          return p;
        })(),
        overlay: { kind: 'block' },
      },
    ],
  },
];

/* ----------------------------- Masterclasses ----------------------------- */

export interface RolePt {
  id: number;
  x: number;
  y: number;
  role: string;
}

export interface MasterStep {
  title: string;
  subtitle: string;
  description: string;
  ball: Pt;
  defenders: RolePt[];
  attackers: RolePt[];
}

export interface Masterclass {
  id: string;
  name: string;
  nation: string;
  year: string;
  category: 'Defensive' | 'Pressing' | 'Possession';
  subtitle: string;
  noobTranslation: string;
  tacticalNerve: string;
  idealWatchPartyQuote: string;
  teamAName: string;
  teamBName: string;
  steps: MasterStep[];
}

export const MASTERCLASSES: Masterclass[] = [
  {
    id: 'morocco-midblock',
    name: "Morocco's Granite Midblock",
    nation: 'Morocco 🇲🇦',
    year: '2022',
    category: 'Defensive',
    subtitle: 'The Compact Central Defending Trap',
    noobTranslation:
      "Don't chase the ball like hungry puppies; stay together like a brick wall in the exact middle of the pitch. Instead of retreating back to your goal or running up to steal the ball, you stand firm. This creates a chokehold that forces the giants (like Spain and Portugal) to lazily pass sideways until they make a frustration error.",
    tacticalNerve:
      'Denying central lanes. The defensive and midfield lines stand exactly 10-15 meters apart, forcing opponents to pass to the wings where the trap is triggered by sudden double-teaming and sideline boundary pinning.',
    idealWatchPartyQuote:
      "“Morocco’s midblock in 2022 was an absolute masterpiece of geometry. They didn’t park the bus inside their box; they parked it right on Spain's path in the center circle. Completely suffocated the lines.”",
    teamAName: 'Morocco 🇲🇦',
    teamBName: 'Spain 🇪🇸',
    steps: [
      {
        title: '1. The 4-5-1 Grid Shape',
        subtitle: 'Setup: Compact block denying mid corridors',
        description:
          "Morocco lines up in a dense, compact 4-5-1 defensive shape in the middle. The distance between Morocco's backline and midfield is tiny, completely erasing any direct vertical corridors Spain could use.",
        ball: { x: 64, y: 50 },
        defenders: [
          { id: 1, x: 8, y: 50, role: 'GK' },
          { id: 2, x: 28, y: 82, role: 'RB' },
          { id: 3, x: 26, y: 61, role: 'CB' },
          { id: 4, x: 26, y: 39, role: 'CB' },
          { id: 5, x: 28, y: 18, role: 'LB' },
          { id: 6, x: 42, y: 64, role: 'CM' },
          { id: 7, x: 34, y: 50, role: 'DM' },
          { id: 8, x: 42, y: 36, role: 'CM' },
          { id: 9, x: 45, y: 78, role: 'RM' },
          { id: 10, x: 45, y: 22, role: 'LM' },
          { id: 11, x: 53, y: 50, role: 'ST' },
        ],
        attackers: [
          { id: 1, x: 92, y: 50, role: 'GK' },
          { id: 2, x: 68, y: 85, role: 'RB' },
          { id: 3, x: 74, y: 60, role: 'CB' },
          { id: 4, x: 74, y: 40, role: 'CB' },
          { id: 5, x: 68, y: 15, role: 'LB' },
          { id: 6, x: 64, y: 50, role: 'DM' },
          { id: 7, x: 58, y: 68, role: 'CM' },
          { id: 8, x: 58, y: 32, role: 'CM' },
          { id: 9, x: 52, y: 75, role: 'RW' },
          { id: 10, x: 52, y: 25, role: 'LW' },
          { id: 11, x: 48, y: 50, role: 'ST' },
        ],
      },
      {
        title: '2. Squeezing Central Space',
        subtitle: 'Action: Instantly cage the playmaker',
        description:
          "Spain attempts to unlock the lines by passing to their ST. Instantly, Morocco's CMs and DM collapse inside in unison. They cage the center-forward, stopping any turns and forcing a rushed lateral escape pass.",
        ball: { x: 41, y: 50 },
        defenders: [
          { id: 1, x: 8, y: 50, role: 'GK' },
          { id: 2, x: 28, y: 76, role: 'RB' },
          { id: 3, x: 27, y: 56, role: 'CB' },
          { id: 4, x: 27, y: 44, role: 'CB' },
          { id: 5, x: 28, y: 24, role: 'LB' },
          { id: 6, x: 39, y: 56, role: 'CM' },
          { id: 7, x: 31, y: 50, role: 'DM' },
          { id: 8, x: 39, y: 44, role: 'CM' },
          { id: 9, x: 42, y: 70, role: 'RM' },
          { id: 10, x: 42, y: 30, role: 'LM' },
          { id: 11, x: 47, y: 50, role: 'ST' },
        ],
        attackers: [
          { id: 1, x: 92, y: 50, role: 'GK' },
          { id: 2, x: 62, y: 82, role: 'RB' },
          { id: 3, x: 70, y: 58, role: 'CB' },
          { id: 4, x: 70, y: 42, role: 'CB' },
          { id: 5, x: 62, y: 18, role: 'LB' },
          { id: 6, x: 56, y: 50, role: 'DM' },
          { id: 7, x: 52, y: 62, role: 'CM' },
          { id: 8, x: 52, y: 38, role: 'CM' },
          { id: 9, x: 49, y: 72, role: 'RW' },
          { id: 10, x: 49, y: 28, role: 'LW' },
          { id: 11, x: 41, y: 50, role: 'ST' },
        ],
      },
      {
        title: '3. Forcing Wide & Flank Trap',
        subtitle: 'Resolution: Sideline pinning trap triggers',
        description:
          "Spain is forced to retreat and pass wide. The second the ball travels to Spain's LB on the wing, Morocco's LM and CM step up in a dual blitz, trapping the player against the touchline to intercept.",
        ball: { x: 40, y: 15 },
        defenders: [
          { id: 1, x: 8, y: 50, role: 'GK' },
          { id: 2, x: 26, y: 70, role: 'RB' },
          { id: 3, x: 26, y: 52, role: 'CB' },
          { id: 4, x: 26, y: 34, role: 'CB' },
          { id: 5, x: 30, y: 16, role: 'LB' },
          { id: 6, x: 38, y: 50, role: 'CM' },
          { id: 7, x: 32, y: 38, role: 'DM' },
          { id: 8, x: 36, y: 22, role: 'CM' },
          { id: 9, x: 40, y: 64, role: 'RM' },
          { id: 10, x: 39, y: 14, role: 'LM' },
          { id: 11, x: 44, y: 40, role: 'ST' },
        ],
        attackers: [
          { id: 1, x: 92, y: 50, role: 'GK' },
          { id: 2, x: 62, y: 80, role: 'RB' },
          { id: 3, x: 66, y: 54, role: 'CB' },
          { id: 4, x: 64, y: 38, role: 'CB' },
          { id: 5, x: 40, y: 15, role: 'LB' },
          { id: 6, x: 50, y: 46, role: 'DM' },
          { id: 7, x: 52, y: 58, role: 'CM' },
          { id: 8, x: 46, y: 32, role: 'CM' },
          { id: 9, x: 48, y: 70, role: 'RW' },
          { id: 10, x: 44, y: 26, role: 'LW' },
          { id: 11, x: 38, y: 40, role: 'ST' },
        ],
      },
    ],
  },
  {
    id: 'japan-pendulum',
    name: "Japan's Lane Pendulum",
    nation: 'Japan 🇯🇵',
    year: '2022',
    category: 'Defensive',
    subtitle: 'The Asymmetric Passing-Lane Pendulum',
    noobTranslation:
      "Don't sit and suffer under pressure! Defend in a hybrid shape that shifts dynamically. When the opponent moves the ball wide, your nearest winger/wingback shoots forward like a rocket to press, while your opposite wingback tucks inside deep to secure a temporary back four. It swings perfectly back and forth like a clock pendulum.",
    tacticalNerve:
      "Asymmetrical swinging defensive line. Japan's shape adapts depending on ball positioning, baiting the opponent into harmless wide spaces and swarming them the millisecond they attempt a central half-turn pass.",
    idealWatchPartyQuote:
      "“Moriyasu’s Japan in 2022 was a masterclass in psychological trap-setting. They gladly surrendered 80% possession, waiting for Spain or Germany to force a pass inside, before snapping shut like a spring trap.”",
    teamAName: 'Japan 🇯🇵',
    teamBName: 'Spain 🇪🇸',
    steps: [
      {
        title: '1. The 5-2-3 Passing-Lane Block',
        subtitle: 'Setup: Choking corridors with front three',
        description:
          "Japan blocks Spain's center back by positioning their front 3 narrow attackers. They completely choke down central passing lanes, baiting Spain to shift the ball to the empty flanks.",
        ball: { x: 74, y: 62 },
        defenders: [
          { id: 1, x: 8, y: 50, role: 'GK' },
          { id: 2, x: 24, y: 50, role: 'CB' },
          { id: 3, x: 25, y: 35, role: 'CB' },
          { id: 4, x: 25, y: 65, role: 'CB' },
          { id: 5, x: 32, y: 15, role: 'LWB' },
          { id: 6, x: 32, y: 85, role: 'RWB' },
          { id: 7, x: 42, y: 40, role: 'CM' },
          { id: 8, x: 42, y: 60, role: 'CM' },
          { id: 9, x: 52, y: 25, role: 'LW' },
          { id: 10, x: 52, y: 75, role: 'RW' },
          { id: 11, x: 55, y: 50, role: 'ST' },
        ],
        attackers: [
          { id: 1, x: 92, y: 50, role: 'GK' },
          { id: 2, x: 68, y: 85, role: 'RB' },
          { id: 3, x: 74, y: 58, role: 'CB' },
          { id: 4, x: 74, y: 42, role: 'CB' },
          { id: 5, x: 68, y: 15, role: 'LB' },
          { id: 6, x: 64, y: 50, role: 'DM' },
          { id: 7, x: 58, y: 65, role: 'CM' },
          { id: 8, x: 58, y: 35, role: 'CM' },
          { id: 9, x: 50, y: 75, role: 'RW' },
          { id: 10, x: 50, y: 25, role: 'LW' },
          { id: 11, x: 46, y: 50, role: 'ST' },
        ],
      },
      {
        title: '2. The Pendulum Swing',
        subtitle: 'Action: High-pressure wingback, deep opposite safety',
        description:
          "Spain passes wide to their LB. Instantly, Japan's LWB flies forward to apply intense pressure on the ball. On the opposite side, Japan's RWB tucks inside, creating a secure temporary back four to cover the shift.",
        ball: { x: 58, y: 16 },
        defenders: [
          { id: 1, x: 8, y: 50, role: 'GK' },
          { id: 2, x: 25, y: 34, role: 'CB' },
          { id: 3, x: 26, y: 48, role: 'CB' },
          { id: 4, x: 27, y: 62, role: 'CB' },
          { id: 5, x: 51, y: 16, role: 'LWB' },
          { id: 6, x: 26, y: 76, role: 'RWB' },
          { id: 7, x: 43, y: 34, role: 'CM' },
          { id: 8, x: 43, y: 54, role: 'CM' },
          { id: 9, x: 48, y: 20, role: 'LW' },
          { id: 10, x: 52, y: 68, role: 'RW' },
          { id: 11, x: 54, y: 45, role: 'ST' },
        ],
        attackers: [
          { id: 1, x: 92, y: 50, role: 'GK' },
          { id: 2, x: 65, y: 15, role: 'RB' },
          { id: 3, x: 72, y: 38, role: 'CB' },
          { id: 4, x: 74, y: 62, role: 'CB' },
          { id: 5, x: 58, y: 16, role: 'LB' },
          { id: 6, x: 56, y: 44, role: 'DM' },
          { id: 7, x: 55, y: 66, role: 'CM' },
          { id: 8, x: 62, y: 50, role: 'CM' },
          { id: 9, x: 44, y: 20, role: 'RW' },
          { id: 10, x: 42, y: 80, role: 'LW' },
          { id: 11, x: 38, y: 50, role: 'ST' },
        ],
      },
      {
        title: '3. Snapping the Trap',
        subtitle: 'Resolution: Double-pivot clamp secures intercept',
        description:
          "Spain's LB, panicked by high pressing, forces a pass to a midfielder on a half-turn. Japan's double-pivot midfield pivots clamp together from both sides, stripping the possession to initiate a high-velocity counter-attack.",
        ball: { x: 50, y: 42 },
        defenders: [
          { id: 1, x: 8, y: 50, role: 'GK' },
          { id: 2, x: 25, y: 34, role: 'CB' },
          { id: 3, x: 26, y: 48, role: 'CB' },
          { id: 4, x: 27, y: 62, role: 'CB' },
          { id: 5, x: 51, y: 16, role: 'LWB' },
          { id: 6, x: 26, y: 76, role: 'RWB' },
          { id: 7, x: 48, y: 38, role: 'CM' },
          { id: 8, x: 48, y: 50, role: 'CM' },
          { id: 9, x: 55, y: 32, role: 'LW' },
          { id: 10, x: 60, y: 74, role: 'RW' },
          { id: 11, x: 64, y: 50, role: 'ST' },
        ],
        attackers: [
          { id: 1, x: 92, y: 50, role: 'GK' },
          { id: 2, x: 62, y: 82, role: 'RB' },
          { id: 3, x: 72, y: 38, role: 'CB' },
          { id: 4, x: 74, y: 62, role: 'CB' },
          { id: 5, x: 56, y: 18, role: 'LB' },
          { id: 6, x: 50, y: 42, role: 'DM' },
          { id: 7, x: 56, y: 44, role: 'CM' },
          { id: 8, x: 65, y: 15, role: 'CM' },
          { id: 9, x: 44, y: 20, role: 'RW' },
          { id: 10, x: 36, y: 80, role: 'LW' },
          { id: 11, x: 36, y: 50, role: 'ST' },
        ],
      },
    ],
  },
  {
    id: 'germany-gegenpress',
    name: "Germany's Gegenpress Swarm",
    nation: 'Germany 🇩🇪',
    year: '2014',
    category: 'Pressing',
    subtitle: 'The Synchronous Counter-Pressing Vortex',
    noobTranslation:
      "Don't run backward when you lose the ball! The exact coordinate second you lose possession, don't retreat. Instead, explode forward in a synchronized pack to hunt down the rival ball holder on the spot. By attacking the attacker immediately, you catch them before they can look up, creating direct goal turnovers.",
    tacticalNerve:
      'Aggressive rest-defense spacing. Every player stays positioned within direct sprint distances of rivals, compressing the pitch so that a loss of possession immediately becomes an offensive trap.',
    idealWatchPartyQuote:
      "“Germany’s 2014 team was terrifying because they didn’t let you breathe when you won the ball. You would execute a clearance, and three white shirts would already be swarming you. Absolute spatial claustrophobia.”",
    teamAName: 'Germany 🇩🇪',
    teamBName: 'Argentina 🇦🇷',
    steps: [
      {
        title: '1. The Split-Second Loss',
        subtitle: 'Setup: Turn-over of the football in midfield',
        description:
          "Germany plays an attacking pass that is intercepted by Argentina's central defender (CB). Instantly, Germany transitions into their counter-press structure in a high-density zone.",
        ball: { x: 65, y: 50 },
        defenders: [
          { id: 1, x: 20, y: 50, role: 'GK' },
          { id: 2, x: 42, y: 38, role: 'CB' },
          { id: 3, x: 42, y: 62, role: 'CB' },
          { id: 4, x: 54, y: 16, role: 'FB' },
          { id: 5, x: 54, y: 84, role: 'FB' },
          { id: 6, x: 56, y: 42, role: 'CM' },
          { id: 7, x: 56, y: 58, role: 'CM' },
          { id: 8, x: 68, y: 50, role: 'AM' },
          { id: 9, x: 74, y: 22, role: 'LW' },
          { id: 10, x: 74, y: 78, role: 'RW' },
          { id: 11, x: 78, y: 50, role: 'ST' },
        ],
        attackers: [
          { id: 1, x: 92, y: 50, role: 'GK' },
          { id: 2, x: 65, y: 50, role: 'CB' },
          { id: 3, x: 74, y: 36, role: 'CB' },
          { id: 4, x: 62, y: 15, role: 'LB' },
          { id: 5, x: 62, y: 85, role: 'RB' },
          { id: 6, x: 58, y: 48, role: 'DM' },
          { id: 7, x: 58, y: 52, role: 'DM' },
          { id: 8, x: 48, y: 50, role: 'CM' },
          { id: 9, x: 42, y: 20, role: 'LM' },
          { id: 10, x: 42, y: 80, role: 'RM' },
          { id: 11, x: 36, y: 50, role: 'ST' },
        ],
      },
      {
        title: '2. The Counter-Press Vortex',
        subtitle: 'Action: Suffocating the ball holder on site',
        description:
          "Instead of retreating to defensive posts, Germany's nearest midfielders and striker immediately sprint to converge on Argentina's CB, narrowing passing paths and forcing panic.",
        ball: { x: 64, y: 50 },
        defenders: [
          { id: 1, x: 22, y: 50, role: 'GK' },
          { id: 2, x: 44, y: 38, role: 'CB' },
          { id: 3, x: 44, y: 62, role: 'CB' },
          { id: 4, x: 54, y: 20, role: 'FB' },
          { id: 5, x: 54, y: 80, role: 'FB' },
          { id: 6, x: 62, y: 44, role: 'CM' },
          { id: 7, x: 62, y: 56, role: 'CM' },
          { id: 8, x: 66, y: 48, role: 'AM' },
          { id: 9, x: 70, y: 24, role: 'LW' },
          { id: 10, x: 70, y: 76, role: 'RW' },
          { id: 11, x: 74, y: 50, role: 'ST' },
        ],
        attackers: [
          { id: 1, x: 92, y: 50, role: 'GK' },
          { id: 2, x: 64, y: 50, role: 'CB' },
          { id: 3, x: 74, y: 36, role: 'CB' },
          { id: 4, x: 62, y: 15, role: 'LB' },
          { id: 5, x: 62, y: 85, role: 'RB' },
          { id: 6, x: 57, y: 46, role: 'DM' },
          { id: 7, x: 57, y: 54, role: 'DM' },
          { id: 8, x: 45, y: 50, role: 'CM' },
          { id: 9, x: 42, y: 20, role: 'LM' },
          { id: 10, x: 42, y: 80, role: 'RM' },
          { id: 11, x: 36, y: 50, role: 'ST' },
        ],
      },
      {
        title: '3. Quick Turnover & Goal Strike',
        subtitle: 'Resolution: Blind-side strip unlocks immediate shot',
        description:
          "Panicked, the CB attempts a forced lateral pass. Germany intercepts it in the final third. Germany's AM snaps the ball and releases the ST who drives a clinical shot into the net!",
        ball: { x: 82, y: 50 },
        defenders: [
          { id: 1, x: 24, y: 50, role: 'GK' },
          { id: 2, x: 46, y: 40, role: 'CB' },
          { id: 3, x: 46, y: 60, role: 'CB' },
          { id: 4, x: 56, y: 22, role: 'FB' },
          { id: 5, x: 56, y: 78, role: 'FB' },
          { id: 6, x: 64, y: 42, role: 'CM' },
          { id: 7, x: 64, y: 58, role: 'CM' },
          { id: 8, x: 68, y: 50, role: 'AM' },
          { id: 9, x: 76, y: 26, role: 'LW' },
          { id: 10, x: 76, y: 74, role: 'RW' },
          { id: 11, x: 82, y: 50, role: 'ST' },
        ],
        attackers: [
          { id: 1, x: 88, y: 50, role: 'GK' },
          { id: 2, x: 66, y: 52, role: 'CB' },
          { id: 3, x: 74, y: 40, role: 'CB' },
          { id: 4, x: 62, y: 18, role: 'LB' },
          { id: 5, x: 62, y: 82, role: 'RB' },
          { id: 6, x: 58, y: 46, role: 'DM' },
          { id: 7, x: 58, y: 54, role: 'DM' },
          { id: 8, x: 45, y: 50, role: 'CM' },
          { id: 9, x: 42, y: 20, role: 'LM' },
          { id: 10, x: 42, y: 80, role: 'RM' },
          { id: 11, x: 36, y: 50, role: 'ST' },
        ],
      },
    ],
  },
  {
    id: 'spain-tikitaka',
    name: "Spain's Tiki-Taka Triangles",
    nation: 'Spain 🇪🇸',
    year: '2010',
    category: 'Possession',
    subtitle: 'Hypnotizing Passing Loops',
    noobTranslation:
      "If the other team never touches the ball, they can never score! Play a game of extreme 'keep-away' with endless, short, lightning-fast passes. The goal isn't just to score quickly; it is to exhaust, irritate, and mentally break the opponents until their defensive structure completely disintegrates.",
    tacticalNerve:
      'Positional triangles and continuous low-risk passing lines. Players repeatedly form dynamic 3-man triangles (Busquets, Xavi, Iniesta) to ensure the ball carrier always has two safe, rapid escape routes.',
    idealWatchPartyQuote:
      "“People think Tiki-Taka is just passive sideways passing, but it’s actually death by a thousand cuts. It forces the rival block to repeatedly shift until they collapse from sheer central exhaustion.”",
    teamAName: 'Spain 🇪🇸',
    teamBName: 'Netherlands 🇳🇱',
    steps: [
      {
        title: '1. The Symmetrical Triangles',
        subtitle: 'Setup: Perfect passing grid network',
        description:
          'Spain sets up in their textbook 4-3-3 shape. Notice Xavi and Iniesta stagger ahead of Busquets in midfield, forming multiple passing triangles with fullbacks and wingers.',
        ball: { x: 38, y: 50 },
        defenders: [
          { id: 1, x: 8, y: 50, role: 'GK' },
          { id: 2, x: 35, y: 80, role: 'RB' },
          { id: 3, x: 28, y: 58, role: 'CB' },
          { id: 4, x: 28, y: 42, role: 'CB' },
          { id: 5, x: 35, y: 20, role: 'LB' },
          { id: 6, x: 48, y: 58, role: 'CM' },
          { id: 7, x: 38, y: 50, role: 'DM' },
          { id: 8, x: 48, y: 42, role: 'CM' },
          { id: 9, x: 62, y: 76, role: 'RW' },
          { id: 10, x: 62, y: 24, role: 'LW' },
          { id: 11, x: 70, y: 50, role: 'ST' },
        ],
        attackers: [
          { id: 1, x: 92, y: 50, role: 'GK' },
          { id: 2, x: 74, y: 74, role: 'RB' },
          { id: 3, x: 76, y: 56, role: 'CB' },
          { id: 4, x: 76, y: 44, role: 'CB' },
          { id: 5, x: 74, y: 26, role: 'LB' },
          { id: 6, x: 58, y: 56, role: 'DM' },
          { id: 7, x: 58, y: 44, role: 'DM' },
          { id: 8, x: 52, y: 70, role: 'RM' },
          { id: 9, x: 52, y: 30, role: 'LM' },
          { id: 10, x: 46, y: 50, role: 'AM' },
          { id: 11, x: 40, y: 50, role: 'ST' },
        ],
      },
      {
        title: '2. The Midfield Carousel',
        subtitle: 'Action: Exasperating and pulling markers out',
        description:
          'Spain circulates the ball in rapid, sharp sequences. Busquets passes to Xavi, who steps inside, drawing out Netherlands midfielders. Iniesta drops in space to receive the return pass.',
        ball: { x: 51, y: 38 },
        defenders: [
          { id: 1, x: 8, y: 50, role: 'GK' },
          { id: 2, x: 38, y: 76, role: 'RB' },
          { id: 3, x: 30, y: 56, role: 'CB' },
          { id: 4, x: 30, y: 44, role: 'CB' },
          { id: 5, x: 38, y: 24, role: 'LB' },
          { id: 6, x: 51, y: 55, role: 'CM' },
          { id: 7, x: 41, y: 48, role: 'DM' },
          { id: 8, x: 51, y: 38, role: 'CM' },
          { id: 9, x: 62, y: 68, role: 'RW' },
          { id: 10, x: 61, y: 18, role: 'LW' },
          { id: 11, x: 67, y: 50, role: 'ST' },
        ],
        attackers: [
          { id: 1, x: 92, y: 50, role: 'GK' },
          { id: 2, x: 74, y: 68, role: 'RB' },
          { id: 3, x: 75, y: 54, role: 'CB' },
          { id: 4, x: 74, y: 40, role: 'CB' },
          { id: 5, x: 72, y: 22, role: 'LB' },
          { id: 6, x: 56, y: 52, role: 'DM' },
          { id: 7, x: 54, y: 41, role: 'DM' },
          { id: 8, x: 48, y: 64, role: 'RM' },
          { id: 9, x: 46, y: 28, role: 'LM' },
          { id: 10, x: 44, y: 46, role: 'AM' },
          { id: 11, x: 38, y: 46, role: 'ST' },
        ],
      },
      {
        title: '3. Slicing the Tired Core',
        subtitle: 'Resolution: Precision needle pass releases striker',
        description:
          'The rapid exhaustion of shifting defense leaves a gaping window. Iniesta splits Netherlands centerbacks with a precise, low needle pass into the path of Spain\'s striker rushing into the box.',
        ball: { x: 80, y: 48 },
        defenders: [
          { id: 1, x: 8, y: 50, role: 'GK' },
          { id: 2, x: 40, y: 74, role: 'RB' },
          { id: 3, x: 32, y: 54, role: 'CB' },
          { id: 4, x: 32, y: 46, role: 'CB' },
          { id: 5, x: 40, y: 26, role: 'LB' },
          { id: 6, x: 58, y: 54, role: 'CM' },
          { id: 7, x: 44, y: 50, role: 'DM' },
          { id: 8, x: 60, y: 34, role: 'CM' },
          { id: 9, x: 64, y: 64, role: 'RW' },
          { id: 10, x: 62, y: 20, role: 'LW' },
          { id: 11, x: 80, y: 48, role: 'ST' },
        ],
        attackers: [
          { id: 1, x: 86, y: 50, role: 'GK' },
          { id: 2, x: 74, y: 64, role: 'RB' },
          { id: 3, x: 74, y: 54, role: 'CB' },
          { id: 4, x: 72, y: 42, role: 'CB' },
          { id: 5, x: 70, y: 24, role: 'LB' },
          { id: 6, x: 62, y: 52, role: 'DM' },
          { id: 7, x: 58, y: 40, role: 'DM' },
          { id: 8, x: 50, y: 60, role: 'RM' },
          { id: 9, x: 48, y: 26, role: 'LM' },
          { id: 10, x: 44, y: 46, role: 'AM' },
          { id: 11, x: 38, y: 46, role: 'ST' },
        ],
      },
    ],
  },
];
