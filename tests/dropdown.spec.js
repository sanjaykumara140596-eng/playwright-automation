import { test } from "@playwright/test";

test("Dropdown Handling", async ({ page }) => {
  await page.goto("https://letcode.in/dropdowns");

  const fruits = page.locator("//select[@id ='fruits']");
  await fruits.selectOption({label : "Orange"});
  await fruits.selectOption({index : 2});
  await fruits.selectOption({value : "3"});
  const selectedFruit = await fruits.locator("option:checked");
  const txt = await selectedFruit.textContent();
  console.log("Selected fruit is: "+txt);
  


})
