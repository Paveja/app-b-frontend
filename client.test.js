const test = require('node:test');
const assert = require('node:assert');
const { formatUsers } = require('./client');

test('formats users', () => {
  assert.strictEqual(formatUsers([{ id: 1, fullName: 'Asha Rao' }]), '1. Asha Rao');
});
