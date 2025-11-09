import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white relative">
      <Link to="/" className="fixed top-4 left-4 inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white border border-slate-200 shadow text-sm text-slate-700 hover:text-indigo-600">
        <FaArrowLeft /> Home
      </Link>
      {children || <Outlet />}
    </div>
  );
}
