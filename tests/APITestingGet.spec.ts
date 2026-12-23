import { test, request, APIRequestContext, expect } from "@playwright/test";

let reqContext2: APIRequestContext;
test.beforeAll("Before All the Test", async () => {
  reqContext2 = await request.newContext({
    baseURL: "https://restful-booker.herokuapp.com",
    extraHTTPHeaders: {
      Accept: "application/json",
    },
  });
});

test("API Testing Get Practice 1", async ({ request }) => {
  const response = await request.get(
    "https://restful-booker.herokuapp.com/booking",
    {
      headers: {
        Accept: "application/json",
      },
    },
  );
  const responseBody = await response.json();

  // Log the response body to the console
  console.log(responseBody);
});

test("API Testing Get Practice 2", async () => {
  const reqContext = await request.newContext({
    baseURL: "https://restful-booker.herokuapp.com",
    extraHTTPHeaders: {
      Accept: "application/json",
    },
  });
  const response = await reqContext.get("/booking");
  const responseBody = await response.json();

  // Log the response body to the console
  console.log(responseBody);
});

test("API Testing Get Practice 3", async () => {
  const response = await reqContext2.get("/booking");
  const responseBody = await response.json();

  // Log the response body to the console
  console.log(responseBody);
});

test("API Testing Get Practice 4", async ({ request }) => {
  const response = await request.get("/booking");
  const responseBody = await response.json();

  // Log the response body to the console
  console.log(responseBody);
});

test("API Testing Get Practice 5", async ({ request }) => {
  const response = await request.get("/booking/917");
  const responseBody = await response.json();

  // Log the response body to the console
  console.log(responseBody);
});

test("API Testing Get Practice 6", async ({ request }) => {
  const response = await request.get("/booking?firstname=John&lastname=Smith");
  const responseBody = await response.json();

  // Log the response body to the console
  console.log(responseBody);
});

test("API Testing Get Practice 7", async ({ request }) => {
  const response = await request.get("/booking", {
    params: {
      firstname: "John",
      lastname: "Smith",
    },
  });
  const responseBody = await response.json();

  // Log the response body to the console
  console.log(responseBody);
});

test("API Testing Get Practice 8", async ({ request }) => {
  const response = await request.get("/booking/2873");
  const responseBody = await response.json();

  // Log the response body to the console
  console.log(responseBody);
  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
  expect(await response.json()).toMatchObject({
    firstname: "Mark",
    lastname: "Ericsson",
    totalprice: 687,
    depositpaid: false,
    bookingdates: { checkin: "2017-09-05", checkout: "2017-09-23" },
  });
  const jsonresp = await response.json();
  expect(jsonresp.firstname).toBe("Josh123");
});

test("API with UI verification", async ({ request, page }) => {
  const response = await request.get("https://api.demoblaze.com/entries");
  const responseBody = await response.json();
  const apiFirstCardTitle = responseBody.Items[0].title;
  console.log("API First Card Title: " + apiFirstCardTitle);

  await page.goto("https://www.demoblaze.com/");
  const firstcardtitle = await page.locator(
    "//a[@href='prod.html?idp_=1'][@class='hrefch']",
  );
  console.log("UI First Card Title: " + (await firstcardtitle.textContent()));

  await expect(firstcardtitle).toHaveText(apiFirstCardTitle);
});
