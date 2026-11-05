"use client";
import { useState } from "react";
import { Loader2, RefreshCw, MessageSquare, ExternalLink, Rocket, Sparkles, Copy, Check, X } from "lucide-react";

export default function Radar() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  
  // Состояния для ИИ-генератора
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [skills, setSkills] = useState("");
  const [aiResult, setAiResult] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Поиск вакансий
  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/jobs");
      const data = await res.json();
      if (data.jobs) setJobs(data.jobs);
    } catch (e) {
      alert("Ошибка загрузки заказов");
    } finally {
      setLoading(false);
    }
  };

  // Генерация отклика
  const generateResponse = async () => {
    if (!selectedJob) return;
    setAiLoading(true);
    setAiResult("");
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobText: selectedJob.text, skills })
      });
      const data = await res.json();
      if (data.result) setAiResult(data.result);
      else alert("Ошибка генерации");
    } catch (e) {
      alert("Ошибка сети");
    } finally {
      setAiLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(aiResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-[#0a0514] text-slate-200 p-4 md:p-8 font-sans relative overflow-hidden">
      
      {/* Космический фон */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-600/20 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-600/20 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto mt-10 relative z-10">
        
        {/* Шапка */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-white/10 pb-6 gap-4">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white flex items-center gap-3 tracking-tight">
               <Rocket className="text-purple-500 w-10 h-10" /> Dev Radar
            </h1>
            <p className="text-purple-300/70 text-sm mt-2 font-mono">Поиск IT-целей в глубоком космосе.</p>
          </div>
          <button 
            onClick={fetchJobs} 
            disabled={loading}
            className="w-full md:w-auto bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_30px_rgba(147,51,234,0.4)] disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <RefreshCw size={20} />}
            {loading ? "Сканирую..." : "Найти заказы"}
          </button>
        </div>

        {/* Лента вакансий */}
        <div className="space-y-4">
          {jobs.length === 0 && !loading && (
            <div className="text-center p-16 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 flex flex-col items-center">
              <Rocket className="w-16 h-16 text-purple-500/50 mb-4" />
              <p className="text-slate-300 text-lg">Радар в режиме ожидания.</p>
              <p className="text-slate-500 text-sm mt-1">Нажмите «Найти заказы», чтобы начать сканирование.</p>
            </div>
          )}

          {jobs.map((job, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-lg p-6 rounded-3xl border border-white/10 hover:border-purple-500/50 transition-all shadow-xl group">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-mono text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20 tracking-wider uppercase flex items-center gap-2">
                  <Sparkles size={12} /> {job.source}
                </span>
                <a href={job.link} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                  <ExternalLink size={18} />
                </a>
              </div>
              <p className="text-sm md:text-base text-slate-200 whitespace-pre-wrap leading-relaxed mb-6 font-mono bg-black/20 p-4 rounded-xl">
                {job.text}
              </p>
              <button 
                onClick={() => { setSelectedJob(job); setAiResult(""); }}
                className="bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/30 px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all"
              >
                <MessageSquare size={16} /> Сгенерировать отклик (ИИ)
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Модальное окно ИИ */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0f0a1c] border border-purple-500/30 w-full max-w-2xl rounded-3xl shadow-[0_0_50px_rgba(147,51,234,0.2)] overflow-hidden relative">
            
            <div className="flex justify-between items-center p-6 border-b border-white/10 bg-white/5">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="text-purple-500" /> AI Генератор Отклика
              </h2>
              <button onClick={() => setSelectedJob(null)} className="text-slate-400 hover:text-white bg-white/5 p-2 rounded-lg">
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <label className="block text-xs font-mono text-purple-300 mb-2 uppercase">Ваши ключевые навыки (опционально)</label>
                <input 
                  type="text" 
                  placeholder="Например: Next.js, TypeScript, 3 года опыта"
                  className="w-full bg-black/40 border border-purple-500/20 rounded-xl p-3 text-white outline-none focus:border-purple-500"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                />
              </div>

              {!aiResult && !aiLoading && (
                <button 
                  onClick={generateResponse}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2"
                >
                  <Sparkles size={20} /> Сгенерировать
                </button>
              )}

              {aiLoading && (
                <div className="text-center py-10">
                  <Loader2 className="animate-spin text-purple-500 w-10 h-10 mx-auto mb-4" />
                  <p className="text-purple-300 font-mono animate-pulse">Нейросеть пишет отклик...</p>
                </div>
              )}

              {aiResult && (
                <div className="mt-4">
                  <div className="bg-black/40 border border-purple-500/30 rounded-xl p-5 text-slate-200 text-sm leading-relaxed relative group">
                    {aiResult}
                    <button 
                      onClick={handleCopy}
                      className="absolute top-2 right-2 bg-purple-600/20 hover:bg-purple-600 text-white p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  </div>
                  <button 
                    onClick={generateResponse}
                    className="mt-4 text-sm text-purple-400 hover:text-white transition-colors"
                  >
                    Сгенерировать заново
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}