import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaTachometerAlt, FaUsers, FaChalkboardTeacher, FaCoins, FaCalendarCheck, FaCog, FaUserGraduate, FaBookOpen, FaBullhorn, FaChartBar, FaShieldAlt, FaLifeRing } from 'react-icons/fa';

const links = [
  { to: '/dashboard', label: 'Overview', icon: <FaTachometerAlt /> },
  { to: '/dashboard/subjects', label: 'Subjects', icon: <FaBookOpen /> },
  { to: '/dashboard/users', label: 'Users', icon: <FaUsers /> },
  { to: '/dashboard/students', label: 'Students', icon: <FaUserGraduate /> },
  { to: '/dashboard/teachers', label: 'Teachers', icon: <FaChalkboardTeacher /> },
  { to: '/dashboard/classes', label: 'Classes', icon: <FaChalkboardTeacher /> },
  { to: '/dashboard/finance', label: 'Finance', icon: <FaCoins /> },
  { to: '/dashboard/attendance', label: 'Attendance', icon: <FaCalendarCheck /> },
  { to: '/dashboard/grading', label: 'Grading', icon: <FaChartBar /> },
  { to: '/dashboard/announcements', label: 'Announcements', icon: <FaBullhorn /> },
  { to: '/dashboard/reports', label: 'Reports', icon: <FaChartBar /> },
  { to: '/dashboard/settings', label: 'Settings', icon: <FaCog /> },
  { to: '/dashboard/feedback', label: 'Feedback', icon: <FaLifeRing /> },
  { to: '/dashboard/security', label: 'Security & Logs', icon: <FaShieldAlt /> },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:flex-col w-56 shrink-0 border-r border-slate-200 bg-white min-h-screen pt-24">
      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map(l => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/dashboard'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:bg-slate-100'}`
            }
          >
            <span className="text-lg">{l.icon}</span>
            {l.label}
          </NavLink>
        ))}
      </nav>
      <div className="px-3 py-4 text-xs text-slate-400">© 2025 SmartSchool</div>
    </aside>
  );
}
