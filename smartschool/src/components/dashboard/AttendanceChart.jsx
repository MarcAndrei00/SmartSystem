import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { getAttendanceTrend } from '../../services/adminData.js';

export default function AttendanceChart() {
  const data = getAttendanceTrend();
  return (
    <div className="p-5 rounded-xl bg-white border border-slate-200 shadow">
      <h3 className="font-semibold mb-3">Attendance Trend (%)</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.5}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="week" tick={{ fontSize: 12 }} />
            <YAxis domain={[80, 100]} tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v) => v + '%'} />
            <Area type="monotone" dataKey="attendance" stroke="#6366f1" strokeWidth={3} fill="url(#attGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
