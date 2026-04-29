import React, { useState, useEffect, useRef } from "react";
import api from "../api/api";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, 
  Trash2, 
  FileUp, 
  Rocket, 
  Store, 
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Zap
} from "lucide-react";

const CargaMasiva: React.FC = () => {
    const [rawText, setRawText] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [empresas, setEmpresas] = useState<any[]>([]);
    const [empresaId, setEmpresaId] = useState("");
    const [progress, setProgress] = useState({ current: 0, total: 0, percentage: 0 });
    
    const [showNuevaEmpresa, setShowNuevaEmpresa] = useState(false);
    const [nuevaEmpresa, setNuevaEmpresa] = useState({ nombre: "", nit: "" });
    const [creandoEmpresa, setCreandoEmpresa] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const fetchEmpresas = () => {
        api.get("/empresas").then(res => setEmpresas(res.data)).catch(err => console.error(err));
    };

    useEffect(() => { fetchEmpresas(); }, []);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => { 
            setRawText(event.target?.result as string); 
            setSuccess(`Archivo [${file.name}] preparado.`); 
        };
        reader.readAsText(file);
    };

    const handleCrearEmpresa = async () => {
        if (!nuevaEmpresa.nombre.trim()) return;
        setCreandoEmpresa(true);
        try {
            const res = await api.post("/empresa/crear", { nombre_comercial: nuevaEmpresa.nombre, nit: nuevaEmpresa.nit });
            fetchEmpresas();
            setEmpresaId(res.data.id.toString());
            setShowNuevaEmpresa(false);
            setSuccess(`Empresa registrada con éxito.`);
        } catch (err) { setError("Fallo al crear empresa"); }
        finally { setCreandoEmpresa(false); }
    };

    const procesarCarga = async () => {
        if (!empresaId || !rawText.trim()) return;
        setLoading(true); setError(null); setSuccess(null); setProgress({ current: 0, total: 0, percentage: 0 });
        
        const lines = rawText.split("\n").filter(l => l.trim().length > 0);
        const productos = lines.map(line => {
            const cols = line.split(/[;\t]/);
            if (cols.length < 6) return null;

            const limpiarMoneda = (v: string) => {
                if (!v) return 0;
                let num = v.toString().replace(/[$\s]/g, "");
                const lastC = num.lastIndexOf(',');
                const lastD = num.lastIndexOf('.');
                if (lastC > lastD) num = num.replace(/\./g, "").replace(/,/g, ".");
                else if (lastD > lastC) num = num.replace(/,/g, "");
                else num = num.replace(/,/g, ".");
                return parseFloat(num) || 0;
            };

            const pCompra = limpiarMoneda(cols[5]);
            const pVenta = limpiarMoneda(cols[7] || cols[5]);
            const pctGanancia = cols[6] && cols[6].trim() ? String(limpiarMoneda(cols[6])) : (pCompra > 0 ? (((pVenta - pCompra) / pCompra) * 100).toFixed(2) : "40.00");

            return {
                empresa_id: parseInt(empresaId),
                referencia: cols[0]?.trim() || "",
                nombre: cols[1]?.trim() || "Sin nombre",
                categoria: cols[2]?.trim() || "Gral",
                cantidad: parseInt(cols[3]) || 0,
                cantidad_reservada: parseInt(cols[4]) || 0,
                precio_compra: pCompra,
                porcentaje_ganancia: pctGanancia,
                precio_venta: pVenta,
                es_servicio: parseInt(cols[8]) || 0,
                permitir_venta_negativa: parseInt(cols[9]) || 1,
                iva_porcentaje: cols[10]?.trim() ? String(limpiarMoneda(cols[10])) : "0.00"
            };
        }).filter(p => p !== null);

        try {
            const response = await fetch('http://localhost:4001/api/productos/batch', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ empresa_id: parseInt(empresaId), productos })
            });

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();

            while (reader) {
                const { done, value } = await reader.read();
                if (done) break;
                
                const chunk = decoder.decode(value);
                const lines = chunk.split('\n');
                
                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        try {
                            const data = JSON.parse(line.slice(6));
                            if (data.error) {
                                setError(data.error);
                                setLoading(false);
                                return;
                            }
                            if (data.done) {
                                setSuccess(data.message);
                                setRawText("");
                            } else {
                                setProgress({ current: data.current, total: data.total, percentage: data.percentage });
                            }
                        } catch (e) { }
                    }
                }
            }
        } catch (err: any) { 
            setError("Error en el servidor de base de datos"); 
        }
        finally { setLoading(false); }
    };

    return (
        <div className="p-6">
            <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600/10 text-indigo-500 rounded-lg flex items-center justify-center">
                    <Rocket size={20} />
                </div>
                <div>
                   <h2 className="text-lg font-black text-slate-900 dark:text-white leading-none tracking-tight">Motor de Importación</h2>
                   <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-[0.2em] mt-1.5 underline decoration-indigo-500/30 underline-offset-4">Gestión Masiva Onboarding</p>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-4 space-y-6">
                    <div className="bg-white dark:bg-[#24303F] p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all h-fit">
                        <div className="flex items-center justify-between border-b dark:border-slate-800 pb-4 mb-5">
                            <div className="flex items-center gap-2">
                                <Store size={14} className="text-indigo-500" />
                                <h3 className="text-[11px] font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest">Socio / Empresa</h3>
                            </div>
                            <button onClick={() => setShowNuevaEmpresa(!showNuevaEmpresa)} className="w-6 h-6 flex items-center justify-center font-bold text-emerald-500 bg-emerald-500/10 rounded-md transition-all hover:rotate-90">
                                {showNuevaEmpresa ? <Plus size={14} className="rotate-45" /> : <Plus size={14} />}
                            </button>
                        </div>
                        <AnimatePresence mode="wait">
                            {showNuevaEmpresa ? (
                                <motion.div key="form" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-3">
                                    <input type="text" placeholder="Nombre Comercial" value={nuevaEmpresa.nombre} onChange={e => setNuevaEmpresa({...nuevaEmpresa, nombre: e.target.value})} className="w-full px-3 py-2.5 text-xs bg-slate-50 dark:bg-[#1C2434] border border-slate-200 dark:border-slate-700 rounded-lg dark:text-white outline-none focus:border-indigo-500/40" />
                                    <button onClick={handleCrearEmpresa} disabled={creandoEmpresa} className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-black rounded-lg uppercase tracking-widest shadow-lg shadow-emerald-500/10 transition-all">Activar Empresa</button>
                                </motion.div>
                            ) : (
                                <motion.div key="select" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <select value={empresaId} onChange={e => setEmpresaId(e.target.value)} className="w-full px-3 py-2.5 text-xs bg-slate-50 dark:bg-[#1C2434] border border-slate-200 dark:border-slate-700 rounded-lg dark:text-white outline-none font-bold">
                                        <option value="">-- Seleccionar Comercio --</option>
                                        {empresas.map(e => ( <option key={e.id} value={e.id}>{e.id + " - " + e.nombre_comercial}</option> ))}
                                    </select>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="bg-[#1C2434] p-6 rounded-xl text-white shadow-2xl shadow-indigo-900/10 border border-white/5 relative overflow-hidden group">
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-4">
                                <FileUp size={20} className="text-indigo-400" />
                                <h4 className="font-black text-[13px] uppercase tracking-tight">Carga CSV</h4>
                            </div>
                            <p className="text-[11px] text-slate-400 mb-6 leading-relaxed">Formato: <span className="text-white">Referencia;Nombre;Categoria;Cantidad;CantReserv;PrecioCompra;%Ganancia;PrecioVenta;EsServicio;VentaNeg;IVA</span></p>
                            <button onClick={() => fileInputRef.current?.click()} className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-black rounded-lg uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2">
                                <FileUp size={14} /> Seleccionar Archivo
                            </button>
                        </div>
                        <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept=".csv,.txt" className="hidden" />
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-8">
                    <div className="bg-white dark:bg-[#24303F] p-6 rounded-xl border border-slate-200 dark:border-slate-800 transition-all shadow-sm space-y-4">
                        <div className="flex items-center justify-between border-b dark:border-slate-800 pb-3 mb-2">
                             <div className="flex items-center gap-2">
                                <HelpCircle size={14} className="text-slate-400" />
                                <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Consola de Comandos de Datos</span>
                             </div>
                             {rawText && <button onClick={() => setRawText("")} className="text-[9px] font-black text-red-500 hover:underline flex items-center gap-1">
                                <Trash2 size={12} /> Limpiar Terminal
                             </button>}
                        </div>
                        <textarea value={rawText} onChange={e => setRawText(e.target.value)} rows={12} placeholder="770001;Aceite;ABARROTES;100;5000;7500" className="w-full p-5 bg-slate-50 dark:bg-[#1C2434] border border-slate-200 dark:border-slate-800 rounded-xl dark:text-white outline-none font-mono text-[11px] leading-relaxed resize-none focus:ring-4 focus:ring-indigo-500/5 transition-all" />
                        
                        <AnimatePresence>
                            {error && <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-3 bg-red-500/10 text-red-500 text-[11px] font-bold rounded-lg border border-red-500/20 flex items-center gap-2">
                                <AlertCircle size={14} /> {error}
                            </motion.div>}
                            {success && <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-3 bg-emerald-500/10 text-emerald-500 text-[11px] font-bold rounded-lg border border-emerald-500/20 flex items-center gap-2">
                                <CheckCircle2 size={14} /> {success}
                            </motion.div>}
                        </AnimatePresence>

                        {loading && (
                            <div className="space-y-2 pb-3">
                                <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 dark:text-slate-400">
                                    <span>Procesando productos...</span>
                                    <span>{progress.current} / {progress.total} ({progress.percentage}%)</span>
                                </div>
                                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                    <motion.div 
                                        className="h-full bg-indigo-600 rounded-full"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress.percentage}%` }}
                                        transition={{ duration: 0.2 }}
                                    />
                                </div>
                            </div>
                        )}

                        <motion.button 
                            whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                            onClick={procesarCarga} disabled={loading || !rawText.trim() || !empresaId} 
                            className="w-full py-5 bg-indigo-600 text-white text-[11px] font-black rounded-xl uppercase tracking-[0.3em] shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-3"
                        >
                            {loading ? <Zap size={16} className="animate-spin" /> : <Rocket size={16} />}
                            {loading ? "PROCESANDO LOTE..." : "Lanzar al Ecosistema"}
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default CargaMasiva;
