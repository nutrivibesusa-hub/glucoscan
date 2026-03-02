import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Brain, Zap, ShieldCheck, Info } from 'lucide-react';

const Science: React.FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-xl font-black uppercase tracking-widest italic">The<span className="text-neon-purple">Science</span></h2>
        <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mt-1">Nutritional Psychiatry & Metabolic Health</p>
      </header>

      {/* Brain Energy Theory */}
      <section className="glass p-6 rounded-3xl space-y-4 border-l-4 border-neon-purple">
        <div className="flex items-center gap-3">
          <Zap className="text-neon-purple" size={24} />
          <h3 className="text-sm font-black uppercase tracking-widest">Brain Energy Theory</h3>
        </div>
        <p className="text-xs text-white/80 leading-relaxed">
          Mental illnesses are NOT just "chemical imbalances." They are <span className="text-neon-purple font-bold">METABOLIC DISORDERS</span> of the brain. Mitochondria regulate neurotransmitters and manage inflammation.
        </p>
      </section>

      {/* Psychobiotics */}
      <section className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest">Psychobiotics Guide</h3>
        <div className="space-y-3">
          <ScienceCard 
            title="L. rhamnosus" 
            benefit="Reduces cortisol, GABA↑" 
            source="Dahi / Curd" 
            color="neon-cyan" 
          />
          <ScienceCard 
            title="B. longum" 
            benefit="Lowers anxiety, Cortisol↓" 
            source="Kefir, aged dahi" 
            color="neon-blue" 
          />
          <ScienceCard 
            title="L. helveticus" 
            benefit="Reduces depression, Mood↑" 
            source="Idli / Dosa batter" 
            color="neon-green" 
          />
        </div>
      </section>

      {/* Key Nutrients */}
      <section className="glass p-6 rounded-3xl space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest">Mood Nutrients</h3>
        <div className="grid grid-cols-2 gap-4">
          <NutrientItem name="Tryptophan" source="Ragi, Paneer" />
          <NutrientItem name="Omega-3" source="Fish, Walnuts" />
          <NutrientItem name="Magnesium" source="Palak, Almonds" />
          <NutrientItem name="B12" source="Dahi, Eggs" />
        </div>
      </section>
    </div>
  );
};

const ScienceCard = ({ title, benefit, source, color }: any) => (
  <div className="glass p-4 rounded-2xl relative overflow-hidden">
    <div className={`absolute top-0 left-0 w-1 h-full bg-${color}`} />
    <h4 className="font-bold text-sm mb-1">{title}</h4>
    <p className="text-[10px] text-white/60 mb-2">{benefit}</p>
    <div className="flex items-center gap-2 text-[10px] font-bold text-neon-cyan uppercase tracking-widest">
      <Info size={12} /> Source: {source}
    </div>
  </div>
);

const NutrientItem = ({ name, source }: any) => (
  <div className="bg-white/5 p-3 rounded-xl">
    <p className="text-[10px] font-black uppercase tracking-widest text-neon-yellow mb-1">{name}</p>
    <p className="text-[9px] text-white/40 font-bold">{source}</p>
  </div>
);

export default Science;
