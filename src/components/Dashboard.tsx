import React from 'react';
import { motion } from 'motion/react';
import { Zap, Brain, Droplets, Flame, TrendingUp } from 'lucide-react';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black tracking-tighter uppercase italic">
            Gluco<span className="text-neon-cyan">Scan</span>
          </h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-bold">
            Metabolic AI • Brain & Gut
          </p>
        </div>
        <div className="w-10 h-10 rounded-full gradient-plasma p-[2px]">
          <div className="w-full h-full rounded-full bg-bg-deep flex items-center justify-center overflow-hidden">
            <img src="https://picsum.photos/seed/user/100/100" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      {/* Gut-Brain Score Hero */}
      <section className="relative aspect-square flex items-center justify-center">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Animated Rings */}
          <div className="w-64 h-64 rounded-full border-4 border-white/5 relative">
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-neon-purple border-t-transparent shadow-[0_0_20px_rgba(191,0,255,0.4)]"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-4 rounded-full border-4 border-neon-cyan border-b-transparent shadow-[0_0_20px_rgba(0,255,234,0.4)]"
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-8 rounded-full border-4 border-neon-green border-l-transparent shadow-[0_0_20px_rgba(57,255,20,0.4)]"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </div>
        
        <div className="text-center z-10">
          <motion.h2 
            className="text-7xl font-black tracking-tighter gradient-arctic bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(0,255,234,0.5)]"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            82
          </motion.h2>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/60">Gut-Brain Score</p>
          <div className="mt-2 px-3 py-1 glass rounded-full inline-block">
            <span className="text-[10px] font-bold text-neon-green uppercase tracking-widest">Optimized</span>
          </div>
        </div>
      </section>

      {/* Quick Stats Grid */}
      <section className="grid grid-cols-2 gap-4">
        <StatCard icon={Brain} label="Serotonin" value="74%" color="neon-cyan" onClick={() => (window as any).setActiveTab('meal-plan')} />
        <StatCard icon={Zap} label="Stress" value="Low" color="neon-purple" onClick={() => (window as any).setActiveTab('stress')} />
        <StatCard icon={TrendingUp} label="Streak" value="14 Days" color="neon-yellow" />
        <StatCard icon={Droplets} label="Hydration" value="1.8L" color="neon-blue" />
      </section>

      {/* Recent Meals */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h3 className="text-sm font-black uppercase tracking-widest">Today's Log</h3>
          <span className="text-[10px] text-white/40 font-bold uppercase">View All</span>
        </div>
        
        <div className="space-y-3">
          <MealItem name="Ragi Porridge" time="08:30 AM" score={82} mood="+8" tags={['High Tryptophan', 'Gut Friendly']} />
          <MealItem name="Masoor Dal + Rice" time="01:15 PM" score={72} mood="+7" tags={['Prebiotic Fiber']} />
        </div>
      </section>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, color, onClick }: any) => (
  <button onClick={onClick} className="glass p-4 rounded-2xl relative overflow-hidden group text-left w-full">
    <div className={`absolute top-0 right-0 w-12 h-12 -mr-4 -mt-4 rounded-full bg-${color}/10 blur-xl group-hover:scale-150 transition-transform duration-500`} />
    <Icon size={18} className={`text-${color} mb-2`} />
    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">{label}</p>
    <p className="text-xl font-black tracking-tight">{value}</p>
  </button>
);

const MealItem = ({ name, time, score, mood, tags }: any) => (
  <div className="glass p-4 rounded-2xl flex items-center gap-4">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg ${score > 70 ? 'bg-neon-green/20 text-neon-green' : 'bg-neon-red/20 text-neon-red'}`}>
      {score}
    </div>
    <div className="flex-1">
      <div className="flex justify-between items-start">
        <h4 className="font-bold text-sm">{name}</h4>
        <span className="text-neon-cyan font-black text-xs">{mood}</span>
      </div>
      <p className="text-[10px] text-white/40 font-medium mb-2">{time}</p>
      <div className="flex gap-2">
        {tags.map((tag: string) => (
          <span key={tag} className="text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 bg-white/5 rounded-full border border-white/10">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export default Dashboard;
