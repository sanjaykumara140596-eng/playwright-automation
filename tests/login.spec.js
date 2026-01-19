import {test,expect} from "@playwright/test"
test ('Open Website', async ({page}) =>{
//     await page.goto('http://www.facebook.com/');
//     await expect (page).toHaveURL("http://www.facebook.cm/")
//     const currentUrl = await page.url();
//     console.log(currentUrl);
//     const title = await page.title();
//     console.log(title);
//     await expect(page).toHaveTitle("Facebook - log in or sign up");
    
      await page.goto('http://www.amazon.com/');
      await page.screenshot({ path: "screenshots/amazon.png" ,fullPage : true});
      const amazon = await page.locator("//a[@aria-label='Amazon.in']");
      await amazon.screenshot({path : "screenshot/amazonLogo.png"});

   
    

 });










