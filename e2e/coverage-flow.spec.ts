import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const artifactsDir = "/opt/cursor/artifacts";

test.beforeAll(() => {
  fs.mkdirSync(artifactsDir, { recursive: true });
});

test("mobile leaks + foundation flow submits a dry-run payload and shows programs", async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.goto(
    "/?clickid=rt-click-123&utm_source=playwright&utm_medium=cpc&utm_campaign=mobile-e2e&utm_term=coverage&utm_content=hero",
  );

  await expect(page.getByRole("heading", { name: /See your coverage and programs/i })).toBeVisible();
  await expect(page.getByText("In-house insurance broker + licensed California contractor").first()).toBeVisible();
  await page.screenshot({ path: path.join(artifactsDir, "mobile_hero.png"), fullPage: false });

  await page.getByTestId("issue-leaks").click();
  await page.getByTestId("leak-foundation").click();
  await page.getByTestId("issue-seismic").click();
  await page.screenshot({ path: path.join(artifactsDir, "mobile_step1_symptoms.png"), fullPage: false });
  await page.getByTestId("continue-step").click();

  await expect(page.getByText("Optional: tap what looks closest")).toBeVisible();
  await page.getByTestId("visual-crawl-space-moisture").click();
  await page.getByTestId("visual-diagonal-wall-crack").click();
  await page.screenshot({ path: path.join(artifactsDir, "mobile_step2_visual_matches.png"), fullPage: false });
  await page.getByTestId("concern-wall-cracks").click();
  await page.getByTestId("concern-water-underneath").click();
  await page.getByTestId("foundation-raised-crawl-space").click();
  await page.screenshot({ path: path.join(artifactsDir, "mobile_step2_visual_foundation.png"), fullPage: false });
  await page.getByTestId("continue-step").click();

  await page.getByTestId("address-street").fill("123 Palm Ave");
  await page.getByTestId("address-city").fill("Los Angeles");
  await page.getByTestId("address-state").fill("CA");
  await page.getByTestId("address-zip").fill("90001");
  await page.getByTestId("owns-yes").click();
  await page.getByTestId("policy-ho3-ho5").click();
  await page.getByTestId("start-sudden").click();
  await page.getByTestId("pre1980-yes").click();
  await page.getByTestId("senior-both").click();
  await page.screenshot({ path: path.join(artifactsDir, "mobile_step3_qualification.png"), fullPage: false });
  await page.getByTestId("continue-step").click();

  await page.getByTestId("contact-name").fill("Jordan Hale");
  await page.getByTestId("contact-phone").fill("3105550199");
  await expect(page.getByTestId("contact-phone")).toHaveValue("(310) 555-0199");
  await page.getByTestId("contact-email").fill("jordan.hale@example.com");
  await page.getByTestId("inspection-date").fill("2026-12-28");
  await page.getByTestId("slot-10-11am").click();
  await expect(page.getByText(/By tapping See My Coverage and Programs/i)).toBeVisible();
  await expect(page.getByRole("link", { name: "Privacy Policy" }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Terms of Use" }).first()).toBeVisible();
  await page.screenshot({ path: path.join(artifactsDir, "mobile_step4_contact.png"), fullPage: false });

  const leadResponsePromise = page.waitForResponse(
    (response) => response.url().includes("/api/lead") && response.request().method() === "POST",
  );
  await page.getByTestId("submit-lead").click();
  const leadResponse = await leadResponsePromise;
  expect(leadResponse.ok()).toBeTruthy();
  const leadJson = (await leadResponse.json()) as {
    ok: boolean;
    dryRun?: boolean;
    payload?: Record<string, unknown>;
  };
  expect(leadJson.ok).toBe(true);
  expect(leadJson.dryRun).toBe(true);
  expect(leadJson.payload).toMatchObject({
    name: "Jordan Hale",
    first_name: "Jordan",
    last_name: "Hale",
    phone: "3105550199",
    email: "jordan.hale@example.com",
    street: "123 Palm Ave",
    city: "Los Angeles",
    state: "CA",
    zip: "90001",
    inspection_date: "2026-12-28",
    inspection_slot: "10-11am",
    redtrack_click_id: "rt-click-123",
    utm_source: "playwright",
    utm_medium: "cpc",
    utm_campaign: "mobile-e2e",
    utm_term: "coverage",
    utm_content: "hero",
    source: "inspection_form",
  });
  expect(String(leadJson.payload?.issue_type)).toContain("Water Damage / Leaks");
  expect(String(leadJson.payload?.issue_type)).toContain("Foundation");
  expect(String(leadJson.payload?.location_tags)).toContain("Foundation");
  expect(String(leadJson.payload?.visual_matches)).toContain("Crawl-space moisture");
  expect(String(leadJson.payload?.ai_photo_analysis)).toContain("Raised / crawl space");
  expect(String(leadJson.payload?.insurance_details)).toContain("HO-3");
  expect(String(leadJson.payload?.senior_status)).toContain("Both");

  await expect(page.getByTestId("results-screen")).toBeVisible();
  await expect(page.getByText("Strong claim potential for sudden water loss")).toBeVisible();
  await expect(page.getByTestId("program-ebb")).toBeVisible();
  await expect(page.getByTestId("program-senior-grant")).toBeVisible();
  await expect(page.getByTestId("program-handyworker")).toBeVisible();
  await expect(page.getByTestId("program-cdbg")).toBeVisible();
  await expect(page.getByTestId("program-usda-504")).toBeVisible();
  await expect(
    page.getByText("Our team verifies your exact qualification and handles all program applications for you."),
  ).toBeVisible();
  await expect(
    page.getByTestId("coverage-funnel").getByRole("heading", { name: "Licensed California contractor inspects" }),
  ).toBeVisible();
  await expect(page.getByTestId("results-screen").getByText(/work together under one roof/i)).toBeVisible();
  await page.screenshot({ path: path.join(artifactsDir, "mobile_results.png"), fullPage: true });

  await page.goto("/");
  await page.getByRole("heading", { name: "Foundation problems do not fix themselves." }).scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(artifactsDir, "mobile_foundation_risk.png"), fullPage: false });
  await page.getByRole("heading", { name: "What an untreated foundation does to the rest of your house" }).scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(artifactsDir, "mobile_damage_grid.png"), fullPage: false });

  await page.goto("/privacy");
  await expect(page.getByRole("heading", { name: "Privacy Policy" })).toBeVisible();
  await page.goto("/terms");
  await expect(page.getByRole("heading", { name: "Terms of Use" })).toBeVisible();

  expect(pageErrors, pageErrors.join("\n")).toEqual([]);
  expect(consoleErrors, consoleErrors.join("\n")).toEqual([]);
});
