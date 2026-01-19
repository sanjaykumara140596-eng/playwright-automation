import { test } from "@playwright/test";
import { log } from "node:console";

test("Alert Handling", async ({ page }) => {

  // Step 1: Open Alerts page
  await page.goto("https://demo.automationtesting.in/Alerts.html");

  // ===============================
  // 1️⃣ SIMPLE ALERT (OK button)
  // ===============================
  await page.once("dialog", async (dialog) => {
    console.log("Simple Alert Text:", dialog.message());
    await dialog.accept(); // click OK
  });

  const simpleBtn = page.locator("//button[@onclick='alertbox()']");
  await simpleBtn.click();


  // ===============================
  // 2️⃣ CONFIRM ALERT (OK / Cancel)
  // ===============================
  // const confirmTab = page.locator("//a[text()='Alert with OK & Cancel ']");
  // await confirmTab.click();

  // await page.once("dialog", async (dialog) => {
  //   console.log("Confirm Alert Text:", dialog.message());
  //   await dialog.dismiss(); // click Cancel
  // });

  // const confirmBtn = page.locator("//button[@onclick='confirmbox()']");
  // await confirmBtn.click(); 


 

const confirmTab = page.locator("");
confirmTab.click();

await page.once("dialog",async (dialog) => {
  console.log("Confirm Alert Text:", dialog.message());
  await dialog.accept();
  

})

const confirmBtn = page.locator("");
await confirmBtn.click();


//   // ===============================
//   // 3️⃣ PROMPT ALERT (Textbox)
//   // ===============================
//   const promptTab = page.locator("//a[text()='Alert with Textbox ']");
//   await promptTab.click();

//   await page.once("dialog", async (dialog) => {
//     console.log("Prompt Alert Text:", dialog.message());
//     console.log("Default Value:", dialog.defaultValue());
//     await dialog.accept("Playwright"); // enter text + OK
//   });

//   const promptBtn = page.locator("//button[@onclick='promptbox()']");
//   await promptBtn.click();

});