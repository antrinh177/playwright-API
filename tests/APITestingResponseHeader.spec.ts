import {test, expect} from "@playwright/test";

test("API Testing - Header Validate", async ({request}) => {
    const getResponse = await request.get("/booking/1");
    const headers = getResponse.headers();
    console.log(headers);

    // Assertions
    expect(headers.server).toEqual('Heroku');
    expect(headers['x-powered-by']).toEqual('Express');

    console.log('**************************************************')

    // Get all headers as an array of objects
    const headerArrayValues = getResponse.headersArray();
    console.log(headerArrayValues);
    expect(headerArrayValues.length).toEqual(10);

    headerArrayValues.forEach(header => {
        console.log(`Header Name: ${header.name}, Header Value: ${header.value}`);
    });
})