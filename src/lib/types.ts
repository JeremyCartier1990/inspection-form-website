export const ISSUE_TYPES = [
  "leaks",
  "mold",
  "asbestos",
  "mushroom",
  "seismic",
  "other",
] as const;

export type IssueType = (typeof ISSUE_TYPES)[number];

export const LEAK_LOCATIONS = ["Roof", "Kitchen", "Bathroom", "Foundation"] as const;
export type LeakLocation = (typeof LEAK_LOCATIONS)[number];

export const VISUAL_MATCHES = [
  "ceiling-water-stain",
  "active-drip",
  "dark-mold-patches",
  "mushroom-growth",
  "pre-1980-texture-wrap",
  "diagonal-wall-crack",
  "concrete-slab-crack",
  "crawl-space-moisture",
] as const;
export type VisualMatchId = (typeof VISUAL_MATCHES)[number];

export const FOUNDATION_CONCERNS = [
  "wall-cracks",
  "slab-cracks",
  "sloping-floors",
  "sticking-doors",
  "window-gaps",
  "water-underneath",
  "want-inspection",
] as const;
export type FoundationConcernId = (typeof FOUNDATION_CONCERNS)[number];

export const FOUNDATION_TYPES = [
  "Slab",
  "Raised / crawl space",
  "Basement",
  "Not sure",
] as const;
export type FoundationType = (typeof FOUNDATION_TYPES)[number];

export const POLICY_TYPES = [
  "ho3-ho5",
  "fair-with-dic",
  "fair-without-dic",
  "earthquake",
  "uninsured",
] as const;
export type PolicyType = (typeof POLICY_TYPES)[number];

export const ISSUE_START = ["sudden", "gradual", "unsure"] as const;
export type IssueStart = (typeof ISSUE_START)[number];

export const YES_NO = ["yes", "no"] as const;
export type YesNo = (typeof YES_NO)[number];

export const YES_NO_UNSURE = ["yes", "no", "unsure"] as const;
export type YesNoUnsure = (typeof YES_NO_UNSURE)[number];

export const SENIOR_STATUS = [
  "senior",
  "income",
  "both",
  "no",
  "prefer-not",
] as const;
export type SeniorStatus = (typeof SENIOR_STATUS)[number];

export const INSPECTION_SLOTS = [
  "8-9am",
  "9-10am",
  "10-11am",
  "11-12pm",
  "12-1pm",
  "1-2pm",
  "2-3pm",
  "3-4pm",
  "4-5pm",
  "5-6pm",
  "6-7pm",
  "7-8pm",
] as const;
export type InspectionSlot = (typeof INSPECTION_SLOTS)[number];

export type TrackingParams = {
  redtrack_click_id: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
};

export type LeadFormState = {
  issues: IssueType[];
  leakLocations: LeakLocation[];
  visualMatches: VisualMatchId[];
  foundationConcerns: FoundationConcernId[];
  foundationType: FoundationType | "";
  address: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  ownerOccupied: YesNo | "";
  policies: PolicyType[];
  issueStart: IssueStart | "";
  pre1980Raised: YesNoUnsure | "";
  seniorStatus: SeniorStatus | "";
  fullName: string;
  phone: string;
  email: string;
  inspectionDate: string;
  inspectionSlot: InspectionSlot | "";
};

export type SaraLeadPayload = {
  name: string;
  first_name: string;
  last_name: string;
  phone: string;
  email?: string;
  address: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  issue_type: string;
  location_tags: string;
  visual_matches: string;
  ai_photo_analysis: string;
  inspection_date?: string;
  inspection_slot?: string;
  insurance_details: string;
  senior_status: string;
  redtrack_click_id: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  source: "inspection_form";
};
