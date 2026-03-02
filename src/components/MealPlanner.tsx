import React from 'react';
import { motion } from 'motion/react';
import { Utensils, Info, CheckCircle2 } from 'lucide-react';

const MealPlanner: React.FC = () => {
  const meals = [
    {
      type: 'BREAKFAST',
      name: 'Ragi Porridge + Almonds',
      stats: 'Tryptophan 320mg | Magnesium 86mg',
      reason: 'Finger millet = calcium + tryptophan',
      color: 'neon-purple'
    },
    {
      type: 'LUNCH',
      name: 'Rajma Chawal + Dahi',
      stats: 'Probiotics Live | Prebiotic Fibre',
      reason: 'Kidney beans = prebiotic; Curd = live cultures',
      color: 'neon-cyan'
    },
    {
      type: 'SNACK',
      name: 'Walnuts + Turmeric Milk',
      stats: 'Omega-3 2.5g | BDNF Boost',
      reason: 'Curcumin increases BDNF brain growth factor',
      color: 'neon-yellow'
    },
    {
      type: 'DINNER',
      name: 'Palak Paneer + Jowar Roti',
      stats: 'Sleep Support | High Protein',
      reason: 'Spinach magnesium = serotonin + sleep',
      color: 'neon-green'
    }
  ];

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-xl font-black uppercase tracking-widest italic">Serotonin<span className="text-neon-cyan">Plan</span></h2>
        <div className="mt-4 glass p-4 rounded-2xl border-l-4 border-neon-cyan">
          <p className="text-xs font-medium italic text-white/80">"Your gut produces 95% of your serotonin. Feed it right."</p>
        </div>
      </header>

      <section className="space-y-4">
        {meals.map((meal, i) => (
          <motion.div
            key={meal.type}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-5 rounded-3xl relative overflow-hidden group"
          >
            <div className={`absolute top-0 left-0 w-1 h-full bg-${meal.color}`} />
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[10px] font-black uppercase tracking-[0.2em] text-${meal.color}`}>{meal.type}</span>
              <CheckCircle2 size={16} className="text-white/10 group-hover:text-neon-green transition-colors" />
            </div>
            <h3 className="text-lg font-black tracking-tight mb-1">{meal.name}</h3>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-3">{meal.stats}</p>
            <div className="flex gap-2 items-start bg-white/5 p-3 rounded-xl">
              <Info size={14} className={`text-${meal.color} shrink-0 mt-0.5`} />
              <p className="text-[10px] leading-relaxed text-white/60">{meal.reason}</p>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
};

export default MealPlanner;
