import React from 'react';
import { motion } from 'motion/react';
import { User, Settings, Shield, Bell, Globe, Watch, FileText, LogOut, Award, ChevronRight } from 'lucide-react';

const Profile: React.FC = () => {
  const badges = [
    { name: 'Gut Guru', icon: Award, color: 'neon-green' },
    { name: '14-Day Streak', icon: Award, color: 'neon-yellow' },
    { name: 'Serotonin Pro', icon: Award, color: 'neon-cyan' },
  ];

  return (
    <div className="space-y-6 pb-12">
      <header className="text-center space-y-4">
        <div className="relative inline-block">
          <div className="w-24 h-24 rounded-full gradient-plasma p-1 shadow-[0_0_20px_rgba(255,0,144,0.4)]">
            <div className="w-full h-full rounded-full bg-bg-deep overflow-hidden">
              <img src="https://picsum.photos/seed/user/200/200" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="absolute bottom-0 right-0 w-8 h-8 bg-neon-green rounded-full border-4 border-bg-deep flex items-center justify-center">
            <Shield size={14} className="text-bg-deep" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-black tracking-tight">Arjun Sharma</h2>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Metabolic Pro • Level 12</p>
        </div>
      </header>

      {/* Badges */}
      <section className="flex justify-center gap-4">
        {badges.map((badge) => (
          <div key={badge.name} className="flex flex-col items-center gap-1">
            <div className={`w-12 h-12 rounded-2xl glass flex items-center justify-center text-${badge.color} shadow-[0_0_10px_rgba(var(--color-${badge.color}),0.2)]`}>
              <badge.icon size={20} />
            </div>
            <span className="text-[8px] font-bold uppercase tracking-tighter text-white/60">{badge.name}</span>
          </div>
        ))}
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-3 gap-3">
        <div className="glass p-3 rounded-2xl text-center">
          <p className="text-[8px] font-bold uppercase text-white/40 mb-1">Avg Score</p>
          <p className="text-lg font-black text-neon-cyan">78</p>
        </div>
        <div className="glass p-3 rounded-2xl text-center">
          <p className="text-[8px] font-bold uppercase text-white/40 mb-1">Streak</p>
          <p className="text-lg font-black text-neon-yellow">14</p>
        </div>
        <div className="glass p-3 rounded-2xl text-center">
          <p className="text-[8px] font-bold uppercase text-white/40 mb-1">Meals</p>
          <p className="text-lg font-black text-neon-green">142</p>
        </div>
      </section>

      {/* Settings Groups */}
      <section className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest px-2">Health & Sync</h3>
        <div className="glass rounded-3xl overflow-hidden divide-y divide-white/5">
          <MenuLink icon={FileText} title="Share with Doctor" sub="Export PDF metabolic report" color="neon-cyan" />
          <MenuLink icon={Watch} title="Connect Wearable" sub="Sync Apple Health / Google Fit" color="neon-purple" />
          <MenuLink icon={Globe} title="Language" sub="English / हिंदी / தமிழ் / తెలుగు" color="neon-green" />
        </div>

        <h3 className="text-xs font-black uppercase tracking-widest px-2 mt-6">Preferences</h3>
        <div className="glass rounded-3xl overflow-hidden divide-y divide-white/5">
          <MenuLink icon={Bell} title="Meal Reminders" sub="3x daily notifications" color="neon-yellow" />
          <MenuLink icon={Settings} title="Dietary Preference" sub="Vegetarian / Vegan / Non-veg" color="neon-orange" />
          <MenuLink icon={Shield} title="Health Conditions" sub="Anxiety, IBS, Depression" color="neon-blue" />
        </div>

        <button className="w-full py-4 rounded-2xl bg-neon-red/10 text-neon-red font-black uppercase tracking-widest flex items-center justify-center gap-2 mt-4">
          <LogOut size={18} /> Log Out
        </button>
      </section>
    </div>
  );
};

const MenuLink = ({ icon: Icon, title, sub, color }: any) => (
  <button className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors text-left group">
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-xl bg-${color}/10 flex items-center justify-center`}>
        <Icon size={20} className={`text-${color}`} />
      </div>
      <div>
        <h4 className="font-bold text-sm">{title}</h4>
        <p className="text-[10px] text-white/40 font-medium">{sub}</p>
      </div>
    </div>
    <ChevronRight size={16} className="text-white/20 group-hover:text-white/40 transition-colors" />
  </button>
);

export default Profile;
