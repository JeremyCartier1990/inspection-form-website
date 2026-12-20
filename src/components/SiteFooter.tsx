import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-primary text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-heading text-lg font-semibold">Home Coverage Checker</p>
          <p className="mt-2 max-w-md text-sm text-white/80">
            One California organization: licensed contractor, in-house insurance broker, and local
            program team working under one roof.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/privacy" className="min-h-11 inline-flex items-center underline-offset-4 hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms" className="min-h-11 inline-flex items-center underline-offset-4 hover:underline">
            Terms of Use
          </Link>
        </div>
      </div>
    </footer>
  );
}
