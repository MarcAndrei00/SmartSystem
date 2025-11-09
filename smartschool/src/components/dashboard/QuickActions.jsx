import React from 'react';
import { FaUserPlus, FaChalkboardTeacher, FaFileAlt, FaBullhorn } from 'react-icons/fa';

const actions = [
  { icon: <FaUserPlus />, label: 'Add Student', onClick: () => alert('Add Student (demo)') },
  { icon: <FaChalkboardTeacher />, label: 'Add Teacher', onClick: () => alert('Add Teacher (demo)') },
  { icon: <FaFileAlt />, label: 'Generate Report', onClick: () => alert('Generate Report (demo)') },
  { icon: <FaBullhorn />, label: 'New Announcement', onClick: () => alert('New Announcement (demo)') },
];

export default function QuickActions() {
  return (
    <div className="p-5 rounded-xl bg-white border border-slate-200 shadow">
      <h3 className="font-semibold mb-4">Quick Actions</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        {actions.map(a => (
          <button key={a.label} onClick={a.onClick} className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50 text-sm font-medium">
            <span className="text-indigo-600 text-lg">{a.icon}</span>
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}
