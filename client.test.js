const test = require('node:test');
const assert = require('node:assert');
const { formatUsers, getUsers } = require('./client');

const users = [
  { id: 1, name: 'Asha Rao', email: 'asha@example.com' },
  { id: 2, name: 'Vikram Shah', email: 'vikram@example.com' }
];

test('formats each email next to its user name', () => {
  assert.strictEqual(
    formatUsers(users),
    '1. Asha Rao (asha@example.com)\n2. Vikram Shah (vikram@example.com)'
  );
});

test('formats an empty user list', () => {
  assert.strictEqual(formatUsers([]), '');
});

test('fetches users with the required trace header and preserves emails', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.strictEqual(url, `${process.env.API_URL || 'http://localhost:3001'}/users`);
    assert.deepStrictEqual(options.headers, { 'X-Trace-Code': 'ZEBRA42' });
    return { ok: true, json: async () => users };
  });

  assert.deepStrictEqual(await getUsers(), users);
});

test('reports API errors', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => ({ ok: false, status: 400 }));

  await assert.rejects(getUsers(), /API error 400/);
});
