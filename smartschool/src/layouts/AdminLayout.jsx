import React from 'react';
import Sidebar from '../components/admin/Sidebar.jsx';
import { Outlet } from 'react-router-dom';

export default function AdminLayout() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 min-h-screen bg-gradient-to-br from-indigo-50 to-white pt-24 px-6 pb-10">
        <Outlet />
      </div>
    </div>
  );
}
