import { validateLeadPayload } from "@/lib/payload";
import type { SaraLeadPayload } from "@/lib/types";

const DEFAULT_WEBHOOK =
  "https://sara-api-udi5a.ondigitalocean.app/webhooks/in/76a160cd-0d9d-4ead-b3fa-b416d91d9df4";

function isDryRun(request: Request) {
  if (process.env.DRY_RUN_WEBHOOK === "true") return true;
  if (process.env.NODE_ENV !== "production" && request.headers.get("x-dry-run") === "1") {
    return true;
  }
  return false;
}

export async function POST(request: Request) {
  let body: Partial<SaraLeadPayload>;
  try {
    body = (await request.json()) as Partial<SaraLeadPayload>;
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const payload: SaraLeadPayload = {
    name: String(body.name ?? "").trim(),
    first_name: String(body.first_name ?? "").trim(),
    last_name: String(body.last_name ?? "").trim(),
    phone: String(body.phone ?? "").replace(/\D/g, ""),
    address: String(body.address ?? "").trim(),
    street: String(body.street ?? "").trim(),
    city: String(body.city ?? "").trim(),
    state: String(body.state ?? "").trim(),
    zip: String(body.zip ?? "").trim(),
    issue_type: String(body.issue_type ?? "").trim(),
    location_tags: String(body.location_tags ?? "").trim(),
    visual_matches: String(body.visual_matches ?? "").trim(),
    ai_photo_analysis: String(body.ai_photo_analysis ?? "").trim(),
    insurance_details: String(body.insurance_details ?? "").trim(),
    senior_status: String(body.senior_status ?? "").trim(),
    redtrack_click_id: String(body.redtrack_click_id ?? "").trim(),
    utm_source: String(body.utm_source ?? "").trim(),
    utm_medium: String(body.utm_medium ?? "").trim(),
    utm_campaign: String(body.utm_campaign ?? "").trim(),
    utm_term: String(body.utm_term ?? "").trim(),
    utm_content: String(body.utm_content ?? "").trim(),
    source: "inspection_form",
  };

  if (body.email) payload.email = String(body.email).trim();
  if (body.inspection_date) payload.inspection_date = String(body.inspection_date).trim();
  if (body.inspection_slot) payload.inspection_slot = String(body.inspection_slot).trim();

  const missing = validateLeadPayload(payload);
  if (missing.length > 0) {
    return Response.json(
      { ok: false, error: `Missing or invalid fields: ${missing.join(", ")}` },
      { status: 400 },
    );
  }

  if (isDryRun(request)) {
    return Response.json({ ok: true, dryRun: true, payload });
  }

  const webhookUrl = process.env.SARA_WEBHOOK_URL || DEFAULT_WEBHOOK;

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!upstream.ok) {
      return Response.json(
        { ok: false, error: "Lead service rejected the request." },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "Unable to reach the lead service." }, { status: 502 });
  }
}
