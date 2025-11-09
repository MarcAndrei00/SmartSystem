import React, { useEffect, useState, useMemo } from 'react';
import { listTeachers, createTeacher, updateTeacher, deleteTeacher, toggleActive, addEvaluation, exportTeachersCSV, importTeachersCSV, generateLoadSummary } from '../services/teachers.js';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function TeachersManagement() {
  const { isAdmin } = useAuth();
  const [teachers, setTeachers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [csvResult, setCsvResult] = useState('');
  const [showEval, setShowEval] = useState(null);
  const [evalText, setEvalText] = useState('');
  const [form, setForm] = useState({ firstName:'', lastName:'', middleName:'', email:'', contact:'', subjects:'', sections:'', active:true });

  function refresh() { setTeachers(listTeachers()); }
  useEffect(()=> { refresh(); }, []);

  if (!isAdmin) return <div className="p-6 bg-white border border-slate-200 rounded-xl">You do not have permission to view teacher management.</div>;

  function openCreate() {
    setEditing(null);
    setForm({ firstName:'', lastName:'', middleName:'', email:'', contact:'', subjects:'', sections:'', active:true });
    setShowForm(true);
  }
  function submit(e) {
    e.preventDefault(); setError('');
    try {
      const payload = { ...form, subjects: form.subjects.split(',').map(s=>s.trim()).filter(Boolean), sections: form.sections.split(',').map(s=>s.trim()).filter(Boolean) };
      if (editing) updateTeacher(editing.id, payload); else createTeacher(payload);
      setShowForm(false); refresh();
    } catch (err) { setError(err.message); }
  }

  function handleImport(e) {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader(); reader.onload = () => { const count = importTeachersCSV(reader.result); setCsvResult(`Imported. Total teachers now: ${count}`); refresh(); }; reader.readAsText(file);
  }
  function downloadCSV() {
    const blob = new Blob([exportTeachersCSV()], { type: 'text/csv' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download='teachers.csv'; a.click(); URL.revokeObjectURL(url);
  }
  function downloadLoadSummary() {
    const summary = generateLoadSummary();
    const headers = ['Teacher','Subjects','Sections','TotalAssignments','Active'];
    const rows = summary.map(r => headers.map(h => JSON.stringify(r[h.toLowerCase()] ?? r[h] ?? '')).join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type:'text/csv'}); const url = URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='teacher_load_summary.csv'; a.click(); URL.revokeObjectURL(url);
  }

  const filtered = useMemo(()=> teachers.filter(t => {
    const term = search.toLowerCase();
    return !term || [t.firstName, t.lastName, t.email].some(v => v.toLowerCase().includes(term));
  }), [teachers, search]);

  function submitEvaluation(e){
    e.preventDefault();
    if (!showEval || !evalText.trim()) return;
    addEvaluation(showEval.id, { text: evalText.trim() });
    setEvalText(''); setShowEval(null); refresh();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-2xl font-bold">Teacher Management</h1>
        <div className="flex flex-wrap gap-2">
          <button onClick={openCreate} className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500">New Teacher</button>
          <button onClick={downloadCSV} className="px-4 py-2 rounded-md border border-slate-300 text-sm font-medium hover:bg-slate-100">Export CSV</button>
          <label className="px-4 py-2 rounded-md border border-slate-300 text-sm font-medium hover:bg-slate-100 cursor-pointer">
            Import CSV
            <input type="file" accept=".csv" onChange={handleImport} className="hidden" />
          </label>
          <button onClick={downloadLoadSummary} className="px-4 py-2 rounded-md border border-slate-300 text-sm font-medium hover:bg-slate-100">Load Summary</button>
        </div>
      </div>
      {csvResult && <div className="text-sm text-green-600">{csvResult}</div>}
      <div className="flex flex-col md:flex-row gap-4">
        <input placeholder="Search teacher" value={search} onChange={e=>setSearch(e.target.value)} className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm" />
      </div>
      <div className="rounded-xl bg-white border border-slate-200 shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50">
            <tr className="text-left">
              <th className="p-3 font-medium">Name</th>
              <th className="p-3 font-medium">Email</th>
              <th className="p-3 font-medium">Subjects</th>
              <th className="p-3 font-medium">Sections</th>
              <th className="p-3 font-medium">Active</th>
              <th className="p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.id} className="border-t border-slate-100">
                <td className="p-3">{t.lastName}, {t.firstName}</td>
                <td className="p-3">{t.email}</td>
                <td className="p-3">{t.subjects.join(', ')}</td>
                <td className="p-3">{t.sections.join(', ')}</td>
                <td className="p-3">{t.active ? <span className="text-green-600 font-medium">Active</span> : <span className="text-red-600 font-medium">Disabled</span>}</td>
                <td className="p-3">
                  <div className="flex flex-wrap gap-2">
                    <button onClick={()=>{setEditing(t); setForm({...t, subjects:t.subjects.join(', '), sections:t.sections.join(', ')}); setShowForm(true);}} className="px-2 py-1 rounded bg-indigo-50 text-indigo-600">Edit</button>
                    <button onClick={()=>{toggleActive(t.id); refresh();}} className="px-2 py-1 rounded bg-yellow-50 text-yellow-700">{t.active ? 'Disable' : 'Enable'}</button>
                    <button onClick={()=>{setShowEval(t);}} className="px-2 py-1 rounded bg-green-50 text-green-600">Evaluate</button>
                    <button onClick={()=>{deleteTeacher(t.id); refresh();}} className="px-2 py-1 rounded bg-red-50 text-red-600">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="6" className="p-6 text-center text-slate-500">No teachers found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <form onSubmit={submit} className="w-full max-w-2xl bg-white rounded-xl p-6 space-y-4 shadow text-sm">
            <h2 className="text-lg font-semibold">{editing ? 'Edit Teacher' : 'Register Teacher'}</h2>
            {error && <div className="text-sm text-red-600">{error}</div>}
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">First Name</label>
                <input required value={form.firstName} onChange={e=>setForm({...form, firstName:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Middle Name</label>
                <input value={form.middleName} onChange={e=>setForm({...form, middleName:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Last Name</label>
                <input required value={form.lastName} onChange={e=>setForm({...form, lastName:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Email</label>
                <input type="email" required value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Contact</label>
                <input value={form.contact} onChange={e=>setForm({...form, contact:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" />
              </div>
              <div className="md:col-span-3">
                <label className="block text-xs font-medium mb-1">Subjects (comma-separated)</label>
                <input value={form.subjects} onChange={e=>setForm({...form, subjects:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" placeholder="e.g. Math, Science" />
              </div>
              <div className="md:col-span-3">
                <label className="block text-xs font-medium mb-1">Sections (comma-separated)</label>
                <input value={form.sections} onChange={e=>setForm({...form, sections:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" placeholder="e.g. Grade 6 - A, Grade 6 - B" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Active</label>
                <select value={form.active ? 'true' : 'false'} onChange={e=>setForm({...form, active: e.target.value === 'true'})} className="w-full rounded-md border border-slate-300 px-3 py-2">
                  <option value="true">Active</option>
                  <option value="false">Disabled</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="flex-1 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500">{editing ? 'Save' : 'Register'}</button>
              <button type="button" onClick={()=>setShowForm(false)} className="flex-1 py-2 rounded-md border border-slate-300 text-sm font-medium hover:bg-slate-100">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {showEval && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <form onSubmit={submitEvaluation} className="w-full max-w-md bg-white rounded-xl p-6 space-y-4 shadow text-sm">
            <h2 className="text-lg font-semibold">Add Evaluation for {showEval.lastName}, {showEval.firstName}</h2>
            <textarea rows={5} value={evalText} onChange={e=>setEvalText(e.target.value)} required className="w-full rounded-md border border-slate-300 px-3 py-2 resize-none" placeholder="Performance notes, strengths, improvement areas" />
            <div className="flex gap-3 pt-2">
              <button type="submit" className="flex-1 py-2 rounded-md bg-green-600 text-white text-sm font-medium hover:bg-green-500">Save Evaluation</button>
              <button type="button" onClick={()=>{setShowEval(null); setEvalText('');}} className="flex-1 py-2 rounded-md border border-slate-300 text-sm font-medium hover:bg-slate-100">Cancel</button>
            </div>
            {showEval.evaluations?.length > 0 && (
              <div className="pt-4 space-y-2 max-h-48 overflow-auto">
                <h3 className="font-semibold text-sm">Past Evaluations</h3>
                {showEval.evaluations.map((ev,i)=>(
                  <div key={i} className="p-2 rounded bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-700">{ev.text}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{new Date(ev.date).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
