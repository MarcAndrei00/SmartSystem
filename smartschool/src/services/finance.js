// Finance service: fees + ledger (localStorage)
const FEES_KEY = 'smartschool_fees';
const LEDGER_KEY = 'smartschool_ledger';

function load(key){ try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } }
function save(key, list){ localStorage.setItem(key, JSON.stringify(list)); }
function uuid(){ return (crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)); }

// Fees
export function listFees(){ return load(FEES_KEY); }
export function createFee(f){ const list=listFees(); const rec = { id: uuid(), name: f.name||'', amount: Number(f.amount||0), gradeLevel: f.gradeLevel||'', createdAt: new Date().toISOString() }; list.push(rec); save(FEES_KEY, list); return rec; }
export function updateFee(id, patch){ const list=listFees(); const i=list.findIndex(x=>x.id===id); if(i===-1) throw new Error('Fee not found'); list[i] = { ...list[i], ...patch }; save(FEES_KEY, list); return list[i]; }
export function deleteFee(id){ const list=listFees().filter(x=>x.id!==id); save(FEES_KEY, list); }

// Ledger entries: charge/payment/adjustment
export function listLedger(){ return load(LEDGER_KEY); }
export function ledgerForStudent(studentId){ return listLedger().filter(x=>x.studentId===studentId); }
export function addLedger(entry){ const list=listLedger(); const rec={ id: uuid(), studentId: entry.studentId, type: entry.type, description: entry.description||'', amount: Number(entry.amount||0), date: entry.date || new Date().toISOString().slice(0,10), createdAt: new Date().toISOString() }; if(!['charge','payment','adjustment'].includes(rec.type)) throw new Error('Invalid type'); list.push(rec); save(LEDGER_KEY, list); return rec; }
export function deleteLedger(id){ const list=listLedger().filter(x=>x.id!==id); save(LEDGER_KEY, list); }

export function computeBalance(studentId){
  const entries = ledgerForStudent(studentId);
  // charges positive, payments negative, adjustments can be +/- as provided
  let bal = 0;
  for(const e of entries){ if(e.type==='charge') bal += e.amount; else if(e.type==='payment') bal -= e.amount; else bal += e.amount; }
  return bal;
}
