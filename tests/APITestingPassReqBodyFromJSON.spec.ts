import { test, expect } from "@playwright/test";
import ApiJson from "../testdata/apidata.json";

test("API Testing - Pass Request Body from JSON - POST call", async ({
  request,
}) => {
  const response = await request.post("/booking", {
    data: ApiJson.postcalldata
  });

  const jsonResponse = await response.json();
  console.log(jsonResponse);

  // Assertions
  expect(jsonResponse.booking).toMatchObject(ApiJson.postcalldata);
  expect(jsonResponse.booking.additionalneeds).toEqual(ApiJson.postcalldata.additionalneeds);
});

test("API Testing - Pass Request Body from JSON - PUT call", async ({
  request,
}) => {
    const response = await request.put("/booking/17", {
      data: ApiJson.putcalldata
    });

    const jsonResponse = await response.json();
    console.log(jsonResponse);
    
    // Assertions
    expect(await jsonResponse).toMatchObject(ApiJson.putcalldata);
    expect(await jsonResponse.firstname).toEqual(ApiJson.putcalldata.firstname);
});
