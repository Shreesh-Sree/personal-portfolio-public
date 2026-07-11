import { test, expect } from "@playwright/test";

/**
 * PLAYWRIGHT TESTS - Simplified for reliability
 */

// Increase timeout for all tests
test.setTimeout(60000);

test.describe("Homepage", () => {
  test("should load successfully", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
    await expect(page).toHaveTitle(/.+/);
  });

  test("should display content", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    
    // Page should have text
    const text = await page.locator("body").textContent();
    expect(text?.length).toBeGreaterThan(100);
  });

  test("should have heading", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1").first()).toBeVisible();
  });
});

test.describe("Navigation", () => {
  test("should navigate to About page", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    const link = page.locator('a[href="/about"]').first();
    await link.waitFor({ state: "visible" });
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await expect(page).toHaveURL(/.*about/);
    await expect(page.locator("body")).toBeVisible();
  });

  test("should navigate to Work page", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    const link = page.locator('a[href="/work"]').first();
    await link.waitFor({ state: "visible" });
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await expect(page).toHaveURL(/.*work/);
    await expect(page.locator("body")).toBeVisible();
  });

  test("should navigate to Thoughts page", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    const link = page.locator('a[href="/thoughts"]').first();
    await link.waitFor({ state: "visible" });
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await expect(page).toHaveURL(/.*thoughts/);
    await expect(page.locator("body")).toBeVisible();
  });
});

test.describe("Responsive", () => {
  test("desktop viewport", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
  });

  test("tablet viewport", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
  });

  test("mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
  });
});

test.describe("Network", () => {
  test("homepage returns 200", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
  });

  test("about page returns 200", async ({ page }) => {
    const response = await page.goto("/about");
    expect(response?.status()).toBe(200);
  });

  test("work page returns 200", async ({ page }) => {
    const response = await page.goto("/work");
    expect(response?.status()).toBe(200);
  });

  test("thoughts page returns 200", async ({ page }) => {
    const response = await page.goto("/thoughts");
    expect(response?.status()).toBe(200);
  });
});

test.describe("Accessibility", () => {
  test("has heading structure", async ({ page }) => {
    await page.goto("/");
    const h1Count = await page.locator("h1").count();
    expect(h1Count).toBeGreaterThanOrEqual(1);
  });

  test("images have alt text", async ({ page }) => {
    await page.goto("/");
    const images = await page.locator("img").all();
    for (const img of images) {
      await expect(img).toHaveAttribute("alt");
    }
  });
});

test.describe("Performance", () => {
  test("page loads within 5 seconds", async ({ page }) => {
    const start = Date.now();
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    const loadTime = Date.now() - start;
    expect(loadTime).toBeLessThan(5000);
  });
});
