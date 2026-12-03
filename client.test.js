const test = require('node:test');
const assert = require('node:assert');
const { formatUsers, getUsers } = require('./client');

test('formats users', () => {
  assert.strictEqual(formatUsers([{ id: 1, name: 'Asha Rao' }]), '1. Asha Rao');
});

test('getUsers sends the required trace header and returns users', async (t) => {
  const users = [{ id: 1, name: 'Asha Rao' }];
  const api = process.env.API_URL || 'http://localhost:3001';
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.strictEqual(url, `${api}/users`);
    assert.strictEqual(options?.headers?.['X-Trace-Code'], 'ZEBRA42');
    return { ok: true, json: async () => users };
  });

  assert.deepStrictEqual(await getUsers(), users);
});

test('getUsers rejects API errors without reading them as users', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => ({ ok: false, status: 400 }));

  await assert.rejects(getUsers(), { message: 'API error 400' });
});
