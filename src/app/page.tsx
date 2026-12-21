import { CoverageFunnel } from "@/components/CoverageFunnel";
import { HowItWorks } from "@/components/HowItWorks";
import { LandingSections } from "@/components/LandingSections";

export default function HomePage() {
  return (
    <>
      <CoverageFunnel />
      <HowItWorks />
      <LandingSections />
    </>
  );
}
