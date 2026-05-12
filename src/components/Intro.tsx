import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Shield } from 'lucide-react';

export const Intro = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 5000; // 5 seconds
    const interval = 50;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] bg-[#0F0F0F] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary opacity-10 blur-[120px] rounded-full"></div>
      
      {/* Lightning Bolt Background Decor */}
      <motion.div 
        animate={{ 
          opacity: [0.1, 0.4, 0.1, 0.8, 0.2],
          scale: [1, 1.1, 1, 1.05, 1]
        }}
        transition={{ duration: 0.2, repeat: Infinity, repeatType: "mirror", repeatDelay: 1.5 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <Zap size={800} strokeWidth={0.5} className="text-brand-primary opacity-5 rotate-12" />
      </motion.div>

      {/* Main Branding */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <img 
            src="https://i.postimg.cc/bN9RdkZG/Chat-GPT-Image-12-05-2026-18-33-46.png" 
            alt="TSL SOLUÇÕES" 
            className="h-48 md:h-72 drop-shadow-[0_0_30px_rgba(255,215,0,0.4)] mix-blend-screen"
          />
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-white font-black text-2xl md:text-3xl uppercase tracking-[0.3em] mb-2">
            TSL <span className="text-brand-primary">SOLUÇÕES</span>
          </h2>
          <p className="text-gray-500 font-bold text-xs uppercase tracking-[0.4em]">
            Proteção Contra Descargas Elétricas
          </p>
        </motion.div>
      </div>

      {/* Loading Progress Section */}
      <div className="absolute bottom-24 w-full max-w-md px-12 flex flex-col items-center">
        <div className="flex justify-between w-full mb-4 px-2">
          <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest italic">Iniciando Sistemas de Proteção</span>
          <span className="text-[10px] font-black text-brand-primary uppercase tracking-widest">{Math.round(progress)}%</span>
        </div>
        
        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden border border-white/5">
          <motion.div 
            className="h-full bg-brand-primary shadow-[0_0_15px_rgba(255,215,0,0.6)]"
            style={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>

        <div className="mt-8 flex gap-3 text-gray-700">
           <Zap size={14} className={progress > 30 ? 'text-brand-primary' : ''} />
           <Shield size={14} className={progress > 60 ? 'text-brand-primary' : ''} />
           <div className={`w-3 h-3 rounded-full border border-current ${progress > 90 ? 'text-brand-primary bg-brand-primary' : ''}`} />
        </div>
      </div>

      {/* Floating Particle Effect */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: window.innerHeight + 10,
            opacity: 0 
          }}
          animate={{ 
            y: -10,
            opacity: [0, 0.5, 0]
          }}
          transition={{ 
            duration: 2 + Math.random() * 4, 
            repeat: Infinity,
            delay: Math.random() * 5
          }}
          className="absolute w-1 h-1 bg-brand-primary rounded-full blur-[1px]"
        />
      ))}
    </motion.div>
  );
};
