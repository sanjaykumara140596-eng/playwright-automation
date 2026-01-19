import { test } from "@playwright/test";

test("Frame Handling", async ({ page }) => {

  await page.goto("https://demo.automationtesting.in/Frames.html");

//   const firstFrame = await page.frameLocator("//iframe[@id='singleframe']");
//   const frameTxtBox = await firstFrame.locator("//input[@type='text']");
//   await frameTxtBox.fill("Single Frame Text");

//   // await page.waitForTimeout(4000);

//   const frameBtn = await page.locator("//a[text()='Iframe with in an Iframe']");
//   await frameBtn.click();

//   const outer = await page.frameLocator("//iframe[@src='MultipleFrames.html']");
//   const inner = await outer.frameLocator("//iframe[@src='SingleFrame.html']");
//   const innerFrameTxtBox = await inner.locator("//input[@type='text']");
//   await innerFrameTxtBox.fill("Inner Frame Text");


// ----------------------
// SINGLE IFRAME
// ----------------------
const firstFrame = page.frameLocator("//iframe[@id='singleframe']");
const textBox = firstFrame.locator("//input[@type='text']");
await textBox.fill("hey you");

await page.waitForTimeout(3000);

// ----------------------
// CLICK NESTED IFRAME TAB
// ----------------------

const frameBtn = page.locator("//a[normalize-space()='Iframe with in an Iframe']");
await frameBtn.click();

await page.waitForTimeout(3000);

// ----------------------
// NESTED IFRAME
// ----------------------
const outer = page.frameLocator("//iframe[@src='MultipleFrames.html']");
const inner = outer.frameLocator("//iframe[@src='SingleFrame.html']");
const innerFrameTxtBox = inner.locator("//input[@type='text']");
await innerFrameTxtBox.fill("Hello");

await page.waitForTimeout(3000);

 });