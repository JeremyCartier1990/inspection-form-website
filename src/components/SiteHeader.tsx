import Link from "next/link";
import { BrandMark } from "./BrandMark";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/80 bg-[#f3efe7]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex min-h-11 items-center gap-2">
          <BrandMark />
          <span className="font-heading text-base font-semibold tracking-tight text-primary sm:text-lg">
            Home Coverage Checker
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <span className="hidden rounded-full bg-trust-soft px-3 py-1 text-sm font-semibold text-trust sm:inline-flex">
            Free California check
          </span>
          <Link
            href="/#checker"
            className="hidden min-h-11 items-center rounded-full bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover sm:inline-flex"
          >
            Start
          </Link>
        </div>
      </div>
    </header>
  );
}
