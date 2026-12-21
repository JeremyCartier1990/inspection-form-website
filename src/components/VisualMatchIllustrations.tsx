import type { ReactNode } from "react";

type IllustrationProps = { className?: string };

const WARN = "#d4532b";
const WATER = "#0e7c74";
const MOLD = "#3d4a3a";

const Frame = ({ className, children }: IllustrationProps & { children: ReactNode }) => (
  <svg viewBox="0 0 160 90" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
    <g className="text-primary" stroke="currentColor" strokeWidth={2}>
      {children}
    </g>
  </svg>
);

export const CeilingWaterStain = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <rect x="16" y="10" width="128" height="70" rx="3" className="fill-card" />
    <ellipse cx="80" cy="42" rx="34" ry="18" fill="#d7c4a8" stroke={WARN} strokeWidth={2} />
    <ellipse cx="80" cy="42" rx="18" ry="9" fill="#c4a882" stroke={WARN} strokeWidth={1.5} />
    <path d="M28 22 h20 M112 22 h20 M28 68 h18" strokeWidth={1.5} opacity={0.35} />
  </Frame>
);

export const ActiveDrip = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <rect x="16" y="10" width="128" height="28" rx="2" className="fill-sand" />
    <path d="M80 38 v10" stroke={WATER} strokeWidth={2.5} />
    <path d="M80 50 q-6 8 0 12 q6 -4 0 -12 Z" fill={WATER} stroke={WATER} />
    <path d="M80 68 q-5 7 0 10 q5 -3 0 -10 Z" fill={WATER} stroke={WATER} opacity={0.7} />
    <ellipse cx="80" cy="82" rx="16" ry="4" stroke={WATER} strokeWidth={1.5} />
  </Frame>
);

export const DarkMoldPatches = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <rect x="18" y="10" width="124" height="70" rx="2" className="fill-card" />
    <circle cx="52" cy="36" r="12" fill={MOLD} opacity={0.85} />
    <circle cx="68" cy="48" r="9" fill={MOLD} opacity={0.7} />
    <circle cx="104" cy="40" r="14" fill={MOLD} opacity={0.8} />
    <circle cx="92" cy="58" r="8" fill={MOLD} opacity={0.65} />
    <path d="M30 70 h100" strokeWidth={1.5} opacity={0.3} />
  </Frame>
);

export const MushroomGrowth = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <rect x="22" y="58" width="116" height="18" rx="2" className="fill-sand" />
    <path d="M48 58 v-10" strokeWidth={3} />
    <ellipse cx="48" cy="42" rx="14" ry="8" fill={WARN} stroke={WARN} />
    <path d="M86 58 v-16" strokeWidth={3} />
    <ellipse cx="86" cy="34" rx="18" ry="10" fill="#b84320" stroke="#b84320" />
    <path d="M118 58 v-8" strokeWidth={3} />
    <ellipse cx="118" cy="46" rx="11" ry="7" fill={WARN} stroke={WARN} />
  </Frame>
);

export const TextureAndPipeWrap = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <rect x="16" y="10" width="128" height="34" rx="2" className="fill-sand" />
    <path d="M24 20 h8 M40 20 h8 M56 20 h8 M72 20 h8 M88 20 h8 M104 20 h8 M120 20 h8 M32 30 h8 M48 30 h8 M64 30 h8 M80 30 h8 M96 30 h8 M112 30 h8" strokeWidth={2} />
    <rect x="28" y="54" width="104" height="16" rx="8" className="fill-card" />
    <path d="M40 54 v16 M56 54 v16 M72 54 v16 M88 54 v16 M104 54 v16 M120 54 v16" strokeWidth={1.5} opacity={0.6} />
  </Frame>
);

export const DiagonalWallCrack = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <rect x="18" y="8" width="124" height="74" rx="2" className="fill-card" />
    <rect x="62" y="26" width="36" height="26" rx="1" className="fill-sand" />
    <polyline points="98,26 108,18 106,12 118,8" stroke={WARN} strokeWidth={2.5} />
    <polyline points="62,52 50,60 54,68 42,78" stroke={WARN} strokeWidth={2.5} />
  </Frame>
);

export const ConcreteSlabCrack = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <polygon points="18,28 142,28 154,70 6,70" className="fill-sand" />
    <line x1="6" y1="70" x2="154" y2="70" />
    <polyline points="70,28 76,40 68,50 78,62 72,70" stroke={WARN} strokeWidth={2.5} />
    <polyline points="108,28 102,42 110,54 104,70" stroke={WARN} strokeWidth={2} />
  </Frame>
);

export const CrawlSpaceMoisture = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <polyline points="36,42 36,24 80,8 124,24 124,42" className="fill-card" />
    <line x1="28" y1="42" x2="132" y2="42" strokeWidth={2.5} />
    <line x1="40" y1="42" x2="40" y2="68" />
    <line x1="80" y1="42" x2="80" y2="68" />
    <line x1="120" y1="42" x2="120" y2="68" />
    <line x1="16" y1="68" x2="144" y2="68" />
    <path d="M48 60 q8 -5 16 0 t16 0 t16 0 t16 0" stroke={WATER} strokeWidth={2} />
    <path d="M64 50 q-3 5 0 6 q3 -1 0 -6 Z M100 50 q-3 5 0 6 q3 -1 0 -6 Z" fill={WATER} stroke={WATER} />
  </Frame>
);
