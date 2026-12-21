"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  BasementFoundation,
  InspectionChecklist,
  RaisedFoundation,
  SlabCracks,
  SlabFoundation,
  SlopingFloor,
  StickingDoor,
  UnknownFoundation,
  WallCracks,
  WaterUnderneath,
  WindowGaps,
} from "@/components/FoundationIllustrations";
import { HowItWorks } from "@/components/HowItWorks";
import { ISSUE_ICONS } from "@/components/IssueIcons";
import { PlacesAddressFields } from "@/components/PlacesAddressFields";
import {
  ActiveDrip,
  CeilingWaterStain,
  ConcreteSlabCrack,
  CrawlSpaceMoisture,
  DarkMoldPatches,
  DiagonalWallCrack,
  MushroomGrowth,
  TextureAndPipeWrap,
} from "@/components/VisualMatchIllustrations";
import {
  FOUNDATION_CONCERN_DESCRIPTIONS,
  FOUNDATION_CONCERN_LABELS,
  ISSUE_LABELS,
  ISSUE_START_LABELS,
  POLICY_LABELS,
  SENIOR_LABELS,
  VISUAL_MATCH_LABELS,
  YES_NO_LABELS,
  YES_NO_UNSURE_LABELS,
} from "@/lib/labels";
import {
  FUNNEL_STEPS,
  ISSUE_CARD_COPY,
  TOTAL_FUNNEL_STEPS,
  followUpForIssue,
  issueNoun,
  primaryIssue,
  pruneFormForIssue,
  pruneVisualsForLeakLocations,
} from "@/lib/funnel";
import { buildSaraPayload } from "@/lib/payload";
import { formatUsPhone, isValidUsPhone } from "@/lib/phone";
import { qualifyLead } from "@/lib/qualification";
import { captureAndStoreTracking, readStoredTracking } from "@/lib/tracking";
import {
  FOUNDATION_CONCERNS,
  FOUNDATION_TYPES,
  INSPECTION_SLOTS,
  ISSUE_START,
  ISSUE_TYPES,
  LEAK_LOCATIONS,
  POLICY_TYPES,
  SENIOR_STATUS,
  YES_NO,
  YES_NO_UNSURE,
  type FoundationConcernId,
  type FoundationType,
  type IssueType,
  type LeadFormState,
  type LeakLocation,
  type PolicyType,
  type VisualMatchId,
} from "@/lib/types";

const INITIAL_FORM: LeadFormState = {
  issues: [],
  leakLocations: [],
  visualMatches: [],
  foundationConcerns: [],
  foundationType: "",
  address: "",
  street: "",
  city: "",
  state: "CA",
  zip: "",
  ownerOccupied: "",
  policies: [],
  issueStart: "",
  pre1980Raised: "",
  seniorStatus: "",
  fullName: "",
  phone: "",
  email: "",
  inspectionDate: "",
  inspectionSlot: "",
};

const VISUAL_COMPONENTS: Record<VisualMatchId, (props: { className?: string }) => ReactNode> = {
  "ceiling-water-stain": CeilingWaterStain,
  "active-drip": ActiveDrip,
  "dark-mold-patches": DarkMoldPatches,
  "mushroom-growth": MushroomGrowth,
  "pre-1980-texture-wrap": TextureAndPipeWrap,
  "diagonal-wall-crack": DiagonalWallCrack,
  "concrete-slab-crack": ConcreteSlabCrack,
  "crawl-space-moisture": CrawlSpaceMoisture,
};

const CONCERN_COMPONENTS: Record<FoundationConcernId, (props: { className?: string }) => ReactNode> = {
  "wall-cracks": WallCracks,
  "slab-cracks": SlabCracks,
  "sloping-floors": SlopingFloor,
  "sticking-doors": StickingDoor,
  "window-gaps": WindowGaps,
  "water-underneath": WaterUnderneath,
  "want-inspection": InspectionChecklist,
};

const TYPE_COMPONENTS: Record<FoundationType, (props: { className?: string }) => ReactNode> = {
  Slab: SlabFoundation,
  "Raised / crawl space": RaisedFoundation,
  Basement: BasementFoundation,
  "Not sure": UnknownFoundation,
};

function toggleValue<T>(list: T[], value: T) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function TapCard({
  selected,
  onClick,
  title,
  description,
  testId,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  description?: string;
  testId: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      data-testid={testId}
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-14 w-full rounded-3xl border p-4 text-left shadow-[0_10px_24px_rgba(18,32,51,0.05)] transition duration-200 ${
        selected
          ? "border-accent bg-[#fff6f1] ring-2 ring-accent"
          : "border-line bg-card hover:-translate-y-0.5 hover:border-trust"
      }`}
    >
      {children}
      <span className="mt-2 block font-heading text-lg font-semibold text-primary">{title}</span>
      {description ? <span className="mt-1 block text-base leading-6 text-muted">{description}</span> : null}
    </button>
  );
}

function ChoiceChip({
  selected,
  onClick,
  testId,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  testId: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      data-testid={testId}
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-12 rounded-full px-5 text-base font-semibold transition ${
        selected ? "bg-accent text-white shadow-sm" : "bg-sand text-primary hover:bg-[#e7dccb]"
      }`}
    >
      {children}
    </button>
  );
}

function ChoiceRow({
  selected,
  onClick,
  testId,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  testId: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      data-testid={testId}
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-12 rounded-2xl border px-4 py-3 text-left text-base font-semibold transition ${
        selected ? "border-accent bg-[#fff6f1] ring-2 ring-accent" : "border-line bg-white hover:border-trust"
      }`}
    >
      {children}
    </button>
  );
}

export function CoverageFunnel() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<LeadFormState>(INITIAL_FORM);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const advanceTimer = useRef<number | null>(null);
  const results = useMemo(() => qualifyLead(form), [form]);
  const issue = primaryIssue(form);
  const followUp = followUpForIssue(issue, form.leakLocations);
  const showFoundation = Boolean(followUp?.askFoundationConcerns || followUp?.askFoundationType);

  const update = (patch: Partial<LeadFormState>) => setForm((current) => ({ ...current, ...patch }));

  useEffect(() => {
    return () => {
      if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    };
  }, []);

  const scrollToChecker = () => {
    document.getElementById("checker")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const selectIssue = (nextIssue: IssueType) => {
    setError("");
    setForm((current) => pruneFormForIssue(current, nextIssue));
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => {
      setStep(2);
      scrollToChecker();
    }, 180);
  };

  const canContinue = () => {
    if (step === 1) return Boolean(issue);
    if (step === 2) {
      if (!issue) return false;
      if (followUp?.askLeakLocations && form.leakLocations.length === 0) return false;
      if (followUp?.askFoundationType && !form.foundationType) return false;
      return true;
    }
    if (step === 3) {
      return Boolean(form.street && form.city && form.state && form.zip.length === 5 && form.ownerOccupied);
    }
    if (step === 4) {
      return Boolean(form.policies.length && form.issueStart && form.pre1980Raised && form.seniorStatus);
    }
    if (step === 5) {
      return Boolean(form.fullName.trim().split(/\s+/).length >= 1 && isValidUsPhone(form.phone));
    }
    return true;
  };

  const goNext = () => {
    setError("");
    if (!canContinue()) {
      setError("Please complete the required choices on this step.");
      return;
    }
    setStep((current) => Math.min(current + 1, 6));
    scrollToChecker();
  };

  const goBack = () => {
    setError("");
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    setStep((current) => Math.max(current - 1, 1));
    scrollToChecker();
  };

  const submit = async () => {
    setError("");
    if (!canContinue()) {
      setError("Please add your name and a 10-digit phone number.");
      return;
    }
    setSubmitting(true);
    try {
      captureAndStoreTracking();
      const payload = buildSaraPayload(form, readStoredTracking());
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "We could not send your request. Please try again.");
      }
      setStep(6);
      scrollToChecker();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const stepMeta = FUNNEL_STEPS[step - 1];
  const noun = issueNoun(issue);

  return (
    <section id="checker" className="mx-auto max-w-6xl scroll-mt-20 px-3 py-3 sm:px-4 sm:py-6" data-testid="coverage-funnel">
      <div className="overflow-hidden rounded-[28px] bg-card shadow-[var(--shadow)] ring-1 ring-line">
        <div className="border-b border-line bg-[linear-gradient(180deg,#ffffff_0%,#f7f3ec_100%)] px-4 py-4 sm:px-8 sm:py-5">
          {step === 1 ? (
            <div className="max-w-3xl">
              <p className="inline-flex rounded-full bg-trust-soft px-3 py-1 text-sm font-semibold text-trust">
                California coverage, claims, and programs check
              </p>
              <h1 className="mt-2 font-heading text-[1.7rem] font-semibold leading-tight tracking-tight text-primary sm:mt-3 sm:text-5xl">
                What is the main problem at the home?
              </h1>
              <p className="mt-2 max-w-2xl text-base leading-6 text-muted sm:mt-3 sm:text-lg sm:leading-7">
                Tap one issue. The next questions change to match that choice. Free, about 60 seconds,
                contact details last.
              </p>
              <ul className="mt-3 flex flex-wrap gap-2 text-sm font-semibold text-primary">
                {["Free, no obligation", "About 60 seconds", "Licensed California team", "Private and secure"].map(
                  (item) => (
                    <li key={item} className="rounded-full bg-white px-3 py-1 ring-1 ring-line">
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </div>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-trust">
                  Checking {issue ? ISSUE_LABELS[issue] : "your home"}
                </p>
                <h2 className="mt-1 font-heading text-2xl font-semibold text-primary sm:text-3xl">
                  {step === 6 ? "Your personalized coverage check" : stepMeta?.label}
                </h2>
              </div>
              {issue && step < 6 ? (
                <button
                  type="button"
                  data-testid="change-issue"
                  onClick={() => {
                    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
                    setStep(1);
                    scrollToChecker();
                  }}
                  className="inline-flex min-h-11 items-center self-start rounded-full bg-sand px-4 text-sm font-semibold text-primary"
                >
                  Change issue
                </button>
              ) : null}
            </div>
          )}

          {step < 6 ? (
            <div className="mt-3 sm:mt-5">
              <div className="mb-2 flex items-center justify-between text-sm font-medium text-muted">
                <span>
                  Step {step} of {TOTAL_FUNNEL_STEPS}
                </span>
                <span>{stepMeta?.label}</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-sand">
                <div
                  className="h-full rounded-full bg-trust transition-all duration-300"
                  style={{ width: `${(step / TOTAL_FUNNEL_STEPS) * 100}%` }}
                />
              </div>
            </div>
          ) : null}
        </div>

        <div className="px-4 py-4 sm:px-8 sm:py-7">
          {step === 1 ? (
            <div className="funnel-step" data-testid="step-issue">
              <p className="mb-3 text-base font-semibold text-primary">Choose one primary issue</p>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
                {ISSUE_TYPES.map((item) => {
                  const Icon = ISSUE_ICONS[item];
                  const selected = issue === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      data-testid={`issue-${item}`}
                      aria-pressed={selected}
                      onClick={() => selectIssue(item)}
                      className={`min-h-[7.25rem] rounded-3xl border p-3 text-left shadow-[0_10px_24px_rgba(18,32,51,0.05)] transition duration-200 sm:min-h-[8.5rem] sm:p-4 ${
                        selected
                          ? "border-accent bg-[#fff6f1] ring-2 ring-accent"
                          : "border-line bg-white hover:-translate-y-0.5 hover:border-trust"
                      }`}
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-trust-soft sm:h-12 sm:w-12">
                        <Icon className="h-7 w-7 sm:h-8 sm:w-8" />
                      </span>
                      <span className="mt-2 block font-heading text-base font-semibold text-primary sm:mt-3 sm:text-lg">
                        {ISSUE_CARD_COPY[item].title}
                      </span>
                      <span className="mt-1 block text-sm leading-5 text-muted sm:leading-6">
                        {ISSUE_CARD_COPY[item].description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {step === 2 && followUp ? (
            <div className="funnel-step space-y-6" data-testid="step-details">
              <div>
                <h3 className="font-heading text-2xl font-semibold text-primary">{followUp.heading}</h3>
                <p className="mt-2 text-base leading-7 text-muted">{followUp.subheading}</p>
              </div>

              {followUp.askLeakLocations ? (
                <div>
                  <p className="mb-3 text-base font-semibold text-primary">Where is the leak?</p>
                  <div className="flex flex-wrap gap-2">
                    {LEAK_LOCATIONS.map((location) => (
                      <ChoiceChip
                        key={location}
                        testId={`leak-${location.toLowerCase()}`}
                        selected={form.leakLocations.includes(location)}
                        onClick={() =>
                          setForm((current) =>
                            pruneVisualsForLeakLocations({
                              ...current,
                              leakLocations: toggleValue(current.leakLocations, location as LeakLocation),
                            }),
                          )
                        }
                      >
                        {location}
                      </ChoiceChip>
                    ))}
                  </div>
                </div>
              ) : null}

              {followUp.visualMatches.length > 0 ? (
                <div>
                  <p className="font-semibold text-primary">{followUp.visualPrompt}</p>
                  <p className="mt-1 text-base text-muted">
                    These are simple drawings, not photo analysis. Skip any that do not match.
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {followUp.visualMatches.map((id) => {
                      const Illustration = VISUAL_COMPONENTS[id];
                      return (
                        <TapCard
                          key={id}
                          testId={`visual-${id}`}
                          selected={form.visualMatches.includes(id)}
                          onClick={() => update({ visualMatches: toggleValue(form.visualMatches, id) })}
                          title={VISUAL_MATCH_LABELS[id]}
                        >
                          <Illustration className="h-20 w-full" />
                        </TapCard>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {showFoundation ? (
                <>
                  <div>
                    <p className="font-semibold text-primary">Foundation concerns for this {noun}</p>
                    <p className="mt-1 text-base text-muted">Select everything that applies.</p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {FOUNDATION_CONCERNS.map((id) => {
                        const Illustration = CONCERN_COMPONENTS[id];
                        return (
                          <TapCard
                            key={id}
                            testId={`concern-${id}`}
                            selected={form.foundationConcerns.includes(id)}
                            onClick={() =>
                              update({
                                foundationConcerns: toggleValue(form.foundationConcerns, id),
                              })
                            }
                            title={FOUNDATION_CONCERN_LABELS[id]}
                            description={FOUNDATION_CONCERN_DESCRIPTIONS[id]}
                          >
                            <Illustration className="h-20 w-full" />
                          </TapCard>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-primary">What type of foundation does your home have?</p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {FOUNDATION_TYPES.map((type) => {
                        const Illustration = TYPE_COMPONENTS[type];
                        return (
                          <TapCard
                            key={type}
                            testId={`foundation-${type.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                            selected={form.foundationType === type}
                            onClick={() => update({ foundationType: type })}
                            title={type}
                          >
                            <Illustration className="h-20 w-full" />
                          </TapCard>
                        );
                      })}
                    </div>
                  </div>
                </>
              ) : null}

              {followUp.confirmation ? (
                <div className="rounded-3xl bg-trust-soft p-5 text-base leading-7 text-primary">
                  {followUp.confirmation}
                </div>
              ) : null}
            </div>
          ) : null}

          {step === 3 ? (
            <div className="funnel-step space-y-6" data-testid="step-home">
              <div>
                <h3 className="font-heading text-2xl font-semibold text-primary">
                  Where is the home with this {noun}?
                </h3>
                <p className="mt-2 text-base leading-7 text-muted">
                  We use the address to check California coverage paths and local programs.
                </p>
              </div>
              <PlacesAddressFields
                value={{
                  address: form.address,
                  street: form.street,
                  city: form.city,
                  state: form.state,
                  zip: form.zip,
                }}
                onChange={(address) => update(address)}
              />
              <fieldset>
                <legend className="mb-3 text-base font-semibold text-primary">
                  Do you own and live in this home?
                </legend>
                <div className="flex flex-wrap gap-2">
                  {YES_NO.map((value) => (
                    <ChoiceChip
                      key={value}
                      testId={`owns-${value}`}
                      selected={form.ownerOccupied === value}
                      onClick={() => update({ ownerOccupied: value })}
                    >
                      {YES_NO_LABELS[value]}
                    </ChoiceChip>
                  ))}
                </div>
              </fieldset>
            </div>
          ) : null}

          {step === 4 ? (
            <div className="funnel-step space-y-6" data-testid="step-coverage">
              <div>
                <h3 className="font-heading text-2xl font-semibold text-primary">
                  Let’s check coverage for this {noun}
                </h3>
                <p className="mt-2 text-base leading-7 text-muted">
                  These answers help our in-house insurance broker and local program team review the file.
                </p>
              </div>

              <fieldset>
                <legend className="mb-2 text-base font-semibold text-primary">Home insurance policy type</legend>
                <p className="mb-3 text-base text-muted">
                  Select every policy that applies. Earthquake coverage can be combined with another policy.
                </p>
                <div className="grid gap-2">
                  {POLICY_TYPES.map((policy) => (
                    <ChoiceRow
                      key={policy}
                      testId={`policy-${policy}`}
                      selected={form.policies.includes(policy)}
                      onClick={() => update({ policies: toggleValue(form.policies, policy as PolicyType) })}
                    >
                      {POLICY_LABELS[policy]}
                    </ChoiceRow>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-3 text-base font-semibold text-primary">
                  How did this {noun} start?
                </legend>
                <div className="grid gap-2">
                  {ISSUE_START.map((value) => (
                    <ChoiceRow
                      key={value}
                      testId={`start-${value}`}
                      selected={form.issueStart === value}
                      onClick={() => update({ issueStart: value })}
                    >
                      {ISSUE_START_LABELS[value]}
                    </ChoiceRow>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-3 text-base font-semibold text-primary">
                  Was the home built before 1980 on a raised / crawl-space foundation?
                </legend>
                <div className="flex flex-wrap gap-2">
                  {YES_NO_UNSURE.map((value) => (
                    <ChoiceChip
                      key={value}
                      testId={`pre1980-${value}`}
                      selected={form.pre1980Raised === value}
                      onClick={() => update({ pre1980Raised: value })}
                    >
                      {YES_NO_UNSURE_LABELS[value]}
                    </ChoiceChip>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-3 text-base font-semibold text-primary">
                  Senior (62+) or income-eligible household?
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {SENIOR_STATUS.map((value) => (
                    <ChoiceRow
                      key={value}
                      testId={`senior-${value}`}
                      selected={form.seniorStatus === value}
                      onClick={() => update({ seniorStatus: value })}
                    >
                      {SENIOR_LABELS[value]}
                    </ChoiceRow>
                  ))}
                </div>
              </fieldset>
            </div>
          ) : null}

          {step === 5 ? (
            <div className="funnel-step space-y-4" data-testid="step-contact">
              <div>
                <h3 className="font-heading text-2xl font-semibold text-primary">
                  Where should we send your {noun} coverage check?
                </h3>
                <p className="mt-2 text-base leading-7 text-muted">
                  A licensed team member will follow up about inspection, coverage, and programs.
                </p>
              </div>
              <div>
                <label htmlFor="full-name" className="mb-1 block text-base font-semibold text-primary">
                  Full name
                </label>
                <input
                  id="full-name"
                  data-testid="contact-name"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(event) => update({ fullName: event.target.value })}
                  className="min-h-12 w-full rounded-2xl border border-line bg-white px-4 text-base"
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1 block text-base font-semibold text-primary">
                  Phone
                </label>
                <input
                  id="phone"
                  data-testid="contact-phone"
                  autoComplete="tel"
                  inputMode="tel"
                  value={form.phone}
                  onChange={(event) => update({ phone: formatUsPhone(event.target.value) })}
                  className="min-h-12 w-full rounded-2xl border border-line bg-white px-4 text-base"
                  placeholder="(555) 555-5555"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-base font-semibold text-primary">
                  Email <span className="font-normal text-muted">(optional)</span>
                </label>
                <input
                  id="email"
                  data-testid="contact-email"
                  autoComplete="email"
                  type="email"
                  value={form.email}
                  onChange={(event) => update({ email: event.target.value })}
                  className="min-h-12 w-full rounded-2xl border border-line bg-white px-4 text-base"
                />
              </div>
              <div>
                <label htmlFor="inspection-date" className="mb-1 block text-base font-semibold text-primary">
                  Preferred inspection date <span className="font-normal text-muted">(optional)</span>
                </label>
                <input
                  id="inspection-date"
                  data-testid="inspection-date"
                  type="date"
                  value={form.inspectionDate}
                  onChange={(event) => update({ inspectionDate: event.target.value })}
                  className="min-h-12 w-full rounded-2xl border border-line bg-white px-4 text-base"
                />
              </div>
              <fieldset>
                <legend className="mb-2 text-base font-semibold text-primary">
                  Preferred hourly slot <span className="font-normal text-muted">(optional)</span>
                </legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {INSPECTION_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      data-testid={`slot-${slot}`}
                      aria-pressed={form.inspectionSlot === slot}
                      onClick={() => update({ inspectionSlot: form.inspectionSlot === slot ? "" : slot })}
                      className={`min-h-12 rounded-2xl border px-3 text-sm font-semibold ${
                        form.inspectionSlot === slot
                          ? "border-accent bg-[#fff6f1] ring-2 ring-accent"
                          : "border-line bg-white"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="rounded-3xl bg-trust-soft p-4 text-sm leading-6 text-primary">
                <p>
                  By tapping <strong>See My Coverage and Programs</strong>, you agree to receive calls
                  and text messages from Home Coverage Checker about your inspection, coverage review,
                  and program options, including messages sent by automated technology. Consent is not
                  a condition of purchase. Message frequency varies. Message and data rates may apply.
                  Reply STOP to opt out and HELP for help. See our{" "}
                  <a href="/privacy" className="font-semibold underline">
                    Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a href="/terms" className="font-semibold underline">
                    Terms of Use
                  </a>
                  .
                </p>
              </div>
            </div>
          ) : null}

          {step === 6 ? (
            <div className="funnel-step space-y-6" data-testid="results-screen">
              <div>
                <p className="text-sm font-semibold text-trust">
                  Tailored to the {noun} you reported
                </p>
                <h3 className="mt-1 font-heading text-2xl font-semibold text-primary sm:text-3xl">
                  {results.headline}
                </h3>
              </div>
              <div className="space-y-3">
                {results.notes.map((note) => (
                  <article
                    key={note.title}
                    className={`rounded-3xl p-5 ${
                      note.tone === "gap" ? "bg-sand" : note.tone === "strong" ? "bg-trust-soft" : "bg-background"
                    }`}
                  >
                    <h4 className="font-heading text-lg font-semibold text-primary">{note.title}</h4>
                    <p className="mt-1 text-base leading-7 text-muted">{note.body}</p>
                  </article>
                ))}
              </div>
              <div>
                <h4 className="font-heading text-xl font-semibold text-primary">
                  California and local programs you may qualify for
                </h4>
                <p className="mt-2 text-base leading-7 text-muted">{results.programPromise}</p>
                <div className="mt-4 grid gap-3">
                  {results.programs.map((program) => (
                    <article
                      key={program.id}
                      data-testid={`program-${program.id}`}
                      className="rounded-3xl bg-background p-5 ring-1 ring-line"
                    >
                      <h5 className="font-heading font-semibold text-primary">{program.name}</h5>
                      <p className="mt-1 text-base font-semibold text-accent">{program.amount}</p>
                      <p className="mt-1 text-base text-muted">{program.reason}</p>
                    </article>
                  ))}
                </div>
              </div>
              <p className="text-base leading-7 text-muted">{results.eligibilityNote}</p>
              <p className="rounded-3xl bg-primary p-5 text-base leading-7 text-white">
                Home Coverage Checker is one organization. Our licensed California contractor, in-house
                insurance broker, and local program team work together under one roof to navigate
                coverage, file claims and applications, and pursue the strongest outcome for your home.
              </p>
            </div>
          ) : null}

          {error ? (
            <p className="mt-4 text-base font-semibold text-accent" role="alert">
              {error}
            </p>
          ) : null}

          {step > 1 && step < 6 ? (
            <div className="sticky bottom-0 mt-6 -mx-4 border-t border-line bg-white/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  data-testid="back-step"
                  onClick={goBack}
                  className="min-h-12 rounded-full border border-line px-5 text-base font-semibold text-primary"
                >
                  Back
                </button>
                {step < 5 ? (
                  <button
                    type="button"
                    data-testid="continue-step"
                    onClick={goNext}
                    className="min-h-12 flex-1 rounded-full bg-accent px-5 text-base font-semibold text-white hover:bg-accent-hover"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    type="button"
                    data-testid="submit-lead"
                    onClick={submit}
                    disabled={submitting}
                    className="min-h-12 flex-1 rounded-full bg-accent px-5 text-base font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
                  >
                    {submitting ? "Sending..." : "See My Coverage and Programs"}
                  </button>
                )}
              </div>
            </div>
          ) : null}
        </div>
      </div>
      {step === 6 ? <HowItWorks heading="How it works from here" /> : null}
    </section>
  );
}
