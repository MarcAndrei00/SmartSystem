// Global settings/config (localStorage)
const KEY = 'smartschool_settings';

const DEFAULTS = {
  schoolName: 'SmartSchool',
  currentSchoolYear: '',
  currentTerm: '',
  theme: 'light',
  currency: 'USD',
  gradingScale: [
    { min: 90, grade: 'A' },
    { min: 80, grade: 'B' },
    { min: 70, grade: 'C' },
    { min: 60, grade: 'D' },
    { min: 0, grade: 'F' },
  ],
};

function load(){ try { return JSON.parse(localStorage.getItem(KEY)) || { ...DEFAULTS }; } catch { return { ...DEFAULTS }; } }
function save(obj){ localStorage.setItem(KEY, JSON.stringify(obj)); }

export function getSettings(){ return load(); }
export function updateSettings(patch){ const s=load(); const next={ ...s, ...patch }; save(next); return next; }
export function resetSettings(){ save({ ...DEFAULTS }); return getSettings(); }
