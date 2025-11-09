import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  { quote: 'SmartSchool made our school management more efficient and transparent.', author: 'Principal Santos' },
  { quote: 'The grading automation saved hours every week!', author: 'Ms. Rivera, Teacher' },
];

export default function Testimonials() {
  return (
    <section className="section-padding" id="testimonials">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">What People Say</h2>
        <div className="grid md:grid-cols-2 gap-8 mt-4">
          {testimonials.map((t, i) => (
            <motion.div key={t.author} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="p-6 rounded-xl bg-white border border-slate-200 shadow">
              <p className="italic text-slate-700">“{t.quote}”</p>
              <p className="mt-4 text-sm font-medium text-indigo-600">— {t.author}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-4 text-left text-sm">
          {['Easy-to-use interface','Time-saving automation','Secure cloud database','Real-time updates for all users'].map((b,i)=> (
            <motion.div key={b} initial={{ opacity:0, y:15}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration:0.4, delay:i*0.05}} className="flex items-start gap-2">
              <span className="text-green-600">✅</span><span>{b}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
