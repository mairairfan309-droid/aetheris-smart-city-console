import { useState } from 'react';
import { ConsoleColorPalette } from '../types';
import { Activity, ShieldCheck, Zap, Server, Sun, RefreshCw, BarChart2 } from 'lucide-react';

interface AnalyticsProps {
  currentPalette: ConsoleColorPalette;
}

export default function Analytics({ currentPalette }: AnalyticsProps) {
  const [activeChartTab, setActiveChartTab] = useState<'energy' | 'pollution' | 'system'>('energy');
  const [gridEfficiencyLoad, setGridEfficiencyLoad] = useState(94.2);

  const keyMetricCards = [
    { label: 'Sovereign Grid Power Buffer', val: '1,420 MW', desc: 'Sustained superconductor output', icon: Zap },
    { label: 'Quantum Heat Dissipation', val: '43.2 Gigaflops', desc: 'Thermodynamic extraction rate', icon: Server },
    { label: 'Atmospheric PM2.5 Purity', val: 'A+ (98/100)', desc: 'Sensor arrays reporting clean status', icon: Sun },
    { label: 'Intelligent Network Health', val: '99.999%', desc: 'Self-healing routing state ratio', icon: Activity },
  ];

  // Colors based on console settings
  const themeColors: Record<ConsoleColorPalette, { text: string; bg: string; fill: string; border: string }> = {
    cyan: { text: 'text-cyan-400', bg: 'bg-cyan-500/10', fill: 'fill-cyan-500/10', border: 'border-cyan-500/20' },
    blue: { text: 'text-blue-400', bg: 'bg-blue-500/10', fill: 'fill-blue-500/10', border: 'border-blue-500/20' },
    purple: { text: 'text-purple-400', bg: 'bg-purple-500/10', fill: 'fill-purple-500/10', border: 'border-purple-500/20' },
    emerald: { text: 'text-emerald-400', bg: 'bg-emerald-500/10', fill: 'fill-emerald-500/10', border: 'border-emerald-500/20' },
    crimson: { text: 'text-red-400', bg: 'bg-red-500/10', fill: 'fill-red-500/10', border: 'border-red-500/20' },
  };

  const style = themeColors[currentPalette];

  return (
    <div className="space-y-6">
      {/* HEADER NODAL */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/10 pb-4 gap-4">
        <div>
          <h2 className="text-xs font-mono text-cyan-400 tracking-wider">// TELEMETRY AUDIT CORE</h2>
          <h1 className="text-2xl font-sans font-black text-white uppercase tracking-tight">Sovereign City Analytics</h1>
        </div>
        <div className="flex gap-2">
          {['energy', 'pollution', 'system'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveChartTab(tab as any)}
              className={`px-3 py-1.5 rounded text-[10px] font-mono uppercase tracking-wider border cursor-pointer select-none transition ${
                activeChartTab === tab
                  ? 'bg-cyan-400/10 text-cyan-400 border-cyan-400/30 font-bold'
                  : 'text-white/60 bg-transparent border-white/5 hover:border-white/10'
              }`}
            >
              {tab} matrix
            </button>
          ))}
        </div>
      </div>

      {/* METRIC MATRIX GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {keyMetricCards.map((card, index) => (
          <div key={index} className="glass-card p-4 rounded-xl border border-white/5 relative group">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[9px] font-mono text-white/50 tracking-wider uppercase">{card.label}</span>
              <card.icon className="w-4 h-4 text-white/40 group-hover:text-cyan-400 transition" />
            </div>
            <div className="text-xl font-sans font-black text-white">{card.val}</div>
            <p className="text-[10px] text-white/40 font-sans mt-1 leading-normal">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* DETAILED RE-PLOT SVG CHART CONTAINER */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Card */}
        <div className="glass-card p-5 rounded-2xl border border-white/5 lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center text-xs font-mono border-b border-white/5 pb-3">
            <span className="text-white font-bold flex items-center gap-1">
              <BarChart2 className="w-4 h-4 text-cyan-400" />
              SOLAR FUSION CAPACITY FLUIDITY INDEX
            </span>
            <span className="text-emerald-400 flex items-center gap-1">
              ● REAL-TIME SYNCHRONIZED
            </span>
          </div>

          <p className="text-[11px] text-white/55 font-sans leading-relaxed">
            Plotting continuous output thresholds mapping transparent glass solar arrays to auxiliary hydrogen storage cells inside urban Sector 4.
          </p>

          <div className="h-64 relative w-full border border-white/5 bg-slate-950/80 rounded-xl p-4 flex flex-col justify-end">
            <div className="absolute inset-0 cyber-grid opacity-25"></div>

            {/* HIGH-TECH VECTOR CHART GENERATION */}
            <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Reference Grid lines */}
              <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" strokeDasharray="2,2" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" strokeDasharray="2,2" />
              <line x1="0" y1="80" x2="100" y2="80" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" strokeDasharray="2,2" />

              {/* Glowing gradient path fill */}
              <path d="M 0 80 Q 20 50, 40 40 T 80 20 T 100 30 L 100 95 L 0 95 Z" fill="url(#chartGlow)" />
              {/* Outer stroke line */}
              <path d="M 0 80 Q 20 50, 40 40 T 80 20 T 100 30" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />

              {/* Anchor Node Dots */}
              <circle cx="40" cy="40" r="1.5" fill="#ffffff" />
              <circle cx="80" cy="20" r="1.5" fill="#ffffff" />
            </svg>

            {/* Custom chart overlay status values */}
            <div className="absolute bottom-6 right-6 p-2 rounded bg-slate-900/90 border border-white/10 text-right text-[9px] font-mono leading-tight space-y-0.5 z-10">
              <div className="text-white/60 uppercase">SECTOR GRID LOAD:</div>
              <div className="text-cyan-400 font-bold text-glow-cyan uppercase">OPT-STABLE v384</div>
            </div>

            <div className="flex justify-between text-[8px] font-mono text-white/40 tracking-wider">
              <span>08:00 UTC</span>
              <span>12:00 UTC</span>
              <span>16:00 UTC</span>
              <span>20:00 UTC</span>
            </div>
          </div>
        </div>

        {/* Circular Gauge Sidebar widget */}
        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-wider border-b border-white/5 pb-2">
              // THERMAL CORE SATURATION
            </h3>
            <p className="text-[11px] text-white/50 font-sans leading-relaxed mt-2 uppercase">
              Superconductive coolant balancing parameters relative to orbital atmospheric discharge vents.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center py-6">
            <div className="relative w-36 h-36 flex items-center justify-center">
              {/* Cool dial outer track SVG */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="transparent" />
                <circle cx="50" cy="50" r="40" stroke="#22d3ee" strokeWidth="6" strokeDasharray={`${gridEfficiencyLoad * 2.51} 251`} fill="transparent" strokeLinecap="round" className="transition-all duration-1000" />
              </svg>
              
              {/* Digital indicator text label */}
              <div className="absolute text-center space-y-0.5">
                <div className="text-3xl font-sans font-black tracking-tight text-white">{gridEfficiencyLoad}%</div>
                <div className="text-[8px] font-mono tracking-widest text-emerald-400 uppercase">COOLANT STATE</div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/5">
            <div className="flex justify-between items-center mb-1 text-[10px] font-mono">
              <span className="text-white/60 uppercase">MANUAL MATRIX STRESS OVERRIDE</span>
              <span className="text-white">{gridEfficiencyLoad.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={gridEfficiencyLoad}
              onChange={(e) => setGridEfficiencyLoad(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-800 rounded-lg cursor-pointer h-1"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
