import { test, expect } from '@playwright/test';

test.only('Generate OAuth Access Token', async ({ request }) => {

    const tokenResponse  = await request.post(
        'https://github.com/login/oauth/access_token',
        {
            headers: {
                Accept: 'application/json'
            },
            form: {
                client_id: 'Ov23liWHqYNmRkgn4prY',
                client_secret: '95caa8a77d2aa48406b0ed00125057e188fbb13f',
                code: '886b352de9ae559aea5a'
            }
        }
    );

    expect(tokenResponse .status()).toBe(200);

    const tokenBody  = await tokenResponse .json();

    console.log(tokenBody);
    
 const accessToken = tokenBody.access_token;

    console.log("Access Token:", accessToken);
       const response = await request.get(
        'https://api.github.com/user',
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
                Accept: 'application/vnd.github+json'
            }
        }
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log(responseBody);
});