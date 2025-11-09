// Subjects & Curriculum services (demo, localStorage)
const SUBJECTS_KEY = 'smartschool_subjects';
const CURRICULUM_KEY = 'smartschool_curriculum_versions';
const CATEGORIES_KEY = 'smartschool_grading_categories';

function load(key){ try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } }
function save(key, data){ localStorage.setItem(key, JSON.stringify(data)); }

// Subjects
export function listSubjects(){ return load(SUBJECTS_KEY); }
export function createSubject(sub){
  const list = load(SUBJECTS_KEY);
  if (!sub.code || !sub.name) throw new Error('Code and name are required');
  if (list.some(s=>s.code.toLowerCase()===sub.code.toLowerCase())) throw new Error('Subject code already exists');
  const rec = { id: crypto.randomUUID(), code: sub.code.trim(), name: sub.name.trim(), description: sub.description||'', gradeLevels: sub.gradeLevels||[], strands: sub.strands||[], active: sub.active!==false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  list.push(rec); save(SUBJECTS_KEY, list); return rec;
}
export function updateSubject(id, patch){ const list = load(SUBJECTS_KEY); const i=list.findIndex(s=>s.id===id); if(i===-1) throw new Error('Subject not found'); list[i]={...list[i], ...patch, updatedAt:new Date().toISOString()}; save(SUBJECTS_KEY, list); return list[i]; }
export function deleteSubject(id){ const list = load(SUBJECTS_KEY).filter(s=>s.id!==id); save(SUBJECTS_KEY, list); }
export function exportSubjectsCSV(){ const list=load(SUBJECTS_KEY); const headers=['id','code','name','description','gradeLevels','strands','active','createdAt','updatedAt']; const rows=list.map(s=>headers.map(h=>JSON.stringify(Array.isArray(s[h])?s[h].join(';'):s[h]??'')).join(',')); return [headers.join(','),...rows].join('\n'); }

// Grading categories (per subject or global when subjectId null)
export function listCategories(subjectId=null){ return load(CATEGORIES_KEY).filter(c=>c.subjectId===subjectId); }
export function upsertCategory(cat){ const list=load(CATEGORIES_KEY); if(cat.id){ const i=list.findIndex(c=>c.id===cat.id); if(i>-1) list[i]={...list[i],...cat}; else list.push(cat);} else { cat.id=crypto.randomUUID(); list.push(cat);} save(CATEGORIES_KEY, list); return cat; }
export function deleteCategory(id){ const list=load(CATEGORIES_KEY).filter(c=>c.id!==id); save(CATEGORIES_KEY, list); }

// Curriculum versions
export function listCurriculumVersions(){ return load(CURRICULUM_KEY); }
export function createCurriculum(v){ const list=load(CURRICULUM_KEY); const rec={ id: crypto.randomUUID(), schoolYear: v.schoolYear||'', semester: v.semester||'', active: !!v.active, notes: v.notes||'', createdAt:new Date().toISOString() }; if(rec.active){ list.forEach(x=>x.active=false);} list.push(rec); save(CURRICULUM_KEY, list); return rec; }
export function setActiveCurriculum(id){ const list=load(CURRICULUM_KEY); list.forEach(x=>x.active = x.id===id); save(CURRICULUM_KEY, list); }
