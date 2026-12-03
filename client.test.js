const test = require('node:test');
const assert = require('node:assert');
const { formatUsers, getUsers } = require('./client');

test('formats users', () => {
  assert.strictEqual(formatUsers([{ id: 1, name: 'Asha Rao' }]), '1. Asha Rao');
});

test('reports unavailable users when the API responds with an error', async () => {
  const originalFetch = global.fetch;
  global.fetch = async () => ({ ok: false, status: 503 });

  await assert.rejects(getUsers(), { message: 'Users are unavailable. Try again later.' });

  global.fetch = originalFetch;
});

test('reports unavailable users when the API request fails', async () => {
  const originalFetch = global.fetch;
  global.fetch = async () => {
    throw new Error('connection refused');
  };

  await assert.rejects(getUsers(), { message: 'Users are unavailable. Try again later.' });

  global.fetch = originalFetch;
});
