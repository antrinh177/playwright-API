import { expect, test } from "@playwright/test";

test("API Testing - Put Practice 1", async ({ request }) => {
  const response = await request.put("/booking/17", {
    headers: {
      Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM=",
    },
    data: {
      firstname: "Dummy",
      lastname: "Dummy",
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
    expect(await jsonResponse).toMatchObject({
      firstname: 'Dummy',
      lastname: 'Dummy',
      totalprice: 111,
      depositpaid: true,
      bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
      additionalneeds: 'Breakfast'
    });
    expect(await jsonResponse.additionalneeds).toEqual('Breakfast');

    //Use GET request to verify the updated data
    const getResponse = await request.get("/booking/17");
    console.log(await getResponse.json());
    expect(await getResponse.json()).toMatchObject({
      firstname: 'Dummy',
      lastname: 'Dummy',
      totalprice: 111,
      depositpaid: true,
      bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
      additionalneeds: 'Breakfast'
    })
});
