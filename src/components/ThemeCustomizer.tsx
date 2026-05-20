import { ConsoleColorPalette } from '../types';
import { Palette, ShieldAlert, Check } from 'lucide-react';

interface ThemeCustomizerProps {
  currentPalette: ConsoleColorPalette;
  onChangePalette: (palette: ConsoleColorPalette) => void;
}

export default function ThemeCustomizer({ currentPalette, onChangePalette }: ThemeCustomizerProps) {
  const options: { id: ConsoleColorPalette; name: string; colorClass: string; textColor: string }[] = [
    { id: 'cyan', name: 'CYAN METRIC', colorClass: 'bg-cyan-400 border-cyan-300', textColor: 'text-cyan-400' },
    { id: 'blue', name: 'COBALT CORE', colorClass: 'bg-blue-500 border-blue-400', textColor: 'text-blue-400' },
    { id: 'purple', name: 'VIOLET GLOW', colorClass: 'bg-purple-500 border-purple-400', textColor: 'text-purple-400' },
    { id: 'emerald', name: 'BIO EMERALD', colorClass: 'bg-emerald-500 border-emerald-400', textColor: 'text-emerald-400' },
    { id: 'crimson', name: 'CRITICAL RED', colorClass: 'bg-red-500 border-red-400', textColor: 'text-red-400' },
  ];

  return (
    <div className="glass-card border border-white/10 p-4 rounded-xl relative overflow-hidden" id="theme-panel">
      {/* Decorative cyber corner */}
      <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none">
        <div className="absolute top-0 right-0 w-2 h-2 bg-white/20"></div>
        <div className="absolute top-0 right-0 w-[1px] h-4 bg-white/10"></div>
        <div className="absolute top-0 right-0 w-4 h-[1px] bg-white/10"></div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <Palette className="w-4 h-4 text-white/60" />
        <span className="text-xs font-mono tracking-widest text-white/70 uppercase">Console Visualizer Spectrum</span>
      </div>

      <p className="text-[11px] font-sans text-white/50 mb-4 leading-relaxed">
        Re-program systemic laser nodes across the central management interface to alternate telemetry illumination overlays.
      </p>

      <div className="grid grid-cols-2 gap-2">
        {options.map((opt) => {
          const isActive = currentPalette === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onChangePalette(opt.id)}
              className={`flex items-center justify-between p-2 rounded-lg text-left transition-all relative ${
                isActive
                  ? 'bg-white/5 border border-white/10 text-white'
                  : 'bg-transparent border border-white/5 text-white/60 hover:border-white/10 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full inline-block ${opt.colorClass} border`}></span>
                <span className="text-[9px] font-mono tracking-wider">{opt.name}</span>
              </div>
              {isActive && <Check className="w-3 h-3 text-white/80" />}
            </button>
          );
        })}
      </div>

      <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <ShieldAlert className="w-3 h-3 text-white/40 animate-pulse" />
          <span className="text-[8px] font-mono tracking-widest text-white/40 uppercase">LEDGER STATE: UNCOMPROMISED</span>
        </div>
        <span className="text-[8px] font-mono text-white/30">NATIVE CORE v3.11</span>
      </div>
    </div>
  );
}
