// Attendance service (localStorage)
const KEY = 'smartschool_attendance';

function load(){ try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } }
function save(list){ localStorage.setItem(KEY, JSON.stringify(list)); }
function uuid(){ return (crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)); }

// Record structure: { id, date(YYYY-MM-DD), classId, studentId, status, note, createdAt }
export function markAttendance({ date, classId, studentId, status, note='' }){
  if(!date || !classId || !studentId) throw new Error('date, classId, and studentId are required');
  const valid = ['Present','Absent','Late','Excused'];
  if(!valid.includes(status)) throw new Error('Invalid status');
  const list = load();
  // Upsert unique by (date,classId,studentId)
  const i = list.findIndex(r=>r.date===date && r.classId===classId && r.studentId===studentId);
  const rec = { id: i>-1? list[i].id : uuid(), date, classId, studentId, status, note, createdAt: i>-1? list[i].createdAt : new Date().toISOString(), updatedAt: new Date().toISOString() };
  if(i>-1) list[i] = rec; else list.push(rec);
  save(list);
  return rec;
}

export function listAttendance(filter={}){
  const { date, classId, studentId } = filter;
  return load().filter(r => (
    (date? r.date===date : true) &&
    (classId? r.classId===classId : true) &&
    (studentId? r.studentId===studentId : true)
  ));
}

export function summaryByClass(date, classId){
  const recs = listAttendance({ date, classId });
  const summary = { Present:0, Absent:0, Late:0, Excused:0, total:0 };
  for(const r of recs){ summary[r.status]++; summary.total++; }
  return summary;
}

export function summaryByStudent(studentId){
  const recs = listAttendance({ studentId });
  const byDate = {};
  for(const r of recs){ byDate[r.date] = byDate[r.date] || { Present:0, Absent:0, Late:0, Excused:0, total:0 }; byDate[r.date][r.status]++; byDate[r.date].total++; }
  return byDate;
}

export function deleteAttendance(id){ const list = load().filter(r=>r.id!==id); save(list); }
