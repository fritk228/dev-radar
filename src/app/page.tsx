import Link from "next/link";
import { Rocket, ArrowRight, Sparkles, Search, FileText, Send, ShieldCheck } from "lucide-react";
import { SpaceBackground } from "@/components/SpaceBackground";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#030008] text-slate-200 font-sans relative overflow-hidden flex flex-col items-center">
      <SpaceBackground />
      
      <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-purple-900/20 blur-[180px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-blue-900/20 blur-[180px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center pt-24 pb-20">
        
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <Sparkles className="text-purple-500 w-4 h-4" />
            <span className="text-sm font-medium text-purple-300">AI-Powered Job Aggregator</span>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
          Найди свой первый <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
            IT-проект
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
          Dev Radar автоматически собирает свежие вакансии с Хабр Карьеры и использует нейросеть, чтобы написать идеальное сопроводительное письмо за 3 секунды.
        </p>

        <Link 
          href="/radar" 
          className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-[0_0_40px_rgba(147,51,234,0.4)] hover:scale-105"
        >
          <Rocket size={24} /> Запустить Радар <ArrowRight size={20} />
        </Link>

        {/* Блок "Как это работает" */}
        <div className="mt-32">
          <h2 className="text-3xl font-bold text-white mb-12">Как это работает?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left relative">
            
            <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 relative">
              <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30">
                <Search className="text-purple-400 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">1. Выбери вакансию</h3>
              <p className="text-sm text-slate-400 leading-relaxed">Запусти радар и выбери категорию (React, Next.js, Боты). Система моментально найдет свежие заказы.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 relative">
              <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/30">
                <FileText className="text-blue-400 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">2. Сгенерируй отклик</h3>
              <p className="text-sm text-slate-400 leading-relaxed">Нажми кнопку «AI Отклик». Укажи свои навыки, и нейросеть напишет цепляющее письмо под конкретную вакансию.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 relative">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/30">
                <Send className="text-emerald-400 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">3. Отправь и получи работу</h3>
              <p className="text-sm text-slate-400 leading-relaxed">Нажми «Скопировать и открыть». Текст скопирован, вакансия открыта — тебе остается только вставить отклик.</p>
            </div>

          </div>
        </div>

        {/* Блок для новичков */}
        <div className="mt-24 bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-purple-500/20 rounded-3xl p-8 md:p-12 text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-[80px] rounded-full pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
            <div className="w-20 h-20 bg-purple-600/20 rounded-full flex items-center justify-center flex-shrink-0 border border-purple-500/30">
              <ShieldCheck className="text-purple-400 w-10 h-10" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-3">Боишься, что у тебя нет опыта?</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Тебе 15, 16 или просто нет коммерческого стажа? Это не проблема. Заказчикам нужен результат. 
                Наш ИИ-генератор пишет отклики так, чтобы ты выглядел как уверенный Junior-специалист. 
              </p>
              <p className="text-slate-300 leading-relaxed font-semibold">
                Просто пиши в поле навыков то, что реально умеешь (например: "Делаю адаптивные лендинги на Next.js, изучаю React 1 год"). ИИ сам подаст это с правильной стороны.
              </p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}