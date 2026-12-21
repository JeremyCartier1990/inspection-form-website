const STEPS = [
  {
    title: "Licensed California contractor inspects",
    body: "Our contractor inspects the home and documents the damage with photos, notes, and a clear condition report.",
  },
  {
    title: "In-house insurance broker handles claims",
    body: "The same organization reviews your policy and handles insurance claims. You are not handed off to a separate broker.",
  },
  {
    title: "We file local and state program applications",
    body: "Our local program team verifies qualification and files grant and rehab applications for eligible households.",
  },
  {
    title: "Senior home adaptations supported too",
    body: "When it helps someone stay safe at home, we also support walk-in showers, grab bars, and other safety upgrades.",
  },
];

export function HowItWorks({ heading = "How it works" }: { heading?: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12" aria-labelledby="how-it-works-heading">
      <h2 id="how-it-works-heading" className="font-heading text-3xl font-semibold text-primary">
        {heading}
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
        Licensed California contractor, in-house insurance broker, and local program team — one
        organization, working together under one roof.
      </p>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2">
        {STEPS.map((step, index) => (
          <li key={step.title} className="rounded-3xl bg-card p-5 shadow-[0_10px_24px_rgba(18,32,51,0.05)] ring-1 ring-line">
            <p className="text-sm font-semibold text-trust">Step {index + 1}</p>
            <h3 className="mt-1 font-heading text-lg font-semibold text-primary">{step.title}</h3>
            <p className="mt-2 text-base leading-7 text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
