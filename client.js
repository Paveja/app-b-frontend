const API = process.env.API_URL || 'http://localhost:3001';
const TRACE_CODE = 'ZEBRA42';

function formatUsers(users) {
  return users
    .map(u => (u.phone ? `${u.id}. ${u.name} - ${u.phone}` : `${u.id}. ${u.name}`))
    .join('\n');
}

async function getUsers() {
  const r = await fetch(`${API}/users`, { headers: { 'X-Trace-Code': TRACE_CODE } });
  if (!r.ok) throw new Error(`API error ${r.status}`);
  return r.json();
}

module.exports = { formatUsers, getUsers };
