// Demo Teacher Management service using localStorage
const KEY = 'smartschool_teachers';

function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } }
function save(list) { localStorage.setItem(KEY, JSON.stringify(list)); }

export function listTeachers() { return load(); }

export function createTeacher(data) {
  const list = load();
  const record = {
    id: crypto.randomUUID(),
    firstName: data.firstName?.trim() || '',
    lastName: data.lastName?.trim() || '',
    middleName: data.middleName?.trim() || '',
    email: data.email?.trim() || '',
    contact: data.contact || '',
    subjects: data.subjects || [],
    sections: data.sections || [],
    active: data.active !== false,
    evaluations: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  list.push(record); save(list); return record;
}

export function updateTeacher(id, patch) {
  const list = load();
  const idx = list.findIndex(t=>t.id===id);
  if (idx === -1) throw new Error('Teacher not found');
  list[idx] = { ...list[idx], ...patch, updatedAt: new Date().toISOString() };
  save(list); return list[idx];
}

export function deleteTeacher(id) {
  const list = load().filter(t=>t.id!==id); save(list);
}

export function toggleActive(id) {
  const list = load();
  const idx = list.findIndex(t=>t.id===id);
  if (idx === -1) throw new Error('Teacher not found');
  list[idx].active = !list[idx].active;
  list[idx].updatedAt = new Date().toISOString();
  save(list); return list[idx];
}

export function addEvaluation(id, evaluation) {
  const list = load();
  const idx = list.findIndex(t=>t.id===id);
  if (idx === -1) throw new Error('Teacher not found');
  list[idx].evaluations.push({ ...evaluation, date: new Date().toISOString() });
  list[idx].updatedAt = new Date().toISOString();
  save(list); return list[idx];
}

export function exportTeachersCSV() {
  const list = load();
  const headers = ['id','firstName','lastName','middleName','email','contact','subjects','sections','active','createdAt','updatedAt'];
  const rows = list.map(t => headers.map(h => JSON.stringify(Array.isArray(t[h]) ? t[h].join(';') : t[h] ?? '')).join(','));
  return [headers.join(','), ...rows].join('\n');
}

export function importTeachersCSV(csvText) {
  const lines = csvText.trim().split(/\r?\n/);
  if (!lines.length) return 0;
  const headers = lines[0].split(',').map(h=>h.replace(/(^"|"$)/g,'').trim());
  const list = load();
  for (let i=1;i<lines.length;i++) {
    const cols = lines[i].split(',').map(c=>c.replace(/(^"|"$)/g,'').trim());
    const record = {}; headers.forEach((h,idx)=> record[h]=cols[idx]);
    if (record.email && list.some(t=>t.email.toLowerCase()===record.email.toLowerCase())) continue;
    list.push({
      id: record.id || crypto.randomUUID(),
      firstName: record.firstName || '',
      lastName: record.lastName || '',
      middleName: record.middleName || '',
      email: record.email || '',
      contact: record.contact || '',
      subjects: record.subjects ? record.subjects.split(';').filter(Boolean) : [],
      sections: record.sections ? record.sections.split(';').filter(Boolean) : [],
      active: record.active === 'false' ? false : true,
      evaluations: [],
      createdAt: record.createdAt || new Date().toISOString(),
      updatedAt: record.updatedAt || new Date().toISOString(),
    });
  }
  save(list); return list.length;
}

export function generateLoadSummary() {
  const list = load();
  return list.map(t => ({
    teacher: `${t.lastName}, ${t.firstName}`,
    subjects: t.subjects.length,
    sections: t.sections.length,
    totalAssignments: t.subjects.length + t.sections.length,
    active: t.active,
  }));
}
