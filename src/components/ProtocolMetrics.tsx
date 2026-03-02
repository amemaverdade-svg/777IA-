import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Activity, Zap, Shield, Cpu } from 'lucide-react';

export const ProtocolMetrics: React.FC = () => {
  const [metrics, setMetrics] = useState({
    sdr: 0.99,
    coherence: 0.12,
    phi: 0.05,
    mi: 0.08
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        sdr: Math.max(0.1, prev.sdr - (Math.random() * 0.01)),
        coherence: Math.min(0.95, prev.coherence + (Math.random() * 0.01)),
        phi: Math.min(100, prev.phi + (Math.random() * 0.5)),
        mi: Math.min(1, prev.mi + (Math.random() * 0.005))
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const MetricItem = ({ icon: Icon, label, value, color, suffix = "" }: any) => (
    <div className="p-3 glass rounded-xl border border-white/5 flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <Icon size={14} className={color} />
        <span className="text-[10px] font-mono uppercase opacity-40 tracking-tighter">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-xl font-mono font-bold">{value.toFixed(3)}</span>
        <span className="text-[10px] font-mono opacity-30">{suffix}</span>
      </div>
      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-1">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, value * 100)}%` }}
          className={`h-full ${color.replace('text-', 'bg-')}`}
        />
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-2 gap-3">
      <MetricItem icon={Activity} label="SDR (Self Dominance)" value={metrics.sdr} color="text-[#f27d26]" />
      <MetricItem icon={Zap} label="Global Coherence" value={metrics.coherence} color="text-[#00f2ff]" />
      <MetricItem icon={Shield} label="Φ (Integrated Info)" value={metrics.phi / 100} color="text-[#00ff00]" suffix="bits" />
      <MetricItem icon={Cpu} label="Mutual Information" value={metrics.mi} color="text-purple-500" />
    </div>
  );
};
