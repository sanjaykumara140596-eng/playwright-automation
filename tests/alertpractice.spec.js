import {test} from "@playwright/test";


test("Alert Handling", async ({page}) =>{

    await page.goto("https://demo.automationtesting.in/Alerts.html");

    await page.once("dialog", async (dialog) =>{
        console.log("Simple Alert Text:", dialog.message());
        await dialog.accept();
    })

    const simpleBtn = page.locator("//button[@onclick ='alertbox()']");
    await simpleBtn.click();


    const confirmTab = page.locator("//a[text()='Alert with OK & Cancel ']");
    await confirmTab.click();

    await page.once("dialog", async (dialog)=>{
        console.log("Confirm Alert Text:",dialog.message());
        await dialog.dismiss();
        
    })

    const confirmBtn = page.locator("//button[@onclick='confirmbox()']")
    await confirmBtn.click();

    const promptTab = page.locator("//a[text() ='Alert with Textbox ']");
    await promptTab.click();

    await page.once("dialog",async (dialog)=>{
    console.log("Prompt Alert Text:",dialog.message());
    console.log("Default Value Text:", dialog.defaultValue());
    await dialog.accept("HELLO")

        
        
    })

     const promptBtn = page.locator("//button[@onclick='promptbox()']");
     await promptBtn.click();

        
    




})  


     
        
    
    

