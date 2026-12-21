import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Home Coverage Checker",
  description: "How Home Coverage Checker collects and uses homeowner information.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-heading text-3xl font-semibold text-primary">Privacy Policy</h1>
      <p className="mt-2 text-base text-muted">Last updated: December 20, 2026</p>
      <div className="mt-6 space-y-4 text-base leading-7 text-muted">
        <p>
          Home Coverage Checker is an independent California homeowner brand. This policy explains
          how we collect, use, and share information when you use this website or submit the coverage
          checker form.
        </p>
        <h2 className="font-heading text-xl font-semibold text-primary">Information we collect</h2>
        <p>
          We collect the details you submit, including your name, phone number, optional email,
          property address, issue description, insurance answers, household program answers, and
          optional inspection date and time. We also collect campaign parameters such as UTM values
          and click identifiers so we can understand how you found us.
        </p>
        <h2 className="font-heading text-xl font-semibold text-primary">How we use information</h2>
        <p>
          We use your information to inspect the property, review coverage, handle claims, check
          local and state programs, schedule visits, and contact you about your request. Our licensed
          California contractor, in-house insurance broker, and local program team work as one
          organization.
        </p>
        <h2 className="font-heading text-xl font-semibold text-primary">SMS and calls</h2>
        <p>
          If you submit the form, you agree that Home Coverage Checker may call or text you about
          your inspection, coverage review, and program options, including messages sent with
          automated technology. Consent is not a condition of purchase. Message frequency varies.
          Message and data rates may apply. Reply STOP to opt out and HELP for help.
        </p>
        <h2 className="font-heading text-xl font-semibold text-primary">Sharing</h2>
        <p>
          We share information with service providers that help us operate the website, store leads,
          and complete inspections or applications. We do not sell your personal information.
        </p>
        <h2 className="font-heading text-xl font-semibold text-primary">Contact</h2>
        <p>
          For privacy questions, use the contact details provided after you submit a coverage check,
          or reply to any message you receive from Home Coverage Checker.
        </p>
      </div>
    </article>
  );
}
