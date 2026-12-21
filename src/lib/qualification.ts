import { issueNoun, primaryIssue } from "./funnel";
import type { LeadFormState } from "./types";

export type ProgramCard = {
  id: string;
  name: string;
  amount: string;
  reason: string;
};

export type CoverageNote = {
  title: string;
  body: string;
  tone: "strong" | "gap" | "info";
};

export type QualificationResult = {
  headline: string;
  notes: CoverageNote[];
  programs: ProgramCard[];
  programPromise: string;
  eligibilityNote: string;
};

const PROGRAM_PROMISE =
  "Our team verifies your exact qualification and handles all program applications for you. You do not have to chase paperwork across separate offices.";

const ELIGIBILITY_NOTE =
  "Final eligibility depends on inspection findings and a review of your policy and program rules. This checker is a starting point, not a coverage or grant decision.";

function isSenior(form: LeadFormState) {
  return form.seniorStatus === "senior" || form.seniorStatus === "both";
}

function isIncome(form: LeadFormState) {
  return form.seniorStatus === "income" || form.seniorStatus === "both";
}

function hasWaterIssue(form: LeadFormState) {
  return (
    form.issues.includes("leaks") ||
    form.issues.includes("mold") ||
    form.visualMatches.includes("ceiling-water-stain") ||
    form.visualMatches.includes("active-drip") ||
    form.visualMatches.includes("crawl-space-moisture")
  );
}

export function qualifyLead(form: LeadFormState): QualificationResult {
  const notes: CoverageNote[] = [];
  const programs: ProgramCard[] = [];
  const ho = form.policies.includes("ho3-ho5");
  const fairDic = form.policies.includes("fair-with-dic");
  const fairNoDic = form.policies.includes("fair-without-dic");
  const earthquake = form.policies.includes("earthquake");
  const sudden = form.issueStart === "sudden";
  const water = hasWaterIssue(form);

  if ((ho || fairDic) && sudden && water) {
    notes.push({
      title: "Strong claim potential for sudden water loss",
      body: fairDic
        ? "A sudden water event on a California FAIR Plan paired with a DIC policy often has a path for covered water damage. Our in-house insurance broker reviews the FAIR Plan and DIC together as one claim file."
        : "Sudden water loss on a standard HO-3 or HO-5 policy is one of the clearer claim paths. Our in-house insurance broker reviews the policy, documents the loss, and handles the claim with you.",
      tone: "strong",
    });
  } else if ((ho || fairDic) && water) {
    notes.push({
      title: "Water damage needs a cause-of-loss review",
      body: "Coverage usually turns on whether the water loss was sudden or gradual. Our in-house insurance broker reviews the policy language against what the inspection finds.",
      tone: "info",
    });
  }

  if (fairNoDic && water) {
    notes.push({
      title: "Water coverage gap flagged",
      body: "A California FAIR Plan without a DIC policy typically leaves a water-damage gap. We flag that gap up front and still inspect the home, document the damage, and look at every program that may help.",
      tone: "gap",
    });
  }

  if (form.issues.includes("mold") || form.visualMatches.includes("dark-mold-patches")) {
    notes.push({
      title: "Mold is often a sublimit, not a full rebuild",
      body: "When mold is tied to a covered sudden water loss, many policies cap mold at about $5,000–$10,000. We document the moisture source so the claim and any remaining repair plan stay honest.",
      tone: "info",
    });
  }

  if (form.issues.includes("seismic") || form.issues.includes("asbestos") || form.issues.includes("mushroom")) {
    notes.push({
      title: "Inspection first, then coverage and programs",
      body: "Earthquake movement, asbestos, and fungal growth each follow different coverage and safety rules. Our licensed California contractor documents the condition, and the same organization reviews insurance and local programs.",
      tone: "info",
    });
  }

  if (earthquake && (form.issues.includes("seismic") || form.foundationConcerns.length > 0)) {
    notes.push({
      title: "Separate earthquake policy noted",
      body: "A CEA or private earthquake policy is reviewed alongside the homeowners or FAIR Plan file. Deductibles are often high, so we also check retrofit grants that can reduce the out-of-pocket work.",
      tone: "info",
    });
  }

  if (form.ownerOccupied === "no") {
    notes.push({
      title: "Owner-occupied programs may not apply",
      body: "Several senior, handyworker, and rehab grants require the homeowner to live in the property. We still inspect and review insurance, then tell you which programs remain possible.",
      tone: "gap",
    });
  }

  const raisedCandidate =
    form.pre1980Raised === "yes" ||
    form.foundationType === "Raised / crawl space" ||
    (form.pre1980Raised === "unsure" && form.issues.includes("seismic"));

  if (raisedCandidate) {
    programs.push({
      id: "ebb",
      name: "Earthquake Brace + Bolt (EBB + Supplemental Grant)",
      amount: "$3,000 EBB grant, plus up to $2,650–$7,000 low-income supplemental grant",
      reason:
        "Homes built before 1980 on a raised or crawl-space foundation are the usual EBB candidates. The supplemental grant may apply when household income qualifies.",
    });
  }

  if (isSenior(form)) {
    programs.push({
      id: "senior-grant",
      name: "LA County Senior Grant",
      amount: "Up to $20,000",
      reason: "Homeowners 62+ may qualify for senior repair funding after inspection and income/occupancy review.",
    });
  }

  if (isSenior(form) || isIncome(form)) {
    programs.push({
      id: "handyworker",
      name: "LAHD Handyworker",
      amount: "Up to $5,000",
      reason: "City of Los Angeles Handyworker help is often available for seniors and income-eligible households needing safety repairs.",
    });
    programs.push({
      id: "cdbg",
      name: "Local city CDBG rehabilitation grants",
      amount: "Varies by city and household",
      reason: "Community Development Block Grant rehab programs can fund eligible repairs when income and location rules are met.",
    });
    programs.push({
      id: "usda-504",
      name: "USDA Section 504",
      amount: "Loans and grants for eligible rural repairs; grants often up to $10,000 for homeowners 62+",
      reason: "USDA Section 504 can help very-low-income homeowners, including seniors, with health and safety repairs in eligible areas.",
    });
  }

  if (programs.length === 0) {
    programs.push(
      {
        id: "ebb",
        name: "Earthquake Brace + Bolt (EBB + Supplemental Grant)",
        amount: "$3,000 EBB grant, plus up to $2,650–$7,000 low-income supplemental grant",
        reason: "We still check home age and foundation type during inspection, even if you were unsure today.",
      },
      {
        id: "senior-grant",
        name: "LA County Senior Grant",
        amount: "Up to $20,000",
        reason: "We review senior eligibility if anyone in the household is 62 or older.",
      },
      {
        id: "handyworker",
        name: "LAHD Handyworker",
        amount: "Up to $5,000",
        reason: "We check City of LA Handyworker rules after we confirm the property location.",
      },
      {
        id: "cdbg",
        name: "Local city CDBG rehabilitation grants",
        amount: "Varies by city and household",
        reason: "Local CDBG rehab grants depend on city boundaries and household income.",
      },
      {
        id: "usda-504",
        name: "USDA Section 504",
        amount: "Varies by eligibility",
        reason: "We check USDA Section 504 when the property and household may qualify.",
      },
    );
  }

  if (notes.length === 0) {
    notes.push({
      title: "We will match coverage and programs after inspection",
      body: "Your answers give us a starting map. A licensed California contractor documents the home, and our in-house insurance broker and local program team work the file together.",
      tone: "info",
    });
  }

  const issue = issueNoun(primaryIssue(form));
  const headline =
    notes.some((note) => note.tone === "strong")
      ? `Your ${issue} answers point to coverage and programs worth reviewing now.`
      : notes.some((note) => note.tone === "gap")
        ? `We flagged a possible coverage gap for this ${issue} and the programs that may still help.`
        : `Here is what your ${issue} answers suggest for coverage and local programs.`;

  return {
    headline,
    notes,
    programs,
    programPromise: PROGRAM_PROMISE,
    eligibilityNote: ELIGIBILITY_NOTE,
  };
}
