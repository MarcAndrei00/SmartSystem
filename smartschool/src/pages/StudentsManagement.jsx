import React, { useEffect, useState, useMemo } from 'react';
import { listStudents, createStudent, updateStudent, deleteStudent, exportStudentsCSV, importStudentsCSV } from '../services/students.js';
import { useAuth } from '../contexts/AuthContext.jsx';

const gradeLevels = ['Kinder','Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6','Grade 7','Grade 8','Grade 9','Grade 10','Grade 11','Grade 12'];
const statuses = ['Active','Transferred','Graduated','Dropped'];

export default function StudentsManagement() {
  const { isAdmin } = useAuth();
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [csvResult, setCsvResult] = useState('');
  const [form, setForm] = useState({
    firstName: '', lastName: '', middleName: '', dob: '', gender: '', guardianName: '', guardianContact: '', address: '', gradeLevel: '', section: '', strand: '', status: 'Active', photo: ''
  });

  function refresh() { setStudents(listStudents()); }
  useEffect(()=> { refresh(); }, []);

  if (!isAdmin) return <div className="p-6 bg-white border border-slate-200 rounded-xl">You do not have permission to view student management.</div>;

  function openCreate() { setEditing(null); setForm({ firstName:'', lastName:'', middleName:'', dob:'', gender:'', guardianName:'', guardianContact:'', address:'', gradeLevel:'', section:'', strand:'', status:'Active', photo:'' }); setShowForm(true); }
  function submit(e) {
    e.preventDefault(); setError('');
    try {
      if (editing) {
        updateStudent(editing.id, form);
      } else {
        createStudent(form);
      }
      setShowForm(false); refresh();
    } catch (err) { setError(err.message); }
  }

  function handlePhoto(e) {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm(f => ({ ...f, photo: reader.result }));
    reader.readAsDataURL(file);
  }

  function downloadCSV() {
    const blob = new Blob([exportStudentsCSV()], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'students.csv'; a.click(); URL.revokeObjectURL(url);
  }
  function handleImport(e) {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader(); reader.onload = () => { const count = importStudentsCSV(reader.result); setCsvResult(`Imported. Total students now: ${count}`); refresh(); }; reader.readAsText(file);
  }

  const filtered = useMemo(() => students.filter(s => {
    const term = search.toLowerCase();
    const matchesSearch = !term || [s.firstName, s.lastName, s.idNumber].some(v => v.toLowerCase().includes(term));
    const matchesStatus = !filterStatus || s.status === filterStatus;
    return matchesSearch && matchesStatus;
  }), [students, search, filterStatus]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-2xl font-bold">Student Management</h1>
        <div className="flex flex-wrap gap-2">
          <button onClick={openCreate} className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500">New Student</button>
          <button onClick={downloadCSV} className="px-4 py-2 rounded-md border border-slate-300 text-sm font-medium hover:bg-slate-100">Export CSV</button>
          <label className="px-4 py-2 rounded-md border border-slate-300 text-sm font-medium hover:bg-slate-100 cursor-pointer">
            Import CSV
            <input type="file" accept=".csv" onChange={handleImport} className="hidden" />
          </label>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-4">
        <input placeholder="Search name or ID" value={search} onChange={e=>setSearch(e.target.value)} className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm" />
        <select value={filterStatus} onChange={e=>setFilterStatus(e.target.value)} className="w-48 rounded-md border border-slate-300 px-3 py-2 text-sm">
          <option value="">All Statuses</option>
          {statuses.map(s=> <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      {csvResult && <div className="text-sm text-green-600">{csvResult}</div>}
      <div className="rounded-xl bg-white border border-slate-200 shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50">
            <tr className="text-left">
              <th className="p-3 font-medium">Photo</th>
              <th className="p-3 font-medium">ID</th>
              <th className="p-3 font-medium">Name</th>
              <th className="p-3 font-medium">Grade</th>
              <th className="p-3 font-medium">Section</th>
              <th className="p-3 font-medium">Strand</th>
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(s => (
              <tr key={s.id} className="border-t border-slate-100">
                <td className="p-3">
                  {s.photo ? <img src={s.photo} alt="photo" className="h-10 w-10 rounded object-cover" /> : <div className="h-10 w-10 rounded bg-slate-200 flex items-center justify-center text-xs text-slate-600">N/A</div>}
                </td>
                <td className="p-3 font-mono text-xs">{s.idNumber}</td>
                <td className="p-3">{s.lastName}, {s.firstName}</td>
                <td className="p-3">{s.gradeLevel}</td>
                <td className="p-3">{s.section}</td>
                <td className="p-3">{s.strand}</td>
                <td className="p-3">{s.status === 'Active' ? <span className="text-green-600 font-medium">Active</span> : s.status}</td>
                <td className="p-3">
                  <div className="flex flex-wrap gap-2">
                    <button onClick={()=>{setEditing(s); setForm({ ...s }); setShowForm(true);}} className="px-2 py-1 rounded bg-indigo-50 text-indigo-600">Edit</button>
                    <button onClick={()=>{updateStudent(s.id,{ status: s.status === 'Active' ? 'Dropped' : 'Active'}); refresh();}} className="px-2 py-1 rounded bg-yellow-50 text-yellow-700">{s.status === 'Active' ? 'Mark Dropped' : 'Re-Activate'}</button>
                    <button onClick={()=>{deleteStudent(s.id); refresh();}} className="px-2 py-1 rounded bg-red-50 text-red-600">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="8" className="p-6 text-center text-slate-500">No students found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <form onSubmit={submit} className="w-full max-w-2xl bg-white rounded-xl p-6 space-y-4 shadow text-sm">
            <h2 className="text-lg font-semibold">{editing ? 'Edit Student' : 'Register Student'}</h2>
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
                <label className="block text-xs font-medium mb-1">Date of Birth</label>
                <input type="date" value={form.dob} onChange={e=>setForm({...form, dob:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Gender</label>
                <select value={form.gender} onChange={e=>setForm({...form, gender:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2">
                  <option value="">Not set</option>
                  {['Male','Female','Other'].map(g=> <option key={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Guardian Name</label>
                <input value={form.guardianName} onChange={e=>setForm({...form, guardianName:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Guardian Contact</label>
                <input value={form.guardianContact} onChange={e=>setForm({...form, guardianContact:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" />
              </div>
              <div className="md:col-span-3">
                <label className="block text-xs font-medium mb-1">Address</label>
                <input value={form.address} onChange={e=>setForm({...form, address:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Grade Level</label>
                <select value={form.gradeLevel} onChange={e=>setForm({...form, gradeLevel:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2">
                  <option value=""></option>
                  {gradeLevels.map(g=> <option key={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Section</label>
                <input value={form.section} onChange={e=>setForm({...form, section:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Strand</label>
                <input value={form.strand} onChange={e=>setForm({...form, strand:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Status</label>
                <select value={form.status} onChange={e=>setForm({...form, status:e.target.value})} className="w-full rounded-md border border-slate-300 px-3 py-2">
                  {statuses.map(s=> <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="md:col-span-3">
                <label className="block text-xs font-medium mb-1">Photo</label>
                <div className="flex items-center gap-4">
                  {form.photo ? <img src={form.photo} alt="preview" className="h-16 w-16 rounded object-cover" /> : <div className="h-16 w-16 rounded bg-slate-200 flex items-center justify-center text-xs text-slate-600">No Photo</div>}
                  <input type="file" accept="image/*" onChange={handlePhoto} className="text-xs" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="flex-1 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500">{editing ? 'Save' : 'Register'}</button>
              <button type="button" onClick={()=>setShowForm(false)} className="flex-1 py-2 rounded-md border border-slate-300 text-sm font-medium hover:bg-slate-100">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
