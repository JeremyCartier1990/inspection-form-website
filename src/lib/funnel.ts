import type { IssueType, LeadFormState, VisualMatchId } from "./types";

export const FUNNEL_STEPS = [
  { id: 1, label: "Issue" },
  { id: 2, label: "Details" },
  { id: 3, label: "Home" },
  { id: 4, label: "Coverage" },
  { id: 5, label: "Contact" },
] as const;

export const TOTAL_FUNNEL_STEPS = FUNNEL_STEPS.length;

export type IssueFollowUp = {
  heading: string;
  subheading: string;
  visualMatches: VisualMatchId[];
  visualPrompt: string;
  askLeakLocations: boolean;
  askFoundationConcerns: boolean;
  askFoundationType: boolean;
  confirmation?: string;
};

export const ISSUE_CARD_COPY: Record<
  IssueType,
  { title: string; description: string }
> = {
  leaks: {
    title: "Water or leaks",
    description: "Stains, drips, or water where it should not be.",
  },
  mold: {
    title: "Mold",
    description: "Dark patches, musty odor, or spreading growth.",
  },
  asbestos: {
    title: "Asbestos",
    description: "Older texture, wrap, or suspect materials.",
  },
  mushroom: {
    title: "Fungal growth",
    description: "Mushroom-type growth on wood or drywall.",
  },
  seismic: {
    title: "Foundation",
    description: "Cracks, sloping floors, or earthquake movement.",
  },
  other: {
    title: "Something else",
    description: "Another issue you want a licensed team to inspect.",
  },
};

export const ISSUE_FOLLOW_UPS: Record<IssueType, IssueFollowUp> = {
  leaks: {
    heading: "Where is the water showing up?",
    subheading:
      "Pick the leak location first. Then tap any water signs that look familiar.",
    visualMatches: ["ceiling-water-stain", "active-drip"],
    visualPrompt: "Optional: tap any water signs that look closest",
    askLeakLocations: true,
    askFoundationConcerns: false,
    askFoundationType: false,
  },
  mold: {
    heading: "Which mold signs match what you see?",
    subheading:
      "These questions stay on mold and the moisture that usually comes with it.",
    visualMatches: [
      "dark-mold-patches",
      "ceiling-water-stain",
      "crawl-space-moisture",
    ],
    visualPrompt: "Optional: tap any mold or moisture signs that look closest",
    askLeakLocations: false,
    askFoundationConcerns: false,
    askFoundationType: false,
  },
  asbestos: {
    heading: "Which older materials are you seeing?",
    subheading:
      "Asbestos questions stay focused on suspect texture, wrap, and older finishes.",
    visualMatches: ["pre-1980-texture-wrap"],
    visualPrompt: "Optional: tap this if it looks like the material in your home",
    askLeakLocations: false,
    askFoundationConcerns: false,
    askFoundationType: false,
  },
  mushroom: {
    heading: "Where is the fungal growth showing up?",
    subheading:
      "These questions stay on mushroom-type growth and damp areas that feed it.",
    visualMatches: ["mushroom-growth", "crawl-space-moisture"],
    visualPrompt: "Optional: tap any fungal or moisture signs that look closest",
    askLeakLocations: false,
    askFoundationConcerns: false,
    askFoundationType: false,
  },
  seismic: {
    heading: "Which foundation signs match your home?",
    subheading:
      "These questions stay on cracks, movement, and the foundation type underneath.",
    visualMatches: [
      "diagonal-wall-crack",
      "concrete-slab-crack",
      "crawl-space-moisture",
    ],
    visualPrompt: "Optional: tap any crack or moisture signs that look closest",
    askLeakLocations: false,
    askFoundationConcerns: true,
    askFoundationType: true,
  },
  other: {
    heading: "We will inspect and document what we find",
    subheading:
      "You chose something else, so the next questions stay general. A licensed California contractor will look at the home in person.",
    visualMatches: [],
    visualPrompt: "",
    askLeakLocations: false,
    askFoundationConcerns: false,
    askFoundationType: false,
    confirmation:
      "No extra symptom list is needed. Continue to the home details so we can check coverage and programs for this property.",
  },
};

export function primaryIssue(form: Pick<LeadFormState, "issues">): IssueType | null {
  return form.issues[0] ?? null;
}

export function followUpForIssue(
  issue: IssueType | null,
  leakLocations: LeadFormState["leakLocations"],
): IssueFollowUp | null {
  if (!issue) return null;
  const base = ISSUE_FOLLOW_UPS[issue];
  if (issue === "leaks" && leakLocations.includes("Foundation")) {
    return {
      ...base,
      heading: "Tell us about the foundation leak",
      subheading:
        "Foundation leaks can involve water underneath and movement in the house. Answer only what you see.",
      visualMatches: [
        "ceiling-water-stain",
        "active-drip",
        "crawl-space-moisture",
        "concrete-slab-crack",
      ],
      askFoundationConcerns: true,
      askFoundationType: true,
    };
  }
  return base;
}

export function allowedVisualMatches(
  issue: IssueType | null,
  leakLocations: LeadFormState["leakLocations"],
): VisualMatchId[] {
  return followUpForIssue(issue, leakLocations)?.visualMatches ?? [];
}

export function pruneFormForIssue(
  form: LeadFormState,
  issue: IssueType,
): LeadFormState {
  const leakLocations = issue === "leaks" ? form.leakLocations : [];
  const followUp = followUpForIssue(issue, leakLocations);
  const allowedVisuals = new Set(followUp?.visualMatches ?? []);
  const keepFoundation = Boolean(
    followUp?.askFoundationConcerns || followUp?.askFoundationType,
  );

  return {
    ...form,
    issues: [issue],
    leakLocations,
    visualMatches: form.visualMatches.filter((id) => allowedVisuals.has(id)),
    foundationConcerns: keepFoundation ? form.foundationConcerns : [],
    foundationType: keepFoundation ? form.foundationType : "",
  };
}

export function pruneVisualsForLeakLocations(form: LeadFormState): LeadFormState {
  const issue = primaryIssue(form);
  const allowed = new Set(allowedVisualMatches(issue, form.leakLocations));
  const keepFoundation =
    issue === "seismic" || form.leakLocations.includes("Foundation");
  return {
    ...form,
    visualMatches: form.visualMatches.filter((id) => allowed.has(id)),
    foundationConcerns: keepFoundation ? form.foundationConcerns : [],
    foundationType: keepFoundation ? form.foundationType : "",
  };
}

export function issueNoun(issue: IssueType | null) {
  switch (issue) {
    case "leaks":
      return "water damage";
    case "mold":
      return "mold";
    case "asbestos":
      return "asbestos concern";
    case "mushroom":
      return "fungal growth";
    case "seismic":
      return "foundation issue";
    case "other":
      return "home issue";
    default:
      return "home issue";
  }
}
