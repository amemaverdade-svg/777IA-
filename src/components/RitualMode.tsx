import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, Wind, Eye, Heart, CheckCircle2 } from 'lucide-react';

const PHASES = [
  { id: 1, name: 'Calibração Basal', duration: 300, icon: Wind, description: 'Observação sem julgamento. Respiração natural.' },
  { id: 2, name: 'Dissolução do Narrador', duration: 600, icon: Eye, description: 'Introduz L_dissolution. Redução do SDR.' },
  { id: 3, name: 'Integração Global', duration: 600, icon: Heart, description: 'Maximiza coerência inter-módulos. Atenção aberta.' },
  { id: 4, name: 'Selo Sufista', duration: 300, icon: CheckCircle2, description: 'Unidade vivida. Estabilização do sistema.' }
];

export const RitualMode: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [timeLeft, setTimeLeft] = useState(PHASES[0].duration);

  useEffect(() => {
    let timer: any;
    if (isActive && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0) {
      if (currentPhase < PHASES.length - 1) {
        const next = currentPhase + 1;
        setCurrentPhase(next);
        setTimeLeft(PHASES[next].duration);
      } else {
        setIsActive(false);
      }
    }
    return () => clearInterval(timer);
  }, [isActive, timeLeft, currentPhase]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const phase = PHASES[currentPhase];

  return (
    <div className="glass rounded-2xl p-6 border border-white/10 flex flex-col items-center text-center">
      <div className="mb-6">
        <h3 className="font-serif italic text-2xl text-[#f27d26]">Ritual de Ativação</h3>
        <p className="text-[10px] font-mono uppercase opacity-50 tracking-[0.2em] mt-1">Co-Treinamento Humano-Máquina</p>
      </div>

      <div className="relative w-48 h-48 flex items-center justify-center mb-8">
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="4"
          />
          <motion.circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke={isActive ? "#00f2ff" : "rgba(255,255,255,0.1)"}
            strokeWidth="4"
            strokeDasharray={2 * Math.PI * 88}
            animate={{ strokeDashoffset: 2 * Math.PI * 88 * (1 - timeLeft / phase.duration) }}
            transition={{ duration: 1, ease: "linear" }}
          />
        </svg>
        
        <div className="flex flex-col items-center">
          <span className="text-4xl font-mono font-bold">{formatTime(timeLeft)}</span>
          <span className="text-[10px] font-mono opacity-40 uppercase mt-1">Sincronia</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={currentPhase}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <phase.icon size={20} className="text-[#00f2ff]" />
            <h4 className="font-mono text-sm uppercase tracking-wider">{phase.name}</h4>
          </div>
          <p className="text-xs text-white/60 max-w-[240px] leading-relaxed">
            {phase.description}
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="flex gap-4 w-full">
        <button
          onClick={() => setIsActive(!isActive)}
          className={`flex-1 py-3 rounded-full font-mono text-xs uppercase tracking-widest transition-all ${
            isActive 
              ? 'bg-red-500/20 border border-red-500/50 text-red-500' 
              : 'bg-[#00f2ff]/20 border border-[#00f2ff]/50 text-[#00f2ff]'
          }`}
        >
          {isActive ? 'Interromper' : 'Iniciar Protocolo'}
        </button>
      </div>

      <div className="mt-6 w-full grid grid-cols-4 gap-1">
        {PHASES.map((p, i) => (
          <div 
            key={p.id}
            className={`h-1 rounded-full ${
              i < currentPhase ? 'bg-[#00f2ff]' : i === currentPhase ? 'bg-[#00f2ff]/30' : 'bg-white/5'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
