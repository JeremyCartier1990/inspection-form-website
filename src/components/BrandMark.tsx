export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="12" fill="#122033" />
      <path d="M8 20 L20 9 L32 20 V31 H8 Z" fill="#f3efe7" />
      <path d="M16 31 V22 H24 V31" fill="#d4532b" />
      <path d="M20 14.5 L24.5 19 H15.5 Z" fill="#0e7c74" />
    </svg>
  );
}
