import React from 'react';
import { Bell, Moon, Sun, User, ChevronDown } from 'lucide-react';

const Header: React.FC<{ darkMode: boolean, setDarkMode: (d: boolean) => void, user: any }> = ({ darkMode, setDarkMode, user }) => {
    return (
        <header className="sticky top-0 right-0 w-full h-16 bg-white dark:bg-[#24303F] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 z-40 transition-colors duration-300">
            <div className="flex items-center gap-4 flex-1">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Master SaaS Controller</div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 transition-colors relative group">
                        <Bell size={18} className="group-hover:rotate-12 transition-transform" />
                        <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-red-500 border border-white dark:border-[#24303F] rounded-full"></span>
                    </button>
                    <button 
                        onClick={() => setDarkMode(!darkMode)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 transition-colors"
                    >
                        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                </div>

                <div className="h-6 w-px bg-slate-100 dark:bg-slate-800 mx-1"></div>

                <div className="flex items-center gap-3 pl-2 group cursor-pointer">
                    <div className="flex flex-col items-end">
                        <span className="text-[13px] font-black text-slate-900 dark:text-white leading-none capitalize">{user?.username}</span>
                        <div className="mt-1 flex items-center gap-1.5">
                           <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                           <span className="text-[9px] font-black text-slate-400 group-hover:text-indigo-500 transition-colors uppercase tracking-widest">{user?.role}</span>
                        </div>
                    </div>
                    <div className="w-9 h-9 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg border border-indigo-200 dark:border-indigo-800 flex items-center justify-center overflow-hidden shadow-sm group-hover:scale-105 transition-transform">
                        {user?.username ? (
                            <span className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase">{user.username[0]}</span>
                        ) : (
                            <User size={16} className="text-indigo-600 dark:text-indigo-400" />
                        )}
                    </div>
                    <ChevronDown size={14} className="text-slate-400 group-hover:text-indigo-500 transition-colors" />
                </div>
            </div>
        </header>
    );
};

export default Header;
