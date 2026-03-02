import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Package, Search, X, Zap, Brain, ShieldAlert, CheckCircle2, ArrowRight } from 'lucide-react';
import { FOOD_DATABASE } from '../constants';
import { FoodItem } from '../types';

const Scanner: React.FC = () => {
  const [mode, setMode] = useState<'meal' | 'barcode'>('meal');
  const [isSupermarketMode, setIsSupermarketMode] = useState(false);
  const [isKidsMode, setIsKidsMode] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState<FoodItem | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isScanning) {
      const timer = setTimeout(() => {
        // Mock scan result
        const result = mode === 'barcode' ? FOOD_DATABASE[0] : FOOD_DATABASE[1];
        setScannedResult(result);
        setIsScanning(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isScanning, mode]);

  const startScan = () => {
    setIsScanning(true);
    setScannedResult(null);
  };

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <h2 className="text-xl font-black uppercase tracking-widest italic">Smart<span className="text-neon-pink">Scan</span></h2>
        <div className="flex glass rounded-full p-1">
          <button 
            onClick={() => setMode('meal')}
            className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${mode === 'meal' ? 'bg-neon-cyan text-bg-deep shadow-[0_0_10px_#00ffea]' : 'text-white/60'}`}
          >
            Meal
          </button>
          <button 
            onClick={() => setMode('barcode')}
            className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${mode === 'barcode' ? 'bg-neon-pink text-bg-deep shadow-[0_0_10px_#ff0090]' : 'text-white/60'}`}
          >
            Barcode
          </button>
        </div>
      </header>

      {/* Mode Toggles */}
      <div className="flex gap-2">
        <button 
          onClick={() => setIsSupermarketMode(!isSupermarketMode)}
          className={`flex-1 py-2 rounded-xl text-[8px] font-black uppercase tracking-widest border transition-all ${isSupermarketMode ? 'bg-neon-green/20 border-neon-green text-neon-green' : 'glass border-white/10 text-white/40'}`}
        >
          Supermarket Mode
        </button>
        <button 
          onClick={() => setIsKidsMode(!isKidsMode)}
          className={`flex-1 py-2 rounded-xl text-[8px] font-black uppercase tracking-widest border transition-all ${isKidsMode ? 'bg-neon-orange/20 border-neon-orange text-neon-orange' : 'glass border-white/10 text-white/40'}`}
        >
          Kids Safety Mode
        </button>
      </div>

      {/* Viewfinder */}
      <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border-2 border-white/10 glass">
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <Camera size={48} className="text-white/20" />
        </div>

        {/* Scan Overlay */}
        <AnimatePresence>
          {isScanning && (
            <motion.div 
              className="absolute inset-0 z-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Corner Brackets */}
              <div className="absolute top-10 left-10 w-12 h-12 border-t-4 border-l-4 border-neon-cyan rounded-tl-xl shadow-[-4px_-4px_15px_rgba(0,255,234,0.5)]" />
              <div className="absolute top-10 right-10 w-12 h-12 border-t-4 border-r-4 border-neon-cyan rounded-tr-xl shadow-[4px_-4px_15px_rgba(0,255,234,0.5)]" />
              <div className="absolute bottom-10 left-10 w-12 h-12 border-b-4 border-l-4 border-neon-cyan rounded-bl-xl shadow-[-4px_4px_15px_rgba(0,255,234,0.5)]" />
              <div className="absolute bottom-10 right-10 w-12 h-12 border-b-4 border-r-4 border-neon-cyan rounded-br-xl shadow-[4px_4px_15px_rgba(0,255,234,0.5)]" />

              {/* Laser Line */}
              <motion.div 
                className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-neon-cyan to-transparent shadow-[0_0_15px_#00ffea]"
                animate={{ top: ['20%', '80%', '20%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-neon-cyan animate-pulse">Analyzing Metabolic Data...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scan Button */}
        {!isScanning && !scannedResult && (
          <button 
            onClick={startScan}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full gradient-plasma p-1 shadow-[0_0_30px_rgba(255,0,144,0.5)] active:scale-95 transition-transform"
          >
            <div className="w-full h-full rounded-full bg-bg-deep flex items-center justify-center">
              <Zap size={32} className="text-white" />
            </div>
          </button>
        )}
      </div>

      {/* Results Card */}
      <AnimatePresence>
        {scannedResult && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="glass p-6 rounded-3xl space-y-4 border-2 border-neon-cyan/30"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-black tracking-tight">{scannedResult.name}</h3>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">{scannedResult.brand || 'Fresh Produce'}</p>
              </div>
              <div className={`text-3xl font-black ${scannedResult.score > 50 ? 'text-neon-green' : 'text-neon-red'}`}>
                {scannedResult.score}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white/5 p-3 rounded-2xl text-center">
                <p className="text-[8px] font-bold uppercase text-white/40 mb-1">GL Score</p>
                <p className={`text-sm font-black ${scannedResult.gl < 20 ? 'text-neon-green' : 'text-neon-red'}`}>{scannedResult.gl}</p>
              </div>
              <div className="bg-white/5 p-3 rounded-2xl text-center">
                <p className="text-[8px] font-bold uppercase text-white/40 mb-1">Mood</p>
                <p className="text-sm font-black text-neon-cyan">{scannedResult.moodImpact > 0 ? `+${scannedResult.moodImpact}` : scannedResult.moodImpact}</p>
              </div>
              <div className="bg-white/5 p-3 rounded-2xl text-center">
                <p className="text-[8px] font-bold uppercase text-white/40 mb-1">Gut</p>
                <p className="text-sm font-black text-neon-purple">{scannedResult.gutImpact > 0 ? `+${scannedResult.gutImpact}` : scannedResult.gutImpact}</p>
              </div>
            </div>

            {scannedResult.category === 'UPF' && (
              <div className="bg-neon-red/10 border border-neon-red/20 p-4 rounded-2xl flex gap-3">
                <ShieldAlert className="text-neon-red shrink-0" size={20} />
                <div>
                  <p className="text-[10px] font-black uppercase text-neon-red tracking-widest">UPF Alert</p>
                  <p className="text-xs text-white/80 leading-relaxed">Ultra-processed food detected. High risk of insulin spike and gut inflammation.</p>
                </div>
              </div>
            )}

            <button className="w-full py-4 rounded-2xl gradient-arctic text-bg-deep font-black uppercase tracking-widest flex items-center justify-center gap-2">
              Log to Diary <ArrowRight size={18} />
            </button>

            {isSupermarketMode && (
              <div className="pt-4 border-t border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/60">Basket Health</p>
                  <p className="text-xs font-black text-neon-green">62/100</p>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-neon-green w-[62%]" />
                </div>
                <p className="text-[8px] text-white/40 mt-2 italic">"You avoided 3 high-GL products today!"</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Scanner;
