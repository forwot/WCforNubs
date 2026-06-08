import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  Brain,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  MessageSquare,
  Info,
  Eye,
  Hand,
  Grid3x3,
  ShieldHalf,
  Spline,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import {
  PitchBoard,
  Magnet,
  FiveChannels,
  BlockZones,
  ShadowEngine,
  nearestDefenders,
  isInShadow,
  type Pt,
  type PlayerId,
} from './tactics/Pitch';
import {
  BASE_POSITIONS,
  FORMATIONS,
  CONCEPTS,
  MASTERCLASSES,
  type Concept,
  type Masterclass,
} from './tactics/tacticsData';

/* ============================ Shared board hook =========================== */

const ALL_IDS = Object.keys(BASE_POSITIONS) as PlayerId[];
const HOME_IDS = ALL_IDS.filter((id) => id.startsWith('home_'));
const AWAY_IDS = ALL_IDS.filter((id) => id.startsWith('away_'));
const HOME_OUTFIELD = HOME_IDS.filter((id) => id !== 'home_1');

const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
const numberOf = (id: PlayerId) => id.split('_')[1];

type Highlight = 'open' | 'blocked' | 'focus' | null;

// Magnet ring states, computed from a *committed* set of positions so the
// magnets stay referentially stable (and don't re-render) during a live drag.
function shadowHighlights(
  p: Record<PlayerId, Pt>,
  enabled: boolean,
): Partial<Record<PlayerId, Highlight>> {
  if (!enabled) return {};
  const ball = p.ball;
  const carrier = HOME_OUTFIELD.reduce(
    (best, id) => (dist(p[id], ball) < dist(p[best], ball) ? id : best),
    HOME_OUTFIELD[0],
  );
  const screeners = nearestDefenders(ball, AWAY_IDS.map((id) => p[id]), 3);
  const out: Partial<Record<PlayerId, Highlight>> = {};
  out[carrier] = 'focus';
  for (const id of HOME_OUTFIELD) {
    if (id === carrier) continue;
    out[id] = screeners.some((d) => isInShadow(ball, d, p[id])) ? 'blocked' : 'open';
  }
  return out;
}

function useBoard(initial: Record<PlayerId, Pt>) {
  const [positions, setPositions] = useState<Record<PlayerId, Pt>>(initial);
  const [drag, setDrag] = useState<{ id: PlayerId; pos: Pt } | null>(null);

  const effective = useMemo<Record<PlayerId, Pt>>(
    () => (drag ? { ...positions, [drag.id]: drag.pos } : positions),
    [positions, drag],
  );

  const onDragLive = useCallback((id: PlayerId, pos: Pt) => setDrag({ id, pos }), []);
  const onDragCommit = useCallback((id: PlayerId, pos: Pt) => {
    setPositions((p) => ({ ...p, [id]: pos }));
    setDrag(null);
  }, []);
  const reset = useCallback((next: Record<PlayerId, Pt>) => {
    setPositions(next);
    setDrag(null);
  }, []);

  // Magnets render from committed positions (so the dragged one doesn't fight
  // framer's drag transform); overlays read `effective` for live geometry.
  return { positions, effective, onDragLive, onDragCommit, reset };
}

/* ============================== Mode switcher ============================= */

type Mode = 'whiteboard' | 'concepts' | 'masterclass';

const MODES: { id: Mode; label: string; icon: ReactNode; blurb: string }[] = [
  { id: 'whiteboard', label: 'Coach’s Whiteboard', icon: <Hand className="w-4 h-4" />, blurb: 'Drag the magnets. See space appear.' },
  { id: 'concepts', label: 'Off-Ball Concepts', icon: <Eye className="w-4 h-4" />, blurb: 'Learn what analysts actually watch.' },
  { id: 'masterclass', label: 'World Cup Masterclasses', icon: <Trophy className="w-4 h-4" />, blurb: 'Iconic systems, step by step.' },
];

/* ============================================================ */
/*  PANEL 1 — The Coach's Whiteboard (free interactive sandbox) */
/* ============================================================ */

function WhiteboardPanel() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const board = useBoard(BASE_POSITIONS);
  const [formationId, setFormationId] = useState('open');
  const [showChannels, setShowChannels] = useState(false);
  const [showShadows, setShowShadows] = useState(true);
  const [showBlock, setShowBlock] = useState(false);

  const eff = board.effective;
  const ball = eff.ball;

  // The ball-carrier = nearest blue outfielder to the ball.
  const carrierId = useMemo(
    () =>
      HOME_OUTFIELD.reduce(
        (best, id) => (dist(eff[id], ball) < dist(eff[best], ball) ? id : best),
        HOME_OUTFIELD[0],
      ),
    [eff, ball],
  );

  const defenderPts = AWAY_IDS.map((id) => eff[id]);
  const screeners = useMemo(() => nearestDefenders(ball, defenderPts, 3), [ball, eff]);
  const teammateIds = HOME_OUTFIELD.filter((id) => id !== carrierId);
  const teammatePts = teammateIds.map((id) => eff[id]);

  const openCount = teammateIds.filter(
    (id) => !screeners.some((d) => isInShadow(ball, d, eff[id])),
  ).length;

  // Everything reads from the same live `eff` positions, so magnets, rings and
  // overlay lines move together with no transform to fall out of sync.
  const highlights = shadowHighlights(eff, showShadows);

  const applyFormation = (fid: string) => {
    const f = FORMATIONS.find((x) => x.id === fid) || FORMATIONS[0];
    setFormationId(fid);
    board.reset(f.positions);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Board */}
      <div className="lg:col-span-8 space-y-4">
        <PitchBoard boardRef={boardRef}>
          {showChannels && <FiveChannels />}
          {showBlock && <BlockZones />}
          {showShadows && (
            <ShadowEngine ball={ball} defenders={defenderPts} teammates={teammatePts} />
          )}
          {ALL_IDS.map((id) => {
            const kind = id === 'ball' ? 'ball' : id.startsWith('home_') ? 'home' : 'away';
            return (
              <Magnet
                key={id}
                id={id}
                pos={eff[id]}
                kind={kind}
                label={id === 'ball' ? undefined : numberOf(id)}
                highlight={highlights[id] ?? null}
                draggable
                boardRef={boardRef}
                onDragLive={board.onDragLive}
                onDragCommit={board.onDragCommit}
              />
            );
          })}
        </PitchBoard>

        {/* Legend + live read-out */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
          <div className="flex items-center gap-4 text-neutral-400">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-sky-500 border border-white" /> Attacking</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-rose-600 border border-white" /> Defending</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-white" /> Ball</span>
          </div>
          {showShadows && (
            <span className="text-neutral-300">
              <span className="text-emerald-400 font-bold">{openCount}</span>
              <span className="text-neutral-500"> / {teammateIds.length}</span> forward passes open
            </span>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="lg:col-span-4 space-y-5">
        <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-2xl space-y-4">
          <div className="flex items-center gap-2">
            <Hand className="w-4 h-4 text-gold-500" />
            <h4 className="text-sm font-display font-bold text-white">The Magnet Board</h4>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed font-light">
            Just like a coach in the dressing room — drag any player or the ball. The
            ball-carrier (gold ring) and the live passing map update as you move.
          </p>

          <div className="space-y-2">
            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Visual Layers</span>
            <div className="grid grid-cols-1 gap-2">
              <ToggleChip active={showShadows} onClick={() => setShowShadows((v) => !v)} icon={<Spline className="w-3.5 h-3.5" />} label="Cover Shadows & Lanes" />
              <ToggleChip active={showChannels} onClick={() => setShowChannels((v) => !v)} icon={<Grid3x3 className="w-3.5 h-3.5" />} label="5 Channels / Half-Spaces" />
              <ToggleChip active={showBlock} onClick={() => setShowBlock((v) => !v)} icon={<ShieldHalf className="w-3.5 h-3.5" />} label="Defensive Block Zones" />
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Formation Presets</span>
            <div className="grid grid-cols-1 gap-2">
              {FORMATIONS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => applyFormation(f.id)}
                  className={`text-left px-3 py-2 rounded-xl border text-xs cursor-pointer transition-all ${
                    formationId === f.id
                      ? 'bg-neutral-950 border-gold-500/60 text-white'
                      : 'bg-neutral-950/50 border-neutral-800 hover:border-neutral-700 text-neutral-400'
                  }`}
                >
                  <span className="font-display font-bold block text-white">{f.name}</span>
                  <span className="text-[10px] text-neutral-500 font-mono">{f.note}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => applyFormation(formationId)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white text-xs font-semibold cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Board
          </button>
        </div>

        <div className="p-4 bg-gold-500/5 border border-gold-500/15 rounded-2xl flex items-start gap-2.5">
          <Eye className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
          <p className="text-[11px] text-gold-200/80 leading-relaxed font-light">
            <strong className="text-gold-400">Try this:</strong> drag a red defender into the lane between
            the ball and a blue teammate. Watch that passing line snap from green to red — that's a
            <span className="text-white font-medium"> cover shadow</span> blocking the pass.
          </p>
        </div>
      </div>
    </div>
  );
}

function ToggleChip({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
        active
          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
          : 'bg-neutral-950/50 border-neutral-800 hover:border-neutral-700 text-neutral-400'
      }`}
    >
      <span className={active ? 'text-emerald-400' : 'text-neutral-500'}>{icon}</span>
      {label}
      <span
        className={`ml-auto w-7 h-4 rounded-full relative transition-colors ${
          active ? 'bg-emerald-500/60' : 'bg-neutral-700'
        }`}
      >
        <span
          className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${
            active ? 'left-3.5' : 'left-0.5'
          }`}
        />
      </span>
    </button>
  );
}

/* ============================================================ */
/*  PANEL 2 — Off-Ball Concepts (the tactical lens lessons)     */
/* ============================================================ */

const CATEGORY_COLORS: Record<string, string> = {
  Spatial: 'bg-gold-500/10 text-gold-400 border-gold-500/25',
  Defensive: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Pressing: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Movement: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
};

function ConceptsPanel() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState(CONCEPTS[0].id);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const concept: Concept = CONCEPTS.find((c) => c.id === activeId) || CONCEPTS[0];
  const step = concept.steps[currentStep];
  const pos = step.positions;

  // Reset to the recognisable opening shape whenever the lesson changes.
  useEffect(() => {
    setCurrentStep(0);
    setIsAutoPlaying(false);
  }, [activeId]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(
      () => setCurrentStep((prev) => (prev + 1) % concept.steps.length),
      4200,
    );
    return () => clearInterval(timer);
  }, [isAutoPlaying, concept.steps.length]);

  const goNext = () => {
    setIsAutoPlaying(false);
    setCurrentStep((p) => (p + 1) % concept.steps.length);
  };
  const goPrev = () => {
    setIsAutoPlaying(false);
    setCurrentStep((p) => (p - 1 + concept.steps.length) % concept.steps.length);
  };

  // Overlay wiring for the current step (computed from this step's static positions).
  const overlay = step.overlay;
  const shadowSpec = overlay && overlay.kind === 'shadow' ? overlay : null;
  const shadowDefenders = shadowSpec ? shadowSpec.defenders.map((id) => pos[id]) : [];
  const shadowTeammates = shadowSpec ? shadowSpec.teammates.map((id) => pos[id]) : [];

  const highlightFor = (id: PlayerId): 'open' | 'blocked' | 'focus' | null => {
    if (!shadowSpec) return null;
    if (shadowSpec.teammates.includes(id)) {
      return shadowDefenders.some((d) => isInShadow(pos.ball, d, pos[id])) ? 'blocked' : 'open';
    }
    if (shadowSpec.defenders.includes(id)) return 'focus';
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Lesson selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {CONCEPTS.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveId(c.id)}
            className={`p-3 rounded-2xl flex flex-col items-start text-left gap-1.5 border cursor-pointer transition-all ${
              activeId === c.id
                ? 'bg-neutral-900 border-gold-500 shadow-lg shadow-gold-500/10'
                : 'bg-neutral-950 hover:bg-neutral-900 border-neutral-850 hover:border-neutral-750'
            }`}
          >
            <span className={`text-[9px] px-2 py-0.5 rounded-full font-mono uppercase tracking-wider border ${CATEGORY_COLORS[c.category]}`}>
              {c.category}
            </span>
            <span className="text-xs font-display font-bold text-white leading-tight">{c.title}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Board */}
        <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 rounded-3xl p-5 sm:p-6 flex flex-col gap-5">
          {/* control header */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-neutral-800/80 pb-4">
            <div>
              <span className="text-[10px] text-neutral-500 font-mono block">{concept.shapes}</span>
              <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-emerald-400" /> {step.label}
              </h4>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={goPrev} className="p-1.5 rounded-lg bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white cursor-pointer transition-colors" title="Previous step">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsAutoPlaying((v) => !v)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs leading-none cursor-pointer transition-all ${
                  isAutoPlaying
                    ? 'bg-amber-500 text-neutral-950 font-black shadow-md shadow-amber-500/20'
                    : 'bg-gold-600 hover:bg-gold-700 text-neutral-950 font-extrabold shadow-lg shadow-gold-600/10'
                }`}
              >
                {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isAutoPlaying ? 'PAUSE' : 'PLAY'}
              </button>
              <button onClick={goNext} className="p-1.5 rounded-lg bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white cursor-pointer transition-colors" title="Next step">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <PitchBoard boardRef={boardRef}>
            {overlay?.kind === 'channels' && <FiveChannels />}
            {overlay?.kind === 'block' && <BlockZones />}
            {overlay?.kind === 'custom' && overlay.render()}
            {shadowSpec && (
              <ShadowEngine ball={pos.ball} defenders={shadowDefenders} teammates={shadowTeammates} />
            )}
            {ALL_IDS.map((id) => {
              const kind = id === 'ball' ? 'ball' : id.startsWith('home_') ? 'home' : 'away';
              return (
                <Magnet
                  key={id}
                  pos={pos[id]}
                  kind={kind}
                  label={id === 'ball' ? undefined : numberOf(id)}
                  highlight={highlightFor(id)}
                />
              );
            })}
          </PitchBoard>

          {/* step dots */}
          <div className="flex items-center justify-center gap-3">
            {concept.steps.map((s, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentStep(idx);
                }}
                className={`px-3.5 py-1.5 rounded-full font-mono text-xs cursor-pointer transition-all ${
                  currentStep === idx
                    ? 'bg-gold-600 text-neutral-950 font-bold border border-gold-600'
                    : 'bg-neutral-950 hover:bg-neutral-800 text-neutral-450 border border-neutral-850'
                }`}
                title={s.label}
              >
                Step {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Explanation */}
        <div className="lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            <div className="space-y-2">
              <span className={`text-[9px] px-2 py-0.5 rounded-full font-mono uppercase tracking-wider border inline-block ${CATEGORY_COLORS[concept.category]}`}>
                Lesson {concept.num} · {concept.category}
              </span>
              <h3 className="font-display font-black text-2xl text-white leading-tight">{concept.title}</h3>
              <p className="text-sm text-gold-400/90 font-light italic">{concept.summary}</p>
            </div>

            {/* current step narration */}
            <div className="p-4 bg-neutral-950/80 rounded-2xl border border-neutral-850 space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase text-gold-500 tracking-wider">{step.label}</span>
              <p className="text-xs text-neutral-300 leading-relaxed">{step.caption}</p>
            </div>

            <div className="p-4 bg-neutral-950/80 rounded-2xl border border-neutral-850 space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase text-emerald-400 tracking-wider flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" /> What To Watch For
              </span>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{concept.watchFor}</p>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono text-white tracking-widest uppercase font-bold flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-gold-500" /> Pub-Ready Quote
            </span>
            <p className="text-xs text-neutral-300 font-mono italic leading-relaxed bg-neutral-950 p-4 border border-dashed border-neutral-800 rounded-xl">
              {concept.pubQuote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================ */
/*  PANEL 3 — World Cup Masterclasses (stepped playbacks)       */
/* ============================================================ */

const jerseyClass = (teamName: string): string => {
  if (teamName.includes('Morocco')) return 'bg-rose-700 border-emerald-400 text-emerald-100';
  if (teamName.includes('Spain')) return 'bg-red-600 border-amber-400 text-amber-100';
  if (teamName.includes('Japan')) return 'bg-blue-800 border-white text-white';
  if (teamName.includes('Netherlands')) return 'bg-orange-500 border-neutral-900 text-neutral-900';
  if (teamName.includes('Germany')) return 'bg-neutral-100 border-neutral-900 text-neutral-900';
  if (teamName.includes('Argentina')) return 'bg-sky-400 border-white text-neutral-900';
  return 'bg-blue-600 border-white text-white';
};

const masterCategoryColor = (category: string) =>
  category === 'Defensive'
    ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
    : category === 'Pressing'
    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
    : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';

function MasterclassPanel() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [activeTab, setActiveTab] = useState(MASTERCLASSES[0].id);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const concept: Masterclass = MASTERCLASSES.find((c) => c.id === activeTab) || MASTERCLASSES[0];
  const step = concept.steps[currentStep];

  useEffect(() => {
    setIsAutoPlaying(false);
    setCurrentStep(0);
  }, [activeTab]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(
      () => setCurrentStep((prev) => (prev + 1) % concept.steps.length),
      4200,
    );
    return () => clearInterval(timer);
  }, [isAutoPlaying, concept.steps.length]);

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentStep((prev) => (prev + 1) % concept.steps.length);
  };
  const handlePrev = () => {
    setIsAutoPlaying(false);
    setCurrentStep((prev) => (prev - 1 + concept.steps.length) % concept.steps.length);
  };

  const teamAClass = jerseyClass(concept.teamAName);
  const teamBClass = jerseyClass(concept.teamBName);

  return (
    <div className="space-y-8">
      {/* Masterclass selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {MASTERCLASSES.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveTab(c.id)}
            className={`p-4 rounded-2xl flex flex-col items-center text-center border cursor-pointer transition-all ${
              activeTab === c.id
                ? 'bg-neutral-900 border-gold-500 shadow-xl shadow-gold-500/10'
                : 'bg-neutral-950 hover:bg-neutral-900 border-neutral-850 hover:border-neutral-750'
            }`}
          >
            <span className={`text-[9px] px-2 py-0.5 rounded-full font-mono uppercase tracking-wider border mb-1.5 ${masterCategoryColor(c.category)}`}>
              {c.category}
            </span>
            <span className="text-sm font-display font-extrabold text-white leading-tight">{c.name}</span>
            <span className="text-[10px] text-gold-500 font-mono uppercase tracking-wider mt-1">
              {c.nation} • {c.year}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Board */}
        <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 rounded-3xl p-5 sm:p-6 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-neutral-800/80 pb-4">
            <div>
              <span className="text-[10px] text-neutral-500 font-mono block">TACTICAL FIELD GRID</span>
              <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Brain className="w-4 h-4 text-emerald-400" /> {step.title}
              </h4>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={handlePrev} className="p-1.5 rounded-lg bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white cursor-pointer transition-colors" title="Previous Step">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsAutoPlaying((v) => !v)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs leading-none cursor-pointer transition-all ${
                  isAutoPlaying
                    ? 'bg-amber-500 text-neutral-950 font-black shadow-md shadow-amber-500/20'
                    : 'bg-gold-600 hover:bg-gold-700 text-neutral-950 font-extrabold shadow-lg shadow-gold-600/10'
                }`}
              >
                {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isAutoPlaying ? 'PAUSE' : 'AUTO PLAY'}
              </button>
              <button onClick={handleNext} className="p-1.5 rounded-lg bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white cursor-pointer transition-colors" title="Next Step">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <PitchBoard boardRef={boardRef}>
            {/* Team legend */}
            <div className="absolute top-2.5 left-2.5 z-30 flex items-center gap-1.5 bg-neutral-950/85 border border-neutral-800 px-2 py-1 rounded-md select-none pointer-events-none">
              <span className={`w-2.5 h-2.5 rounded-sm ${teamAClass}`} />
              <span className="text-white text-[10px] font-semibold">{concept.teamAName}</span>
            </div>
            <div className="absolute top-2.5 right-2.5 z-30 flex items-center gap-1.5 bg-neutral-950/85 border border-neutral-800 px-2 py-1 rounded-md select-none pointer-events-none">
              <span className={`w-2.5 h-2.5 rounded-sm ${teamBClass}`} />
              <span className="text-white text-[10px] font-semibold">{concept.teamBName}</span>
            </div>

            {step.defenders.map((p) => (
              <Magnet key={`a-${p.id}`} pos={{ x: p.x, y: p.y }} kind="home" colorClass={teamAClass} label={p.role} />
            ))}
            {step.attackers.map((p) => (
              <Magnet key={`b-${p.id}`} pos={{ x: p.x, y: p.y }} kind="away" colorClass={teamBClass} label={p.role} />
            ))}
            <Magnet pos={step.ball} kind="ball" />
          </PitchBoard>

          {/* Step dots */}
          <div className="flex items-center justify-center gap-3">
            {concept.steps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentStep(idx);
                }}
                className={`px-3.5 py-1.5 rounded-full font-mono text-xs cursor-pointer transition-all ${
                  currentStep === idx
                    ? 'bg-gold-600 text-neutral-950 font-bold border border-gold-600'
                    : 'bg-neutral-950 hover:bg-neutral-800 text-neutral-450 border border-neutral-850'
                }`}
              >
                Step {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Explanation */}
        <div className="lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-gold-500 uppercase tracking-widest block font-bold">{step.subtitle}</span>
              <h3 className="font-display font-black text-2xl text-white">{concept.subtitle}</h3>
            </div>

            <div className="p-4 bg-neutral-950/80 rounded-2xl border border-neutral-850 space-y-2.5">
              <div className="flex items-center gap-1.5">
                <Info className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono font-bold uppercase text-white tracking-wider">How This Plays Out:</span>
              </div>
              <p className="text-xs text-neutral-350 leading-relaxed">{step.description}</p>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono text-gold-500 tracking-widest uppercase block font-bold">💬 Noob-Friendly Translation:</span>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{concept.noobTranslation}</p>
            </div>

            <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-850">
              <span className="text-xs font-mono text-white tracking-widest uppercase font-bold mb-1.5 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-gold-500" /> Tactical Nerve Core:
              </span>
              <p className="text-xs text-neutral-400 leading-relaxed">{concept.tacticalNerve}</p>
            </div>
          </div>

          <div className="pt-6 border-t border-neutral-850 mt-6 space-y-3">
            <span className="text-xs font-mono text-white tracking-widest uppercase font-bold flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-emerald-400" /> Pub-Ready Talk-Smart Quote:
            </span>
            <p className="text-xs text-neutral-300 font-mono italic leading-relaxed bg-neutral-950 p-4 border border-dashed border-neutral-800 rounded-xl">
              {concept.idealWatchPartyQuote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================== Section shell ============================= */

export default function TacticsBoard() {
  const [mode, setMode] = useState<Mode>('whiteboard');

  return (
    <section id="tactics-school" className="py-24 bg-neutral-950 relative overflow-hidden border-t border-b border-neutral-900">
      <div className="absolute top-1/3 left-1/4 w-[420px] h-[420px] bg-emerald-700/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] bg-gold-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-mono tracking-widest text-gold-500 uppercase bg-gold-500/10 border border-gold-500/20 px-4 py-1.5 rounded-full inline-block">
            🧠 The Tactical Whiteboard
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white">
            See The Game, Not Just The Ball
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-light">
            Casual fans watch the ball. The people who really understand football watch the
            <span className="text-white font-medium"> space</span> — the runs, the shadows, the traps that
            happen away from it. Grab the magnets and start seeing it for yourself.
          </p>
        </div>

        {/* Mode switcher */}
        <div className="flex flex-col items-center gap-3 mb-12">
          <div className="inline-flex flex-wrap justify-center gap-2 p-1.5 bg-neutral-900 border border-neutral-800 rounded-2xl">
            {MODES.map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-display font-bold cursor-pointer transition-all ${
                  mode === m.id
                    ? 'bg-gold-600 text-neutral-950 shadow-lg shadow-gold-600/20'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-850'
                }`}
              >
                {m.icon}
                {m.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-neutral-500 font-mono">
            {MODES.find((m) => m.id === mode)?.blurb}
          </p>
        </div>

        {/* Active panel */}
        {mode === 'whiteboard' && <WhiteboardPanel />}
        {mode === 'concepts' && <ConceptsPanel />}
        {mode === 'masterclass' && <MasterclassPanel />}
      </div>
    </section>
  );
}
