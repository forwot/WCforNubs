import { motion } from 'motion/react';
import React, { ReactNode, useRef, useState } from 'react';

/* =========================================================================
   Pitch.tsx — Shared tactical board primitives + geometry engine.
   Adapted and expanded from the "Beautiful Game: Tactical Lens" pitch,
   restyled into the WCfornubs gold/emerald design language and extended
   with a live cover-shadow / passing-lane geometry engine so concepts can
   be felt in real time as magnets are dragged around the board.
   ========================================================================= */

export interface Pt {
  x: number; // 0-100, left -> right (% of board width)
  y: number; // 0-100, top -> bottom (% of board height)
}

export type Team = 'home' | 'away';
export type PlayerId = `home_${number}` | `away_${number}` | 'ball';

/* ----------------------------- Vector helpers ---------------------------- */

const sub = (a: Pt, b: Pt): Pt => ({ x: a.x - b.x, y: a.y - b.y });
const len = (a: Pt): number => Math.hypot(a.x, a.y);
const norm = (a: Pt): Pt => {
  const l = len(a) || 1;
  return { x: a.x / l, y: a.y / l };
};
const dot = (a: Pt, b: Pt): number => a.x * b.x + a.y * b.y;
const rotate = (a: Pt, deg: number): Pt => {
  const r = (deg * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return { x: a.x * c - a.y * s, y: a.x * s + a.y * c };
};
export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * The angular half-width (degrees) of a defender's cover shadow as seen
 * from the ball. Closer defenders block a wider slice of passing angles.
 */
const shadowHalfAngle = (dist: number): number =>
  clamp((Math.atan2(3.2, Math.max(dist, 1)) * 180) / Math.PI, 5, 26);

/**
 * Build the trapezoid polygon describing the area "behind" a defender that
 * the ball-carrier cannot pass into — the classic cover shadow. Returned as
 * an SVG points string in 0-100 board space.
 */
export const coverShadowPoints = (ball: Pt, defender: Pt, reach = 170): string => {
  const v = sub(defender, ball);
  const dist = len(v) || 1;
  const dir = norm(v);
  const half = shadowHalfAngle(dist);
  const dl = rotate(dir, half);
  const dr = rotate(dir, -half);
  // near edge sits at the defender, far edge runs off the pitch
  const nearL = { x: ball.x + dl.x * dist, y: ball.y + dl.y * dist };
  const nearR = { x: ball.x + dr.x * dist, y: ball.y + dr.y * dist };
  const farL = { x: ball.x + dl.x * reach, y: ball.y + dl.y * reach };
  const farR = { x: ball.x + dr.x * reach, y: ball.y + dr.y * reach };
  return [nearL, farL, farR, nearR].map((p) => `${p.x},${p.y}`).join(' ');
};

/** Is point `p` swallowed by `defender`'s cover shadow relative to the ball? */
export const isInShadow = (ball: Pt, defender: Pt, p: Pt): boolean => {
  const v = sub(defender, ball);
  const dist = len(v) || 1;
  const dir = norm(v);
  const vp = sub(p, ball);
  const proj = dot(vp, dir);
  if (proj < dist * 0.9) return false; // in front of / level with the defender
  const ang = (Math.acos(clamp(dot(norm(vp), dir), -1, 1)) * 180) / Math.PI;
  return ang <= shadowHalfAngle(dist);
};

/** Nearest `k` defenders to the ball — the ones actually screening lanes. */
export const nearestDefenders = (ball: Pt, defenders: Pt[], k: number): Pt[] =>
  [...defenders]
    .sort((a, b) => len(sub(a, ball)) - len(sub(b, ball)))
    .slice(0, k);

/* ------------------------------- Pitch lines ----------------------------- */

export const PitchLines = () => (
  // 105m x 68m, scaled up for crisp markings
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none stroke-white/20 fill-transparent"
    viewBox="0 0 1050 680"
    preserveAspectRatio="none"
  >
    <rect x="22" y="22" width="1006" height="636" strokeWidth="3" />
    <line x1="525" y1="22" x2="525" y2="658" strokeWidth="3" />
    <circle cx="525" cy="340" r="91.5" strokeWidth="3" />
    <circle cx="525" cy="340" r="5" fill="rgba(255,255,255,0.5)" strokeWidth="0" />
    {/* Left box + arc */}
    <rect x="22" y="138.4" width="165" height="403.2" strokeWidth="3" />
    <rect x="22" y="248.4" width="55" height="183.2" strokeWidth="3" />
    <circle cx="135" cy="340" r="3" fill="rgba(255,255,255,0.5)" strokeWidth="0" />
    <path d="M 187 262 A 91.5 91.5 0 0 1 187 418" strokeWidth="3" />
    {/* Right box + arc */}
    <rect x="863" y="138.4" width="165" height="403.2" strokeWidth="3" />
    <rect x="973" y="248.4" width="55" height="183.2" strokeWidth="3" />
    <circle cx="915" cy="340" r="3" fill="rgba(255,255,255,0.5)" strokeWidth="0" />
    <path d="M 863 262 A 91.5 91.5 0 0 0 863 418" strokeWidth="3" />
  </svg>
);

/* --------------------------------- Magnet -------------------------------- */

export interface MagnetProps {
  id?: PlayerId;
  pos: Pt;
  label?: string;
  kind: Team | 'ball';
  /** Tailwind classes overriding the default team colour (used by masterclasses). */
  colorClass?: string;
  draggable?: boolean;
  boardRef?: React.RefObject<HTMLDivElement | null>;
  /** Stable callbacks (id-based) so memoised magnets don't re-render mid-drag. */
  onDragLive?: (id: PlayerId, p: Pt) => void;
  onDragCommit?: (id: PlayerId, p: Pt) => void;
  /** Visual state driven by the geometry engine. */
  highlight?: 'open' | 'blocked' | 'focus' | null;
}

const defaultColor = (kind: Team | 'ball') =>
  kind === 'home'
    ? 'bg-sky-500 border-white text-white'
    : kind === 'away'
    ? 'bg-rose-600 border-white text-white'
    : 'bg-white border-neutral-900 text-neutral-900';

const MagnetBase: React.FC<MagnetProps> = ({
  id,
  pos,
  label,
  kind,
  colorClass,
  draggable,
  boardRef,
  onDragLive,
  onDragCommit,
  highlight,
}) => {
  const isBall = kind === 'ball';
  const canDrag = !!draggable && !!id && !!boardRef;
  const [dragging, setDragging] = useState(false);
  // Captured once at pointer-down so the delta math can't drift while dragging.
  const start = useRef<{ px: number; py: number; ox: number; oy: number; rect: DOMRect } | null>(null);

  const posFromPointer = (clientX: number, clientY: number): Pt => {
    const s = start.current!;
    const dx = ((clientX - s.px) / s.rect.width) * 100;
    const dy = ((clientY - s.py) / s.rect.height) * 100;
    return { x: clamp(s.ox + dx, 2, 98), y: clamp(s.oy + dy, 3, 97) };
  };

  const handleDown = (e: React.PointerEvent) => {
    if (!canDrag) return;
    const rect = boardRef!.current?.getBoundingClientRect();
    if (!rect) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { px: e.clientX, py: e.clientY, ox: pos.x, oy: pos.y, rect };
    setDragging(true);
  };
  const handleMove = (e: React.PointerEvent) => {
    if (!dragging || !start.current) return;
    onDragLive?.(id!, posFromPointer(e.clientX, e.clientY));
  };
  const handleUp = (e: React.PointerEvent) => {
    if (!dragging || !start.current) return;
    const dropped = posFromPointer(e.clientX, e.clientY);
    start.current = null;
    setDragging(false);
    onDragCommit?.(id!, dropped);
  };

  const ring =
    highlight === 'open'
      ? 'ring-2 ring-emerald-400 ring-offset-1 ring-offset-emerald-950'
      : highlight === 'blocked'
      ? 'ring-2 ring-rose-400/80 ring-offset-1 ring-offset-emerald-950'
      : highlight === 'focus'
      ? 'ring-2 ring-gold-500 ring-offset-1 ring-offset-emerald-950'
      : '';

  return (
    <motion.div
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={handleUp}
      onPointerCancel={handleUp}
      // Single source of truth: position comes only from `left/top` (driven by
      // board state). The constant `-50%` translate centres the magnet on its
      // point — there is no drag-delta transform that could leak after release.
      animate={{ left: `${pos.x}%`, top: `${pos.y}%`, x: '-50%', y: '-50%', scale: dragging ? 1.16 : 1 }}
      transition={dragging ? { duration: 0 } : { type: 'tween', duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
      style={{ zIndex: dragging ? 50 : undefined }}
      className={`absolute z-20 flex items-center justify-center select-none touch-none font-sans font-extrabold shadow-[0_4px_10px_rgba(0,0,0,0.55)] ${
        isBall
          ? 'w-3.5 h-3.5 md:w-4 md:h-4 rounded-full text-[7px] z-30'
          : 'w-6 h-6 md:w-7 md:h-7 rounded-full text-[8px] md:text-[9px] border-2'
      } ${canDrag ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'} ${
        colorClass || defaultColor(kind)
      } ${ring}`}
    >
      {isBall ? '⚽' : label}
    </motion.div>
  );
};

// Memoised so a parent re-render during a drag (live overlay updates) does NOT
// re-render the magnet being dragged — that re-render is what made framer fight
// its own drag transform and send players "flying".
export const Magnet = React.memo(MagnetBase);

/* ------------------------------ SVG overlays ----------------------------- */

export const OverlaysContainer = ({ children }: { children: ReactNode }) => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none z-10"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
  >
    <defs>
      <marker id="tac-arrow" markerWidth="6" markerHeight="5" refX="4.5" refY="2.5" orient="auto">
        <polygon points="0 0, 6 2.5, 0 5" fill="currentColor" />
      </marker>
    </defs>
    {children}
  </svg>
);

/** Five vertical lanes with the two half-spaces highlighted in gold. */
export const FiveChannels = () => (
  <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
    {[20, 35, 65, 80].map((top) => (
      <div
        key={top}
        className="absolute left-0 right-0 border-t border-dashed border-white/15"
        style={{ top: `${top}%` }}
      />
    ))}
    {[
      { top: 20, label: 'Right Half-Space' },
      { top: 65, label: 'Left Half-Space' },
    ].map(({ top, label }) => (
      <div
        key={label}
        className="absolute left-0 right-0 bg-gold-500/10 flex items-center justify-center"
        style={{ top: `${top}%`, height: '15%' }}
      >
        <span className="font-mono text-gold-500/60 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em]">
          {label}
        </span>
      </div>
    ))}
  </div>
);

/** Live cover shadows for the defenders nearest the ball + lit pass options. */
export const ShadowEngine = ({
  ball,
  defenders,
  teammates,
}: {
  ball: Pt;
  defenders: Pt[];
  teammates?: Pt[];
}) => {
  const screeners = nearestDefenders(ball, defenders, 3);
  return (
    <OverlaysContainer>
      {screeners.map((d, i) => (
        <polygon key={i} points={coverShadowPoints(ball, d)} fill="rgba(2,6,23,0.42)" />
      ))}
      {teammates?.map((t, i) => {
        const blocked = screeners.some((d) => isInShadow(ball, d, t));
        return (
          <line
            key={i}
            x1={ball.x}
            y1={ball.y}
            x2={t.x}
            y2={t.y}
            stroke={blocked ? 'rgba(244,63,94,0.55)' : 'rgba(52,211,153,0.7)'}
            strokeWidth={0.5}
            strokeDasharray={blocked ? '1.4,1.4' : undefined}
            markerEnd="url(#tac-arrow)"
            style={{ color: blocked ? '#f43f5e' : '#34d399' }}
          />
        );
      })}
    </OverlaysContainer>
  );
};

/** Shade the central corridor a compact block protects, inviting play wide. */
export const BlockZones = () => (
  <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
    <div className="absolute top-0 bottom-0 left-[34%] right-[34%] bg-rose-500/12 border-x border-dashed border-rose-400/25 flex items-end justify-center pb-2">
      <span className="font-mono text-rose-300/70 text-[10px] font-bold uppercase tracking-widest">
        Central Lanes Locked
      </span>
    </div>
    <div className="absolute top-0 bottom-0 left-0 w-[18%] bg-emerald-400/8 flex items-center justify-center">
      <span className="font-mono text-emerald-300/50 text-[9px] font-bold uppercase tracking-widest rotate-90">
        Invited
      </span>
    </div>
    <div className="absolute top-0 bottom-0 right-0 w-[18%] bg-emerald-400/8 flex items-center justify-center">
      <span className="font-mono text-emerald-300/50 text-[9px] font-bold uppercase tracking-widest -rotate-90">
        Invited
      </span>
    </div>
  </div>
);

/* -------------------------------- The board ------------------------------ */

export const PitchBoard = ({
  children,
  boardRef,
}: {
  children: ReactNode;
  boardRef?: React.RefObject<HTMLDivElement | null>;
}) => (
  <div
    ref={boardRef}
    className="w-full max-w-4xl aspect-[105/68] relative rounded-2xl overflow-hidden mx-auto shadow-[0_24px_60px_rgba(0,0,0,0.6)] border border-emerald-700/40 ring-1 ring-white/5 bg-linear-to-b from-emerald-800 to-emerald-950 touch-none"
  >
    {/* mown grass stripes */}
    <div className="absolute inset-0 flex flex-col pointer-events-none opacity-[0.08]">
      {Array.from({ length: 14 }).map((_, i) => (
        <div key={i} className={`flex-1 w-full ${i % 2 === 0 ? 'bg-black' : 'bg-white'}`} />
      ))}
    </div>
    <PitchLines />
    {children}
  </div>
);
