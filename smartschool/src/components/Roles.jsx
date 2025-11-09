import React from 'react';
import { motion } from 'framer-motion';
import { FaUserShield, FaChalkboardTeacher, FaUserGraduate, FaUserFriends } from 'react-icons/fa';

const roles = [
  { icon: <FaUserShield className="text-indigo-600 text-3xl" />, role: 'Admin', desc: 'Manage entire system operations.' },
  { icon: <FaChalkboardTeacher className="text-indigo-600 text-3xl" />, role: 'Teacher', desc: 'Record grades, attendance, and post announcements.' },
  { icon: <FaUserGraduate className="text-indigo-600 text-3xl" />, role: 'Student', desc: 'View grades, schedule, and announcements.' },
  { icon: <FaUserFriends className="text-indigo-600 text-3xl" />, role: 'Parent', desc: 'Monitor child’s progress and payment status.' },
];

export default function Roles() {
  return (
    <section id="roles" className="section-padding bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">User Roles Overview</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {roles.map((r, i) => (
            <motion.div key={r.role} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="p-6 rounded-xl bg-gradient-to-br from-white to-indigo-50 border border-slate-200 shadow">
              <div className="mb-3">{r.icon}</div>
              <h3 className="font-semibold text-lg mb-1">{r.role}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
