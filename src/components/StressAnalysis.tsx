import React from 'react';
import { motion } from 'motion/react';
import { Activity, Wind, Footprints, Moon, ShieldCheck } from 'lucide-react';

const StressAnalysis: React.FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-xl font-black uppercase tracking-widest italic">Stress<span className="text-neon-orange">& Gut</span></h2>
        <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mt-1">Real-time cortisol & vagus monitoring</p>
      </header>

      {/* Stress Meter */}
      <section className="glass p-6 rounded-3xl text-center space-y-4">
        <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
          <svg className="w-full h-full -rotate-90">
            <circle cx="96" cy="96" r="80" fill="none" stroke="currentColor" strokeWidth="12" className="text-white/5" />
            <motion.circle 
              cx="96" cy="96" r="80" fill="none" stroke="currentColor" strokeWidth="12" 
              strokeDasharray="502"
              initial={{ strokeDashoffset: 502 }}
              animate={{ strokeDashoffset: 502 * (1 - 0.35) }}
              className="text-neon-orange drop-shadow-[0_0_8px_#ff6600]"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-4xl font-black tracking-tighter">Low</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Cortisol Level</p>
          </div>
        </div>
      </section>

      {/* Gut-Stress Heatmap */}
      <section className="glass p-6 rounded-3xl space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest">4-Week Gut-Stress Heatmap</h3>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 28 }).map((_, i) => {
            const colors = ['bg-neon-green', 'bg-neon-yellow', 'bg-neon-orange', 'bg-neon-red'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            return (
              <div key={i} className={`aspect-square rounded-sm ${randomColor} opacity-40 hover:opacity-100 transition-opacity cursor-help`} />
            );
          })}
        </div>
        <p className="text-[10px] text-white/40 italic">"Stress peaks Tue–Thu correlate with gut symptoms"</p>
      </section>

      {/* Vagus Nerve Hacks */}
      <section className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest">Gut-Healing Protocols</h3>
        <div className="grid grid-cols-1 gap-3">
          <ProtocolItem icon={Wind} title="4-7-8 Breathing" desc="Vagus nerve stimulation to calm gut-brain axis" color="neon-cyan" />
          <ProtocolItem icon={Footprints} title="Post-meal Walk" desc="Lowers blood sugar 28%, reduces bloating" color="neon-green" />
          <ProtocolItem icon={Moon} title="Sleep Window" desc="10PM–6AM: Gut repairs lining during deep sleep" color="neon-purple" />
          <ProtocolItem icon={ShieldCheck} title="Ashwagandha" desc="KSM-66: Cortisol ↓27% in 60 days" color="neon-yellow" />
        </div>
      </section>
    </div>
  );
};

const ProtocolItem = ({ icon: Icon, title, desc, color }: any) => (
  <div className="glass p-4 rounded-2xl flex gap-4 items-center">
    <div className={`w-12 h-12 rounded-xl bg-${color}/10 flex items-center justify-center shrink-0`}>
      <Icon size={24} className={`text-${color}`} />
    </div>
    <div>
      <h4 className="font-bold text-sm">{title}</h4>
      <p className="text-[10px] text-white/60 leading-tight">{desc}</p>
    </div>
  </div>
);

export default StressAnalysis;
