// Simple demo auth service using localStorage. In real apps, replace with API calls.
const USERS_KEY = 'smartschool_users';
const TOKEN_KEY = 'smartschool_token';

// Seed a default admin for demo convenience
function ensureSeedAdmin() {
  const users = loadUsers();
  const hasAdmin = users.some(u => u.role === 'admin');
  if (!hasAdmin) {
    const admin = {
      id: (crypto?.randomUUID ? crypto.randomUUID() : String(Date.now())) + '-admin',
      name: 'System Admin',
      email: 'admin@smartschool.demo',
      password: 'admin123',
      role: 'admin',
    };
    users.push(admin);
    saveUsers(users);
  }
}

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function signUp({ name, email, password }) {
  const users = loadUsers();
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('Email already registered');
  }
  const role = users.length === 0 ? 'admin' : 'teacher';
  const user = { id: (crypto?.randomUUID ? crypto.randomUUID() : String(Date.now())), name, email, password, role };
  users.push(user);
  saveUsers(users);
  localStorage.setItem(TOKEN_KEY, JSON.stringify({ userId: user.id }));
  return user;
}

export function login({ email, password }) {
  const users = loadUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) throw new Error('Invalid email or password');
  localStorage.setItem(TOKEN_KEY, JSON.stringify({ userId: user.id }));
  return user;
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
}

export function getCurrentUser() {
  const token = JSON.parse(localStorage.getItem(TOKEN_KEY) || 'null');
  if (!token) return null;
  const users = loadUsers();
  return users.find(u => u.id === token.userId) || null;
}

export function isAdmin(user) {
  return user?.role === 'admin';
}

// Ensure demo admin exists on module load
try { ensureSeedAdmin(); } catch {}
