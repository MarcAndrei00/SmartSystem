import React from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import OverviewCards from '../components/dashboard/OverviewCards.jsx';
import { Suspense, lazy } from 'react';
const EnrollmentChart = lazy(()=> import('../components/dashboard/EnrollmentChart.jsx'));
const FinanceChart = lazy(()=> import('../components/dashboard/FinanceChart.jsx'));
const AttendanceChart = lazy(()=> import('../components/dashboard/AttendanceChart.jsx'));
const NotificationsPanel = lazy(()=> import('../components/dashboard/NotificationsPanel.jsx'));
const QuickActions = lazy(()=> import('../components/dashboard/QuickActions.jsx'));

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <div className="max-w-7xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-slate-600 mt-1">Hello, <span className="font-semibold">{user?.name}</span> ({user?.role}). Overview of school statistics and activity.</p>
        </div>
        <div className="md:text-right text-sm text-slate-500">Data refreshed just now (demo).</div>
      </div>
      <OverviewCards />
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Suspense fallback={<div className="p-5 rounded-xl bg-white border border-slate-200 shadow">Loading enrollment chart...</div>}>
            <EnrollmentChart />
          </Suspense>
          <Suspense fallback={<div className="p-5 rounded-xl bg-white border border-slate-200 shadow">Loading finance chart...</div>}>
            <FinanceChart />
          </Suspense>
          <Suspense fallback={<div className="p-5 rounded-xl bg-white border border-slate-200 shadow">Loading attendance chart...</div>}>
            <AttendanceChart />
          </Suspense>
        </div>
        <div className="space-y-6">
          <Suspense fallback={<div className="p-5 rounded-xl bg-white border border-slate-200 shadow">Loading notifications...</div>}>
            <NotificationsPanel />
          </Suspense>
          <Suspense fallback={<div className="p-5 rounded-xl bg-white border border-slate-200 shadow">Loading actions...</div>}>
            <QuickActions />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
