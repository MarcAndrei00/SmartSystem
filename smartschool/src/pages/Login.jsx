import React, { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await Promise.resolve(login(form));
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 px-4">
      <div className="w-full max-w-md p-6 rounded-xl bg-white border border-slate-200 shadow">
        <h1 className="text-2xl font-bold mb-6 text-center">Welcome back</h1>
        {error && <div className="mb-4 text-sm text-red-600">{error}</div>}
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
            <input id="email" name="email" type="email" required value={form.email} onChange={onChange} className="w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
            <input id="password" name="password" type="password" required value={form.password} onChange={onChange} className="w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <button disabled={busy} type="submit" className="w-full py-2.5 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-500 disabled:opacity-60">{busy ? 'Signing in...' : 'Sign In'}</button>
        </form>
        <p className="text-sm text-slate-600 mt-4 text-center">
          Don&apos;t have an account? <Link to="/signup" className="text-indigo-600 hover:underline">Create one</Link>
        </p>
      </div>
    </div>
  );
}
