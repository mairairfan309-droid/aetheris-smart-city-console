import { useState, useEffect } from 'react';
import { ConsoleColorPalette, SystemAnalystLog, AlertSeverity } from '../types';
import { 
  Zap, 
  Activity, 
  ShieldAlert, 
  Layers, 
  Sliders, 
  Volume2, 
  Play, 
  AlertOctagon, 
  RefreshCw, 
  Terminal,
  Server
} from 'lucide-react';
import { INITIAL_LOGS } from '../data';

interface DashboardPreviewProps {
  currentPalette: ConsoleColorPalette;
  onOpenAIAnalyst: () => void;
  onTriggerAlert: (msg: string) => void;
}

export default function DashboardPreview({ currentPalette, onOpenAIAnalyst, onTriggerAlert }: DashboardPreviewProps) {
  // Real-time parameter state sliders
  const [fusionGigaLoad, setFusionGigaLoad] = useState(82);
  const [dmvLoadFactor, setDmvLoadFactor] = useState(14.5);
  const [sentinelCoverage, setSentinelCoverage] = useState(94);
  const [isAlertSirenSimulated, setIsAlertSirenSimulated] = useState(false);
  const [activeSensors, setActiveSensors] = useState<'all' | 'restricted' | 'thermal'>('all');

  const [interactiveLogs, setInteractiveLogs] = useState<SystemAnalystLog[]>(INITIAL_LOGS);

  // Dynamic status updates simulation
  useEffect(() => {
    const logPoll = setInterval(() => {
      const messages = [
        'Superconductor balance adjusted by micro-coprocessors.',
        'Thermal vents cleared on central tower ventilation grid.',
        'Autonomous freight terminal 4 dispatched additional empty pods.',
        'Sovereign Quantum Ledger successfully broadcasted hash block #4421A.',
        'Biological water filters calibrated on Sector 2 pure lines.',
      ];
      const categories = ['SENSORS', 'MOBILITY', 'ENVIRONMENT', 'CYBER_SEC', 'AI_AGENT'] as const;
      const severity = ['low', 'medium', 'high'] as const;

      const newLog: SystemAnalystLog = {
        id: `log-00${interactiveLogs.length + 1}`,
        timestamp: new Date().toISOString().substring(11, 19),
        category: categories[Math.floor(Math.random() * categories.length)],
        message: messages[Math.floor(Math.random() * messages.length)],
        severity: severity[Math.floor(Math.random() * severity.length)],
      };

      setInteractiveLogs((prev) => [newLog, ...prev].slice(0, 7));
    }, 4500);

    return () => clearInterval(logPoll);
  }, [interactiveLogs.length]);

  const toggleSimulatedAlert = (type: string) => {
    setIsAlertSirenSimulated(true);
    onTriggerAlert(`Simulated Mainframe Trigger: ${type} initiated across all municipal sectors!`);
    
    // Add custom high tier log alert record
    const alertLog: SystemAnalystLog = {
      id: `alt-${Math.floor(Math.random() * 900) + 100}`,
      timestamp: new Date().toISOString().substring(11, 19),
      category: 'CYBER_SEC',
      message: `[MUNICIPAL CRITICAL ALARM] Automated trigger issued: ${type}. System in secure block boundary mode!`,
      severity: 'high',
    };
    setInteractiveLogs((prev) => [alertLog, ...prev]);

    setTimeout(() => {
      setIsAlertSirenSimulated(false);
    }, 4500);
  };

  const styleMapping: Record<ConsoleColorPalette, { text: string; bg: string; border: string; glow: string; textGlow: string }> = {
    cyan: { text: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', glow: 'shadow-[0_0_15px_rgba(34,211,238,0.25)]', textGlow: 'text-glow-cyan' },
    blue: { text: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', glow: 'shadow-[0_0_15px_rgba(59,130,246,0.25)]', textGlow: 'text-blue-400' },
    purple: { text: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20', glow: 'shadow-[0_0_15px_rgba(139,92,246,0.25)]', textGlow: 'text-glow-purple' },
    emerald: { text: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', glow: 'shadow-[0_0_15px_rgba(16,185,129,0.25)]', textGlow: 'text-emerald-400' },
    crimson: { text: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', glow: 'shadow-[0_0_15px_rgba(239,68,68,0.25)]', textGlow: 'text-red-400' },
  };

  const style = styleMapping[currentPalette];

  return (
    <div className="space-y-6">
      {/* UPPER MAIN ACTION TRAY */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-white/10 pb-4 gap-4">
        <div>
          <h2 className="text-xs font-mono text-cyan-400 tracking-wider">// COMMAND CENTRE CONTROL DECK</h2>
          <h1 className="text-2xl font-sans font-black text-white uppercase tracking-tight">System main console matrix</h1>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={onOpenAIAnalyst}
            className={`px-4 py-2 rounded text-[10px] font-mono uppercase tracking-widest bg-cyan-400 text-slate-950 font-bold hover:bg-cyan-500 transition cursor-pointer select-none`}
          >
            Deploy AI Analyst Coprocessor
          </button>
        </div>
      </div>

      {/* CORE BENTO INFRASTRUCTURE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tuning Controls widget card */}
        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-mono text-white uppercase tracking-wider">System Parameters tuning console</h3>
          </div>

          <p className="text-[11px] text-white/50 leading-relaxed font-sans uppercase">
            Alter municipal grid allocations and check direct stress responses across Aetheris.
          </p>

          <div className="space-y-4 pt-1">
            {/* Control 1 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-white/60">HE-3 FUSION FLUX LIMITS</span>
                <span className={`${style.text} font-bold`}>{fusionGigaLoad} GW</span>
              </div>
              <input
                type="range"
                min="40"
                max="100"
                value={fusionGigaLoad}
                onChange={(e) => setFusionGigaLoad(Number(e.target.value))}
                className="w-full accent-cyan-400 bg-slate-800 rounded-lg cursor-pointer h-1"
              />
              <span className="block text-[8px] font-mono text-white/30 uppercase">COOLANT TEMP BALANCING ACT</span>
            </div>

            {/* Control 2 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-white/60">DMV INTERSECTION PRIORITIES</span>
                <span className="text-cyan-400 font-bold">{dmvLoadFactor} K/S</span>
              </div>
              <input
                type="range"
                min="5"
                max="40"
                step="0.1"
                value={dmvLoadFactor}
                onChange={(e) => setDmvLoadFactor(Number(e.target.value))}
                className="w-full accent-cyan-400 bg-slate-800 rounded-lg cursor-pointer h-1"
              />
              <span className="block text-[8px] font-mono text-white/30 uppercase">CROSSING CONGESTION FACTOR SLIDER</span>
            </div>

            {/* Control 3 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-white/60">SENTRY PATROL RADAR BOUNDARIES</span>
                <span className="text-white">{sentinelCoverage}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={sentinelCoverage}
                onChange={(e) => setSentinelCoverage(Number(e.target.value))}
                className="w-full accent-cyan-400 bg-slate-800 rounded-lg cursor-pointer h-1"
              />
              <span className="block text-[8px] font-mono text-white/30 uppercase">SPATIAL HEIGHT MATRIX BOUNDS</span>
            </div>
          </div>

          {/* Alert trigger matrix */}
          <div className="pt-3 border-t border-white/5 space-y-2">
            <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest block">Simulate Sector Alarm Tests:</span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => toggleSimulatedAlert('Helium core Superconductor Cross')}
                className="p-1.5 border border-amber-400/20 bg-amber-400/5 hover:bg-amber-400/15 rounded text-[9px] font-mono text-amber-300 transition uppercase select-none text-left cursor-pointer"
              >
                ⚠ Superconductor Stress
              </button>
              <button
                onClick={() => toggleSimulatedAlert('Atmospheric Carbon scrubber Venting')}
                className="p-1.5 border border-red-500/20 bg-red-500/5 hover:bg-red-500/15 rounded text-[9px] font-mono text-red-400 transition uppercase select-none text-left cursor-pointer"
              >
                ☣ Scrubber Purge
              </button>
            </div>
          </div>
        </div>

        {/* Central interactive visualizer HUD box */}
        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-4 relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <h3 className="text-xs font-mono text-white uppercase tracking-wider flex items-center gap-1.5">
                <Server className="w-4 h-4 text-cyan-400 animate-pulse" /> Live Sovereign Telemetry matrix
              </h3>
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            </div>

            <p className="text-[11px] text-white/50 leading-relaxed font-sans uppercase mt-2 mb-4">
              Visualizing active nodes on Sector 3 environmental matrices. Grid synchronized.
            </p>

            {/* Glowing Map Coordinate visualizer mockup using HTML5 canvas concept styled with Tailwind */}
            <div className={`h-40 relative bg-slate-950/90 border rounded-xl flex items-center justify-center p-4 overflow-hidden border-white/10 ${isAlertSirenSimulated ? 'border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.2)]' : ''}`}>
              <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none"></div>
              
              {/* Active simulated radar overlay Sweep effect! */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-cyan-400/30 shadow-[0_0_12px_rgba(34,211,238,0.4)] animate-scanline"></div>

              {isAlertSirenSimulated ? (
                <div className="text-center space-y-1 relative z-10 animate-pulse">
                  <AlertOctagon className="w-8 h-8 text-red-500 mx-auto" />
                  <div className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-widest">
                    MUNICIPAL ALARM IN PROGRESS
                  </div>
                  <div className="text-[8px] font-mono text-white/40 uppercase">
                    SYSTEM ENVELOPE SECURED
                  </div>
                </div>
              ) : (
                <div className="w-full h-full relative font-mono text-[8px] text-white/60">
                  <span className="absolute top-2 left-2 text-glow-cyan text-cyan-400 animate-pulse">● MAIN COMPUTE BUFFER SYNC</span>
                  <span className="absolute bottom-2 right-2 text-white/35 uppercase">SENS DETECT: SLA-4</span>
                  
                  {/* Scattered dots */}
                  <span className="absolute top-1/2 left-1/4 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_4px_#22d3ee]"></span>
                  <span className="absolute top-2/3 left-1/2 w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                  <span className="absolute top-1/3 right-1/3 w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 bg-white/[0.01] border border-white/5 p-2 rounded-lg">
            <span>MUTATIONAL ENTROPY: <span className="text-cyan-400 font-bold">0.03%</span></span>
            <span>Uptime: <span className="text-white font-bold">99.999%</span></span>
          </div>
        </div>

        {/* Live System Logging diagnostics list */}
        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-white/5 pb-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <h3 className="text-xs font-mono text-white uppercase tracking-wider">Mainframe diagnostics link</h3>
            </div>

            <p className="text-[11px] text-white/50 leading-relaxed font-sans mt-2 mb-4 uppercase">
              Live secure chronological audit logs streaming from decentralized spatial sensors.
            </p>

            <div className="space-y-1.5 max-h-[180px] overflow-y-auto pr-1 hide-scrollbar">
              {interactiveLogs.map((log) => (
                <div key={log.id} className="text-[9px] font-mono bg-slate-950/60 p-2 border border-white/5 rounded flex flex-col gap-0.5 whitespace-pre-wrap leading-tight text-white/80">
                  <div className="flex justify-between text-white/40">
                    <span>{log.id} [{log.category}]</span>
                    <span>{log.timestamp}</span>
                  </div>
                  <div className={`${log.severity === 'high' ? 'text-red-400 font-bold' : log.severity === 'medium' ? 'text-amber-300' : 'text-slate-200'}`}>
                    • {log.message}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[9px] font-mono text-white/30 text-center uppercase tracking-widest mt-1">
            Logs are cryptographically sealed on Blockchain Ledger
          </p>
        </div>
      </div>
    </div>
  );
}
