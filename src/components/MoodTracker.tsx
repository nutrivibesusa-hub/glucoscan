import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Brain, TrendingUp, Calendar, Info } from 'lucide-react';
import { Mood } from '../types';

const MoodTracker: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);

  const moods: { id: Mood; emoji: string; color: string }[] = [
    { id: 'Happy', emoji: '😊', color: 'neon-yellow' },
    { id: 'Calm', emoji: '😌', color: 'neon-cyan' },
    { id: 'Energised', emoji: '⚡', color: 'neon-green' },
    { id: 'Focused', emoji: '🎯', color: 'neon-purple' } as any, // Added Focused as per Bible
    { id: 'Anxious', emoji: '😰', color: 'neon-orange' },
    { id: 'Stressed', emoji: '😫', color: 'neon-red' },
    { id: 'Low', emoji: '😔', color: 'neon-blue' },
    { id: 'Fatigue', emoji: '😴', color: 'neon-pink' },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-xl font-black uppercase tracking-widest italic">Mood<span className="text-neon-purple">Tracker</span></h2>
        <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mt-1">Connect your gut to your mind</p>
      </header>

      {/* Mood Selector Grid */}
      <section className="grid grid-cols-4 gap-3">
        {moods.map((mood) => (
          <button
            key={mood.id}
            onClick={() => setSelectedMood(mood.id)}
            className={`aspect-square rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-300 ${
              selectedMood === mood.id 
                ? `bg-${mood.color}/20 border-2 border-${mood.color} shadow-[0_0_15px_rgba(var(--color-${mood.color}),0.4)]` 
                : 'glass border-transparent'
            }`}
          >
            <span className="text-2xl">{mood.emoji}</span>
            <span className="text-[8px] font-black uppercase tracking-tighter">{mood.id}</span>
          </button>
        ))}
      </section>

      {/* Mood Chart */}
      <section className="glass p-6 rounded-3xl space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
            <TrendingUp size={14} className="text-neon-cyan" /> 7-Day Trend
          </h3>
          <Calendar size={14} className="text-white/40" />
        </div>
        
        <div className="h-32 flex items-end justify-between gap-2 px-2">
          {[40, 65, 45, 80, 55, 70, 85].map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${val}%` }}
                className={`w-full rounded-t-lg ${i === 6 ? 'gradient-plasma shadow-[0_0_10px_#ff0090]' : 'bg-white/10'}`}
              />
              <span className="text-[8px] font-bold text-white/40">MTWTFSS'[i]</span>
            </div>
          ))}
        </div>
      </section>

      {/* Food Impact Log */}
      <section className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest">Mood-Food Correlation</h3>
        <div className="space-y-3">
          <ImpactItem name="Banana" impact="+8" reason="Tryptophan, Serotonin" color="neon-yellow" />
          <ImpactItem name="Rohu Fish Curry" impact="+9" reason="Omega-3, Anti-anxiety" color="neon-cyan" />
          <ImpactItem name="Packaged Juice" impact="-5" reason="Sugar Spike, Anxiety↑" color="neon-red" />
        </div>
      </section>
    </div>
  );
};

const ImpactItem = ({ name, impact, reason, color }: any) => (
  <div className="glass p-4 rounded-2xl flex justify-between items-center">
    <div>
      <h4 className="font-bold text-sm">{name}</h4>
      <p className="text-[10px] text-white/40 font-medium">{reason}</p>
    </div>
    <div className={`text-sm font-black text-${color}`}>{impact}</div>
  </div>
);

export default MoodTracker;
