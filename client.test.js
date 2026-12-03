const test = require('node:test');
const assert = require('node:assert');
const { formatUsers } = require('./client');

test('formats users using fullName', () => {
  assert.strictEqual(
    formatUsers([
      { id: 1, fullName: 'Asha Rao' },
      { id: 2, fullName: 'Vikram Shah' }
    ]),
    '1. Asha Rao\n2. Vikram Shah'
  );
});

test('prefers fullName when a legacy name field is present', () => {
  assert.strictEqual(
    formatUsers([{ id: 1, fullName: 'Asha Rao', name: 'Legacy Name' }]),
    '1. Asha Rao'
  );
});

test('formats an empty user list', () => {
  assert.strictEqual(formatUsers([]), '');
});
