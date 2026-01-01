
import React, { useState } from 'react';
import { AppState, WorkoutPlan, Exercise } from '../types';
import { INITIAL_EXERCISES } from '../constants';
import { Plus, Trash2, Check, Dumbbell, ListChecks, ArrowRight } from 'lucide-react';

interface Props {
  state: AppState;
  addPlan: (plan: WorkoutPlan) => void;
  deletePlan: (id: string) => void;
}

const Workouts: React.FC<Props> = ({ state, addPlan, deletePlan }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [newPlanName, setNewPlanName] = useState('');
  const [selectedExerciseIds, setSelectedExerciseIds] = useState<string[]>([]);

  const handleCreate = () => {
    if (!newPlanName.trim() || selectedExerciseIds.length === 0) return;
    addPlan({
      id: Date.now().toString(),
      name: newPlanName,
      exerciseIds: selectedExerciseIds
    });
    setIsCreating(false);
    setNewPlanName('');
    setSelectedExerciseIds([]);
  };

  const toggleExercise = (id: string) => {
    setSelectedExerciseIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const categories = ['Warm-Up', 'Push', 'Pull', 'Legs', 'Cool Down'] as const;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-sm font-black text-zinc-500 uppercase tracking-[0.2em] mb-2">Training Rack</h2>
          <h3 className="text-3xl font-extrabold text-white">Workout Plans</h3>
        </div>
        {!isCreating && state.plans.length < 4 && (
          <button 
            onClick={() => setIsCreating(true)}
            className="bg-white text-black font-black px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-zinc-200 transition-all active:scale-95 shadow-lg shadow-white/5"
          >
            <Plus className="w-5 h-5" />
            CREATE PLAN
          </button>
        )}
      </header>

      {isCreating ? (
        <div className="bg-card rounded-3xl p-8 border border-white/10 space-y-8 animate-in zoom-in-95 duration-300">
          <div className="flex justify-between items-center">
            <h4 className="text-xl font-bold text-white uppercase tracking-tight">New Plan Configuration</h4>
            <button onClick={() => setIsCreating(false)} className="text-zinc-500 hover:text-white">
               CANCEL
            </button>
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Plan Name</label>
            <input 
              value={newPlanName}
              onChange={(e) => setNewPlanName(e.target.value)}
              placeholder="e.g., Morning Push Protocol"
              className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-red-600 transition-all text-lg font-medium"
            />
          </div>

          <div className="space-y-6">
            <label className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Select Protocol Elements</label>
            {categories.map(cat => (
              <div key={cat} className="space-y-3">
                <h5 className="text-xs font-bold text-red-500/80 uppercase tracking-widest pl-1">{cat}</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {INITIAL_EXERCISES.filter(e => e.category === cat).map(ex => (
                    <button
                      key={ex.id}
                      onClick={() => toggleExercise(ex.id)}
                      className={`p-4 rounded-xl text-left border transition-all flex justify-between items-center ${selectedExerciseIds.includes(ex.id) ? 'bg-red-600/10 border-red-600 text-white' : 'bg-white/5 border-transparent text-zinc-500 hover:bg-white/10'}`}
                    >
                      <span className="text-sm font-semibold">{ex.name}</span>
                      {selectedExerciseIds.includes(ex.id) && <Check className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={handleCreate}
            disabled={!newPlanName || selectedExerciseIds.length === 0}
            className="w-full bg-white text-black font-black py-5 rounded-2xl flex items-center justify-center gap-2 hover:bg-zinc-200 transition-all disabled:opacity-20 disabled:cursor-not-allowed text-lg"
          >
            FINALIZE PLAN
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {state.plans.length === 0 && (
            <div className="md:col-span-2 py-20 bg-card/50 rounded-3xl border border-dashed border-white/10 flex flex-col items-center justify-center space-y-4">
              <Dumbbell className="w-12 h-12 text-zinc-700" strokeWidth={1.5} />
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-sm text-center px-10">No battle plans configured. Initialize your training protocols.</p>
              <button onClick={() => setIsCreating(true)} className="text-red-500 font-black text-xs hover:underline uppercase">Begin configuration</button>
            </div>
          )}
          {state.plans.map(plan => (
            <div key={plan.id} className="bg-card rounded-3xl p-8 border border-white/5 hover:border-white/10 transition-all group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full -mr-16 -mt-16 transition-all group-hover:scale-125 duration-700"></div>
               
               <div className="flex justify-between items-start mb-6 relative z-10">
                 <div>
                   <h4 className="text-2xl font-black text-white uppercase leading-none mb-2">{plan.name}</h4>
                   <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">{plan.exerciseIds.length} Movements</p>
                 </div>
                 <button onClick={() => deletePlan(plan.id)} className="text-zinc-700 hover:text-red-500 transition-colors p-2">
                   <Trash2 className="w-5 h-5" />
                 </button>
               </div>

               <div className="space-y-2 relative z-10">
                 {plan.exerciseIds.slice(0, 5).map(id => {
                   const ex = INITIAL_EXERCISES.find(e => e.id === id);
                   return (
                     <div key={id} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
                       <div className="w-1 h-1 bg-red-600 rounded-full" />
                       <span className="text-sm font-medium text-zinc-300">{ex?.name}</span>
                       <span className="ml-auto text-[8px] font-black text-zinc-600 uppercase tracking-tighter">{ex?.category}</span>
                     </div>
                   );
                 })}
                 {plan.exerciseIds.length > 5 && (
                   <p className="text-[10px] font-bold text-zinc-600 uppercase pt-2">+{plan.exerciseIds.length - 5} MORE</p>
                 )}
               </div>

               <button className="w-full mt-8 bg-white/5 group-hover:bg-red-600 group-hover:text-white transition-all py-4 rounded-xl font-black text-xs uppercase tracking-widest text-zinc-400">
                 VIEW DETAILS
               </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Workouts;
