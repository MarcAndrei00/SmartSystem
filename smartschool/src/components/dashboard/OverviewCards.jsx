import React from 'react';
import { getOverviewStats } from '../../services/adminData.js';

const colorMap = {
  indigo: 'from-indigo-500 to-indigo-600',
  emerald: 'from-emerald-500 to-emerald-600',
  violet: 'from-violet-500 to-violet-600',
  cyan: 'from-cyan-500 to-cyan-600',
  amber: 'from-amber-500 to-amber-600',
};

export default function OverviewCards() {
  const stats = getOverviewStats();
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
      {stats.map(s => (
        <div key={s.label} className="p-4 rounded-xl bg-white border border-slate-200 shadow relative overflow-hidden">
          <div className={`absolute inset-0 opacity-10 bg-gradient-to-br ${colorMap[s.color]}`}></div>
          <div className="relative">
            <p className="text-xs uppercase tracking-wide text-slate-500 font-medium">{s.label}</p>
            <h3 className="text-2xl font-bold mt-1">{s.currency ? '₱' + s.value.toLocaleString() : s.value}</h3>
            <p className="text-xs mt-2 font-medium text-green-600">{s.trend} vs last period</p>
          </div>
        </div>
      ))}
    </div>
  );
}
