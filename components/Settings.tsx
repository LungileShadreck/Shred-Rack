
import React from 'react';
import { Trash2, ShieldAlert, Info, Database } from 'lucide-react';

interface Props {
  clearData: () => void;
}

const Settings: React.FC<Props> = ({ clearData }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-sm font-black text-zinc-500 uppercase tracking-[0.2em] mb-2">Systems Config</h2>
        <h3 className="text-3xl font-extrabold text-white">App Operations</h3>
      </header>

      <section className="space-y-6">
        <div className="bg-card p-8 rounded-3xl border border-white/5 space-y-4">
          <div className="flex items-center gap-3 mb-2">
             <Database className="w-5 h-5 text-zinc-400" />
             <h4 className="text-sm font-bold uppercase tracking-widest">Data Management</h4>
          </div>
          <p className="text-sm text-zinc-500 leading-relaxed">
            Shred-Rack is built for local privacy. All logs, workout plans, and personal identifiers are stored exclusively on this device. Clearing your browser cache or site data will result in permanent loss of progress.
          </p>
          <div className="pt-4">
            <button 
              onClick={clearData}
              className="flex items-center gap-2 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white px-6 py-4 rounded-2xl transition-all font-black text-xs uppercase tracking-widest"
            >
              <Trash2 className="w-5 h-5" />
              Wipe All Intelligence Data
            </button>
          </div>
        </div>

        <div className="bg-card p-8 rounded-3xl border border-white/5 space-y-4">
          <div className="flex items-center gap-3 mb-2">
             <ShieldAlert className="w-5 h-5 text-zinc-400" />
             <h4 className="text-sm font-bold uppercase tracking-widest">Identity Protocol</h4>
          </div>
          <p className="text-sm text-zinc-500 leading-relaxed italic">
            "Execution is the only language your future self respects. Show up. Do the work. Prove yourself right."
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
             <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <p className="text-[10px] font-black uppercase text-zinc-500 mb-1">Babose</p>
                <p className="text-xs text-zinc-300">Direct, personal guidance for the developing mind.</p>
             </div>
             <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <p className="text-[10px] font-black uppercase text-zinc-500 mb-1">Shadreck</p>
                <p className="text-xs text-zinc-300">Serious, integrity-based accountability for the core.</p>
             </div>
             <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <p className="text-[10px] font-black uppercase text-zinc-500 mb-1">Boss</p>
                <p className="text-xs text-zinc-300">Aggressive motivation for when the will falters.</p>
             </div>
          </div>
        </div>

        <div className="bg-zinc-900/20 p-8 rounded-3xl border border-dashed border-white/5 flex items-start gap-4">
           <Info className="w-6 h-6 text-zinc-600 shrink-0" />
           <div>
             <h5 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-1">Offline Capability</h5>
             <p className="text-xs text-zinc-600">Shred-Rack runs entirely offline. Bookmark this page to your home screen for a premium, PWA-like experience without the bloat.</p>
           </div>
        </div>
      </section>
      
      <footer className="pt-12 text-center">
        <p className="text-[10px] font-black text-zinc-800 uppercase tracking-[0.5em]">SHRED-RACK V1.0 // NO LIMITS</p>
      </footer>
    </div>
  );
};

export default Settings;
