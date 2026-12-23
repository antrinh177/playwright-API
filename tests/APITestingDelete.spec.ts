import {test, expect} from "@playwright/test";

test("API Testing - Delete Practice 1", async ({request}) => {
    const response = await request.delete("/booking/4");

    // Assertions
    const textResponse = await response.text();
    console.log(textResponse);

    expect(response.status()).toBe(201);
    expect(textResponse).toEqual("Created");
    expect(response.ok()).toBeTruthy();

    // Use GET request to verify the deleted data
    const getResponse = await request.get("/booking/4");
    console.log(await getResponse.status());
    expect(getResponse.status()).toBe(404);
})