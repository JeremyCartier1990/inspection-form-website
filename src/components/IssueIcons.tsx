import type { ReactNode } from "react";
import type { IssueType } from "@/lib/types";

type IconProps = { className?: string };

const Frame = ({ className, children }: IconProps & { children: ReactNode }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden
    className={className}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

export const LeakIssueIcon = ({ className }: IconProps) => (
  <Frame className={className}>
    <path d="M24 8c6 8 12 13.2 12 20a12 12 0 1 1-24 0c0-6.8 6-12 12-20Z" fill="#d7eef0" stroke="#0e7c74" strokeWidth="2.2" />
    <path d="M24 22c2.4 3.2 4.6 5.2 4.6 8a4.6 4.6 0 1 1-9.2 0c0-2.8 2.2-4.8 4.6-8Z" fill="#0e7c74" />
  </Frame>
);

export const MoldIssueIcon = ({ className }: IconProps) => (
  <Frame className={className}>
    <rect x="8" y="10" width="32" height="28" rx="4" fill="#eef3ea" stroke="#3d4a3a" strokeWidth="2.2" />
    <circle cx="18" cy="22" r="5" fill="#3d4a3a" />
    <circle cx="27" cy="26" r="4" fill="#4d5c48" />
    <circle cx="22" cy="31" r="3.2" fill="#2f3a2d" />
    <circle cx="32" cy="20" r="3.4" fill="#3d4a3a" />
  </Frame>
);

export const AsbestosIssueIcon = ({ className }: IconProps) => (
  <Frame className={className}>
    <rect x="8" y="9" width="32" height="14" rx="2" fill="#efe6d8" stroke="#122033" strokeWidth="2" />
    <path d="M13 14h4M21 14h4M29 14h4M17 19h4M25 19h4M33 19h4" stroke="#8a6a45" strokeWidth="2" />
    <rect x="12" y="28" width="24" height="10" rx="5" fill="#f7f1e8" stroke="#122033" strokeWidth="2" />
    <path d="M18 28v10M24 28v10M30 28v10" stroke="#8a6a45" strokeWidth="1.6" />
  </Frame>
);

export const MushroomIssueIcon = ({ className }: IconProps) => (
  <Frame className={className}>
    <path d="M10 24c0-8 6.2-14 14-14s14 6 14 14H10Z" fill="#f3d2c2" stroke="#c4512c" strokeWidth="2.2" />
    <path d="M21 24v12h6V24" fill="#f7f1e8" stroke="#122033" strokeWidth="2" />
    <path d="M14 36h20" stroke="#122033" strokeWidth="2.2" />
    <circle cx="18" cy="20" r="1.6" fill="#c4512c" />
    <circle cx="27" cy="17" r="1.8" fill="#c4512c" />
  </Frame>
);

export const FoundationIssueIcon = ({ className }: IconProps) => (
  <Frame className={className}>
    <path d="M8 22 24 10l16 12v16H8V22Z" fill="#eef3f7" stroke="#122033" strokeWidth="2.2" />
    <path d="M8 38h32" stroke="#122033" strokeWidth="2.2" />
    <path d="M18 22v8M30 22v8" stroke="#122033" strokeWidth="2" />
    <path d="M20 38 23 30l-2-4 4-6" stroke="#c4512c" strokeWidth="2.2" />
  </Frame>
);

export const OtherIssueIcon = ({ className }: IconProps) => (
  <Frame className={className}>
    <rect x="12" y="8" width="24" height="32" rx="3" fill="#eef3f7" stroke="#122033" strokeWidth="2.2" />
    <path d="M18 16h12M18 22h12M18 28h8" stroke="#122033" strokeWidth="2" />
    <circle cx="32" cy="32" r="7" fill="#e4f4f2" stroke="#0e7c74" strokeWidth="2.2" />
    <path d="M37 37.5 41 42" stroke="#0e7c74" strokeWidth="2.4" />
  </Frame>
);

export const ISSUE_ICONS: Record<IssueType, (props: IconProps) => ReactNode> = {
  leaks: LeakIssueIcon,
  mold: MoldIssueIcon,
  asbestos: AsbestosIssueIcon,
  mushroom: MushroomIssueIcon,
  seismic: FoundationIssueIcon,
  other: OtherIssueIcon,
};
