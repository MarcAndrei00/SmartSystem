import React, { useMemo, useState } from 'react';
import { createSubject, listSubjects, updateSubject, deleteSubject, exportSubjectsCSV, listCategories, upsertCategory, deleteCategory, listCurriculumVersions, createCurriculum, setActiveCurriculum } from '../services/subjects.js';

export default function SubjectsManagement(){
  const [subjects, setSubjects] = useState(()=>listSubjects());
  const [q, setQ] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ code:'', name:'', description:'', gradeLevels:[], strands:[], active:true });
  const [catSubjectId, setCatSubjectId] = useState(null);
  const [catModal, setCatModal] = useState(false);
  const [catForm, setCatForm] = useState({ id:null, subjectId:null, name:'', weight:0 });
  const [curriculumModal, setCurriculumModal] = useState(false);
  const [curriculum, setCurriculum] = useState(()=>listCurriculumVersions());

  const filtered = useMemo(()=>{
    if(!q) return subjects;
    const s=q.toLowerCase();
    return subjects.filter(x=>[x.code,x.name,x.description].some(v=>String(v||'').toLowerCase().includes(s)));
  },[q,subjects]);

  function openCreate(){ setEditing(null); setForm({ code:'', name:'', description:'', gradeLevels:[], strands:[], active:true }); setModalOpen(true); }
  function openEdit(sub){ setEditing(sub); setForm({ ...sub, gradeLevels:[...(sub.gradeLevels||[])], strands:[...(sub.strands||[])] }); setModalOpen(true); }
  function save(){
    try{
      if(editing){ updateSubject(editing.id, form); }
      else { createSubject(form); }
      setSubjects(listSubjects()); setModalOpen(false);
    }catch(e){ alert(e.message); }
  }
  function remove(id){ if(confirm('Delete subject?')){ deleteSubject(id); setSubjects(listSubjects()); } }

  function exportCSV(){ const csv = exportSubjectsCSV(); const blob = new Blob([csv],{type:'text/csv'}); const url = URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='subjects.csv'; a.click(); URL.revokeObjectURL(url); }

  function openCategoriesFor(subject){ setCatSubjectId(subject?.id ?? null); setCatForm({ id:null, subjectId: subject?.id ?? null, name:'', weight:0 }); setCatModal(true); }
  const categories = useMemo(()=> listCategories(catSubjectId), [catSubjectId, modalOpen, catModal, subjects]);
  function saveCategory(){
    const total = listCategories(catSubjectId).filter(c=>c.id!==catForm.id).reduce((s,c)=>s+Number(c.weight||0),0)+Number(catForm.weight||0);
    if(total>100) { alert('Total weight cannot exceed 100%'); return; }
    upsertCategory({ ...catForm, subjectId: catSubjectId }); setCatForm({ id:null, subjectId: catSubjectId, name:'', weight:0 });
  }

  function openCurriculum(){ setCurriculum(listCurriculumVersions()); setCurriculumModal(true); }
  function addCurriculum(){ const schoolYear = prompt('Enter School Year (e.g., 2025-2026)'); if(!schoolYear) return; const semester = prompt('Enter Semester/Term (optional)')||''; const active = confirm('Set as active?'); createCurriculum({ schoolYear, semester, active }); setCurriculum(listCurriculumVersions()); }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Subjects & Curriculum</h1>
        <div className="flex gap-2">
          <button onClick={openCurriculum} className="px-3 py-2 text-sm rounded-md border border-slate-300 hover:bg-slate-50">Curriculum</button>
          <button onClick={exportCSV} className="px-3 py-2 text-sm rounded-md border border-slate-300 hover:bg-slate-50">Export CSV</button>
          <button onClick={openCreate} className="px-3 py-2 text-sm rounded-md bg-indigo-600 text-white hover:bg-indigo-700">New Subject</button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search subjects..." className="w-full md:w-80 px-3 py-2 border rounded-md" />
      </div>

      <div className="overflow-x-auto bg-white border rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left px-4 py-2">Code</th>
              <th className="text-left px-4 py-2">Name</th>
              <th className="text-left px-4 py-2">Grade Levels</th>
              <th className="text-left px-4 py-2">Strands</th>
              <th className="text-left px-4 py-2">Active</th>
              <th className="text-right px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(sub=> (
              <tr key={sub.id} className="border-t">
                <td className="px-4 py-2 font-mono">{sub.code}</td>
                <td className="px-4 py-2">{sub.name}</td>
                <td className="px-4 py-2">{(sub.gradeLevels||[]).join(', ')}</td>
                <td className="px-4 py-2">{(sub.strands||[]).join(', ')}</td>
                <td className="px-4 py-2">{sub.active? 'Yes':'No'}</td>
                <td className="px-4 py-2 text-right space-x-2">
                  <button onClick={()=>openCategoriesFor(sub)} className="px-2 py-1 text-xs rounded border">Categories</button>
                  <button onClick={()=>openEdit(sub)} className="px-2 py-1 text-xs rounded border">Edit</button>
                  <button onClick={()=>remove(sub.id)} className="px-2 py-1 text-xs rounded border text-red-600">Delete</button>
                </td>
              </tr>
            ))}
            {filtered.length===0 && (
              <tr><td colSpan={6} className="px-4 py-6 text-center text-slate-500">No subjects yet</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-xl p-5 space-y-4">
            <h2 className="text-lg font-semibold">{editing? 'Edit Subject':'New Subject'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-600">Code</label>
                <input value={form.code} onChange={e=>setForm({...form, code:e.target.value})} className="w-full px-3 py-2 border rounded-md" />
              </div>
              <div>
                <label className="text-xs text-slate-600">Name</label>
                <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="w-full px-3 py-2 border rounded-md" />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs text-slate-600">Description</label>
                <textarea value={form.description} onChange={e=>setForm({...form, description:e.target.value})} className="w-full px-3 py-2 border rounded-md" />
              </div>
              <div>
                <label className="text-xs text-slate-600">Grade Levels (comma separated)</label>
                <input value={(form.gradeLevels||[]).join(', ')} onChange={e=>setForm({...form, gradeLevels:e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})} className="w-full px-3 py-2 border rounded-md" />
              </div>
              <div>
                <label className="text-xs text-slate-600">Strands/Tracks (comma separated)</label>
                <input value={(form.strands||[]).join(', ')} onChange={e=>setForm({...form, strands:e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})} className="w-full px-3 py-2 border rounded-md" />
              </div>
              <div className="flex items-center gap-2">
                <input id="active" type="checkbox" checked={!!form.active} onChange={e=>setForm({...form, active:e.target.checked})} />
                <label htmlFor="active">Active</label>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={()=>setModalOpen(false)} className="px-3 py-2 text-sm rounded-md border">Cancel</button>
              <button onClick={save} className="px-3 py-2 text-sm rounded-md bg-indigo-600 text-white">Save</button>
            </div>
          </div>
        </div>
      )}

      {catModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Grading Categories {catSubjectId? 'for Subject':''}</h2>
              <button onClick={()=>setCatModal(false)} className="px-2 py-1 text-sm rounded border">Close</button>
            </div>
            <div className="space-y-2 max-h-64 overflow-auto">
              {categories.map(c=> (
                <div key={c.id} className="flex items-center gap-3 border rounded p-2">
                  <input className="flex-1 px-2 py-1 border rounded" value={c.name} onChange={e=>setCatForm({ ...c, name:e.target.value, weight:c.weight })} />
                  <input className="w-24 px-2 py-1 border rounded" type="number" value={c.weight} onChange={e=>setCatForm({ ...c, name:c.name, weight:Number(e.target.value) })} />
                  <span className="text-slate-500">%</span>
                  <button onClick={()=>{ deleteCategory(c.id); setCatForm({ id:null, subjectId: catSubjectId, name:'', weight:0 }); }} className="px-2 py-1 text-sm rounded border text-red-600">Delete</button>
                </div>
              ))}
              {categories.length===0 && <div className="text-sm text-slate-500">No categories yet</div>}
            </div>
            <div className="flex items-center gap-2 pt-2">
              <input className="flex-1 px-2 py-1 border rounded" placeholder="Category name" value={catForm.name} onChange={e=>setCatForm({...catForm, name:e.target.value})} />
              <input className="w-24 px-2 py-1 border rounded" placeholder="Weight" type="number" value={catForm.weight} onChange={e=>setCatForm({...catForm, weight:Number(e.target.value)})} />
              <span className="text-slate-500">%</span>
              <button onClick={saveCategory} className="px-3 py-2 text-sm rounded-md bg-indigo-600 text-white">Add</button>
            </div>
          </div>
        </div>
      )}

      {curriculumModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Curriculum Versions</h2>
              <button onClick={()=>setCurriculumModal(false)} className="px-2 py-1 text-sm rounded border">Close</button>
            </div>
            <div className="space-y-2 max-h-64 overflow-auto">
              {curriculum.map(v=> (
                <div key={v.id} className="flex items-center justify-between border rounded p-2">
                  <div>
                    <div className="font-medium">{v.schoolYear} {v.semester? `• ${v.semester}`:''}</div>
                    <div className="text-xs text-slate-500">{new Date(v.createdAt).toLocaleString()}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    {v.active? <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">Active</span> : <button onClick={()=>{ setActiveCurriculum(v.id); setCurriculum(listCurriculumVersions()); }} className="px-2 py-1 text-xs rounded border">Set Active</button>}
                  </div>
                </div>
              ))}
              {curriculum.length===0 && <div className="text-sm text-slate-500">No curriculum versions yet</div>}
            </div>
            <div className="flex justify-end">
              <button onClick={addCurriculum} className="px-3 py-2 text-sm rounded-md bg-indigo-600 text-white">Add Version</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
