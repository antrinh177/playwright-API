import {test, expect} from '@playwright/test';

test.only('API Key Auth', async ({ request }) => {

    const response = await request.get('https://api.thecatapi.com/v1/breeds', {
        headers: {
            'x-api-key': 'live_TzErKqOrpCo7OFxhQROf1vDFE8hFOpKbyXwLGQA9fYE7zuIO7qWFpfUqB37QekpZ'
        }
    });

    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log('Response Body:', responseBody);
})