import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Package, Zap, TrendingUp } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import CargaMasiva from './pages/CargaMasiva';
import Login from './pages/Login';

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const user = JSON.parse(localStorage.getItem('manager_user') || 'null');
  return user ? <>{children}</> : <Navigate to="/login" />;
};

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const user = JSON.parse(localStorage.getItem('manager_user') || 'null');
  return !user ? <>{children}</> : <Navigate to="/" />;
};

function App() {
  const [user, setUser] = useState<any>(JSON.parse(localStorage.getItem('manager_user') || 'null'));
  const [darkMode, setDarkMode] = useState(localStorage.getItem('theme') === 'dark');
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.removeItem('manager_user');
    setUser(null);
  };

  const DashboardLayout = () => (
    <div className="flex bg-slate-50 dark:bg-[#1A222C] min-h-screen font-sans selection:bg-indigo-100 selection:text-indigo-900 antialiased transition-colors duration-500 overflow-x-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      <div className="flex-1 ml-64">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} user={user} />
        <main className="min-h-[calc(100vh-64px)] relative">
           <AnimatePresence mode="wait">
              {activeTab === 'carga' ? (
                  <motion.div 
                    key="carga"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CargaMasiva />
                  </motion.div>
              ) : (
                  <motion.div 
                    key="dashboard"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                    className="p-6"
                  >
                    <div className="mb-8">
                        <h2 className="text-xl font-black text-slate-900 dark:text-white leading-none tracking-tight">Ecosistema Global</h2>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-2 font-black uppercase tracking-[0.2em]">Métricas de Suscripción y Tráfico</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {[
                            { label: 'Empresas SaaS', val: '24', icon: Building2, color: 'blue' },
                            { label: 'Productos', val: '4,520', icon: Package, color: 'indigo' },
                            { label: 'Cargas Hoy', val: '12', icon: Zap, color: 'emerald' },
                            { label: 'Disponibilidad', val: '99%', icon: TrendingUp, color: 'amber' },
                        ].map((stat, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white dark:bg-[#24303F] p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm"
                            >
                                <div className={`w-9 h-9 bg-${stat.color}-50 dark:bg-${stat.color}-900/10 text-${stat.color}-600 dark:text-${stat.color}-400 rounded-lg flex items-center justify-center mb-4`}>
                                    <stat.icon size={20} />
                                </div>
                                <span className="text-2xl font-black text-slate-900 dark:text-white">{stat.val}</span>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                  </motion.div>
              )}
           </AnimatePresence>
        </main>
      </div>
    </div>
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<PublicRoute><Login onLogin={setUser} /></PublicRoute>} />
        <Route path="/" element={<PrivateRoute><DashboardLayout /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
