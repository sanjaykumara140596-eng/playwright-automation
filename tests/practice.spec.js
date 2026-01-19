/*import {test,expect} from "@playwright/test"
test ('Open Website', async ({page}) =>{
    await page.goto('https://www.instagram.com/');
    await expect (page).toHaveURL("https://www.instagram.com/");
    const currentUrl = await page.url();
    console.log(currentUrl);
    await expect(page).toHaveTitle("Instagram");
    const title = await page.title();
    console.log(title);
    const emailTxtBox = await page.locator("//input[@name='username']");
    await emailTxtBox.fill('chennaisuperkings@gmail.com');
    const passTxtBox = await page.locator("//input[@name='password']");
    await passTxtBox.fill('Jaddu@123');
    await page.waitForTimeout(5000);
    await page.screenshot({path: "screenshots/insta.png"});
    const logInBtn = await page.locator("//button[@type='submit']")
    await logInBtn.click();
       });*/

// import { test, expect } from "@playwright/test"
// test('Open Website', async ({ page }) => {
//     await page.goto('https://www.instagram.com/');
//     await expect(page).toHaveURL('https://www.instagram.com/');
//     const currentUrl = await page.url();
//     console.log(currentUrl);
//     await expect(page).toHaveTitle("Instagram");
//     const currenttitle = await page.title();
//     console.log(currenttitle);
//     const emailBox = await page.locator("//input[@name='username']");
//     await emailBox.fill('csk@gmail.com');
//     const pass = await page.locator("//input[@name ='password']");
//     await pass.fill('sanju@123');
//     await page.screenshot({ path: "screenshots/ss.png" });
//     const loginButton = await page.locator("//input[@type='submit']");
//     await loginButton.click();




// })

import {test,expect} from "@playwright/test";
test ("Adactin", async ({page}) =>{

await page.goto("https://adactinhotelapp.com/");


await page.fill("//input[@name ='username']","KumarSanjay89");
await page.fill("//input[@name ='password']","cVQyyf8@uV@4R5");
await page.click("//input[@name ='login']");

await expect (page).toHaveURL("https://adactinhotelapp.com/SearchHotel.php");

await page.selectOption("//select[@name ='location']","New York");
await page.selectOption("//select[@name ='hotels']","Hotel Sunshine");
await page.selectOption("//select[@name ='room_type']","Super Deluxe");
await page.selectOption("//select[@name ='room_nos']","2");

await page.fill("//input[@name ='datepick_in']","");
await page.fill("//input[@name ='datepick_out']","");

await page.selectOption("//select[@name ='adult_room']","1");
await page.selectOption("//select[@name ='child_room']","1");

await page.click("//input[@name ='Submit']");




})








