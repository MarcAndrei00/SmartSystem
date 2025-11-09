// Reports helpers: generate CSVs based on current data
import { summaryByClass } from './attendance.js';
import { listClasses } from './classes.js';
import { computeBalance } from './finance.js';
import { listStudents } from './students.js';

function csvEscape(v){
  const s = Array.isArray(v) ? v.join(';') : (v==null? '' : String(v));
  return /[,"]/.test(s) ? '"' + s.replace(/"/g,'""') + '"' : s;
}

export function attendanceSummaryCSV(date){
  const classes = listClasses();
  const headers = ['classId','className','Present','Absent','Late','Excused','Total'];
  const rows = classes.map(c => {
    const s = summaryByClass(date, c.id);
    return [c.id, `${c.name} ${c.section? '('+c.section+')':''}`, s.Present, s.Absent, s.Late, s.Excused, s.total];
  });
  return [headers.join(','), ...rows.map(r=>r.map(csvEscape).join(','))].join('\n');
}

export function financeBalancesCSV(){
  const students = listStudents();
  const headers = ['studentId','name','gradeLevel','balance'];
  const rows = students.map(s => [ s.id, s.name, s.gradeLevel||'', computeBalance(s.id) ]);
  return [headers.join(','), ...rows.map(r=>r.map(csvEscape).join(','))].join('\n');
}
