import Link from "next/link";
import { BrandMark } from "./BrandMark";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex min-h-11 items-center gap-2">
          <BrandMark />
          <span className="font-heading text-base font-semibold tracking-tight text-primary sm:text-lg">
            Home Coverage Checker
          </span>
        </Link>
        <Link
          href="/#checker"
          className="hidden min-h-11 items-center rounded-full bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover sm:inline-flex"
        >
          See My Coverage and Programs
        </Link>
      </div>
    </header>
  );
}
