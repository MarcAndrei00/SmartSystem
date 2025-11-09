// Announcements (localStorage)
const KEY = 'smartschool_announcements';
function load(){ try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } }
function save(list){ localStorage.setItem(KEY, JSON.stringify(list)); }
function uuid(){ return (crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)); }

// { id, title, message, audience, published, createdAt, publishedAt }
export function listAnnouncements(){ return load().sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)); }
export function createAnnouncement(a){ const list=load(); const rec={ id: uuid(), title:a.title||'', message:a.message||'', audience: a.audience||'all', published: false, createdAt: new Date().toISOString(), publishedAt: null }; list.push(rec); save(list); return rec; }
export function updateAnnouncement(id, patch){ const list=load(); const i=list.findIndex(x=>x.id===id); if(i===-1) throw new Error('Not found'); list[i]={...list[i],...patch}; save(list); return list[i]; }
export function removeAnnouncement(id){ const list=load().filter(x=>x.id!==id); save(list); }
export function publishAnnouncement(id){ const list=load(); const i=list.findIndex(x=>x.id===id); if(i===-1) throw new Error('Not found'); list[i].published=true; list[i].publishedAt=new Date().toISOString(); save(list); return list[i]; }
export function unpublishAnnouncement(id){ const list=load(); const i=list.findIndex(x=>x.id===id); if(i===-1) throw new Error('Not found'); list[i].published=false; save(list); return list[i]; }
