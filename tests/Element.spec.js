import {test} from "@playwright/test";

test("Element Handle",async({page})=>{
    await page.goto("http://www.facebook.com/")
    const emailTxtBox = await page.locator("//input[@id='email']");
    await emailTxtBox.fill('abc@gmail.com');
    const passTxtBox = await page.locator("//input[@name='pass']");
    await passTxtBox.fill('abc@123');
    await page.screenshot({path: "screenshots/fb.png"});
    const logInBtn = await page.locator("//button[text()='Log in']")
    await logInBtn.click();


});