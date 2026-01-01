
import React, { useMemo } from 'react';
import { AppState, DailyLog } from '../types';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { Flame, CheckCircle2, TrendingUp, Calendar } from 'lucide-react';

interface Props {
  state: AppState;
}

const Progress: React.FC<Props> = ({ state }) => {
  const logArray = useMemo(() => {
    // Added type casting to ensure the compiler recognizes the items as DailyLog
    return (Object.values(state.logs) as DailyLog[])
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-14); // Last 14 days
  }, [state.logs]);

  const weightData = useMemo(() => {
    return logArray
      .filter(l => !!l.weight)
      .map(l => ({
        date: l.date.slice(5), // MM-DD
        weight: l.weight
      }));
  }, [logArray]);

  const moodValueMap = { 'Low': 1, 'Neutral': 2, 'Good': 3 };
  const moodData = useMemo(() => {
    return logArray
      .filter(l => !!l.mood)
      .map(l => ({
        date: l.date.slice(5),
        mood: moodValueMap[l.mood!]
      }));
  }, [logArray]);

  const consistencyScore = useMemo(() => {
    if (logArray.length === 0) return 0;
    const totalPossible = logArray.length * 3;
    const completed = logArray.reduce((acc, l) => acc + (l.weight ? 1 : 0) + (l.mood ? 1 : 0) + (l.verseViewed ? 1 : 0), 0);
    return Math.round((completed / totalPossible) * 100);
  }, [logArray]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-sm font-black text-zinc-500 uppercase tracking-[0.2em] mb-2">Metrics of Discipline</h2>
        <p className="text-3xl font-extrabold text-white leading-tight max-w-2xl">
          “Your body is becoming the proof of your discipline, Babose. Strength is the byproduct. Consistency is the cause.”
        </p>
      </header>

      {/* Streak Dashboard */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card p-8 rounded-3xl border border-white/5 relative overflow-hidden group">
          <Flame className="absolute bottom-0 right-0 w-32 h-32 text-orange-600/10 -mb-8 -mr-8 transition-transform group-hover:scale-110" />
          <h5 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Show-Up Streak</h5>
          <div className="flex items-center gap-4">
             <span className="text-6xl font-black text-white">{state.showUpStreak}</span>
             <span className="text-xs font-bold text-zinc-400 uppercase tracking-tighter max-w-[80px]">Consecutive days present</span>
          </div>
        </div>
        <div className="bg-card p-8 rounded-3xl border border-white/5 relative overflow-hidden group">
          <CheckCircle2 className="absolute bottom-0 right-0 w-32 h-32 text-green-600/10 -mb-8 -mr-8 transition-transform group-hover:scale-110" />
          <h5 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Full-Day Streak</h5>
          <div className="flex items-center gap-4">
             <span className="text-6xl font-black text-white">{state.fullDayStreak}</span>
             <span className="text-xs font-bold text-zinc-400 uppercase tracking-tighter max-w-[80px]">Days of total execution</span>
          </div>
        </div>
      </section>

      {/* Consistency Bar */}
      <section className="bg-card p-8 rounded-3xl border border-white/5 space-y-4">
        <div className="flex justify-between items-end">
          <h5 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Consistency Index (14d)</h5>
          <span className="text-2xl font-black text-white">{consistencyScore}%</span>
        </div>
        <div className="w-full h-3 bg-zinc-900 rounded-full overflow-hidden">
          <div 
            className="h-full bg-red-600 transition-all duration-1000 ease-out"
            style={{ width: `${consistencyScore}%` }}
          />
        </div>
        <p className="text-[10px] font-bold text-zinc-500 text-right uppercase tracking-widest">Target: 100%</p>
      </section>

      {/* Charts */}
      <section className="space-y-6">
        {/* Weight Chart */}
        <div className="bg-card p-8 rounded-3xl border border-white/5">
          <h5 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-red-500" />
            Body Mass Tracking
          </h5>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f1f1f" />
                <XAxis dataKey="date" stroke="#525252" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f0f0f', border: '1px solid #1f1f1f', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="#ef4444" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#ef4444', strokeWidth: 0 }} 
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Mood Bar Chart */}
        <div className="bg-card p-8 rounded-3xl border border-white/5">
          <h5 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-red-500" />
            Psychological Baseline
          </h5>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={moodData}>
                <XAxis dataKey="date" stroke="#525252" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip 
                   cursor={{fill: '#ffffff05'}}
                   contentStyle={{ backgroundColor: '#0f0f0f', border: '1px solid #1f1f1f', borderRadius: '12px' }}
                   formatter={(val: number) => [val === 3 ? 'Good' : val === 2 ? 'Neutral' : 'Low', 'Mood']}
                />
                <Bar dataKey="mood" radius={[4, 4, 0, 0]}>
                  {moodData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.mood === 3 ? '#22c55e' : entry.mood === 2 ? '#3f3f46' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Progress;
