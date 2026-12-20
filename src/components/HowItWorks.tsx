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
    <section className="mx-auto max-w-5xl px-4 py-10" aria-labelledby="how-it-works-heading">
      <h2 id="how-it-works-heading" className="font-heading text-2xl font-semibold text-primary">
        {heading}
      </h2>
      <p className="mt-2 max-w-2xl text-muted">
        Licensed California contractor, in-house insurance broker, and local program team — one
        organization, working together under one roof.
      </p>
      <ol className="mt-6 grid gap-4 sm:grid-cols-2">
        {STEPS.map((step, index) => (
          <li key={step.title} className="rounded-2xl bg-card p-5 shadow-sm ring-1 ring-line">
            <p className="text-sm font-semibold text-trust">Step {index + 1}</p>
            <h3 className="mt-1 font-heading text-lg font-semibold text-primary">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
