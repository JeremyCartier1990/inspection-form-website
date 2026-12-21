import {
  Activity,
  BrickWall,
  Building2,
  DoorOpen,
  Droplets,
  Home,
  LayoutGrid,
  ShieldOff,
  TrendingDown,
  Wrench,
} from "lucide-react";

const RISK_STAGES = [
  {
    label: "Today",
    title: "A small crack",
    description:
      "A hairline crack or a door that sticks now and then. Usually the simplest, least expensive time to document it and check coverage or programs.",
  },
  {
    label: "Months later",
    title: "It spreads",
    description:
      "Cracks widen, floors start to slope, and doors and windows stop closing properly. Moisture can follow the same path.",
  },
  {
    label: "Left alone",
    title: "Major repairs",
    description:
      "Structural damage, water intrusion, and repairs that reach the walls, floors, and roof.",
  },
];

const DAMAGE_CARDS = [
  {
    title: "Framing & structure",
    description:
      "Movement puts stress on the frame of the house, twisting walls and weakening the structure over time.",
    icon: Building2,
  },
  {
    title: "Walls & ceilings",
    description:
      "Drywall and plaster crack, stucco splits outside, and cracks keep coming back after they are patched.",
    icon: BrickWall,
  },
  {
    title: "Floors & tile",
    description: "Floors slope and sag, tile and grout crack, and hardwood can separate or buckle.",
    icon: LayoutGrid,
  },
  {
    title: "Doors & windows",
    description:
      "Frames go out of square, so doors stick or will not lock and windows jam, leak, or crack.",
    icon: DoorOpen,
  },
  {
    title: "Roof & chimney",
    description: "The roof line can sag and leak, and chimneys can lean or pull away from the house.",
    icon: Home,
  },
  {
    title: "Plumbing",
    description:
      "A shifting slab or foundation can crack pipes under your home, causing hidden leaks and water damage.",
    icon: Wrench,
  },
  {
    title: "Water, mold & pests",
    description:
      "Cracks let moisture in, which can lead to mold, wood rot, and an open door for termites.",
    icon: Droplets,
  },
  {
    title: "Home value",
    description:
      "Foundation issues show up in buyer inspections and can scare off buyers or force a lower price.",
    icon: TrendingDown,
  },
  {
    title: "Earthquake safety",
    description:
      "In California, a weakened foundation leaves your home more vulnerable when the ground shakes.",
    icon: Activity,
  },
];

const FAQS = [
  {
    question: "Who is Home Coverage Checker?",
    answer:
      "Home Coverage Checker is one independent California organization. Our licensed contractor, in-house insurance broker, and local program team work together under one roof.",
  },
  {
    question: "Does this guarantee an insurance claim or grant?",
    answer:
      "No. The checker shows likely coverage paths and programs based on your answers. Final eligibility depends on inspection findings and a review of your policy and program rules.",
  },
  {
    question: "Will my homeowners insurance pay for foundation repairs?",
    answer:
      "Usually not for settling or wear and tear. Sudden covered losses are different. Our in-house insurance broker reviews the policy against what the inspection documents.",
  },
  {
    question: "Which programs do you check?",
    answer:
      "Depending on your answers, we review Earthquake Brace + Bolt and the supplemental grant, the LA County Senior Grant, LAHD Handyworker, local city CDBG rehabilitation grants, and USDA Section 504. Our team verifies qualification and handles the applications.",
  },
  {
    question: "Will you text me?",
    answer:
      "If you submit the form, we may call or text about your inspection and coverage review. Message and data rates may apply. Reply STOP to opt out and HELP for help.",
  },
];

export function LandingSections() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-8" aria-labelledby="risk-heading">
        <h2 id="risk-heading" className="font-heading text-3xl font-semibold text-primary">
          Foundation problems do not fix themselves.
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
          Soil keeps moving and water keeps finding the cracks. What starts as a hairline crack can
          turn into damage throughout the house.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {RISK_STAGES.map((stage) => (
            <article key={stage.label} className="rounded-3xl bg-card p-5 shadow-[0_10px_24px_rgba(18,32,51,0.05)] ring-1 ring-line">
              <p className="text-sm font-semibold text-accent">{stage.label}</p>
              <h3 className="mt-1 font-heading text-lg font-semibold text-primary">{stage.title}</h3>
              <p className="mt-2 text-base leading-7 text-muted">{stage.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 rounded-3xl bg-sand p-5">
          <div className="flex items-start gap-3">
            <ShieldOff className="mt-1 h-5 w-5 text-accent" aria-hidden />
            <div>
              <h3 className="font-heading font-semibold text-primary">
                Foundation cracks usually are not covered by insurance.
              </h3>
              <p className="mt-2 text-base leading-7 text-muted">
                Most homeowners policies exclude settling, cracking, and wear and tear. Sudden covered
                losses and retrofit programs are a different conversation. Our in-house insurance
                broker and contractor review both with you.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8" aria-labelledby="damage-heading">
        <h2 id="damage-heading" className="font-heading text-3xl font-semibold text-primary">
          What an untreated foundation does to the rest of your house
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DAMAGE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.title} className="rounded-3xl bg-card p-5 shadow-[0_10px_24px_rgba(18,32,51,0.05)] ring-1 ring-line">
                <Icon className="h-5 w-5 text-trust" aria-hidden />
                <h3 className="mt-3 font-heading font-semibold text-primary">{card.title}</h3>
                <p className="mt-2 text-base leading-7 text-muted">{card.description}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-6 rounded-3xl bg-trust-soft p-5">
          <h3 className="font-heading font-semibold text-primary">Many foundation cracks can be repaired.</h3>
          <p className="mt-2 text-base leading-7 text-muted">
            Not every crack means a major job. Caught early, many cracks can be repaired without a
            full foundation replacement. Our licensed California contractor inspects the home and
            gives you a clear professional opinion.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8" aria-labelledby="trust-heading">
        <h2 id="trust-heading" className="font-heading text-3xl font-semibold text-primary">
          One team, under one roof
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Licensed California contractor",
              body: "We inspect and document water, mold, asbestos, fungal growth, and foundation conditions.",
            },
            {
              title: "In-house insurance broker",
              body: "The same organization reviews HO-3, HO-5, FAIR Plan, DIC, and earthquake policies and handles claims.",
            },
            {
              title: "Local program team",
              body: "We verify grant and rehab eligibility and file the applications for you.",
            },
          ].map((item) => (
            <article key={item.title} className="rounded-3xl bg-card p-5 shadow-[0_10px_24px_rgba(18,32,51,0.05)] ring-1 ring-line">
              <h3 className="font-heading font-semibold text-primary">{item.title}</h3>
              <p className="mt-2 text-base leading-7 text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 pb-14" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="font-heading text-3xl font-semibold text-primary">
          Frequently asked questions
        </h2>
        <div className="mt-8 space-y-3">
          {FAQS.map((faq) => (
            <details key={faq.question} className="rounded-3xl bg-card p-5 shadow-[0_10px_24px_rgba(18,32,51,0.05)] ring-1 ring-line">
              <summary className="min-h-11 cursor-pointer font-heading text-lg font-semibold text-primary">
                {faq.question}
              </summary>
              <p className="mt-2 text-base leading-7 text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
