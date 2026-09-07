import assert from 'node:assert/strict';
import test from 'node:test';

const baseUrl = process.env.SMOKE_BASE_URL || 'http://localhost:3000';

async function request(path) {
    return fetch(new URL(path, baseUrl), { signal: AbortSignal.timeout(10000) });
}

test('production homepage renders the device checker', async () => {
    const response = await request('/');
    assert.equal(response.status, 200);
    assert.match(await response.text(), /Google Certified Device Checker/);
});

test('missing and empty device queries return 400', async () => {
    for (const path of ['/api/check', '/api/check?device=']) {
        const response = await request(path);
        assert.equal(response.status, 400);
        assert.deepEqual(await response.json(), { error: 'Device parameter is required' });
    }
});

test('device search returns matching records and is case insensitive', async () => {
    const response = await request('/api/check?device=Pixel');
    assert.equal(response.status, 200);
    const data = await response.json();
    assert.ok(data.count > 0);
    assert.equal(data.count, data.results.length);
    for (const device of data.results) {
        assert.ok(['Model', 'Device', 'Marketing Name', 'Retail Branding']
            .some(field => device[field]?.toLowerCase().includes('pixel')));
    }
    const lowercase = await request('/api/check?device=pixel');
    assert.equal(lowercase.status, 200);
    assert.deepEqual(await lowercase.json(), data);
});

test('unknown device returns an empty successful result', async () => {
    const response = await request('/api/check?device=nonexistent-device-beta-smoke-94187');
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { results: [], count: 0 });
});
