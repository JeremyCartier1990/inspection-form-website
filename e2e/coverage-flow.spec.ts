import { expect, test, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const artifactsDir = "/opt/cursor/artifacts";

test.beforeAll(() => {
  fs.mkdirSync(artifactsDir, { recursive: true });
});

async function fillQualificationAndContact(page: Page) {
  await page.getByTestId("address-street").fill("123 Palm Ave");
  await page.getByTestId("address-city").fill("Los Angeles");
  await page.getByTestId("address-state").fill("CA");
  await page.getByTestId("address-zip").fill("90001");
  await page.getByTestId("owns-yes").click();
  await page.getByTestId("continue-step").click();

  await page.getByTestId("policy-ho3-ho5").click();
  await page.getByTestId("start-sudden").click();
  await page.getByTestId("pre1980-yes").click();
  await page.getByTestId("senior-both").click();
  await page.getByRole("heading", { name: /Let’s check coverage/i }).scrollIntoViewIfNeeded();
  await page.screenshot({
    path: path.join(artifactsDir, "mobile_step_qualification.png"),
    fullPage: false,
  });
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
  await page.screenshot({
    path: path.join(artifactsDir, "mobile_step_contact.png"),
    fullPage: false,
  });
  await page.getByTestId("coverage-funnel").getByText(/Reply STOP to opt out and HELP for help/i).scrollIntoViewIfNeeded();
  await page.screenshot({
    path: path.join(artifactsDir, "mobile_step_contact_consent.png"),
    fullPage: false,
  });
}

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

  await expect(page.getByRole("heading", { name: /What is the main problem at the home/i })).toBeVisible();
  await expect(page.getByText("Choose one primary issue")).toBeVisible();
  await expect(page.getByTestId("issue-leaks")).toBeVisible();
  await expect(page.getByTestId("issue-mold")).toBeVisible();
  await page.screenshot({ path: path.join(artifactsDir, "mobile_step1_issue.png"), fullPage: false });

  await page.getByTestId("issue-leaks").click();
  await expect(page.getByTestId("step-details")).toBeVisible();
  await expect(page.getByRole("heading", { name: /Where is the water showing up/i })).toBeVisible();
  await expect(page.getByTestId("visual-ceiling-water-stain")).toBeVisible();
  await expect(page.getByTestId("visual-active-drip")).toBeVisible();
  await expect(page.getByTestId("visual-dark-mold-patches")).toHaveCount(0);
  await expect(page.getByTestId("visual-diagonal-wall-crack")).toHaveCount(0);
  await expect(page.getByTestId("visual-mushroom-growth")).toHaveCount(0);
  await page.screenshot({
    path: path.join(artifactsDir, "mobile_step2_leaks.png"),
    fullPage: false,
  });
  await page.getByTestId("leak-foundation").click();
  await expect(page.getByRole("heading", { name: /Tell us about the foundation leak/i })).toBeVisible();
  await page.getByTestId("visual-crawl-space-moisture").click();
  await page.getByTestId("concern-wall-cracks").click();
  await page.getByTestId("concern-water-underneath").click();
  await page.getByTestId("foundation-raised-crawl-space").click();
  await page.getByTestId("continue-step").click();

  await fillQualificationAndContact(page);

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
  await page.getByTestId("coverage-funnel").scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(artifactsDir, "mobile_results.png"), fullPage: false });
  await page.screenshot({ path: path.join(artifactsDir, "mobile_results_full.png"), fullPage: true });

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

test("mobile mold branch shows only mold follow-up and submits a clean payload", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("issue-mold").click();
  await expect(page.getByTestId("step-details")).toBeVisible();
  await expect(page.getByRole("heading", { name: /Which mold signs match what you see/i })).toBeVisible();
  await expect(page.getByTestId("visual-dark-mold-patches")).toBeVisible();
  await expect(page.getByTestId("visual-ceiling-water-stain")).toBeVisible();
  await expect(page.getByTestId("visual-crawl-space-moisture")).toBeVisible();
  await expect(page.getByTestId("leak-roof")).toHaveCount(0);
  await expect(page.getByTestId("visual-active-drip")).toHaveCount(0);
  await expect(page.getByTestId("visual-diagonal-wall-crack")).toHaveCount(0);
  await expect(page.getByTestId("visual-mushroom-growth")).toHaveCount(0);
  await expect(page.getByTestId("visual-pre-1980-texture-wrap")).toHaveCount(0);
  await expect(page.getByTestId("concern-wall-cracks")).toHaveCount(0);
  await page.getByTestId("coverage-funnel").scrollIntoViewIfNeeded();
  await page.screenshot({
    path: path.join(artifactsDir, "mobile_step2_mold.png"),
    fullPage: false,
  });
  await page.getByTestId("visual-dark-mold-patches").click();
  await page.getByTestId("continue-step").click();

  await page.getByTestId("address-street").fill("456 Oak St");
  await page.getByTestId("address-city").fill("Pasadena");
  await page.getByTestId("address-state").fill("CA");
  await page.getByTestId("address-zip").fill("91101");
  await page.getByTestId("owns-yes").click();
  await page.getByTestId("continue-step").click();

  await page.getByTestId("policy-fair-with-dic").click();
  await page.getByTestId("start-gradual").click();
  await page.getByTestId("pre1980-unsure").click();
  await page.getByTestId("senior-no").click();
  await page.getByTestId("continue-step").click();

  await page.getByTestId("contact-name").fill("Morgan Lee");
  await page.getByTestId("contact-phone").fill("6265550144");

  const leadResponsePromise = page.waitForResponse(
    (response) => response.url().includes("/api/lead") && response.request().method() === "POST",
  );
  await page.getByTestId("submit-lead").click();
  const leadResponse = await leadResponsePromise;
  const leadJson = (await leadResponse.json()) as {
    ok: boolean;
    dryRun?: boolean;
    payload?: Record<string, unknown>;
  };
  expect(leadJson.ok).toBe(true);
  expect(leadJson.dryRun).toBe(true);
  expect(String(leadJson.payload?.issue_type)).toBe("Mold");
  expect(String(leadJson.payload?.location_tags)).toBe("");
  expect(String(leadJson.payload?.visual_matches)).toContain("Dark mold patches");
  expect(String(leadJson.payload?.visual_matches)).not.toContain("Diagonal wall crack");
  expect(leadJson.payload?.source).toBe("inspection_form");
  await expect(page.getByTestId("results-screen")).toBeVisible();
  await expect(page.getByText(/mold/i).first()).toBeVisible();
});

test("desktop step 1 and step 2 branching screens", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    isMobile: false,
    hasTouch: false,
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /What is the main problem at the home/i })).toBeVisible();
  await page.screenshot({ path: path.join(artifactsDir, "desktop_step1_issue.png"), fullPage: false });
  await page.getByTestId("issue-seismic").click();
  await expect(page.getByRole("heading", { name: /Which foundation signs match your home/i })).toBeVisible();
  await expect(page.getByTestId("visual-diagonal-wall-crack")).toBeVisible();
  await expect(page.getByTestId("visual-dark-mold-patches")).toHaveCount(0);
  await expect(page.getByTestId("leak-kitchen")).toHaveCount(0);
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(artifactsDir, "desktop_step2_foundation.png"), fullPage: false });
  await context.close();
});
