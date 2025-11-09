import React from 'react';
import { motion } from 'framer-motion';

const modules = [
  { title: 'Dashboard', desc: 'Unified overview of key metrics and alerts.' },
  { title: 'Student Profile', desc: 'Detailed records, enrollment, and performance.' },
  { title: 'Grade Report', desc: 'Automated grade calculations and summaries.' },
  { title: 'Payment Module', desc: 'Invoices, receipts, and payment tracking.' },
];

export default function ModulesPreview() {
  return (
    <section id="modules" className="section-padding">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">System Modules Preview</h2>
        <p className="text-center text-slate-600 max-w-2xl mx-auto mb-10">SmartSchool integrates all essential modules in one system — from enrollment to reports.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((m, i) => (
            <motion.div key={m.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="rounded-xl border border-slate-200 bg-white p-5 shadow">
              <div className="h-28 flex items-center justify-center rounded-md bg-gradient-to-tr from-indigo-500 to-teal-400 text-white font-semibold mb-4">
                {m.title}
              </div>
              <p className="text-sm text-slate-600">{m.desc}</p>
              <p className="text-xs text-slate-400 mt-2">(Placeholder image — swap with real screenshot later)</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
