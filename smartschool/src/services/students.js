// Demo Student Management service backed by localStorage
const KEY = 'smartschool_students';

function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } }
function save(list) { localStorage.setItem(KEY, JSON.stringify(list)); }

function generateStudentId() {
  const year = new Date().getFullYear();
  const rand = Math.floor(Math.random() * 90000) + 10000; // 5 digits
  return `S-${year}-${rand}`;
}

export function listStudents() { return load(); }

export function createStudent(data) {
  const students = load();
  const idNumber = data.idNumber || generateStudentId();
  if (students.some(s => s.idNumber === idNumber)) {
    // ensure unique; regenerate
    data.idNumber = generateStudentId();
  } else {
    data.idNumber = idNumber;
  }
  const record = {
    id: crypto.randomUUID(),
    idNumber: data.idNumber,
    firstName: data.firstName?.trim() || '',
    lastName: data.lastName?.trim() || '',
    middleName: data.middleName?.trim() || '',
    dob: data.dob || '',
    gender: data.gender || 'Not set',
    guardianName: data.guardianName || '',
    guardianContact: data.guardianContact || '',
    address: data.address || '',
    gradeLevel: data.gradeLevel || '',
    section: data.section || '',
    strand: data.strand || '',
    status: data.status || 'Active',
    photo: data.photo || '', // data URL (base64) for demo
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  students.push(record); save(students); return record;
}

export function updateStudent(id, patch) {
  const students = load();
  const idx = students.findIndex(s => s.id === id);
  if (idx === -1) throw new Error('Student not found');
  students[idx] = { ...students[idx], ...patch, updatedAt: new Date().toISOString() };
  save(students); return students[idx];
}

export function deleteStudent(id) {
  const students = load().filter(s => s.id !== id); save(students);
}

export function exportStudentsCSV() {
  const list = load();
  const headers = ['id','idNumber','firstName','lastName','middleName','dob','gender','guardianName','guardianContact','address','gradeLevel','section','strand','status','photo','createdAt','updatedAt'];
  const rows = list.map(s => headers.map(h => JSON.stringify(s[h] ?? '')).join(','));
  return [headers.join(','), ...rows].join('\n');
}

export function importStudentsCSV(csvText) {
  const lines = csvText.trim().split(/\r?\n/);
  if (!lines.length) return 0;
  const headers = lines[0].split(',').map(h=>h.replace(/(^"|"$)/g,'').trim());
  const list = load();
  for (let i=1;i<lines.length;i++) {
    const cols = lines[i].split(',').map(c=>c.replace(/(^"|"$)/g,'').trim());
    const record = {}; headers.forEach((h,idx)=> record[h]=cols[idx]);
    if (!record.idNumber) record.idNumber = generateStudentId();
    if (list.some(s=>s.idNumber===record.idNumber)) continue;
    list.push({
      id: record.id || crypto.randomUUID(),
      idNumber: record.idNumber,
      firstName: record.firstName || '',
      lastName: record.lastName || '',
      middleName: record.middleName || '',
      dob: record.dob || '',
      gender: record.gender || 'Not set',
      guardianName: record.guardianName || '',
      guardianContact: record.guardianContact || '',
      address: record.address || '',
      gradeLevel: record.gradeLevel || '',
      section: record.section || '',
      strand: record.strand || '',
      status: record.status || 'Active',
      photo: record.photo || '',
      createdAt: record.createdAt || new Date().toISOString(),
      updatedAt: record.updatedAt || new Date().toISOString(),
    });
  }
  save(list); return list.length;
}
