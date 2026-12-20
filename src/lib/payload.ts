import {
  FOUNDATION_CONCERN_LABELS,
  ISSUE_LABELS,
  ISSUE_START_LABELS,
  POLICY_LABELS,
  SENIOR_LABELS,
  VISUAL_MATCH_LABELS,
  YES_NO_LABELS,
  YES_NO_UNSURE_LABELS,
} from "./labels";
import { digitsOnly, splitName } from "./phone";
import type { LeadFormState, SaraLeadPayload, TrackingParams } from "./types";

export function needsFoundationDetails(form: Pick<LeadFormState, "issues" | "leakLocations">) {
  return form.issues.includes("seismic") || form.leakLocations.includes("Foundation");
}

export function buildIssueType(form: LeadFormState) {
  const issues = form.issues.map((issue) => ISSUE_LABELS[issue]);
  if (form.issues.includes("leaks") && form.leakLocations.length > 0) {
    return `${issues.join(", ")} (${form.leakLocations.join(", ")})`;
  }
  return issues.join(", ");
}

export function buildAiPhotoAnalysis(form: LeadFormState) {
  const lines = [
    "Visual-match cards (homeowner selected, no AI photo analysis):",
    form.visualMatches.length
      ? form.visualMatches.map((id) => `- ${VISUAL_MATCH_LABELS[id]}`).join("\n")
      : "- None selected",
    "Leak locations:",
    form.leakLocations.length ? `- ${form.leakLocations.join(", ")}` : "- None selected",
    "Foundation concerns:",
    form.foundationConcerns.length
      ? form.foundationConcerns
          .map((id) => `- ${FOUNDATION_CONCERN_LABELS[id]}`)
          .join("\n")
      : "- None selected",
    `Foundation type: ${form.foundationType || "Not provided"}`,
  ];
  return lines.join("\n");
}

export function buildInsuranceDetails(form: LeadFormState) {
  const policies = form.policies.map((policy) => POLICY_LABELS[policy]).join("; ") || "Not provided";
  const start = form.issueStart ? ISSUE_START_LABELS[form.issueStart] : "Not provided";
  const owner = form.ownerOccupied ? YES_NO_LABELS[form.ownerOccupied] : "Not provided";
  const raised = form.pre1980Raised
    ? YES_NO_UNSURE_LABELS[form.pre1980Raised]
    : "Not provided";
  return [
    `Policy type: ${policies}`,
    `How the issue started: ${start}`,
    `Owns and lives in the home: ${owner}`,
    `Built before 1980 on a raised/crawl-space foundation: ${raised}`,
  ].join(" | ");
}

export function buildSaraPayload(
  form: LeadFormState,
  tracking: TrackingParams,
): SaraLeadPayload {
  const names = splitName(form.fullName);
  const payload: SaraLeadPayload = {
    name: names.name,
    first_name: names.first_name,
    last_name: names.last_name,
    phone: digitsOnly(form.phone),
    address: form.address || [form.street, form.city, form.state, form.zip].filter(Boolean).join(", "),
    street: form.street,
    city: form.city,
    state: form.state,
    zip: form.zip,
    issue_type: buildIssueType(form),
    location_tags: form.leakLocations.join(", "),
    visual_matches: form.visualMatches.map((id) => VISUAL_MATCH_LABELS[id]).join(", "),
    ai_photo_analysis: buildAiPhotoAnalysis(form),
    insurance_details: buildInsuranceDetails(form),
    senior_status: form.seniorStatus ? SENIOR_LABELS[form.seniorStatus] : "",
    redtrack_click_id: tracking.redtrack_click_id,
    utm_source: tracking.utm_source,
    utm_medium: tracking.utm_medium,
    utm_campaign: tracking.utm_campaign,
    utm_term: tracking.utm_term,
    utm_content: tracking.utm_content,
    source: "inspection_form",
  };

  if (form.email.trim()) payload.email = form.email.trim();
  if (form.inspectionDate) payload.inspection_date = form.inspectionDate;
  if (form.inspectionSlot) payload.inspection_slot = form.inspectionSlot;

  return payload;
}

export function validateLeadPayload(payload: Partial<SaraLeadPayload>) {
  const missing: string[] = [];
  if (!payload.name) missing.push("name");
  if (!payload.first_name) missing.push("first_name");
  if (!payload.phone || digitsOnly(payload.phone).length !== 10) missing.push("phone");
  if (!payload.street) missing.push("street");
  if (!payload.city) missing.push("city");
  if (!payload.state) missing.push("state");
  if (!payload.zip) missing.push("zip");
  if (!payload.issue_type) missing.push("issue_type");
  if (payload.source !== "inspection_form") missing.push("source");
  return missing;
}
