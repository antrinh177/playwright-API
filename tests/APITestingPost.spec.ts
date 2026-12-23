import { test, expect } from "@playwright/test";

test("API Testing - Post Practice 1", async ({ request }) => {
  const response = await request.post("/booking", {
    data: {
      firstname: "Jim",
      lastname: "Brown",
      totalprice: 111,
      depositpaid: true,
      bookingdates: {
        checkin: "2018-01-01",
        checkout: "2019-01-01",
      },
      additionalneeds: "Breakfast",
    },
  });

  const jsonResponse = await response.json();
  console.log(jsonResponse);

  // Assertions
  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");
  expect(response.ok()).toBeTruthy();
  expect(await jsonResponse.booking).toMatchObject({
    firstname: 'Jim',
    lastname: 'Brown',
    totalprice: 111,
    depositpaid: true,
    bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
    additionalneeds: 'Breakfast'
  });
  expect(await jsonResponse.booking.additionalneeds).toBe('Breakfast');
});

test("API with UI verification", async ({ request, page }) => {
  // Send a POST request to add an item to the cart
  const response = await request.post("https://api.demoblaze.com/addtocart", {
    data: {"id":"faa0028d-36e7-3404-14c3-cd1b44cc707a","cookie":"YW50ZXN0MTc5ODQ4OA==","prod_id":3,"flag":true}
  })

  expect(response.status()).toBe(200);

  // Navigate to the Demoblaze website and verify that the item is present in the cart
  await page.goto("https://www.demoblaze.com/");
  const loginBtn = await page.locator("//a[@id='login2']").click();
  const usernameInput = await page.locator("//input[@id='loginusername']").fill("antest");
  const passwordInput = await page.locator("//input[@id='loginpassword']").fill("antest123");
  const loginSubmitBtn = await page.locator("//button[@onclick='logIn()']").click();
  const cartBtn = await page.locator("//a[@id='cartur']").click();
  const cartItemTitle = await page.locator("//tbody[@id='tbodyid']/tr/td[2]").textContent();

  expect (cartItemTitle).toBe("Nexus 6");

})
