// Feedback / Suggestions (localStorage)
const KEY = 'smartschool_feedback';
function load(){ try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } }
function save(list){ localStorage.setItem(KEY, JSON.stringify(list)); }
function uuid(){ return (crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)); }

// { id, authorId, type, message, status, createdAt, updatedAt }
export function listFeedback(){ return load().sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)); }
export function createFeedback(f){ const list=load(); const rec={ id: uuid(), authorId: f.authorId||null, type: f.type||'suggestion', message: f.message||'', status: 'open', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }; list.push(rec); save(list); return rec; }
export function updateFeedback(id, patch){ const list=load(); const i=list.findIndex(x=>x.id===id); if(i===-1) throw new Error('Not found'); list[i] = { ...list[i], ...patch, updatedAt:new Date().toISOString() }; save(list); return list[i]; }
export function setFeedbackStatus(id, status){ return updateFeedback(id, { status }); }
export function removeFeedback(id){ const list=load().filter(x=>x.id!==id); save(list); }
