import React from 'react';
import { useTypewriter, Cursor } from 'react-simple-typewriter';
import { motion } from 'framer-motion';

export default function Hero() {
  const [text] = useTypewriter({
    words: ['Manage.', 'Track.', 'Connect.', 'Learn.'],
    loop: true,
    delaySpeed: 1800,
  });

  return (
    <section id="home" className="pt-28 section-padding min-h-[80vh] flex items-center bg-hero-pattern">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight gradient-text">SmartSchool — Empowering Education with Technology.</h1>
          <p className="mt-6 text-lg text-slate-600 max-w-xl">An all-in-one platform for managing students, teachers, grades, and school operations.</p>
          <p className="mt-4 text-xl font-semibold text-indigo-600">{text}<Cursor /></p>
          <div className="mt-8 flex gap-4">
            <button className="px-6 py-3 rounded-md bg-indigo-600 text-white font-medium shadow hover:bg-indigo-500">Get Started</button>
            <a href="#features" className="px-6 py-3 rounded-md border border-indigo-600 text-indigo-600 font-medium hover:bg-indigo-50">Learn More</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} viewport={{ once: true }} className="relative">
          <div className="rounded-xl shadow-lg bg-white p-6 border border-slate-200">
            <div className="h-48 md:h-64 flex items-center justify-center bg-gradient-to-tr from-indigo-500 to-teal-400 rounded-md text-white font-bold text-2xl">
              Dashboard Preview
            </div>
            <p className="text-xs text-slate-500 mt-4">(Placeholder mockup — replace with real dashboard screenshot later)</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
