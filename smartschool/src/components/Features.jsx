import React from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaBook, FaCalculator, FaCreditCard, FaClock, FaBullhorn } from 'react-icons/fa';

const features = [
  { icon: <FaUsers className="text-indigo-600 text-3xl" />, title: 'User Management', desc: 'Manage admin, teacher, student, and parent accounts easily.' },
  { icon: <FaBook className="text-indigo-600 text-3xl" />, title: 'Academic Management', desc: 'Handle subjects, schedules, and grading periods.' },
  { icon: <FaCalculator className="text-indigo-600 text-3xl" />, title: 'Automated Grading', desc: 'Compute grades quickly with built-in formula logic.' },
  { icon: <FaCreditCard className="text-indigo-600 text-3xl" />, title: 'Billing & Payment', desc: 'Track tuition and online payments with receipts.' },
  { icon: <FaClock className="text-indigo-600 text-3xl" />, title: 'Attendance Tracking', desc: 'Record student and teacher attendance.' },
  { icon: <FaBullhorn className="text-indigo-600 text-3xl" />, title: 'Announcements', desc: 'Keep everyone updated in real time.' },
];

export default function Features() {
  return (
    <section id="features" className="section-padding bg-gradient-to-br from-white to-indigo-50/40">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Core Features</h2>
        <p className="text-center text-slate-600 max-w-2xl mx-auto mb-10">Powerful modules that streamline every aspect of school management.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="p-6 rounded-xl bg-white border border-slate-200 shadow hover:shadow-md group">
              <div className="mb-4">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2 group-hover:text-indigo-600">{f.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
