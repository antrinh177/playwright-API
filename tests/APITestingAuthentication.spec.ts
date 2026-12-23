import { test, expect } from "@playwright/test";

let tokenValue: any;
//Get the token value before running the tests
test.beforeAll("Basic Auth", async ({ request }) => {
  const token = await request.post("/auth", {
    data: {
      "username": "admin",
      "password": "password123"
    }
  });

  tokenValue = (await token.json()).token;
});

test("Authentication for PUT call using basic auth", async ({ request }) => {
  const response = await request.put("/booking/5", {
    headers: {
      Cookie: `token=${tokenValue}`, // Use the token value obtained from the beforeAll hook
    },
    data: {
      firstname: "DD",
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
});

test("Authentication for DELETE call using basic auth", async ({ request }) => {
  const response = await request.delete("/booking/6", {
    headers: {
      Cookie: `token=${tokenValue}`, // Use the token value obtained from the beforeAll hook
    }
  });

  // Assertions
    expect(response.status()).toBe(201);
});