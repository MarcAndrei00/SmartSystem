import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Placeholder submit logic
    setSubmitted(true);
    setTimeout(()=> setSubmitted(false), 3000);
  }

  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-indigo-50/40 to-white">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">Get in Touch</h2>
        <p className="text-center text-slate-600 max-w-xl mx-auto mb-10">Reach out to request a demo or ask any questions about SmartSchool.</p>
        <div className="grid md:grid-cols-2 gap-12">
          <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="space-y-4 bg-white p-6 rounded-xl shadow border border-slate-200">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="name">Name</label>
              <input id="name" name="name" required value={form.name} onChange={handleChange} className="w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} className="w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="4" required value={form.message} onChange={handleChange} className="w-full resize-none rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <button type="submit" className="w-full py-3 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-500">Send Message</button>
            {submitted && <p className="text-green-600 text-sm">Message sent! (Demo only)</p>}
          </motion.form>
          <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="space-y-6">
            <div className="p-6 rounded-xl bg-white border border-slate-200 shadow">
              <h3 className="font-semibold mb-2">Contact Info</h3>
              <p className="text-sm text-slate-600">Email: info@smartschool.demo</p>
              <p className="text-sm text-slate-600">Phone: +1 (555) 123-4567</p>
              <p className="text-sm text-slate-600">Address: 123 Education Lane, Learning City</p>
            </div>
            <div className="h-64 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-medium border border-indigo-200">Map Placeholder</div>
            <div className="flex gap-4 text-2xl">
              {['📘','🐦','💼','📸'].map(s => <span key={s}>{s}</span>)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
