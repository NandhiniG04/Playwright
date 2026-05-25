import { test, expect } from '@playwright/test';

test('API GET Request', async ({ request }) => {

    const response = await request.get('https://jsonplaceholder.typicode.com/users/2');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.name).toBe('Ervin Howell');
});

test('API POST Request', async ({ request }) => {

    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            title: 'foo',
            body: 'bar',
            userId: 1,
        }
    });
    expect(response.status()).toBe(201);
});