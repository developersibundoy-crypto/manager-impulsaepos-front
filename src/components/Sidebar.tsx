import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Building2, 
  UploadCloud, 
  BarChart3, 
  Database, 
  LogOut, 
  ShieldCheck 
} from 'lucide-react';

const Sidebar: React.FC<{ activeTab: string, setActiveTab: (tab: string) => void, onLogout: () => void }> = ({ activeTab, setActiveTab, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'empresas', label: 'Empresas SaaS', icon: Building2 },
    { id: 'carga', label: 'Carga Masiva', icon: UploadCloud },
    { id: 'analytics', label: 'Estadísticas', icon: BarChart3 },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#1C2434] text-slate-400 flex flex-col z-50 border-r border-slate-800 shadow-2xl overflow-hidden">
      <div className="p-6">
        <motion.h1 
          whileHover={{ x: 5 }}
          className="text-xl font-black text-white flex items-center gap-3 cursor-pointer"
        >
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <Database size={18} className="text-white" />
          </div>
          Impulsa<span className="text-indigo-500">POS</span>
        </motion.h1>
      </div>

      <nav className="flex-1 px-3 space-y-8 overflow-y-auto mt-4">
        <div>
          <h3 className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.25em] mb-4 ml-3">Estructura</h3>
          <div className="space-y-1">
            {menuItems.map((Item) => (
              <motion.button
                key={Item.id}
                whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.05)' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(Item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-bold transition-all duration-200 relative ${
                  activeTab === Item.id 
                    ? 'bg-[#333A48] text-white' 
                    : 'text-slate-400'
                }`}
              >
                {activeTab === Item.id && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute left-0 w-1 h-5 bg-indigo-500 rounded-r-full"
                  />
                )}
                <Item.icon size={18} className={activeTab === Item.id ? 'text-indigo-400' : 'text-slate-500'} />
                {Item.label}
              </motion.button>
            ))}
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-700/50 space-y-4">
        <motion.button 
          whileHover={{ x: 5, color: '#ef4444' }}
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-1 text-[11px] font-black text-slate-500 uppercase tracking-widest transition-colors"
        >
          <LogOut size={16} />
          Salir del Sistema
        </motion.button>
        <div className="flex items-center gap-3 px-3 py-3 bg-[#333A48]/40 rounded-xl border border-white/5">
          <div className="w-8 h-8 bg-indigo-500/10 rounded-lg flex items-center justify-center font-bold text-indigo-400">
             <ShieldCheck size={16} />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-white leading-none">Modo Maestro</span>
            <div className="flex items-center gap-1.5 mt-1">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                <span className="text-[8px] text-emerald-500 font-bold uppercase tracking-tighter">En Línea</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
