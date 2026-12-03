const API = process.env.API_URL || 'http://localhost:3001';

function formatUsers(users) {
  return users.map(u => `${u.id}. ${u.name}`).join('\n');
}

async function getUsers() {
  try {
    const response = await fetch(`${API}/users`);
    if (!response.ok) throw new Error('Users API request failed');
    return await response.json();
  } catch {
    throw new Error('Users are unavailable. Try again later.');
  }
}

module.exports = { formatUsers, getUsers };
