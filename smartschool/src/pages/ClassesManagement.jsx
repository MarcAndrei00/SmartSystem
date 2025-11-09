import React, { useMemo, useState } from 'react';
import { listClasses, createClass, updateClass, deleteClass, addScheduleEntry, removeScheduleEntry, updateScheduleEntry, getTimetableForClass, getTimetableForTeacher, checkConflictsForClass } from '../services/classes.js';
import { listTeachers } from '../services/teachers.js';
import { listSubjects } from '../services/subjects.js';
import { jsPDF } from 'jspdf';

const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

export default function ClassesManagement(){
  const [classes, setClasses] = useState(()=>listClasses());
  const [teachers] = useState(()=>listTeachers());
  const [subjects] = useState(()=>listSubjects());
  const [q, setQ] = useState('');
  const [selectedId, setSelectedId] = useState(classes[0]?.id || null);
  const [form, setForm] = useState({ name:'', gradeLevel:'', section:'', room:'', adviserId:'' });
  const [sForm, setSForm] = useState({ day:'Mon', start:'08:00', end:'09:00', subjectId:'', teacherId:'', room:'' });
  const [editingEntryId, setEditingEntryId] = useState(null);
  const [teacherViewId, setTeacherViewId] = useState('');

  const filtered = useMemo(()=>{
    const s=q.toLowerCase();
    return classes.filter(c=> !q || [c.name, c.section, c.gradeLevel, c.room].some(v=>String(v||'').toLowerCase().includes(s)) );
  },[q,classes]);

  const current = useMemo(()=> classes.find(c=>c.id===selectedId) || null, [classes, selectedId]);
  const timetable = useMemo(()=> current? getTimetableForClass(current.id) : [], [current, classes]);
  const conflicts = useMemo(()=> current? checkConflictsForClass(current.id) : [], [current, classes]);
  const teacherTimetable = useMemo(()=> teacherViewId? getTimetableForTeacher(teacherViewId): [], [teacherViewId, classes]);

  function resetForm(){ setForm({ name:'', gradeLevel:'', section:'', room:'', adviserId:'' }); }
  function create(){ const rec = createClass(form); setClasses(listClasses()); setSelectedId(rec.id); resetForm(); }
  function update(){ if(!current) return; updateClass(current.id, form); setClasses(listClasses()); }
  function remove(){ if(!current) return; if(confirm('Delete this class?')){ deleteClass(current.id); const next=listClasses(); setClasses(next); setSelectedId(next[0]?.id||null); } }

  function addEntry(){ if(!current) return; try { addScheduleEntry(current.id, sForm); setClasses(listClasses()); setSForm({ day:'Mon', start:'08:00', end:'09:00', subjectId:'', teacherId:'', room:'' }); } catch(e){ alert(e.message); } }
  function saveEntry(){ if(!current || !editingEntryId) return; try { updateScheduleEntry(current.id, editingEntryId, sForm); setClasses(listClasses()); setEditingEntryId(null); setSForm({ day:'Mon', start:'08:00', end:'09:00', subjectId:'', teacherId:'', room:'' }); } catch(e){ alert(e.message); } }
  function editEntry(e){ setEditingEntryId(e.id); setSForm({ day:e.day, start:e.start, end:e.end, subjectId:e.subjectId||'', teacherId:e.teacherId||'', room:e.room||'' }); }
  function removeEntry(id){ if(!current) return; if(confirm('Remove schedule entry?')){ removeScheduleEntry(current.id, id); setClasses(listClasses()); } }

  function exportPDF(){ if(!current) return; const doc = new jsPDF(); doc.setFontSize(14); doc.text(`Class Schedule: ${current.name} ${current.section||''}`, 14, 16); let y=24; doc.setFontSize(10);
    const rows = timetable.map(e=> [e.day, e.start+'-'+e.end, subjectName(e.subjectId), teacherName(e.teacherId), e.room||'']);
    doc.text('Day        Time        Subject                 Teacher                 Room', 14, y); y+=6; rows.forEach(r=>{ const line = [pad(r[0],10), pad(r[1],12), pad(r[2],22), pad(r[3],22), pad(r[4],10)].join(' '); doc.text(line, 14, y); y+=6; if(y>280){ doc.addPage(); y=16; } });
    doc.save(`schedule_${current.name}_${current.section||''}.pdf`);
  }
  function pad(s,n){ s=String(s||''); if(s.length>=n) return s.slice(0,n-1)+'…'; return s + ' '.repeat(n-s.length); }
  function teacherName(id){ const t=teachers.find(x=>x.id===id); return t? `${t.lastName}, ${t.firstName}`: ''; }
  function subjectName(id){ const s=subjects.find(x=>x.id===id); return s? s.name: ''; }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Classes & Schedules</h1>
        <div className="flex gap-2">
          <button onClick={exportPDF} disabled={!current} className="px-3 py-2 text-sm rounded-md border disabled:opacity-50">Export PDF</button>
          <button onClick={create} className="px-3 py-2 text-sm rounded-md bg-indigo-600 text-white">New Class</button>
          {current && <button onClick={remove} className="px-3 py-2 text-sm rounded-md border text-red-600">Delete Class</button>}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Class list */}
        <div className="bg-white border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search classes..." className="w-full px-3 py-2 border rounded-md" />
          </div>
          <div className="max-h-[420px] overflow-auto divide-y">
            {filtered.map(c=> (
              <div key={c.id} className={`px-3 py-2 cursor-pointer rounded ${c.id===selectedId? 'bg-indigo-50 border-l-4 border-indigo-600':''}`} onClick={()=>{ setSelectedId(c.id); setForm({ name:c.name, gradeLevel:c.gradeLevel, section:c.section, room:c.room||'', adviserId:c.adviserId||'' }); }}>
                <div className="font-medium">{c.name} {c.section? `• ${c.section}`:''}</div>
                <div className="text-xs text-slate-500">Grade {c.gradeLevel || '-'} {c.room? `• Room ${c.room}`:''}</div>
              </div>
            ))}
            {filtered.length===0 && <div className="text-sm text-slate-500 p-3">No classes</div>}
          </div>
        </div>

        {/* Class details */}
        <div className="bg-white border rounded-lg p-4 space-y-3">
          <h2 className="font-semibold">Class Details</h2>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-600">Name</label>
              <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="w-full px-3 py-2 border rounded-md" />
            </div>
            <div>
              <label className="text-xs text-slate-600">Grade Level</label>
              <input value={form.gradeLevel} onChange={e=>setForm({...form, gradeLevel:e.target.value})} className="w-full px-3 py-2 border rounded-md" />
            </div>
            <div>
              <label className="text-xs text-slate-600">Section</label>
              <input value={form.section} onChange={e=>setForm({...form, section:e.target.value})} className="w-full px-3 py-2 border rounded-md" />
            </div>
            <div>
              <label className="text-xs text-slate-600">Room</label>
              <input value={form.room} onChange={e=>setForm({...form, room:e.target.value})} className="w-full px-3 py-2 border rounded-md" />
            </div>
            <div className="col-span-2">
              <label className="text-xs text-slate-600">Adviser</label>
              <select value={form.adviserId} onChange={e=>setForm({...form, adviserId:e.target.value})} className="w-full px-3 py-2 border rounded-md">
                <option value="">-- Select adviser --</option>
                {teachers.map(t=> <option key={t.id} value={t.id}>{t.lastName}, {t.firstName}</option>)}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button onClick={resetForm} className="px-3 py-2 text-sm rounded-md border">Reset</button>
            <button onClick={update} disabled={!current} className="px-3 py-2 text-sm rounded-md bg-indigo-600 text-white disabled:opacity-50">Save</button>
          </div>
          {!!conflicts.length && (
            <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded p-2">
              Conflicts detected: {conflicts.length} (teacher/room with other classes at same time)
            </div>
          )}
        </div>

        {/* Schedule editor */}
        <div className="bg-white border rounded-lg p-4 space-y-3">
          <h2 className="font-semibold">Schedule</h2>
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-2 items-end">
            <div>
              <label className="text-xs text-slate-600">Day</label>
              <select value={sForm.day} onChange={e=>setSForm({...sForm, day:e.target.value})} className="w-full px-3 py-2 border rounded-md">{DAYS.map(d=> <option key={d} value={d}>{d}</option>)}</select>
            </div>
            <div>
              <label className="text-xs text-slate-600">Start</label>
              <input type="time" value={sForm.start} onChange={e=>setSForm({...sForm, start:e.target.value})} className="w-full px-3 py-2 border rounded-md" />
            </div>
            <div>
              <label className="text-xs text-slate-600">End</label>
              <input type="time" value={sForm.end} onChange={e=>setSForm({...sForm, end:e.target.value})} className="w-full px-3 py-2 border rounded-md" />
            </div>
            <div>
              <label className="text-xs text-slate-600">Subject</label>
              <select value={sForm.subjectId} onChange={e=>setSForm({...sForm, subjectId:e.target.value})} className="w-full px-3 py-2 border rounded-md">
                <option value="">-- Select subject --</option>
                {subjects.map(s=> <option key={s.id} value={s.id}>{s.code} • {s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-600">Teacher</label>
              <select value={sForm.teacherId} onChange={e=>setSForm({...sForm, teacherId:e.target.value})} className="w-full px-3 py-2 border rounded-md">
                <option value="">-- Select teacher --</option>
                {teachers.map(t=> <option key={t.id} value={t.id}>{t.lastName}, {t.firstName}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-600">Room</label>
              <input value={sForm.room} onChange={e=>setSForm({...sForm, room:e.target.value})} className="w-full px-3 py-2 border rounded-md" />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            {editingEntryId ? (
              <>
                <button onClick={()=>{ setEditingEntryId(null); setSForm({ day:'Mon', start:'08:00', end:'09:00', subjectId:'', teacherId:'', room:'' }); }} className="px-3 py-2 text-sm rounded-md border">Cancel</button>
                <button onClick={saveEntry} className="px-3 py-2 text-sm rounded-md bg-indigo-600 text-white">Save</button>
              </>
            ) : (
              <button onClick={addEntry} disabled={!current} className="px-3 py-2 text-sm rounded-md bg-indigo-600 text-white disabled:opacity-50">Add</button>
            )}
          </div>

          <div className="divide-y max-h-[320px] overflow-auto">
            {DAYS.map(day=> (
              <div key={day}>
                <div className="text-xs uppercase tracking-wide text-slate-500 py-2">{day}</div>
                {(timetable.filter(e=>e.day===day)).map(e=> (
                  <div key={e.id} className="flex items-center gap-3 py-2">
                    <div className="w-28 text-sm font-medium">{e.start} - {e.end}</div>
                    <div className="flex-1 text-sm">{subjectName(e.subjectId)} <span className="text-slate-400">•</span> {teacherName(e.teacherId)} {e.room? <span className="text-slate-500">• Room {e.room}</span>: null}</div>
                    <div className="flex gap-2">
                      <button onClick={()=>editEntry(e)} className="px-2 py-1 text-xs rounded border">Edit</button>
                      <button onClick={()=>removeEntry(e.id)} className="px-2 py-1 text-xs rounded border text-red-600">Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Teacher timetable */}
      <div className="bg-white border rounded-lg p-4 space-y-3">
        <div className="flex items-end gap-3">
          <div className="w-80">
            <label className="text-xs text-slate-600">View timetable for teacher</label>
            <select value={teacherViewId} onChange={e=>setTeacherViewId(e.target.value)} className="w-full px-3 py-2 border rounded-md">
              <option value="">-- Select teacher --</option>
              {teachers.map(t=> <option key={t.id} value={t.id}>{t.lastName}, {t.firstName}</option>)}
            </select>
          </div>
        </div>
        <div className="mt-3">
          {teacherViewId ? (
            <div className="max-h-[320px] overflow-auto divide-y">
              {DAYS.map(day=> (
                <div key={day}>
                  <div className="text-xs uppercase tracking-wide text-slate-500 py-2">{day}</div>
                  {teacherTimetable.filter(e=>e.day===day).map(e=> (
                    <div key={e.id+e.classId} className="flex items-center gap-3 py-2">
                      <div className="w-28 text-sm font-medium">{e.start} - {e.end}</div>
                      <div className="flex-1 text-sm">{subjectName(e.subjectId)} <span className="text-slate-400">•</span> {e.className} {e.room? <span className="text-slate-500">• Room {e.room}</span>: null}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ) : <div className="text-sm text-slate-500">Select a teacher to view their timetable.</div>}
        </div>
      </div>
    </div>
  );
}
