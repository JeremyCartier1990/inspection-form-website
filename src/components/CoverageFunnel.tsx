"use client";

import { useMemo, useState, type ReactNode } from "react";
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
  ISSUE_DESCRIPTIONS,
  ISSUE_LABELS,
  ISSUE_START_LABELS,
  POLICY_LABELS,
  SENIOR_LABELS,
  VISUAL_MATCH_LABELS,
  YES_NO_LABELS,
  YES_NO_UNSURE_LABELS,
} from "@/lib/labels";
import { buildSaraPayload, needsFoundationDetails } from "@/lib/payload";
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
  VISUAL_MATCHES,
  YES_NO,
  YES_NO_UNSURE,
  type FoundationConcernId,
  type FoundationType,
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
      className={`min-h-11 w-full rounded-2xl border p-4 text-left transition ${
        selected
          ? "border-accent bg-sand ring-2 ring-accent"
          : "border-line bg-card hover:border-trust"
      }`}
    >
      {children}
      <span className="mt-2 block font-heading text-base font-semibold text-primary">{title}</span>
      {description ? <span className="mt-1 block text-sm text-muted">{description}</span> : null}
    </button>
  );
}

export function CoverageFunnel() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<LeadFormState>(INITIAL_FORM);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const results = useMemo(() => qualifyLead(form), [form]);
  const showFoundation = needsFoundationDetails(form);

  const update = (patch: Partial<LeadFormState>) => setForm((current) => ({ ...current, ...patch }));

  const canContinue = () => {
    if (step === 1) {
      if (form.issues.length === 0) return false;
      if (form.issues.includes("leaks") && form.leakLocations.length === 0) return false;
      return true;
    }
    if (step === 2) {
      if (showFoundation && !form.foundationType) return false;
      return true;
    }
    if (step === 3) {
      return Boolean(
        form.street &&
          form.city &&
          form.state &&
          form.zip.length === 5 &&
          form.ownerOccupied &&
          form.policies.length &&
          form.issueStart &&
          form.pre1980Raised &&
          form.seniorStatus,
      );
    }
    if (step === 4) {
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
    setStep((current) => Math.min(current + 1, 5));
    document.getElementById("checker")?.scrollIntoView({ behavior: "smooth", block: "start" });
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
      setStep(5);
      document.getElementById("checker")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="checker" className="mx-auto max-w-5xl px-4 py-6" data-testid="coverage-funnel">
      <div className="rounded-2xl bg-card p-4 shadow-sm ring-1 ring-line sm:p-6">
        <p className="text-sm font-semibold text-trust">
          In-house insurance broker + licensed California contractor
        </p>
        <h2 className="mt-1 font-heading text-2xl font-semibold text-primary">
          Tell us what you are seeing
        </h2>
        <p className="mt-2 text-sm text-muted">
          Start with the problem. Contact details come last. One organization handles inspection,
          claims, and program applications under one roof.
        </p>

        {step < 5 ? (
          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between text-sm text-muted">
              <span>Step {step} of 4</span>
              <span>{["Symptoms", "Visual match", "Home details", "Contact"][step - 1]}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-sand">
              <div className="h-full bg-trust" style={{ width: `${(step / 4) * 100}%` }} />
            </div>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="mt-6 space-y-4">
            <p className="font-semibold text-primary">What is going on at the home?</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {ISSUE_TYPES.map((issue) => (
                <TapCard
                  key={issue}
                  testId={`issue-${issue}`}
                  selected={form.issues.includes(issue)}
                  onClick={() => {
                    const issues = toggleValue(form.issues, issue);
                    update({
                      issues,
                      leakLocations: issues.includes("leaks") ? form.leakLocations : [],
                    });
                  }}
                  title={ISSUE_LABELS[issue]}
                  description={ISSUE_DESCRIPTIONS[issue]}
                />
              ))}
            </div>
            {form.issues.includes("leaks") ? (
              <div>
                <p className="mb-2 font-semibold text-primary">Where is the leak?</p>
                <div className="flex flex-wrap gap-2">
                  {LEAK_LOCATIONS.map((location) => {
                    const selected = form.leakLocations.includes(location);
                    return (
                      <button
                        key={location}
                        type="button"
                        data-testid={`leak-${location.toLowerCase()}`}
                        aria-pressed={selected}
                        onClick={() =>
                          update({
                            leakLocations: toggleValue(form.leakLocations, location as LeakLocation),
                          })
                        }
                        className={`min-h-11 rounded-full px-4 text-sm font-semibold ${
                          selected ? "bg-accent text-white" : "bg-sand text-primary"
                        }`}
                      >
                        {location}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        {step === 2 ? (
          <div className="mt-6 space-y-6">
            <div>
              <p className="font-semibold text-primary">Optional: tap what looks closest</p>
              <p className="mt-1 text-sm text-muted">
                These are simple drawings, not photo analysis. Skip any that do not match.
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {VISUAL_MATCHES.map((id) => {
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

            {showFoundation ? (
              <>
                <div>
                  <p className="font-semibold text-primary">Foundation concerns</p>
                  <p className="mt-1 text-sm text-muted">Select everything that applies.</p>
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
          </div>
        ) : null}

        {step === 3 ? (
          <div className="mt-6 space-y-6">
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
              <legend className="mb-2 font-semibold text-primary">Do you own and live in this home?</legend>
              <div className="flex flex-wrap gap-2">
                {YES_NO.map((value) => (
                  <button
                    key={value}
                    type="button"
                    data-testid={`owns-${value}`}
                    aria-pressed={form.ownerOccupied === value}
                    onClick={() => update({ ownerOccupied: value })}
                    className={`min-h-11 rounded-full px-4 text-sm font-semibold ${
                      form.ownerOccupied === value ? "bg-accent text-white" : "bg-sand text-primary"
                    }`}
                  >
                    {YES_NO_LABELS[value]}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 font-semibold text-primary">Home insurance policy type</legend>
              <p className="mb-2 text-sm text-muted">Select every policy that applies. Earthquake coverage can be combined with another policy.</p>
              <div className="grid gap-2">
                {POLICY_TYPES.map((policy) => (
                  <button
                    key={policy}
                    type="button"
                    data-testid={`policy-${policy}`}
                    aria-pressed={form.policies.includes(policy)}
                    onClick={() => update({ policies: toggleValue(form.policies, policy as PolicyType) })}
                    className={`min-h-11 rounded-2xl border px-4 py-3 text-left text-sm font-semibold ${
                      form.policies.includes(policy)
                        ? "border-accent bg-sand ring-2 ring-accent"
                        : "border-line bg-white"
                    }`}
                  >
                    {POLICY_LABELS[policy]}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 font-semibold text-primary">How did the issue start?</legend>
              <div className="grid gap-2">
                {ISSUE_START.map((value) => (
                  <button
                    key={value}
                    type="button"
                    data-testid={`start-${value}`}
                    aria-pressed={form.issueStart === value}
                    onClick={() => update({ issueStart: value })}
                    className={`min-h-11 rounded-2xl border px-4 py-3 text-left text-sm font-semibold ${
                      form.issueStart === value
                        ? "border-accent bg-sand ring-2 ring-accent"
                        : "border-line bg-white"
                    }`}
                  >
                    {ISSUE_START_LABELS[value]}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 font-semibold text-primary">
                Was the home built before 1980 on a raised / crawl-space foundation?
              </legend>
              <div className="flex flex-wrap gap-2">
                {YES_NO_UNSURE.map((value) => (
                  <button
                    key={value}
                    type="button"
                    data-testid={`pre1980-${value}`}
                    aria-pressed={form.pre1980Raised === value}
                    onClick={() => update({ pre1980Raised: value })}
                    className={`min-h-11 rounded-full px-4 text-sm font-semibold ${
                      form.pre1980Raised === value ? "bg-accent text-white" : "bg-sand text-primary"
                    }`}
                  >
                    {YES_NO_UNSURE_LABELS[value]}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 font-semibold text-primary">
                Senior (62+) or income-eligible household?
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {SENIOR_STATUS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    data-testid={`senior-${value}`}
                    aria-pressed={form.seniorStatus === value}
                    onClick={() => update({ seniorStatus: value })}
                    className={`min-h-11 rounded-2xl border px-4 py-3 text-left text-sm font-semibold ${
                      form.seniorStatus === value
                        ? "border-accent bg-sand ring-2 ring-accent"
                        : "border-line bg-white"
                    }`}
                  >
                    {SENIOR_LABELS[value]}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        ) : null}

        {step === 4 ? (
          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="full-name" className="mb-1 block text-sm font-semibold text-primary">
                Full name
              </label>
              <input
                id="full-name"
                data-testid="contact-name"
                autoComplete="name"
                value={form.fullName}
                onChange={(event) => update({ fullName: event.target.value })}
                className="min-h-11 w-full rounded-xl border border-line bg-white px-3 text-base"
              />
            </div>
            <div>
              <label htmlFor="phone" className="mb-1 block text-sm font-semibold text-primary">
                Phone
              </label>
              <input
                id="phone"
                data-testid="contact-phone"
                autoComplete="tel"
                inputMode="tel"
                value={form.phone}
                onChange={(event) => update({ phone: formatUsPhone(event.target.value) })}
                className="min-h-11 w-full rounded-xl border border-line bg-white px-3 text-base"
                placeholder="(555) 555-5555"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-semibold text-primary">
                Email <span className="font-normal text-muted">(optional)</span>
              </label>
              <input
                id="email"
                data-testid="contact-email"
                autoComplete="email"
                type="email"
                value={form.email}
                onChange={(event) => update({ email: event.target.value })}
                className="min-h-11 w-full rounded-xl border border-line bg-white px-3 text-base"
              />
            </div>
            <div>
              <label htmlFor="inspection-date" className="mb-1 block text-sm font-semibold text-primary">
                Preferred inspection date <span className="font-normal text-muted">(optional)</span>
              </label>
              <input
                id="inspection-date"
                data-testid="inspection-date"
                type="date"
                value={form.inspectionDate}
                onChange={(event) => update({ inspectionDate: event.target.value })}
                className="min-h-11 w-full rounded-xl border border-line bg-white px-3 text-base"
              />
            </div>
            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-primary">
                Preferred hourly slot <span className="font-normal text-muted">(optional)</span>
              </legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {INSPECTION_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    data-testid={`slot-${slot}`}
                    aria-pressed={form.inspectionSlot === slot}
                    onClick={() =>
                      update({ inspectionSlot: form.inspectionSlot === slot ? "" : slot })
                    }
                    className={`min-h-11 rounded-xl border px-3 text-sm font-semibold ${
                      form.inspectionSlot === slot
                        ? "border-accent bg-sand ring-2 ring-accent"
                        : "border-line bg-white"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="rounded-2xl bg-trust-soft p-4 text-sm leading-6 text-primary">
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

        {step === 5 ? (
          <div className="mt-6 space-y-6" data-testid="results-screen">
            <div>
              <p className="text-sm font-semibold text-trust">Your personalized coverage check</p>
              <h3 className="mt-1 font-heading text-2xl font-semibold text-primary">{results.headline}</h3>
            </div>
            <div className="space-y-3">
              {results.notes.map((note) => (
                <article
                  key={note.title}
                  className={`rounded-2xl p-4 ${
                    note.tone === "gap" ? "bg-sand" : note.tone === "strong" ? "bg-trust-soft" : "bg-background"
                  }`}
                >
                  <h4 className="font-heading font-semibold text-primary">{note.title}</h4>
                  <p className="mt-1 text-sm leading-6 text-muted">{note.body}</p>
                </article>
              ))}
            </div>
            <div>
              <h4 className="font-heading text-xl font-semibold text-primary">
                California and local programs you may qualify for
              </h4>
              <p className="mt-2 text-sm leading-6 text-muted">{results.programPromise}</p>
              <div className="mt-4 grid gap-3">
                {results.programs.map((program) => (
                  <article
                    key={program.id}
                    data-testid={`program-${program.id}`}
                    className="rounded-2xl bg-background p-4 ring-1 ring-line"
                  >
                    <h5 className="font-heading font-semibold text-primary">{program.name}</h5>
                    <p className="mt-1 text-sm font-semibold text-accent">{program.amount}</p>
                    <p className="mt-1 text-sm text-muted">{program.reason}</p>
                  </article>
                ))}
              </div>
            </div>
            <p className="text-sm leading-6 text-muted">{results.eligibilityNote}</p>
            <p className="rounded-2xl bg-primary p-4 text-sm leading-6 text-white">
              Home Coverage Checker is one organization. Our licensed California contractor, in-house
              insurance broker, and local program team work together under one roof to navigate
              coverage, file claims and applications, and pursue the strongest outcome for your home.
            </p>
          </div>
        ) : null}

        {error ? (
          <p className="mt-4 text-sm font-semibold text-accent" role="alert">
            {error}
          </p>
        ) : null}

        {step < 5 ? (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {step > 1 ? (
              <button
                type="button"
                data-testid="back-step"
                onClick={() => {
                  setError("");
                  setStep((current) => current - 1);
                }}
                className="min-h-11 rounded-full border border-line px-5 font-semibold text-primary"
              >
                Back
              </button>
            ) : null}
            {step < 4 ? (
              <button
                type="button"
                data-testid="continue-step"
                onClick={goNext}
                className="min-h-11 flex-1 rounded-full bg-accent px-5 font-semibold text-white hover:bg-accent-hover"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                data-testid="submit-lead"
                onClick={submit}
                disabled={submitting}
                className="min-h-11 flex-1 rounded-full bg-accent px-5 font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
              >
                {submitting ? "Sending..." : "See My Coverage and Programs"}
              </button>
            )}
          </div>
        ) : null}
      </div>
      {step === 5 ? <HowItWorks heading="How it works from here" /> : null}
    </section>
  );
}
