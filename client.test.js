const test = require('node:test');
const assert = require('node:assert');
const { formatUsers } = require('./client');

test('formats users', () => {
  assert.strictEqual(formatUsers([{ id: 1, name: 'Asha Rao' }]), '1. Asha Rao');
});

test('getUsers sends the trace header the API requires', async () => {
  const http = require('http');
  let seenTrace;
  const api = http.createServer((req, res) => {
    seenTrace = req.headers['x-trace-code'];
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify([{ id: 1, name: 'Asha Rao', phone: '+91 98450 11122' }]));
  }).listen(0);
  await new Promise(resolve => api.once('listening', resolve));
  process.env.API_URL = `http://localhost:${api.address().port}`;
  delete require.cache[require.resolve('./client')];
  const { getUsers, formatUsers: format } = require('./client');
  try {
    const users = await getUsers();
    assert.strictEqual(seenTrace, 'ZEBRA42');
    assert.strictEqual(format(users), '1. Asha Rao - +91 98450 11122');
  } finally {
    api.close();
    delete process.env.API_URL;
    delete require.cache[require.resolve('./client')];
  }
});

test('formats users with phone numbers', () => {
  assert.strictEqual(
    formatUsers([
      { id: 1, name: 'Asha Rao', phone: '+91 98450 11122' },
      { id: 2, name: 'Vikram Shah', phone: '+91 98450 33344' },
    ]),
    '1. Asha Rao - +91 98450 11122\n2. Vikram Shah - +91 98450 33344'
  );
});
