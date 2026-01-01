
import React, { useMemo, useState } from 'react';
import { AppState, DailyLog, Mood } from '../types';
import { BIBLE_VERSES, PERSONA_MESSAGES } from '../constants';
import { Scale, Heart, BookOpen, ChevronRight, Activity } from 'lucide-react';

interface Props {
  state: AppState;
  updateLog: (update: Partial<DailyLog>) => void;
}

const Dashboard: React.FC<Props> = ({ state, updateLog }) => {
  const today = new Date().toISOString().split('T')[0];
  const currentLog = state.logs[today] || { date: today, verseViewed: false };
  
  const ritualCount = (currentLog.weight ? 1 : 0) + (currentLog.mood ? 1 : 0) + (currentLog.verseViewed ? 1 : 0);
  
  const motivation = useMemo(() => {
    let group: 'nothing' | 'partial' | 'complete' = 'nothing';
    if (ritualCount === 3) group = 'complete';
    else if (ritualCount > 0) group = 'partial';
    
    const messages = PERSONA_MESSAGES[group];
    // Simple deterministic rotation based on date
    const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    return messages[dayOfYear % messages.length];
  }, [ritualCount]);

  const dailyVerse = useMemo(() => {
    const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    return BIBLE_VERSES[dayOfYear % BIBLE_VERSES.length];
  }, []);

  const [weightInput, setWeightInput] = useState(currentLog.weight?.toString() || '');

  const handleWeightSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(weightInput);
    if (!isNaN(val)) updateLog({ weight: val });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Persona Header */}
      <section className="space-y-2">
        <h2 className="text-sm font-black text-zinc-500 uppercase tracking-[0.2em] mb-4">Commander: {motivation.persona}</h2>
        <p className="text-3xl md:text-4xl font-extrabold text-white leading-tight max-w-2xl">
          “{motivation.text}”
        </p>
      </section>

      {/* Ritual Progress Circular Visual */}
      <section className="bg-card rounded-3xl p-8 border border-white/5 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-110 duration-500"></div>
        
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="relative w-40 h-40">
            {/* SVG Progress Circle */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="80" cy="80" r="70"
                className="stroke-zinc-800 fill-none"
                strokeWidth="12"
              />
              <circle
                cx="80" cy="80" r="70"
                className="stroke-red-600 fill-none transition-all duration-1000 ease-out"
                strokeWidth="12"
                strokeDasharray={2 * Math.PI * 70}
                strokeDashoffset={2 * Math.PI * 70 * (1 - ritualCount / 3)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black text-white">{ritualCount}/3</span>
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Rituals</span>
            </div>
          </div>
          
          <div className="flex-1 space-y-4 w-full">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-red-500" />
              Daily Execution
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className={`p-4 rounded-2xl border transition-all ${currentLog.weight ? 'bg-red-950/20 border-red-900/50' : 'bg-white/5 border-transparent opacity-50'}`}>
                 <p className="text-[10px] font-bold uppercase text-zinc-400 mb-1">Body Mass</p>
                 <span className="text-lg font-bold text-white">{currentLog.weight ? `${currentLog.weight}kg` : 'Pending'}</span>
              </div>
              <div className={`p-4 rounded-2xl border transition-all ${currentLog.mood ? 'bg-red-950/20 border-red-900/50' : 'bg-white/5 border-transparent opacity-50'}`}>
                 <p className="text-[10px] font-bold uppercase text-zinc-400 mb-1">State of Mind</p>
                 <span className="text-lg font-bold text-white">{currentLog.mood || 'Pending'}</span>
              </div>
              <div className={`p-4 rounded-2xl border transition-all ${currentLog.verseViewed ? 'bg-red-950/20 border-red-900/50' : 'bg-white/5 border-transparent opacity-50'}`}>
                 <p className="text-[10px] font-bold uppercase text-zinc-400 mb-1">Scripture</p>
                 <span className="text-lg font-bold text-white">{currentLog.verseViewed ? 'Absorbed' : 'Pending'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ritual Logging Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Weight Card */}
        <div className="bg-card p-6 rounded-3xl border border-white/5 space-y-4">
          <div className="flex items-center gap-3">
             <Scale className="w-5 h-5 text-zinc-400" />
             <h4 className="text-sm font-bold uppercase tracking-widest">Weight Logging</h4>
          </div>
          <form onSubmit={handleWeightSubmit} className="flex gap-2">
            <input 
              type="number" step="0.1"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              placeholder="0.0 kg"
              className="bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 flex-1 text-white focus:outline-none focus:border-red-600 transition-colors"
            />
            <button className="bg-white text-black font-black px-6 py-3 rounded-xl hover:bg-zinc-200 transition-colors">
              LOG
            </button>
          </form>
        </div>

        {/* Mood Card */}
        <div className="bg-card p-6 rounded-3xl border border-white/5 space-y-4">
          <div className="flex items-center gap-3">
             <Heart className="w-5 h-5 text-zinc-400" />
             <h4 className="text-sm font-bold uppercase tracking-widest">Mental State</h4>
          </div>
          <div className="flex gap-2">
            {(['Low', 'Neutral', 'Good'] as Mood[]).map(m => (
              <button
                key={m}
                onClick={() => updateLog({ mood: m })}
                className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${currentLog.mood === m ? 'bg-red-600 text-white' : 'bg-zinc-900/50 text-zinc-500 hover:text-zinc-300'}`}
              >
                {m.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bible Verse */}
      <section className="bg-card p-8 rounded-3xl border border-white/5 relative overflow-hidden">
        <div className="absolute top-4 right-4 text-zinc-800 pointer-events-none">
          <BookOpen size={120} strokeWidth={1} />
        </div>
        <div className="relative z-10 max-w-xl">
          <h4 className="text-[10px] font-black uppercase text-red-500 tracking-[0.3em] mb-4">Commandment of the Day</h4>
          <p className="text-xl italic font-medium text-white mb-4">
            “{dailyVerse.text}”
          </p>
          <div className="flex justify-between items-center">
            <span className="text-sm font-bold text-zinc-500">{dailyVerse.ref}</span>
            {!currentLog.verseViewed && (
              <button 
                onClick={() => updateLog({ verseViewed: true })}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all"
              >
                EXECUTE ACKNOWLEDGMENT
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
      
      {/* Identity Block */}
      <section className="pt-4 opacity-50">
        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row gap-6 md:gap-12">
          <div>
            <h5 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1">Why I Started</h5>
            <p className="text-sm text-zinc-400 font-medium">I started because my future self demanded more from me.</p>
          </div>
          <div>
            <h5 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1">The Goal</h5>
            <p className="text-sm text-zinc-400 font-medium">Build a body that reflects my discipline and internal order.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
