import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white text-slate-500 border-t border-slate-200 py-6 text-sm">
      <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left Side: Copyright & Name */}
        <p className="font-medium text-slate-800">&copy; {currentYear} Yash Marviya. All rights reserved.</p>

        {/* Center: Navigation Links */}
        <nav className="flex gap-x-6 font-medium" aria-label="Footer">
          <a href="http://localhost:5173/" className="hover:text-slate-900 transition-colors">Home</a>
          <a href="http://localhost:5173/About" className="hover:text-slate-900 transition-colors">About</a>
          <a href="http://localhost:5173/Skills" className="hover:text-slate-900 transition-colors">Skills</a>
          <a href="http://localhost:5173/Contact" className="hover:text-slate-900 transition-colors">Contact</a>
        </nav>

        {/* Right Side: Social Icons */}
        <div className="flex space-x-5 text-slate-400">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors" aria-label="GitHub">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors" aria-label="LinkedIn">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
          <a href="mailto:yashmarviya99@gmail.com" className="hover:text-slate-900 transition-colors" aria-label="Email">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;