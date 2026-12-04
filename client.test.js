const test = require('node:test');
const assert = require('node:assert');
const { formatUsers, getUsers } = require('./client');

test('formats users', () => {
  assert.strictEqual(formatUsers([{ id: 1, name: 'Asha Rao' }]), '1. Asha Rao');
});

test('reports the API status when fetching users returns 503', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => ({ ok: false, status: 503 }));

  await assert.rejects(getUsers(), {
    name: 'Error',
    message: 'API error 503',
  });
});
