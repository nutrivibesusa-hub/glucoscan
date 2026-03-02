import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Scan, Brain, Activity, BookOpen, User } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'scan', icon: Scan, label: 'Scan' },
    { id: 'mood', icon: Brain, label: 'Mood' },
    { id: 'stress', icon: Activity, label: 'Stress' },
    { id: 'science', icon: BookOpen, label: 'Science' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-bg-phone shadow-2xl relative overflow-hidden">
      {/* Mesh Background */}
      <div className="mesh-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24 px-4 pt-6 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md glass border-t border-white/10 px-6 py-4 flex justify-between items-center z-50">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex flex-col items-center gap-1 transition-all duration-300 ${
                isActive ? 'text-neon-cyan' : 'text-white/40 hover:text-white/60'
              }`}
            >
              <Icon size={24} className={isActive ? 'drop-shadow-[0_0_8px_rgba(0,255,234,0.6)]' : ''} />
              <span className="text-[10px] font-bold uppercase tracking-widest">{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="nav-glow"
                  className="absolute -top-2 w-8 h-1 bg-neon-cyan rounded-full shadow-[0_0_10px_#00ffea]"
                />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Layout;
