const API = process.env.API_URL || 'http://localhost:3001';

function formatUsers(users) {
  return users.map(user => `${user.userId}. ${user.name}`).join('\n');
}

async function getUsers() {
  const r = await fetch(`${API}/users`);
  if (!r.ok) throw new Error(`API error ${r.status}`);
  return r.json();
}

module.exports = { formatUsers, getUsers };
