import {test, expect} from '@playwright/test';

test('Promise Chaining Test', async ({ request }) => {
    await request.get('/booking/17')
    .then(response => {
        expect(response.status()).toBe(200);
        return response.json();
    })
    .then(body => {
        console.log(body);
        expect(body.firstname).toBe('Jane');
        console.log('First Name validation passed');
        expect(body.totalprice).toBe(111);
        console.log('Total Price validation passed');
    })
    .catch(error => {
        console.error(error.message);
        throw error;
    })
    .finally(() => {
        console.log('Request completed');
    });
})