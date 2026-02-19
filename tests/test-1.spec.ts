import { test, expect } from '@playwright/test'

test('Get API', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/2');
    const resp = await response.json()
    console.log( resp)
    expect(response.status()).toBe(200);
    expect(resp.userId).toBe(1);

})

test('POST API', async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            userId: 1,
            id: 101,
            title: 'sunt aut facere repellat provident occaecati excepturi optio reprehenderit',
            body: 'quia et suscipit\n'
        }
    });
    expect(response.status()).toBe(201);
    console.log(await response.status())
})

test('API Test Demo - delete Post', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');

    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data).toMatchObject({});


});


