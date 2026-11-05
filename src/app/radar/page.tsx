"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Loader2, RefreshCw, MessageSquare, ExternalLink, Rocket, Sparkles, Check, X, Code2, Bot, LayoutTemplate, Home, History, RotateCcw } from "lucide-react";

export default function Radar() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  
  const categories = [
    { id: "frontend", label: "Frontend", icon: <LayoutTemplate size={14} /> },
    { id: "react", label: "React", icon: <Code2 size={14} /> },
    { id: "next.js", label: "Next.js", icon: <Code2 size={14} /> },
    { id: "бот", label: "Боты / AI", icon: <Bot size={14} /> },
  ];
  const [activeCategory, setActiveCategory] = useState("frontend");

  // Состояния для ИИ
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [skills, setSkills] = useState("");
  const [aiResult, setAiResult] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Память для прошлых навыков
  const [savedSkills, setSavedSkills] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

  // Загружаем прошлые навыки при старте
  useEffect(() => {
    const stored = localStorage.getItem("devRadar_skills");
    if (stored) setSavedSkills(stored);
  }, []);

  const fetchJobs = async (cat = activeCategory) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/jobs?q=${encodeURIComponent(cat)}`);
      const data = await res.json();
      if (data.jobs) setJobs(data.jobs);
    } catch (e) {
      alert("Ошибка загрузки заказов");
    } finally {
      setLoading(false);
    }
  };

  const generateResponse = async () => {
    if (!selectedJob) return;
    setAiLoading(true);
    setAiResult("");
    
    // Сохраняем навыки в память
    if (skills.trim()) {
      localStorage.setItem("devRadar_skills", skills);
      setSavedSkills(skills);
    }

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobText: selectedJob.text, skills })
      });
      const data = await res.json();
      
      if (data.result) {
        setAiResult(data.result);
        
        // СОХРАНЯЕМ В ИСТОРИЮ ОТКЛИКОВ
        const historyItem = {
          id: Date.now().toString(),
          title: selectedJob.title || "Вакансия",
          company: selectedJob.company || "Компания",
          text: data.result,
          date: new Date().toLocaleString("ru-RU")
        };
        const existingHistory = JSON.parse(localStorage.getItem("devRadar_history") || "[]");
        localStorage.setItem("devRadar_history", JSON.stringify([historyItem, ...existingHistory]));

      } else {
        alert(data.error || "Ошибка генерации");
      }
    } catch (e) {
      alert("Ошибка сети");
    } finally {
      setAiLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (!aiLoading && !aiResult) generateResponse();
    }
  };

  const handleCopyAndOpen = () => {
    navigator.clipboard.writeText(aiResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    window.open(selectedJob.link, "_blank");
  };

  useEffect(() => {
    fetchJobs(activeCategory);
  }, [activeCategory]);

  return (
    <main className="min-h-screen bg-[#030008] text-slate-200 p-4 md:p-8 font-sans relative overflow-hidden">
      
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-900/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto mt-6 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-slate-400 hover:text-white bg-white/5 p-2 rounded-xl transition-colors" title="На главную">
              <Home size={20} />
            </Link>
            <Link href="/history" className="text-slate-400 hover:text-purple-400 bg-white/5 p-2 rounded-xl transition-colors" title="Мои отклики">
              <History size={20} />
            </Link>
            <div>
              <h1 className="text-3xl font-extrabold text-white flex items-center gap-2 tracking-tight">
                <Rocket className="text-purple-500 w-7 h-7" /> Dev Radar
              </h1>
            </div>
          </div>
          <button 
            onClick={() => fetchJobs()}
            disabled={loading}
            className="w-full md:w-auto bg-white/5 hover:bg-white/10 border border-white/10 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50 text-sm"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <RefreshCw size={18} />}
            {loading ? "Сканирую..." : "Обновить"}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeCategory === cat.id 
                  ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.4)]" 
                  : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {loading && (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white/5 p-6 rounded-2xl border border-white/10 animate-pulse">
                  <div className="h-4 bg-white/10 rounded w-1/3 mb-4"></div>
                  <div className="h-4 bg-white/5 rounded w-full mb-2"></div>
                  <div className="h-4 bg-white/5 rounded w-3/4 mb-4"></div>
                </div>
              ))}
            </div>
          )}

          {!loading && jobs.length === 0 && (
             <div className="text-center p-10 text-slate-500">По этой категории ничего не найдено.</div>
          )}

          {!loading && jobs.map((job, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all shadow-xl group">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20 tracking-wider uppercase flex items-center gap-1.5">
                  <Sparkles size={12} /> {job.source}
                </span>
                <a href={job.link} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                  <ExternalLink size={18} />
                </a>
              </div>

              <div className="bg-black/40 p-4 rounded-xl mb-5 font-mono text-sm">
                <div className="flex flex-wrap gap-x-4 gap-y-2 mb-3">
                  <p className="text-slate-400 w-full sm:w-auto"><span className="text-slate-500">Компания:</span> {job.company}</p>
                  <p className="text-slate-400 w-full sm:w-auto"><span className="text-slate-500">Зарплата:</span> <span className="text-emerald-400">{job.salary}</span></p>
                  <p className="text-slate-400 w-full sm:w-auto"><span className="text-slate-500">Локация:</span> {job.location}</p>
                </div>
                
                {job.skills && job.skills !== 'Не указаны' && (
                  <div className="mb-3">
                    <span className="text-slate-500 block mb-1">Требования (Навыки):</span>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.split(',').map((skill: string, idx: number) => (
                        <span key={idx} className="bg-purple-500/10 border border-purple-500/20 text-purple-300 px-2 py-0.5 rounded text-xs">
                          {skill.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {job.snippet && (
                  <div>
                    <span className="text-slate-500 block mb-1">Краткое описание:</span>
                    <p className="text-slate-300 leading-relaxed text-xs">{job.snippet}</p>
                  </div>
                )}
              </div>

              <button 
                onClick={() => { setSelectedJob(job); setAiResult(""); setSkills(savedSkills); }}
                className="bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/30 px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all w-full md:w-auto justify-center"
              >
                <MessageSquare size={16} /> Сгенерировать отклик
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Модальное окно ИИ */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
          <div className="bg-[#0a0514] border border-purple-500/30 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden relative">
            
            <div className="flex justify-between items-center p-5 border-b border-white/10 bg-white/5">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="text-purple-500" size={20} /> AI Отклик
              </h2>
              <button onClick={() => setSelectedJob(null)} className="text-slate-400 hover:text-white bg-white/5 p-1.5 rounded-lg transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <div className="flex justify-between items-end mb-2">
                  <label className="block text-[11px] font-mono text-purple-300 uppercase tracking-wider">Твои навыки (нажми Enter)</label>
                  {savedSkills && skills !== savedSkills && (
                    <button 
                      onClick={() => setSkills(savedSkills)}
                      className="text-[10px] text-purple-400 hover:text-white flex items-center gap-1 transition-colors"
                    >
                      <RotateCcw size={10} /> Вставить прошлые
                    </button>
                  )}
                </div>
                <input 
                  ref={inputRef}
                  type="text" 
                  placeholder="Например: Next.js, опыт 1 год, делаю лендинги"
                  className="w-full bg-black/60 border border-purple-500/20 rounded-xl p-3.5 text-white outline-none focus:border-purple-500 transition-colors text-sm"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
              </div>

              {!aiResult && !aiLoading && (
                <button 
                  onClick={generateResponse}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                >
                  <Sparkles size={18} /> Сгенерировать (Enter)
                </button>
              )}

              {aiLoading && (
                <div className="text-center py-8">
                  <Loader2 className="animate-spin text-purple-500 w-8 h-8 mx-auto mb-3" />
                  <p className="text-purple-300 font-mono text-sm animate-pulse">Нейросеть пишет идеальный отклик...</p>
                </div>
              )}

                            {aiResult && (
                <div className="mt-2 animate-in fade-in duration-300">
                  
                  {/* БЛОК С ТЕКСТОМ ОТКЛИКА */}
                  <div className="bg-black/60 border border-purple-500/30 rounded-xl p-5 text-slate-200 text-sm leading-relaxed relative group mb-4">
                    {aiResult}
                  </div>
                  
                  {/* КНОПКИ */}
                  <div className="flex gap-3">
                    <button 
                      onClick={handleCopyAndOpen}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(147,51,234,0.3)] hover:shadow-[0_0_25px_rgba(147,51,234,0.5)]"
                    >
                      <ExternalLink size={16} /> Скопировать и открыть
                    </button>

                    <button 
                      onClick={generateResponse}
                      className="px-4 bg-white/5 hover:bg-white/10 text-purple-300 rounded-xl transition-colors border border-white/10"
                      title="Сгенерировать заново"
                    >
                      <RefreshCw size={18} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}