// import { test,expect } from "@playwright/test";

// test("Adactin booking", async({page}) =>{

//     await page.goto("https://adactinhotelapp.com/");
//     await page.fill("//input[@name ='username']","KumarSanjay89");
    
//     await page.fill("//input[@name = 'password']","cVQyyf8@uV@4R5");
   
//     await page.click("//input[@name ='login']");

//     await expect (page).toHaveURL("https://adactinhotelapp.com/SearchHotel.php");

//     await page.selectOption("//select[@name ='location']","London");
//     await page.selectOption("//select[@name ='hotels']","Hotel Cornice");
//     await page.selectOption("//select[@name='room_type']","Deluxe");
//     await page.selectOption("//select[@name='room_nos']","1");

//     await page.fill("//input[@name ='datepick_in']","07/01/2026");
//     await page.fill("//input[@name='datepick_out']","08/01/2026");

//     await page.selectOption("//select[@name ='adult_room']","2");
//     await page.selectOption("//select[@name='child_room']","1");

    

//     await page.click("//input[@name='Submit']");
    

//     await expect (page).toHaveURL("https://adactinhotelapp.com/SelectHotel.php");

//    await page.check("//input[contains(@name,'radiobutton')]");
// await page.click("//input[@name='continue']");

//     await expect (page).toHaveURL("https://adactinhotelapp.com/BookHotel.php");

//     await page.fill("//input[@name='first_name']","Sanjay Kumar");
//     await page.fill("//input[@name='last_name']","A");
//     await page.fill("//textarea[@name='address']","Oxford street,London");


//     await page.fill("//input[@name='cc_num']","4111111111111111")
//     await page.selectOption("//select[@name='cc_type']","VISA");
//     await page.selectOption("//select[@name='cc_exp_month']","12")
//     await page.selectOption("//select[@name='cc_exp_year']","2028");
//     await page.fill("//input[@name='cc_cvv']","123");

//     await page.click("//input[@name='book_now']");
// })


import { test, expect } from "@playwright/test";

test("Adactin booking", async ({ page }) => {

  await page.goto("https://adactinhotelapp.com/");

  /* ========= LOGIN ========= */
  await page.waitForSelector("//input[@name='username']");
  await page.fill("//input[@name='username']", "KumarSanjay89");
  await page.fill("//input[@name='password']", "cVQyyf8@uV@4R5");
  await page.click("//input[@name='login']");

  await expect(page).toHaveURL(/SearchHotel\.php/);

  /* ======= SEARCH HOTEL ======= */
  await page.waitForSelector("//select[@name='location']");
  await page.selectOption("//select[@name='location']", "London");
  await page.selectOption("//select[@name='hotels']", "Hotel Cornice");
  await page.selectOption("//select[@name='room_type']", "Deluxe");
  await page.selectOption("//select[@name='room_nos']", "1");

  // 🔴 CRITICAL FIX – clear default dates first
  await page.fill("//input[@name='datepick_in']", "");
  await page.fill("//input[@name='datepick_in']", "07/01/2026");

  await page.fill("//input[@name='datepick_out']", "");
  await page.fill("//input[@name='datepick_out']", "08/01/2026");

  // Mandatory fields
  await page.selectOption("//select[@name='adult_room']", "2");
  await page.selectOption("//select[@name='child_room']", "1");

  await page.click("//input[@name='Submit']");

  /* ======= SELECT HOTEL ======= */
  await page.waitForSelector("//input[contains(@name,'radiobutton')]");
  await page.check("//input[contains(@name,'radiobutton')]");
  await page.click("//input[@name='continue']");

  await expect(page).toHaveURL(/BookHotel\.php/);

  /* ======= BOOK HOTEL ======= */
  await page.waitForSelector("//input[@name='first_name']");
  await page.fill("//input[@name='first_name']", "Sanjay Kumar");
  await page.fill("//input[@name='last_name']", "A");
  await page.fill("//textarea[@name='address']", "Oxford Street, London");

  await page.fill("//input[@name='cc_num']", "4111111111111111");
  await page.selectOption("//select[@name='cc_type']", "VISA");
  await page.selectOption("//select[@name='cc_exp_month']", "12");
  await page.selectOption("//select[@name='cc_exp_year']", "2028");
  await page.fill("//input[@name='cc_cvv']", "123");

  await page.click("//input[@name='book_now']");

  /* ======= CONFIRMATION ======= */
  await page.waitForSelector("//input[@name='order_no']", { timeout: 20000 });

});





