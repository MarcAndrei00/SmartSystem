import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from 'recharts';
import { getFinanceData } from '../../services/adminData.js';

export default function FinanceChart() {
  const data = getFinanceData();
  return (
    <div className="p-5 rounded-xl bg-white border border-slate-200 shadow">
      <h3 className="font-semibold mb-3">Finance Overview</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v) => '₱' + v.toLocaleString()} />
            <Legend />
            <Line type="monotone" dataKey="received" stroke="#10b981" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="pending" stroke="#f59e0b" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
