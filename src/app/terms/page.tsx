import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use | Home Coverage Checker",
  description: "Terms for using the Home Coverage Checker website and SMS updates.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-heading text-3xl font-semibold text-primary">Terms of Use</h1>
      <p className="mt-2 text-base text-muted">Last updated: December 20, 2026</p>
      <div className="mt-6 space-y-4 text-base leading-7 text-muted">
        <p>
          These terms govern your use of the Home Coverage Checker website and coverage checker.
          Home Coverage Checker is one organization: a licensed California contractor, in-house
          insurance broker, and local program team working together under one roof.
        </p>
        <h2 className="font-heading text-xl font-semibold text-primary">No guarantee of coverage or funding</h2>
        <p>
          Results on this site are educational. They are not a coverage determination, claim
          approval, grant award, or contractor proposal. Final eligibility depends on inspection
          findings and a review of your policy and program rules.
        </p>
        <h2 className="font-heading text-xl font-semibold text-primary">SMS terms</h2>
        <p>
          By submitting the form, you consent to receive calls and text messages from Home Coverage
          Checker about your request, including messages sent by automated technology. Consent is not
          a condition of purchase. Message frequency varies. Message and data rates may apply. Reply
          STOP to opt out. Reply HELP for help. Carriers are not liable for delayed or undelivered
          messages.
        </p>
        <h2 className="font-heading text-xl font-semibold text-primary">Acceptable use</h2>
        <p>
          You agree to provide accurate information and to use the site only for a genuine coverage
          and program review of a California property you own or are authorized to discuss.
        </p>
        <h2 className="font-heading text-xl font-semibold text-primary">Contact</h2>
        <p>
          Questions about these terms can be sent by replying to any Home Coverage Checker message
          about your request. See also our Privacy Policy.
        </p>
      </div>
    </article>
  );
}
