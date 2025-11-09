import React, { useState } from 'react';
import { Link } from 'react-scroll';
import { FaSchool, FaBars, FaTimes } from 'react-icons/fa';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

const navItems = [
  { to: 'home', label: 'Home' },
  { to: 'about', label: 'About' },
  { to: 'features', label: 'Features' },
  { to: 'modules', label: 'Modules' },
  { to: 'roles', label: 'Roles' },
  { to: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur bg-white/80 border-b border-slate-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2 font-semibold text-lg">
          <FaSchool className="text-indigo-600" /> <span>SmartSchool</span>
        </div>
        <nav className="hidden md:flex gap-8">
          {isHome && navItems.map(item => (
            <Link key={item.to} to={item.to} spy smooth offset={-80} className="cursor-pointer text-sm font-medium text-slate-700 hover:text-indigo-600">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex gap-4">
          {!isAuthenticated ? (
            <>
              <RouterLink to="/login" className="px-4 py-2 text-sm font-medium rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-50">Login</RouterLink>
              <RouterLink to="/signup" className="px-4 py-2 text-sm font-medium rounded-md bg-indigo-600 text-white hover:bg-indigo-500">Sign Up</RouterLink>
            </>
          ) : (
            <>
              {isAdmin && (
                <RouterLink to="/dashboard" className="px-4 py-2 text-sm font-medium rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-50">Dashboard</RouterLink>
              )}
              <button onClick={handleLogout} className="px-4 py-2 text-sm font-medium rounded-md bg-red-600 text-white hover:bg-red-500">Logout</button>
            </>
          )}
        </div>
        <button onClick={() => setOpen(o => !o)} className="md:hidden p-2 text-indigo-600">
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 pb-4">
          <div className="flex flex-col gap-4 mt-2">
            {isHome ? (
              navItems.map(item => (
                <Link key={item.to} to={item.to} spy smooth offset={-80} onClick={() => setOpen(false)} className="cursor-pointer text-sm font-medium text-slate-700">
                  {item.label}
                </Link>
              ))
            ) : (
              <RouterLink to="/" onClick={()=>setOpen(false)} className="text-sm font-medium text-slate-700">Home</RouterLink>
            )}
            <div className="flex gap-3 pt-2">
              {!isAuthenticated ? (
                <>
                  <RouterLink to="/login" onClick={()=>setOpen(false)} className="flex-1 text-center px-4 py-2 text-sm font-medium rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-50">Login</RouterLink>
                  <RouterLink to="/signup" onClick={()=>setOpen(false)} className="flex-1 text-center px-4 py-2 text-sm font-medium rounded-md bg-indigo-600 text-white hover:bg-indigo-500">Sign Up</RouterLink>
                </>
              ) : (
                <>
                  {isAdmin && (
                    <RouterLink to="/dashboard" onClick={()=>setOpen(false)} className="flex-1 text-center px-4 py-2 text-sm font-medium rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-50">Dashboard</RouterLink>
                  )}
                  <button onClick={()=>{handleLogout(); setOpen(false);}} className="flex-1 px-4 py-2 text-sm font-medium rounded-md bg-red-600 text-white hover:bg-red-500">Logout</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
