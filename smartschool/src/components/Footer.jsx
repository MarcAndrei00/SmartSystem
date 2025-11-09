import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-10 text-sm">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-semibold mb-2">SmartSchool</h3>
          <p className="text-slate-400">Empowering education with technology.</p>
        </div>
        <div className="flex flex-col gap-1">
          <a href="#home" className="hover:text-white">Home</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
        <div className="space-y-2">
          <p>Terms of Service | Privacy Policy | Help</p>
          <p className="text-slate-500">© 2025 SmartSchool</p>
        </div>
      </div>
    </footer>
  );
}
