// Security / Audit Log (localStorage)
const LOG_KEY = 'smartschool_audit_logs';
const ROLES_KEY = 'smartschool_role_matrix';

function load(key){ try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } }
function save(key, list){ localStorage.setItem(key, JSON.stringify(list)); }
function uuid(){ return (crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)); }

// Log entry: { id, actorId, action, entity, entityId, timestamp, meta }
export function logAction({ actorId, action, entity, entityId, meta }){
  const list = load(LOG_KEY);
  list.push({ id: uuid(), actorId: actorId||null, action, entity, entityId: entityId||null, meta: meta||{}, timestamp: new Date().toISOString() });
  save(LOG_KEY, list);
}
export function listLogs(filter={}){
  const { entity, actorId } = filter;
  return load(LOG_KEY).filter(l => (
    (entity? l.entity===entity : true) &&
    (actorId? l.actorId===actorId : true)
  )).sort((a,b)=>new Date(b.timestamp)-new Date(a.timestamp));
}
export function clearLogs(){ save(LOG_KEY, []); }

// Role matrix: array of { role, permissions: string[] }
export function getRoleMatrix(){ return load(ROLES_KEY); }
export function setRolePermissions(role, permissions){ const matrix = load(ROLES_KEY); const i=matrix.findIndex(r=>r.role===role); if(i>-1) matrix[i].permissions = permissions; else matrix.push({ role, permissions }); save(ROLES_KEY, matrix); }
export function hasPermission(user, perm){ if(!user) return false; const matrix = load(ROLES_KEY); const role = matrix.find(r=>r.role===user.role); return !!role && role.permissions.includes(perm); }
