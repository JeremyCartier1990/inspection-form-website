import { CoverageFunnel } from "@/components/CoverageFunnel";
import { HowItWorks } from "@/components/HowItWorks";
import { LandingSections } from "@/components/LandingSections";

export default function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pb-4 pt-8">
        <p className="inline-flex rounded-full bg-trust-soft px-3 py-1 text-sm font-semibold text-trust">
          In-house insurance broker + licensed California contractor
        </p>
        <h1 className="mt-4 max-w-3xl font-heading text-3xl font-semibold tracking-tight text-primary sm:text-5xl">
          Water, mold, or foundation trouble? See your coverage and programs.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          Home Coverage Checker is one California organization. Our licensed contractor, in-house
          insurance broker, and local program team work together under one roof to inspect the home,
          handle claims, and file eligible grant applications.
        </p>
        <a
          href="#checker"
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-accent px-5 font-semibold text-white hover:bg-accent-hover"
        >
          See My Coverage and Programs
        </a>
      </section>
      <CoverageFunnel />
      <HowItWorks />
      <LandingSections />
    </>
  );
}
