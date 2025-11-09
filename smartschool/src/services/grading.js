// Grading service (localStorage)
const GRADES_KEY = 'smartschool_grades';

function load(){ try { return JSON.parse(localStorage.getItem(GRADES_KEY)) || []; } catch { return []; } }
function save(list){ localStorage.setItem(GRADES_KEY, JSON.stringify(list)); }
function uuid(){ return (crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)); }

// grade record: { id, studentId, subjectId, categoryName, rawScore, maxScore, weight, term, date }
export function recordGrade(g){
  if(!g.studentId || !g.subjectId || !g.categoryName) throw new Error('Missing required fields');
  const rec={ id: uuid(), studentId: g.studentId, subjectId: g.subjectId, categoryName: g.categoryName, rawScore: Number(g.rawScore||0), maxScore: Number(g.maxScore||0)||0, weight: Number(g.weight||0)||0, term: g.term||'', date: g.date || new Date().toISOString().slice(0,10), createdAt:new Date().toISOString() };
  const list=load(); list.push(rec); save(list); return rec;
}

export function listGrades(filter={}){
  const { studentId, subjectId, term } = filter;
  return load().filter(r => (
    (studentId? r.studentId===studentId : true) &&
    (subjectId? r.subjectId===subjectId : true) &&
    (term? r.term===term : true)
  ));
}

export function deleteGrade(id){ const list=load().filter(r=>r.id!==id); save(list); }

// Compute weighted average for a student & subject
export function computeSubjectAverage(studentId, subjectId, term){
  const recs = listGrades({ studentId, subjectId, term });
  if(recs.length===0) return null;
  // group by category to aggregate percent score
  const byCat = {};
  for(const r of recs){
    const pct = r.maxScore>0 ? (r.rawScore / r.maxScore) * 100 : 0;
    if(!byCat[r.categoryName]) byCat[r.categoryName] = { totalWeight:0, pctSum:0 };
    byCat[r.categoryName].pctSum += pct * (r.weight||0);
    byCat[r.categoryName].totalWeight += (r.weight||0);
  }
  let overall = 0; let totalWeight = 0;
  for(const cat of Object.values(byCat)){
    if(cat.totalWeight>0){ overall += (cat.pctSum / cat.totalWeight) * cat.totalWeight; totalWeight += cat.totalWeight; }
  }
  if(totalWeight===0) return null;
  return overall / totalWeight; // percentage
}

export function transcriptForStudent(studentId, term){
  const recs = listGrades({ studentId, term });
  const subjects = {};
  for(const r of recs){ subjects[r.subjectId] = subjects[r.subjectId] || []; subjects[r.subjectId].push(r); }
  const rows = [];
  for(const [subjectId, arr] of Object.entries(subjects)){
    // reuse compute logic directly
    const avg = computeSubjectAverage(studentId, subjectId, term);
    rows.push({ subjectId, average: avg });
  }
  return rows;
}
