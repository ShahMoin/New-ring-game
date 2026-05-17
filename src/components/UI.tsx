import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../hooks/useStore';
import { LEVELS } from '../constants';
import { RefreshCw, ArrowRight, MousePointer2, MoveUp, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useEffect } from 'react';

export function UI() {
  const currentLevelIndex = useStore(state => state.currentLevelIndex);
  const moves = useStore(state => state.moves);
  const isGameWon = useStore(state => state.isGameWon);
  const nextLevel = useStore(state => state.nextLevel);
  const resetLevel = useStore(state => state.resetLevel);

  useEffect(() => {
    if (isGameWon) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff4b2b', '#2b91ff', '#2bff8d', '#ffd02b']
      });
    }
  }, [isGameWon]);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8 font-sans">
      {/* Top HUD */}
      <header className="flex justify-between items-start z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-1 pointer-events-auto"
        >
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Current Challenge</div>
          <div className="text-4xl font-black text-slate-900 tracking-tighter">LEVEL 0{currentLevelIndex + 1}</div>
          <div className="w-32 h-1.5 bg-slate-300 rounded-full mt-2 overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${((currentLevelIndex + 1) / LEVELS.length) * 100}%` }}
              className="h-full bg-indigo-500 rounded-full"
            />
          </div>
        </motion.div>

        <div className="flex gap-4 pointer-events-auto">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/60 backdrop-blur-md px-6 py-3 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-white/60 text-center"
          >
            <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Moves</div>
            <div className="text-xl font-mono font-bold text-slate-700 leading-none mt-1">{moves}</div>
          </motion.div>

          <motion.button 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={resetLevel}
            className="bg-slate-900 text-white p-4 rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all group pointer-events-auto"
          >
            <RefreshCw className="w-6 h-6 group-active:rotate-180 transition-transform duration-500" />
          </motion.button>
        </div>
      </header>

      {/* Bottom Controls */}
      <footer className="flex flex-col items-center gap-6 z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex bg-white/40 backdrop-blur-xl p-2 rounded-3xl border border-white/60 shadow-xl pointer-events-auto"
        >
          <button className="px-8 py-3 rounded-2xl bg-white shadow-sm text-slate-800 font-bold text-sm flex items-center gap-2 hover:bg-slate-50 transition-colors uppercase tracking-tight">
            <MousePointer2 className="w-4 h-4 text-indigo-500" />
            Drag XZ
          </button>
          <button className="px-8 py-3 rounded-2xl text-slate-500 font-bold text-sm flex items-center gap-2 hover:text-slate-800 transition-colors uppercase tracking-tight">
            <MoveUp className="w-4 h-4" />
            Scroll Y
          </button>
          <button className="px-8 py-3 rounded-2xl text-slate-400 font-bold text-[10px] flex items-center gap-2 uppercase tracking-tight italic">
            Shift/Alt for Rotation
          </button>
        </motion.div>

        <div className="flex flex-col items-center">
            <div className="text-[10px] uppercase font-bold text-slate-400 mb-2 tracking-widest">Progress</div>
            <div className="flex gap-2">
                {LEVELS.map((_, idx) => (
                    <div 
                        key={idx} 
                        className={`w-3 h-3 rounded-full transition-all duration-500 ${
                            idx < currentLevelIndex ? 'bg-emerald-500 scale-110' : 
                            idx === currentLevelIndex ? 'bg-indigo-500 shadow-[0_0_10px_rgba(79,70,229,0.5)] scale-125' : 
                            'bg-slate-300'
                        }`} 
                    />
                ))}
            </div>
        </div>
      </footer>

      {/* Win Modal */}
      <AnimatePresence>
        {isGameWon && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-lg pointer-events-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="bg-[#111] p-12 rounded-[2.5rem] border border-white/10 text-center shadow-2xl max-w-sm w-full mx-4"
            >
              <div className="inline-flex p-4 bg-yellow-500/20 rounded-full mb-6">
                <Trophy className="w-12 h-12 text-yellow-500" />
              </div>
              <h2 className="text-4xl font-display font-bold text-white mb-2 uppercase tracking-tighter">
                Level Complete!
              </h2>
              <p className="text-white/40 mb-10 text-sm tracking-wide">
                You successfully aligned all rings in {moves} moves.
              </p>
              
              <div className="space-y-3">
                <button 
                  onClick={nextLevel}
                  className="w-full bg-white text-black font-bold py-5 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/90 transition-colors"
                >
                  NEXT LEVEL <ArrowRight className="w-5 h-5" />
                </button>
                <button 
                  onClick={resetLevel}
                  className="w-full bg-white/5 text-white/70 font-semibold py-4 rounded-2xl hover:bg-white/10 transition-colors text-sm"
                >
                  REPLAY
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
