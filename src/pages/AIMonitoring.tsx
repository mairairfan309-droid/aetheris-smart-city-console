import { useState, useEffect } from 'react';
import { ConsoleColorPalette } from '../types';
import { Shield, Eye, Bell, Activity, User, EyeOff, AlertTriangle, ShieldCheck } from 'lucide-react';

interface AIMonitoringProps {
  currentPalette: ConsoleColorPalette;
}

interface ThreatLog {
  id: string;
  camera: string;
  time: string;
  subject: string;
  classification: string;
  confidence: number;
  status: 'safe' | 'alert' | 'untracked';
}

export default function AIMonitoring({ currentPalette }: AIMonitoringProps) {
  const [logs, setLogs] = useState<ThreatLog[]>([
    { id: 'scan-8812', camera: 'Terminal 4 Gate C', time: '21:35:10', subject: 'Subject #42490A', classification: 'Authorized Transit Operator', confidence: 99.8, status: 'safe' },
    { id: 'scan-8813', camera: 'District 3 Central Park', time: '21:35:15', subject: 'Subject #11822F', classification: 'Unregistered Courier Drone', confidence: 92.4, status: 'alert' },
    { id: 'scan-8814', camera: 'Station 9 Core Vault', time: '21:35:28', subject: 'Subject #90041C', classification: 'Command Personnel (Dr. Evelyn)', confidence: 99.98, status: 'safe' },
    { id: 'scan-8815', camera: 'Boulevard North Walkway', time: '21:36:01', subject: 'Subject #88123A', classification: 'Standard Human Path Trace', confidence: 97.5, status: 'safe' }
  ]);

  const [threatCount, setThreatCount] = useState(1);
  const [selectedCamera, setSelectedCamera] = useState('Camera Alpha - Square Junction');

  // Multi camera metadata configurations
  const cameras = [
    { name: 'Camera Alpha - Square Junction', resolution: '3840x2160', fps: 60, focus: 'Crowd density flow' },
    { name: 'Camera Beta - Hyperloop Station 4', resolution: '1920x1080', fps: 120, focus: 'Pod entry gate traces' },
    { name: 'Camera Gamma - Forest Perimeter Fence', resolution: '3840x2160', fps: 30, focus: 'Thermal boundary breaches' },
  ];

  // Colors based on console settings
  const themeColors: Record<ConsoleColorPalette, { text: string; bg: string; fill: string; border: string; glow: string }> = {
    cyan: { text: 'text-cyan-400', bg: 'bg-cyan-500/10', fill: 'fill-cyan-500/10', border: 'border-cyan-500/20', glow: 'text-glow-cyan' },
    blue: { text: 'text-blue-400', bg: 'bg-blue-500/10', fill: 'fill-blue-500/10', border: 'border-blue-500/20', glow: 'shadow-[0_0_15px_rgba(59,130,246,0.2)]' },
    purple: { text: 'text-purple-400', bg: 'bg-purple-500/10', fill: 'fill-purple-500/10', border: 'border-purple-500/20', glow: 'text-glow-purple' },
    emerald: { text: 'text-emerald-400', bg: 'bg-emerald-500/10', fill: 'fill-emerald-500/10', border: 'border-emerald-500/20', glow: 'shadow-[0_0_15px_rgba(16,185,129,0.2)]' },
    crimson: { text: 'text-red-400', bg: 'bg-red-500/10', fill: 'fill-red-500/10', border: 'border-red-500/20', glow: 'shadow-[0_0_15px_rgba(239,68,68,0.2)]' },
  };

  const style = themeColors[currentPalette];

  return (
    <div className="space-y-6">
      {/* HEADER BAR */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/10 pb-4 gap-4">
        <div>
          <h2 className="text-xs font-mono text-cyan-400 tracking-wider">// SYSTEM COGNITION OVERVIEW</h2>
          <h1 className="text-2xl font-sans font-black text-white uppercase tracking-tight">AI Surveillance & Cognition Center</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded bg-red-550/10 border border-red-500/30 font-mono text-red-400 text-[10px] flex items-center gap-1.5">
            <Bell className="w-3.5 h-3.5 animate-bounce" />
            <span>ACTIVE SECURITY ALERTS: {threatCount}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core Live Video Feed Display */}
        <div className="glass-card p-5 rounded-2xl border border-white/5 lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center text-xs font-mono border-b border-white/5 pb-2">
            <span className="text-white font-bold flex items-center gap-1.5 uppercase">
              <Eye className="w-4 h-4 text-cyan-400 animate-pulse" />
              Surveillance Interface Matrix FEED: {selectedCamera}
            </span>
            <span className="text-cyan-400 font-bold uppercase select-none tracking-widest text-[9px] text-glow-cyan animate-pulse">
              ● RE-SECURED STREAM
            </span>
          </div>

          {/* Interactive Cinematic Camera Screen */}
          <div className="h-80 relative bg-slate-950 border border-white/10 rounded-xl overflow-hidden shadow-2xl">
            {/* Cyber scan pattern grid */}
            <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none z-10"></div>
            {/* CRT monitor overlays */}
            <div className="absolute inset-0 crt-overlay pointer-events-none z-10"></div>
            
            {/* Custom moving scanline */}
            <div className="absolute left-0 right-0 h-[1.5px] bg-cyan-400/40 shadow-[0_0_10px_rgba(34,211,238,0.5)] animate-scanline pointer-events-none z-15"></div>

            {/* Virtual Video backdrop vectoring representation */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
              {/* Virtual Target Reticle Box */}
              <div className="absolute w-44 h-44 border border-dashed border-red-400/40 rounded flex flex-col justify-between p-1.5 animate-pulse">
                <span className="text-[7px] font-mono text-red-400 tracking-widest bg-red-950/80 px-1 py-0.5 rounded uppercase font-bold text-center self-start">
                  TAGGED LOG #8813
                </span>
                <span className="text-[7px] font-mono text-red-400 tracking-widest self-end">
                  UNIDENTIFIED DRONE COOP
                </span>
                {/* Visual capture boundaries */}
                <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-red-400"></span>
                <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-red-400"></span>
                <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-red-400"></span>
                <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-red-400"></span>
              </div>

              {/* Secondary safe subject tracking trace */}
              <div className="absolute top-1/4 right-1/4 w-12 h-12 border border-emerald-400/40 flex flex-col justify-between p-0.5 animate-pulse">
                <span className="text-[5px] font-mono text-emerald-400 tracking-widest bg-emerald-950/80 rounded uppercase py-0.5 text-center px-0.5 font-bold self-start">
                  OK ID
                </span>
                <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-emerald-400"></span>
                <span className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-emerald-400"></span>
                <span className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-emerald-400"></span>
                <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-emerald-400"></span>
              </div>
            </div>

            {/* Visual bottom telemetry feeds overlay within camera limits */}
            <div className="absolute bottom-4 inset-x-4 flex justify-between items-end text-[9px] font-mono text-white/50 bg-slate-900/80 border border-white/5 p-3 rounded-lg z-20">
              <div className="space-y-0.5">
                <div className="text-white">FPS: 60 // HIGH-DYNAMIC HDR</div>
                <div>CO-RECORDS MATCHING: <span className="text-cyan-400 text-glow-cyan font-bold">100% ONLINE</span></div>
              </div>
              <div className="text-right space-y-0.5">
                <div className="text-emerald-400 flex items-center gap-1 justify-end">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" /> PASSIVE ANONYMIZATION ACTIVE
                </div>
                <span>LEDGER REF: SLA-943C</span>
              </div>
            </div>
          </div>

          {/* Camera Selectors List bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {cameras.map((cam, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCamera(cam.name)}
                className={`p-3 rounded-lg border text-left cursor-pointer transition select-none ${
                  selectedCamera === cam.name
                    ? 'bg-cyan-500/10 border-cyan-400/40 text-cyan-400'
                    : 'bg-white/[0.01] border-white/5 text-white/60 hover:border-white/10 hover:bg-white/[0.03]'
                }`}
              >
                <div className="text-[10px] font-mono font-bold tracking-wider uppercase truncate">{cam.name}</div>
                <div className="text-[8px] font-mono text-white/35 uppercase tracking-widest mt-1">
                  {cam.resolution} • {cam.fps} FPS
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Real-time System Incident Analytics Sidebar Log list */}
        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-white/5 pb-2">
              <Shield className="w-4 h-4 text-cyan-400" />
              <h3 className="text-xs font-mono text-white uppercase tracking-wider">
                COGNITION SCAN SYSTEM LOGS
              </h3>
            </div>
            
            <p className="text-[11px] text-white/50 leading-relaxed font-sans mt-2 mb-4 uppercase">
              Autonomous neural captures tracking public transport entry gate permissions and perimeter sensors.
            </p>

            <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1 hide-scrollbar">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className={`p-3 rounded-lg border text-[10px] font-mono flex flex-col gap-1 ${
                    log.status === 'alert'
                      ? 'bg-red-500/5 border-red-500/20 text-red-100'
                      : 'bg-slate-900/60 border-white/5 text-slate-100'
                  }`}
                >
                  <div className="flex justify-between font-bold">
                    <span>{log.id} • {log.camera}</span>
                    <span className={log.status === 'alert' ? 'text-red-400 font-black animate-pulse' : 'text-emerald-400'}>
                      {log.status === 'alert' ? '▲ RISK WARNING' : '✔ OK'}
                    </span>
                  </div>
                  <div className="text-white/60 text-[9px] uppercase">{log.classification}</div>
                  <div className="text-[8px] text-white/35 flex justify-between items-center bg-white/[0.02] p-1 rounded mt-1 border border-white/5">
                    <span>MATCH CONFIDENCE: {log.confidence}%</span>
                    <span>TIMESTAMP: {log.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-white/5 text-center">
            <button
              onClick={() => {
                const newId = `scan-${Math.floor(Math.random() * 500) + 8400}`;
                const randomCameraNum = Math.floor(Math.random() * cameras.length);
                const isThreat = Math.random() > 0.6;
                const newLog: ThreatLog = {
                  id: newId,
                  camera: cameras[randomCameraNum].name.split(' - ')[1],
                  time: new Date().toISOString().substring(11, 19),
                  subject: `Subject #${Math.floor(Math.random() * 80000 + 10000).toString(16).toUpperCase()}`,
                  classification: isThreat ? 'Boundary Thermal Variation Anomaly' : 'Citizen Mobility Trace Link',
                  confidence: Number((Math.random() * 4 + 95).toFixed(2)),
                  status: isThreat ? 'alert' : 'safe'
                };
                setLogs((prev) => [newLog, ...prev]);
                if (isThreat) setThreatCount((c) => c + 1);
              }}
              className="text-[9px] font-mono bg-cyan-400 text-slate-950 font-bold px-4 py-2 rounded uppercase tracking-widest hover:bg-cyan-500 transition cursor-pointer select-none"
            >
              Simulate Live Security Feed Pulse
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
