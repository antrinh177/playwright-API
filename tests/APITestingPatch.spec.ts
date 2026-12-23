import { expect, test } from "@playwright/test";

test("API Testing - Patch Practice 1", async ({ request }) => {
  const response = await request.patch("/booking/2737", {
    headers: {
      Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM=",
    },
    data: {
      "firstname" : "Jimy",
      "lastname" : "Browny"
    },
  });

    const jsonResponse = await response.json();
    console.log(jsonResponse);

    // Assertions
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");
    expect(response.ok()).toBeTruthy();
    expect(await jsonResponse).toMatchObject({
      firstname: 'Jimy',
      lastname: 'Browny'
    });
    expect(await jsonResponse.firstname).toEqual('Jimy');

    //Use GET request to verify the updated data
    const getResponse = await request.get("/booking/2737");
    console.log(await getResponse.json());
    expect(await getResponse.json()).toMatchObject({
      firstname: 'Jimy',
      lastname: 'Browny'
    })
});
