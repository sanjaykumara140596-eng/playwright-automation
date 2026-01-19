import { test,expect } from "@playwright/test";

test ("booking", async ({page}) =>{
     await page.goto("https://adactinhotelapp.com/");
     await expect (page).toHaveURL("https://adactinhotelapp.com/");
     const username = page.locator("//input[@name='username']");
     await username.fill("KumarSanjay89");
     const password = page.locator("//input[@name='password']");
     await password.fill("cVQyyf8@uV@4R5");
     const loginBtn = page.locator("//input[@name='login']");
     await loginBtn.click();

     await expect (page).toHaveURL("https://adactinhotelapp.com/SearchHotel.php");

     const location = page.locator("//select[@name='location']");
     await location.selectOption({label : "Sydney" });
      const hotel = page.locator("//select[@name='hotels']");
     await hotel.selectOption({label :"Hotel Creek" });
      const room_type = page.locator("//select[@name='room_type']");
     await room_type.selectOption({label : "Double" });
     const room_nos = page.locator("//select[@name='room_nos']");
    await room_nos.selectOption({ value: "1" });
     const room_checkIn = page.locator("//input[@name='datepick_in']");
     await room_checkIn.fill("12/01/2026");
     const room_checkOut = page.locator("//input[@name='datepick_out']");
     await room_checkOut.fill("13/01/2026");
     const adult_room = page.locator("//select[@name='adult_room']");
     await adult_room.selectOption({ value: "1" });
     const child_room = page.locator("//select[@name='child_room']");
     await child_room.selectOption({ value: "0" });

    
     const searchBtn = page.locator("//input[@id='Submit']");
     await searchBtn.click();
     await page.waitForTimeout(3000);

     await expect (page).toHaveURL("https://adactinhotelapp.com/SelectHotel.php");

     const radiobutton = page.locator("//input[@name='radiobutton_0']");
     await radiobutton.click();

     const continueButton = page.locator("//input[@id='continue']");
     continueButton.click();
      await page.waitForTimeout(3000);

      const first_name = page.locator("//input[@name='first_name']");
      await first_name.fill("Sanjay");

      const last_name = page.locator("//input[@name='last_name']");
      await last_name.fill("A");

      const address = page.locator("//textarea[@id='address']");
      await address.fill("Tambaram,Chennai");

      const cardNumber = page.locator("//input[@id='cc_num']");
      await cardNumber.fill("4111 1111 1111 1111");

      const cardType = page.locator("//select[@id='cc_type']");
      await cardType.selectOption({label: "VISA" });

      const card_ExpiryMonth = page.locator("//select[@id='cc_exp_month']");
      await card_ExpiryMonth.selectOption({label : "December" });

      const cc_exp_year = page.locator("//select[@id='cc_exp_year']");
      await cc_exp_year.selectOption({value : "2030" });

      const card_cvv = page.locator("//input[@id='cc_cvv']");
      await card_cvv.fill("123" );

      const book_now = page.locator("//input[@id='book_now']");
      await book_now.click();

       


     




})