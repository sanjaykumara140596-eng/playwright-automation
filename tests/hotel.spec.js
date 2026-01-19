import { test, expect } from "@playwright/test";

test("adactin booking", async ({ page }) => {

  // LOGIN 
  await page.goto("https://adactinhotelapp.com/index.php");

  const usernameInput = page.locator("//input[@id='username']");
  await usernameInput.fill("KumarSanjay89");

  const passwordInput = page.locator("//input[@id='password']");
  await passwordInput.fill("cVQyyf8@uV@4R5");

  const loginButton = page.locator("//input[@id='login']");
  await loginButton.click();

  await expect(page).toHaveURL(
    "https://adactinhotelapp.com/SearchHotel.php"
  );

  //  SEARCH HOTEL 
  const locationSelect = page.locator("//select[@id='location']");
  await locationSelect.selectOption({ label: "London" });

  const hotelSelect = page.locator("//select[@id='hotels']");
  await hotelSelect.selectOption({ label: "Hotel Sunshine" });

  const roomTypeSelect = page.locator("//select[@id='room_type']");
  await roomTypeSelect.selectOption({ label: "Standard" });

  const roomNosSelect = page.locator("//select[@id='room_nos']");
  await roomNosSelect.selectOption({ label: "2 - Two" });

  const checkInInput = page.locator("//input[@id='datepick_in']");
  await checkInInput.fill("10/01/2026");

  const checkOutInput = page.locator("//input[@id='datepick_out']");
  await checkOutInput.fill("15/01/2026");

  const adultRoomSelect = page.locator("//select[@id='adult_room']");
  await adultRoomSelect.selectOption({ label: "2 - Two" });

  const childRoomSelect = page.locator("//select[@id='child_room']");
  await childRoomSelect.selectOption({ label: "1 - One" });

  const searchButton = page.locator("//input[@id='Submit']");
  await searchButton.click();

  // SELECT HOTEL
  const firstHotelRadio = page.locator("//input[@id='radiobutton_0']");
  await firstHotelRadio.waitFor({ timeout: 10000 });
  await firstHotelRadio.check();

  const continueButton = page.locator("//input[@id='continue']");
  await continueButton.click();

  // BOOK HOTEL
  const firstNameInput = page.locator("//input[@id='first_name']");
  await firstNameInput.fill("Sanjay");

  const lastNameInput = page.locator("//input[@id='last_name']");
  await lastNameInput.fill("Kumar");

  const addressText = page.locator("//textarea[@id='address']");
  await addressText.fill("Anna Nagar, Chennai");

  const ccNumberInput = page.locator("//input[@id='cc_num']");
  await ccNumberInput.fill("4111111111111111");

  const ccTypeSelect = page.locator("//select[@id='cc_type']");
  await ccTypeSelect.selectOption({ label: "VISA" });

  const expMonthSelect = page.locator("//select[@id='cc_exp_month']");
  await expMonthSelect.selectOption({ label: "January" });

  const expYearSelect = page.locator("//select[@id='cc_exp_year']");
  await expYearSelect.selectOption({ label: "2030" });

  const cvvInput = page.locator("//input[@id='cc_cvv']");
  await cvvInput.fill("123");

  const bookNowButton = page.locator("//input[@id='book_now']");
  await bookNowButton.click();



});
