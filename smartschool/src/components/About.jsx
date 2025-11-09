import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold mb-6">About SmartSchool</motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-slate-600 leading-relaxed text-lg">
          SmartSchool is a comprehensive school management system designed to simplify administrative tasks, automate grading, and enhance communication between teachers, students, and parents. Our goal is to make education management smarter, faster, and more efficient.
        </motion.p>
      </div>
    </section>
  );
}
