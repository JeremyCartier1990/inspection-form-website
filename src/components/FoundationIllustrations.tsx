// Line drawings for foundation warning signs, rethemed for Home Coverage Checker.
// Structure uses warm charcoal; the problem itself uses terracotta or teal.

import type { ReactNode } from "react";

type IllustrationProps = { className?: string };

const WARN = "#d4532b";
const WATER = "#0e7c74";

const Frame = ({ className, children }: IllustrationProps & { children: ReactNode }) => (
  <svg viewBox="0 0 160 90" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
    <g className="text-primary" stroke="currentColor" strokeWidth={2}>
      {children}
    </g>
  </svg>
);

/** Interior wall with a window and diagonal cracks off its corners. */
export const WallCracks = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <rect x="18" y="8" width="124" height="74" rx="2" className="fill-card" />
    <line x1="18" y1="72" x2="142" y2="72" strokeWidth={1.5} opacity={0.4} />
    <rect x="58" y="24" width="38" height="28" rx="1" className="fill-sand" />
    <line x1="77" y1="24" x2="77" y2="52" strokeWidth={1.5} />
    <line x1="58" y1="38" x2="96" y2="38" strokeWidth={1.5} />
    <polyline points="96,24 102,19 101,15 108,12 111,8" stroke={WARN} strokeWidth={2.5} />
    <polyline points="58,52 52,56 54,60 46,64 44,72" stroke={WARN} strokeWidth={2.5} />
    <polyline points="122,8 120,16 125,22 121,30" stroke={WARN} strokeWidth={2} />
  </Frame>
);

/** House sitting on a slab with a crack running through the concrete. */
export const SlabCracks = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <polyline points="42,48 42,26 80,10 118,26 118,48" className="fill-card" />
    <rect x="72" y="32" width="14" height="16" strokeWidth={1.5} />
    <polygon points="22,48 138,48 150,66 10,66" className="fill-sand" />
    <line x1="10" y1="66" x2="150" y2="66" />
    <line x1="4" y1="78" x2="156" y2="78" strokeWidth={1.5} opacity={0.4} strokeDasharray="4 4" />
    <polyline points="64,48 68,53 63,57 70,61 66,66" stroke={WARN} strokeWidth={2.5} />
    <polyline points="104,48 101,54 106,58 102,66" stroke={WARN} strokeWidth={2} />
  </Frame>
);

/** Room whose floor slopes away from level, with a ball rolling downhill. */
export const SlopingFloor = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <polyline points="20,10 20,74 140,60 140,10" className="fill-card" />
    <line x1="20" y1="60" x2="140" y2="60" strokeWidth={1.5} strokeDasharray="4 4" opacity={0.5} />
    <line x1="20" y1="74" x2="140" y2="60" stroke={WARN} strokeWidth={3} />
    <circle cx="38" cy="65" r="6" className="fill-sand" />
    <path d="M50 61 l14 -1.6 M52 66 l10 -1.2" stroke={WARN} strokeWidth={2} />
  </Frame>
);

/** Door that has racked out of square, leaving a wedge gap at the top. */
export const StickingDoor = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <rect x="52" y="8" width="56" height="76" rx="1" className="fill-card" />
    <polygon points="57,18 103,13 103,84 57,84" className="fill-sand" />
    <polygon points="57,13 103,13 57,18" fill={WARN} stroke={WARN} strokeWidth={1.5} />
    <circle cx="96" cy="50" r="2.5" fill="currentColor" />
    <line x1="20" y1="84" x2="140" y2="84" strokeWidth={1.5} opacity={0.4} />
    <path d="M118 40 q8 6 0 14" stroke={WARN} strokeWidth={2} />
    <path d="M42 40 q-8 6 0 14" stroke={WARN} strokeWidth={2} />
  </Frame>
);

/** Window frame pulling away from the wall and trim. */
export const WindowGaps = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <rect x="18" y="8" width="124" height="74" rx="2" className="fill-card" />
    <rect x="52" y="18" width="56" height="50" rx="1" strokeWidth={1.5} opacity={0.5} />
    <polygon points="56,22 106,18 106,66 56,68" className="fill-sand" />
    <line x1="81" y1="20" x2="81" y2="67" strokeWidth={1.5} />
    <line x1="56" y1="45" x2="106" y2="42" strokeWidth={1.5} />
    <line x1="52" y1="18" x2="56" y2="22" stroke={WARN} strokeWidth={2.5} />
    <line x1="52" y1="68" x2="56" y2="68" stroke={WARN} strokeWidth={2.5} />
    <polyline points="52,18 52,68" stroke={WARN} strokeWidth={3} />
    <path d="M40 43 h8 M44 39 l4 4 -4 4" stroke={WARN} strokeWidth={2} />
  </Frame>
);

/** Raised house with water pooling in the crawl space underneath. */
export const WaterUnderneath = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <polyline points="38,46 38,26 80,8 122,26 122,46" className="fill-card" />
    <line x1="30" y1="46" x2="130" y2="46" strokeWidth={2.5} />
    <line x1="40" y1="46" x2="40" y2="70" />
    <line x1="80" y1="46" x2="80" y2="70" />
    <line x1="120" y1="46" x2="120" y2="70" />
    <line x1="14" y1="70" x2="146" y2="70" />
    <path d="M46 64 q6 -4 12 0 t12 0 M88 64 q6 -4 12 0 t12 0" stroke={WATER} strokeWidth={2} />
    <path d="M60 52 q-3 5 0 6 q3 -1 0 -6 Z M100 52 q-3 5 0 6 q3 -1 0 -6 Z" fill={WATER} stroke={WATER} strokeWidth={1.5} />
    <path d="M30 78 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" stroke={WATER} strokeWidth={1.5} opacity={0.6} />
  </Frame>
);

/** Inspection clipboard with a magnifying glass. */
export const InspectionChecklist = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <rect x="46" y="12" width="52" height="70" rx="4" className="fill-card" />
    <rect x="60" y="7" width="24" height="10" rx="2" className="fill-sand" />
    <path d="M54 32 l3 3 6 -6 M54 48 l3 3 6 -6 M54 64 l3 3 6 -6" className="text-trust" stroke="currentColor" strokeWidth={2.5} />
    <line x1="70" y1="32" x2="90" y2="32" strokeWidth={1.5} />
    <line x1="70" y1="48" x2="90" y2="48" strokeWidth={1.5} />
    <line x1="70" y1="64" x2="86" y2="64" strokeWidth={1.5} />
    <circle cx="112" cy="54" r="12" className="fill-sand" strokeWidth={2.5} />
    <line x1="121" y1="63" x2="132" y2="74" strokeWidth={4} />
  </Frame>
);

const Ground = () => (
  <>
    <line x1="6" y1="56" x2="154" y2="56" />
    <path d="M14 64 l6 -4 M34 70 l6 -4 M120 64 l6 -4 M140 72 l6 -4 M28 80 l6 -4 M130 82 l6 -4" strokeWidth={1.5} opacity={0.35} />
  </>
);

const House = ({ base }: { base: number }) => (
  <>
    <polyline points={`46,${base} 46,${base - 24} 80,${base - 40} 114,${base - 24} 114,${base}`} className="fill-card" />
    <rect x="73" y={base - 16} width="14" height="16" strokeWidth={1.5} />
  </>
);

export const SlabFoundation = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <Ground />
    <House base={50} />
    <rect x="40" y="50" width="80" height="9" className="fill-sand" strokeWidth={2.5} />
  </Frame>
);

export const RaisedFoundation = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <Ground />
    <House base={38} />
    <line x1="40" y1="38" x2="120" y2="38" strokeWidth={2.5} />
    <rect x="44" y="38" width="72" height="18" className="fill-sand" strokeWidth={1.5} strokeDasharray="3 3" />
    <line x1="46" y1="38" x2="46" y2="60" strokeWidth={3} />
    <line x1="80" y1="38" x2="80" y2="60" strokeWidth={3} />
    <line x1="114" y1="38" x2="114" y2="60" strokeWidth={3} />
  </Frame>
);

export const BasementFoundation = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <line x1="6" y1="40" x2="154" y2="40" />
    <path d="M14 50 l6 -4 M20 72 l6 -4 M134 52 l6 -4 M140 76 l6 -4" strokeWidth={1.5} opacity={0.35} />
    <House base={40} />
    <rect x="46" y="40" width="68" height="40" className="fill-sand" strokeWidth={2.5} />
    <rect x="56" y="46" width="16" height="9" strokeWidth={1.5} />
    <line x1="92" y1="80" x2="108" y2="64" strokeWidth={1.5} />
    <path d="M92 80 h4 v-4 h4 v-4 h4 v-4 h4" strokeWidth={1.5} />
  </Frame>
);

export const UnknownFoundation = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <Ground />
    <House base={50} />
    <rect x="40" y="50" width="80" height="34" rx="2" className="fill-sand" strokeDasharray="4 4" strokeWidth={1.5} />
    <path d="M74 62 q0 -6 6 -6 q6 0 6 5 q0 4 -6 6 v3" strokeWidth={2.5} />
    <circle cx="80" cy="78" r="1.5" fill="currentColor" />
  </Frame>
);
