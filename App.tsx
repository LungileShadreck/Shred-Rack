
import React, { useState, useEffect, useMemo } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Dumbbell, 
  Target, 
  BarChart3, 
  Settings as SettingsIcon, 
  CheckCircle2, 
  Flame,
  Plus,
  ArrowRight,
  BookOpen,
  X
} from 'lucide-react';
import { DailyLog, AppState, WorkoutPlan, Mood, Exercise } from './types';
import { INITIAL_EXERCISES, BIBLE_VERSES, PERSONA_MESSAGES } from './constants';
import Dashboard from './components/Dashboard';
import Workouts from './components/Workouts';
import Progress from './components/Progress';
import Settings from './components/Settings';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('shred_rack_state');
    if (saved) return JSON.parse(saved);
    return {
      logs: {},
      plans: [],
      customExercises: [],
      showUpStreak: 0,
      fullDayStreak: 0,
      lastUpdateDate: null
    };
  });

  useEffect(() => {
    localStorage.setItem('shred_rack_state', JSON.stringify(state));
  }, [state]);

  const today = new Date().toISOString().split('T')[0];

  const updateLog = (logUpdate: Partial<DailyLog>) => {
    setState(prev => {
      const currentLog = prev.logs[today] || { date: today, verseViewed: false };
      const newLog = { ...currentLog, ...logUpdate };
      
      const newLogs = { ...prev.logs, [today]: newLog };
      
      // Streak Calculation Logic
      let showUp = 0;
      let fullDay = 0;
      
      const dates = Object.keys(newLogs).sort().reverse();
      
      // Check Show-Up Streak (at least 1 ritual)
      for (const date of dates) {
        const log = newLogs[date];
        const ritualCount = (log.weight ? 1 : 0) + (log.mood ? 1 : 0) + (log.verseViewed ? 1 : 0);
        if (ritualCount >= 1) showUp++;
        else break;
      }
      
      // Check Full-Day Streak (all 3 rituals)
      for (const date of dates) {
        const log = newLogs[date];
        const ritualCount = (log.weight ? 1 : 0) + (log.mood ? 1 : 0) + (log.verseViewed ? 1 : 0);
        if (ritualCount === 3) fullDay++;
        else break;
      }

      return {
        ...prev,
        logs: newLogs,
        showUpStreak: showUp,
        fullDayStreak: fullDay,
        lastUpdateDate: today
      };
    });
  };

  const addPlan = (plan: WorkoutPlan) => {
    setState(prev => ({ ...prev, plans: [...prev.plans, plan].slice(-4) }));
  };

  const deletePlan = (id: string) => {
    setState(prev => ({ ...prev, plans: prev.plans.filter(p => p.id !== id) }));
  };

  const clearAllData = () => {
    if (window.confirm("This will permanently delete all logs and plans. Proceed?")) {
      setState({
        logs: {},
        plans: [],
        customExercises: [],
        showUpStreak: 0,
        fullDayStreak: 0,
        lastUpdateDate: null
      });
      localStorage.removeItem('shred_rack_state');
    }
  };

  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen pb-24 lg:pb-0 lg:pl-64">
        {/* Mobile Header */}
        <header className="lg:hidden p-4 flex justify-between items-center bg-card border-b border-white/5 sticky top-0 z-50">
          <h1 className="text-xl font-extrabold tracking-tighter text-white">SHRED-RACK</h1>
          <div className="flex gap-4">
            <div className="flex items-center gap-1">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
              <span className="text-sm font-bold">{state.showUpStreak}</span>
            </div>
          </div>
        </header>

        {/* Sidebar for Desktop */}
        <aside className="hidden lg:flex flex-col w-64 bg-card border-r border-white/5 fixed inset-y-0 left-0 p-6 z-50">
          <h1 className="text-2xl font-black tracking-tighter text-white mb-10">SHRED-RACK</h1>
          <nav className="flex-1 space-y-2">
            <NavItem to="/" icon={<Target className="w-5 h-5" />} label="Dashboard" />
            <NavItem to="/workouts" icon={<Dumbbell className="w-5 h-5" />} label="Workouts" />
            <NavItem to="/progress" icon={<BarChart3 className="w-5 h-5" />} label="Progress" />
            <NavItem to="/settings" icon={<SettingsIcon className="w-5 h-5" />} label="Settings" />
          </nav>
          
          <div className="mt-auto space-y-4 pt-6 border-t border-white/10">
            <div className="p-4 bg-white/5 rounded-xl">
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest mb-2">Show-Up Streak</p>
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
                <span className="text-2xl font-bold">{state.showUpStreak}</span>
              </div>
            </div>
            <div className="p-4 bg-white/5 rounded-xl">
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest mb-2">Full-Day Streak</p>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="text-2xl font-bold">{state.fullDayStreak}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 max-w-5xl mx-auto w-full transition-all duration-300">
          <Routes>
            <Route path="/" element={<Dashboard state={state} updateLog={updateLog} />} />
            <Route path="/workouts" element={<Workouts state={state} addPlan={addPlan} deletePlan={deletePlan} />} />
            <Route path="/progress" element={<Progress state={state} />} />
            <Route path="/settings" element={<Settings clearData={clearAllData} />} />
          </Routes>
        </main>

        {/* Bottom Navigation for Mobile */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-white/5 flex justify-around p-4 z-50">
          <MobileNavItem to="/" icon={<Target className="w-6 h-6" />} label="Status" />
          <MobileNavItem to="/workouts" icon={<Dumbbell className="w-6 h-6" />} label="Train" />
          <MobileNavItem to="/progress" icon={<BarChart3 className="w-6 h-6" />} label="Stats" />
          <MobileNavItem to="/settings" icon={<SettingsIcon className="w-6 h-6" />} label="Opt" />
        </nav>
      </div>
    </HashRouter>
  );
};

const NavItem: React.FC<{ to: string, icon: React.ReactNode, label: string }> = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link 
      to={to} 
      className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${isActive ? 'bg-white/10 text-white font-semibold' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
};

const MobileNavItem: React.FC<{ to: string, icon: React.ReactNode, label: string }> = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link 
      to={to} 
      className={`flex flex-col items-center gap-1 transition-all duration-200 ${isActive ? 'text-white' : 'text-zinc-600'}`}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </Link>
  );
};

export default App;
