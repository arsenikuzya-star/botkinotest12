
import React from 'react';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  role: UserRole;
  onRoleSwitch: (role: UserRole) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, role, onRoleSwitch }) => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-xl border-b border-neutral-900 px-4 py-6 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-white text-black flex items-center justify-center font-black text-2xl shadow-[0_0_20px_rgba(255,255,255,0.2)]">C</div>
            <div className="hidden sm:block">
              <span className="text-xl font-black tracking-tighter uppercase block leading-none">КиноБот</span>
              <span className="text-[8px] text-neutral-600 font-black uppercase tracking-[0.3em]">Premium Infrastructure</span>
            </div>
          </div>

          <div className="flex items-center bg-neutral-950 border border-neutral-900 p-1 rounded-full">
            <button
              onClick={() => onRoleSwitch(UserRole.CLIENT)}
              className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-full ${
                role === UserRole.CLIENT ? 'bg-white text-black shadow-lg' : 'text-neutral-500 hover:text-white'
              }`}
            >
              КЛИЕНТ
            </button>
            <button
              onClick={() => onRoleSwitch(UserRole.ADMIN)}
              className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-full flex items-center ${
                role === UserRole.ADMIN ? 'bg-white text-black shadow-lg' : 'text-neutral-500 hover:text-white'
              }`}
            >
              <svg className="w-3 h-3 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              АДМИН
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-12 sm:px-8">
        {children}
      </main>

      <footer className="max-w-7xl mx-auto px-4 py-20 border-t border-neutral-900 text-neutral-800 text-center">
        <div className="mb-4 flex justify-center space-x-8 opacity-30">
          <span className="text-[10px] font-black uppercase tracking-widest">Security verified</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Telegram API Ready</span>
          <span className="text-[10px] font-black uppercase tracking-widest">AD-Ready</span>
        </div>
        <p className="text-[9px] uppercase tracking-[0.5em] font-medium">CineBot Infrastructure &copy; 2024</p>
      </footer>
    </div>
  );
};

export default Layout;
