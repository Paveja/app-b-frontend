const test = require('node:test');
const assert = require('node:assert');
const { formatUsers } = require('./client');

test('formats users using userId', () => {
  assert.strictEqual(
    formatUsers([
      { userId: 1, name: 'Asha Rao' },
      { userId: 2, name: 'Vikram Shah' }
    ]),
    '1. Asha Rao\n2. Vikram Shah'
  );
});
