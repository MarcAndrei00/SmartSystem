// Demo user management service with localStorage persistence.
const KEY = 'smartschool_users';

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
function save(users) { localStorage.setItem(KEY, JSON.stringify(users)); }

export function listUsers() { return load(); }
export function createUser({ name, email, role='student' }) {
  const users = load();
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) throw new Error('Email already exists');
  const user = { id: crypto.randomUUID(), name, email, role, active: true, createdAt: new Date().toISOString() };
  users.push(user); save(users); return user;
}
export function updateUser(id, patch) {
  const users = load();
  const idx = users.findIndex(u=>u.id===id);
  if (idx===-1) throw new Error('User not found');
  users[idx] = { ...users[idx], ...patch }; save(users); return users[idx];
}
export function deleteUser(id) {
  const users = load().filter(u=>u.id!==id); save(users);
}
export function deactivateUser(id) { return updateUser(id, { active: false }); }
export function activateUser(id) { return updateUser(id, { active: true }); }
export function resetPassword(id) { return updateUser(id, { tempPassword: 'reset-' + Math.random().toString(36).slice(2,8) }); }

export function exportCSV() {
  const users = load();
  const headers = ['id','name','email','role','active','createdAt'];
  const rows = users.map(u => headers.map(h => JSON.stringify(u[h] ?? '')).join(','));
  return [headers.join(','), ...rows].join('\n');
}

export function importCSV(csvText) {
  const lines = csvText.trim().split(/\r?\n/);
  if (!lines.length) return 0;
  const headers = lines[0].split(',').map(h=>h.replace(/(^"|"$)/g,'').trim());
  const users = load();
  for (let i=1;i<lines.length;i++) {
    const cols = lines[i].split(',').map(c=>c.replace(/(^"|"$)/g,'').trim());
    const record = {}; headers.forEach((h,idx)=> record[h]=cols[idx]);
    if (!record.email || users.some(u=>u.email.toLowerCase()===record.email.toLowerCase())) continue;
    users.push({
      id: record.id || crypto.randomUUID(),
      name: record.name || 'Unnamed',
      email: record.email,
      role: record.role || 'student',
      active: record.active === 'false' ? false : true,
      createdAt: record.createdAt || new Date().toISOString(),
    });
  }
  save(users);
  return users.length;
}
