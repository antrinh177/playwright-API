import {test, expect} from '@playwright/test';

test('Basic Auth', async ({ request }) => {

    const response = await request.get('https://httpbin.org/basic-auth/user/password', {
        headers: {
            Authorization: 'Basic ' + Buffer.from('user:password').toString('base64')
        }
    });

    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log('Response Body:', responseBody);
    expect(responseBody.authenticated).toBe(true);
    expect(responseBody.user).toBe('user');
})