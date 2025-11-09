import React, { useEffect, useState } from 'react';
import { listUsers, createUser, updateUser, deleteUser, deactivateUser, activateUser, resetPassword, exportCSV, importCSV } from '../services/users.js';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function UsersManagement() {
  const { isAdmin } = useAuth();
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: 'student' });
  const [csvResult, setCsvResult] = useState('');
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  function refresh() { setUsers(listUsers()); }
  useEffect(()=> { refresh(); }, []);

  if (!isAdmin) return <div className="p-6 bg-white border border-slate-200 rounded-xl">You do not have permission to view user management.</div>;

  function openCreate() { setEditing(null); setForm({ name:'', email:'', role:'student'}); setShowForm(true); }
  function submit(e) {
    e.preventDefault();
    try {
      if (editing) {
        updateUser(editing.id, form);
      } else {
        createUser(form);
      }
      setShowForm(false);
      refresh();
    } catch (err) { setError(err.message); }
  }

  function handleImport(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const count = importCSV(reader.result);
      setCsvResult(`Imported. Total users now: ${count}`);
      refresh();
    };
    reader.readAsText(file);
  }

  function downloadCSV() {
    const blob = new Blob([exportCSV()], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'users.csv'; a.click(); URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-2xl font-bold">User Management</h1>
        <div className="flex gap-2">
          <button onClick={openCreate} className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500">New User</button>
          <button onClick={downloadCSV} className="px-4 py-2 rounded-md border border-slate-300 text-sm font-medium hover:bg-slate-100">Export CSV</button>
          <label className="px-4 py-2 rounded-md border border-slate-300 text-sm font-medium hover:bg-slate-100 cursor-pointer">
            Import CSV
            <input type="file" accept=".csv" onChange={handleImport} className="hidden" />
          </label>
        </div>
      </div>
      {csvResult && <div className="text-sm text-green-600">{csvResult}</div>}
      <div className="rounded-xl bg-white border border-slate-200 shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50">
            <tr className="text-left">
              <th className="p-3 font-medium">Name</th>
              <th className="p-3 font-medium">Email</th>
              <th className="p-3 font-medium">Role</th>
              <th className="p-3 font-medium">Active</th>
              <th className="p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-t border-slate-100">
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3 capitalize">{u.role}</td>
                <td className="p-3">{u.active ? <span className="text-green-600 font-medium">Active</span> : <span className="text-red-600 font-medium">Inactive</span>}</td>
                <td className="p-3">
                  <div className="flex flex-wrap gap-2">
                    <button onClick={()=>{setEditing(u); setForm({ name:u.name, email:u.email, role:u.role }); setShowForm(true);}} className="px-2 py-1 rounded bg-indigo-50 text-indigo-600">Edit</button>
                    <button onClick={()=>{resetPassword(u.id); refresh();}} className="px-2 py-1 rounded bg-yellow-50 text-yellow-700">Reset PW</button>
                    {u.active ? (
                      <button onClick={()=>{deactivateUser(u.id); refresh();}} className="px-2 py-1 rounded bg-red-50 text-red-600">Deactivate</button>
                    ) : (
                      <button onClick={()=>{activateUser(u.id); refresh();}} className="px-2 py-1 rounded bg-green-50 text-green-600">Activate</button>
                    )}
                    <button onClick={()=>{deleteUser(u.id); refresh();}} className="px-2 py-1 rounded bg-slate-200 text-slate-700">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan="5" className="p-6 text-center text-slate-500">No users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <form onSubmit={submit} className="w-full max-w-md bg-white rounded-xl p-6 space-y-4 shadow">
            <h2 className="text-lg font-semibold">{editing ? 'Edit User' : 'Create User'}</h2>
            {error && <div className="text-sm text-red-600">{error}</div>}
            <div>
              <label className="block text-xs font-medium mb-1">Name</label>
              <input required value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Email</label>
              <input type="email" required value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Role</label>
              <select value={form.role} onChange={e=>setForm({...form, role:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2">
                {['admin','teacher','student','parent','staff'].map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="flex-1 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500">{editing ? 'Save' : 'Create'}</button>
              <button type="button" onClick={()=>setShowForm(false)} className="flex-1 py-2 rounded-md border border-slate-300 text-sm font-medium hover:bg-slate-100">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
