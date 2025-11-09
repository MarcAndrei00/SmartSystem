const KEY = 'smartschool_classes';
function load(){ try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } }
function save(list){ localStorage.setItem(KEY, JSON.stringify(list)); }
function uuid(){ return (crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)); }

// Basic CRUD for classes/sections
export function listClasses(){ return load(); }
export function createClass(cls){
	const list=load();
	const rec={
		id: uuid(),
		name: cls.name||'',
		gradeLevel: cls.gradeLevel||'',
		section: cls.section||'',
		room: cls.room||'', // homeroom
		adviserId: cls.adviserId||null,
		students: [],
		subjects: [], // optional mapping { subjectId, teacherId }
		schedule: [], // entries: { id, day, start, end, subjectId, teacherId, room }
		createdAt:new Date().toISOString(),
		updatedAt:new Date().toISOString()
	};
	list.push(rec); save(list); return rec;
}
export function updateClass(id, patch){ const list=load(); const i=list.findIndex(x=>x.id===id); if(i===-1) throw new Error('Class not found'); list[i] = { ...list[i], ...patch, updatedAt:new Date().toISOString() }; save(list); return list[i]; }
export function deleteClass(id){ const list=load().filter(x=>x.id!==id); save(list); }

// Students
export function assignStudent(classId, studentId){ const list=load(); const c=list.find(x=>x.id===classId); if(!c) throw new Error('Class not found'); if(!c.students.includes(studentId)) c.students.push(studentId); save(list); return c; }
export function unassignStudent(classId, studentId){ const list=load(); const c=list.find(x=>x.id===classId); if(!c) throw new Error('Class not found'); c.students=c.students.filter(id=>id!==studentId); save(list); return c; }

// Subject teacher mapping (optional)
export function assignTeacherToSubject(classId, subjectId, teacherId){ const list=load(); const c=list.find(x=>x.id===classId); if(!c) throw new Error('Class not found'); const i=(c.subjects||[]).findIndex(s=>s.subjectId===subjectId); if(i>-1) c.subjects[i].teacherId=teacherId; else { c.subjects = c.subjects||[]; c.subjects.push({ subjectId, teacherId }); } save(list); return c; }

// Schedules
const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
function toMinutes(t){ const [h,m] = String(t).split(':').map(n=>parseInt(n||'0',10)); return h*60 + (m||0); }
function overlaps(a,b){ return a.day===b.day && toMinutes(a.start) < toMinutes(b.end) && toMinutes(b.start) < toMinutes(a.end); }

export function addScheduleEntry(classId, entry){
	const list=load(); const c=list.find(x=>x.id===classId); if(!c) throw new Error('Class not found');
	const e = { id: uuid(), day: entry.day, start: entry.start, end: entry.end, subjectId: entry.subjectId, teacherId: entry.teacherId||null, room: entry.room||'' };
	if(!DAYS.includes(e.day)) throw new Error('Invalid day'); if(!e.start||!e.end) throw new Error('Start/end required'); if(toMinutes(e.start)>=toMinutes(e.end)) throw new Error('Start must be before end');
	// Class-level conflict check
	const conflict = (c.schedule||[]).find(s=> overlaps(s, e));
	if(conflict) throw new Error('Schedule conflicts within class');
	c.schedule = c.schedule || []; c.schedule.push(e); c.updatedAt=new Date().toISOString(); save(list); return e;
}
export function updateScheduleEntry(classId, entryId, patch){ const list=load(); const c=list.find(x=>x.id===classId); if(!c) throw new Error('Class not found'); const i=(c.schedule||[]).findIndex(s=>s.id===entryId); if(i===-1) throw new Error('Schedule entry not found'); const next={ ...c.schedule[i], ...patch }; if(toMinutes(next.start)>=toMinutes(next.end)) throw new Error('Start must be before end'); // conflict check against others
	const conflict = (c.schedule||[]).some((s,idx)=> idx!==i && overlaps(s, next)); if(conflict) throw new Error('Schedule conflicts within class'); c.schedule[i]=next; c.updatedAt=new Date().toISOString(); save(list); return next; }
export function removeScheduleEntry(classId, entryId){ const list=load(); const c=list.find(x=>x.id===classId); if(!c) throw new Error('Class not found'); c.schedule=(c.schedule||[]).filter(s=>s.id!==entryId); c.updatedAt=new Date().toISOString(); save(list); }

// Cross-class conflict checks for teacher and room
export function checkConflictsForClass(classId){
	const classes = load();
	const curr = classes.find(c=>c.id===classId); if(!curr) throw new Error('Class not found');
	const conflicts = [];
	for(const s of curr.schedule||[]){
		for(const other of classes){
			for(const os of other.schedule||[]){
				if(other.id===curr.id) continue;
				if(overlaps(s, os)){
					if(s.teacherId && os.teacherId && s.teacherId===os.teacherId){ conflicts.push({ type:'teacher', withClassId: other.id, entry: s, other: os }); }
					if(s.room && os.room && s.room===os.room){ conflicts.push({ type:'room', withClassId: other.id, entry: s, other: os }); }
				}
			}
		}
	}
	return conflicts;
}

export function getTimetableForClass(classId){ const c=listClasses().find(x=>x.id===classId); if(!c) return []; return (c.schedule||[]).slice().sort((a,b)=> DAYS.indexOf(a.day)-DAYS.indexOf(b.day) || toMinutes(a.start)-toMinutes(b.start)); }
export function getTimetableForTeacher(teacherId){ const rows=[]; for(const c of listClasses()){ for(const s of c.schedule||[]){ if(s.teacherId===teacherId) rows.push({ classId:c.id, className:`${c.name}${c.section? ' '+c.section:''}`, ...s }); } } return rows.sort((a,b)=> DAYS.indexOf(a.day)-DAYS.indexOf(b.day) || toMinutes(a.start)-toMinutes(b.start)); }

// Utility to clear schedule for a class
export function clearSchedule(classId){ const list=load(); const c=list.find(x=>x.id===classId); if(!c) throw new Error('Class not found'); c.schedule=[]; c.updatedAt=new Date().toISOString(); save(list); }
