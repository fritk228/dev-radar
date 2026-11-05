"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { History, Home, Rocket, Copy, Check, Trash2 } from "lucide-react";

export default function HistoryPage() {
  const [history, setHistory] = useState<any[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("devRadar_history") || "[]");
    setHistory(data);
  }, []);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = (id: string) => {
    if(confirm("Удалить этот отклик из истории?")) {
      const updated = history.filter(item => item.id !== id);
      setHistory(updated);
      localStorage.setItem("devRadar_history", JSON.stringify(updated));
    }
  };

  return (
    <main className="min-h-screen bg-[#030008] text-slate-200 p-4 md:p-8 font-sans relative overflow-hidden">
      <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-900/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto mt-6 relative z-10">
        
        <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
          <Link href="/radar" className="text-slate-400 hover:text-white bg-white/5 p-2 rounded-xl transition-colors">
            <Home size={20} />
          </Link>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-3 tracking-tight">
            <History className="text-blue-500 w-8 h-8" /> Мои отклики
          </h1>
        </div>

        {history.length === 0 ? (
          <div className="text-center p-16 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 flex flex-col items-center">
            <Rocket className="w-16 h-16 text-slate-600 mb-4" />
            <p className="text-slate-300 text-lg">Тут пока пусто.</p>
            <p className="text-slate-500 text-sm mt-1 mb-6">Сгенерируй свой первый отклик на странице Радара.</p>
            <Link href="/radar" className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2.5 rounded-xl font-bold transition-all">
              Перейти в Радар
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <div key={item.id} className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 shadow-lg group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-purple-400">{item.company} <span className="text-slate-600 mx-1">•</span> {item.date}</p>
                  </div>
                  <button onClick={() => handleDelete(item.id)} className="text-slate-500 hover:text-red-400 transition-colors p-1" title="Удалить">
                    <Trash2 size={18} />
                  </button>
                </div>
                
                <div className="bg-black/40 border border-white/5 rounded-xl p-4 text-sm text-slate-300 leading-relaxed relative">
                  {item.text}
                </div>

                <div className="mt-4 flex justify-end">
                  <button 
                    onClick={() => handleCopy(item.id, item.text)}
                    className="flex items-center gap-2 text-xs font-semibold text-purple-300 bg-purple-500/10 hover:bg-purple-500/20 px-4 py-2 rounded-lg transition-colors border border-purple-500/20"
                  >
                    {copiedId === item.id ? <><Check size={14} className="text-emerald-400"/> Скопировано</> : <><Copy size={14} /> Скопировать</>}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}