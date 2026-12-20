import type {
  FoundationConcernId,
  FoundationType,
  IssueStart,
  IssueType,
  LeakLocation,
  PolicyType,
  SeniorStatus,
  VisualMatchId,
  YesNo,
  YesNoUnsure,
} from "./types";

export const ISSUE_LABELS: Record<IssueType, string> = {
  leaks: "Water Damage / Leaks",
  mold: "Mold",
  asbestos: "Asbestos",
  mushroom: "Mushroom-Type Growth",
  seismic: "Seismic / Foundation Issues",
  other: "Other",
};

export const ISSUE_DESCRIPTIONS: Record<IssueType, string> = {
  leaks: "Stains, drips, or water where it should not be.",
  mold: "Dark patches, musty odor, or spreading growth.",
  asbestos: "Older textured ceilings, pipe wrap, or suspect materials.",
  mushroom: "Fungal growth on wood, drywall, or framing.",
  seismic: "Cracks, sloping floors, or earthquake-related movement.",
  other: "Something else you want a licensed team to look at.",
};

export const VISUAL_MATCH_LABELS: Record<VisualMatchId, string> = {
  "ceiling-water-stain": "Ceiling water stain",
  "active-drip": "Active drip",
  "dark-mold-patches": "Dark mold patches",
  "mushroom-growth": "Mushroom / fungal growth on wood",
  "pre-1980-texture-wrap": "Pre-1980 textured ceiling or pipe wrap",
  "diagonal-wall-crack": "Diagonal wall crack",
  "concrete-slab-crack": "Concrete slab crack",
  "crawl-space-moisture": "Crawl-space moisture",
};

export const FOUNDATION_CONCERN_LABELS: Record<FoundationConcernId, string> = {
  "wall-cracks": "Cracks in walls or ceilings",
  "slab-cracks": "Cracks in the slab or foundation",
  "sloping-floors": "Sloping or uneven floors",
  "sticking-doors": "Sticking doors or windows",
  "window-gaps": "Gaps around windows or doors",
  "water-underneath": "Water or moisture underneath",
  "want-inspection": "Just want an inspection",
};

export const FOUNDATION_CONCERN_DESCRIPTIONS: Record<FoundationConcernId, string> = {
  "wall-cracks": "Diagonal cracks near doors, windows, or corners.",
  "slab-cracks": "Visible cracks in concrete, stem walls, or the garage floor.",
  "sloping-floors": "Floors that dip, bounce, or feel off-level.",
  "sticking-doors": "Doors that won't latch or windows that jam.",
  "window-gaps": "Frames pulling away from walls or trim.",
  "water-underneath": "Damp crawl space, pooling water, or musty smells.",
  "want-inspection": "Buying, selling, or peace of mind.",
};

export const POLICY_LABELS: Record<PolicyType, string> = {
  "ho3-ho5": "Standard Homeowners (HO-3 / HO-5)",
  "fair-with-dic": "California FAIR Plan with DIC",
  "fair-without-dic": "California FAIR Plan without DIC / unsure",
  earthquake: "Separate Earthquake Policy (CEA or private)",
  uninsured: "Uninsured / Not sure",
};

export const ISSUE_START_LABELS: Record<IssueStart, string> = {
  sudden: "Sudden event (burst pipe, storm, recent quake)",
  gradual: "Gradual / ongoing",
  unsure: "Not sure",
};

export const YES_NO_LABELS: Record<YesNo, string> = {
  yes: "Yes",
  no: "No",
};

export const YES_NO_UNSURE_LABELS: Record<YesNoUnsure, string> = {
  yes: "Yes",
  no: "No",
  unsure: "Not sure",
};

export const SENIOR_LABELS: Record<SeniorStatus, string> = {
  senior: "62+ Senior",
  income: "Income-eligible",
  both: "Both",
  no: "No",
  "prefer-not": "Prefer not to say",
};

export const FOUNDATION_TYPE_LABELS: Record<FoundationType, string> = {
  Slab: "Slab",
  "Raised / crawl space": "Raised / crawl space",
  Basement: "Basement",
  "Not sure": "Not sure",
};

export function leakLocationLabel(location: LeakLocation) {
  return location;
}
