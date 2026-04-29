import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Lock, User, Loader2 } from 'lucide-react';

const Login: React.FC<{ onLogin: (user: any) => void }> = ({ onLogin }) => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = 'auto'; };
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await api.post('/login', formData);
            localStorage.setItem('manager_user', JSON.stringify(res.data.user));
            onLogin(res.data.user);
        } catch (err: any) {
            setError(err.response?.data?.error || 'Error Acceso');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 h-screen w-screen bg-slate-50 dark:bg-[#0F172A] flex items-center justify-center p-4 overflow-hidden select-none transition-colors duration-500">


            <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-[35%] bg-white dark:bg-[#1E293B] p-6  py-12 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl relative z-10"
            >
                <div className="flex flex-col items-center mb-6">
                    <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-600/20 mb-3 text-white">
                        <Database size={20} />
                    </div>
                    <h1 className="text-lg font-black text-slate-900 dark:text-white tracking-tight leading-none text-center">
                        ImpulsaPOS <span className="text-indigo-600">Manager</span>
                    </h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div className="space-y-1">
                        <label className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Usuario</label>
                        <div className="relative">
                            <User size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input 
                                type="text" 
                                required
                                value={formData.username}
                                onChange={e => setFormData({...formData, username: e.target.value})}
                                className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-[#0F172A]/40 border border-slate-100 dark:border-slate-800 rounded-lg outline-none focus:border-indigo-500/30 text-[11px] font-bold text-slate-700 dark:text-white transition-all"
                                placeholder="Admin"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Clave</label>
                        <div className="relative">
                            <Lock size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input 
                                type="password" 
                                required
                                value={formData.password}
                                onChange={e => setFormData({...formData, password: e.target.value})}
                                className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-[#0F172A]/40 border border-slate-100 dark:border-slate-800 rounded-lg outline-none focus:border-indigo-500/30 text-[11px] font-bold text-slate-700 dark:text-white transition-all"
                                placeholder="••••••"
                            />
                        </div>
                    </div>

                    <AnimatePresence>
                        {error && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[9px] font-bold text-red-500 text-center uppercase">
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <button 
                        type="submit"
                        disabled={loading}
                        className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-lg transition-all uppercase tracking-widest text-[9px] flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 size={12} className="animate-spin" /> : null}
                        {loading ? 'Cargando...' : 'Entrar'}
                    </button>
                </form>

                <p className="mt-6 text-center text-[8px] text-slate-400 font-bold uppercase tracking-widest opacity-50">v4.0.1 Stable</p>
            </motion.div>
        </div>
    );
};

export default Login;
