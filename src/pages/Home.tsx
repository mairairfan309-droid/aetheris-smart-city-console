import { PageId, ConsoleColorPalette } from '../types';
import { Building2, Shield, Activity, Zap, Droplet, Flame, Lightbulb, TrendingUp, Users, ArrowUpRight } from 'lucide-react';
import { SYSTEM_METRICS } from '../data';

interface HomeProps {
  onChangePage: (page: PageId) => void;
  currentPalette: ConsoleColorPalette;
  onOpenAI: () => void;
}

export default function Home({ onChangePage, currentPalette, onOpenAI }: HomeProps) {
  // Mapping icons dynamically
  const featureCards = [
    { title: 'AI Surveillance Core', desc: 'Secure privacy-anonymized edge coprocessors conducting behavior scans.', icon: Shield, page: 'ai-monitoring' as PageId },
    { title: 'Sovereign DMV Mobility', desc: 'Real-time neural traffic systems reducing bottlenecks to zero.', icon: Activity, page: 'preview' as PageId },
    { title: 'Helium Fusion Grid', desc: 'Smart management of local hydrogen cells and transparent solar window arrays.', icon: Zap, page: 'analytics' as PageId },
    { title: 'Civil Sentry Dispatches', desc: 'Unmanned high-altitude drone crews routed within seconds of heat triggers.', icon: Flame, page: 'preview' as PageId },
    { title: 'Water Bioreactors', desc: 'Subterranean sensor nets auditing recycled drinking supply quality.', icon: Droplet, page: 'analytics' as PageId },
    { title: 'Ambient Illuminations', desc: 'Kinetic light paths triggered on demand, cutting idle city output by 80%.', icon: Lightbulb, page: 'services' as PageId },
  ];

  const themeColors: Record<ConsoleColorPalette, { glowText: string; accentBorder: string; bannerBg: string; activeIconHex: string }> = {
    cyan: { glowText: 'text-cyan-400 text-glow-cyan', accentBorder: 'border-cyan-400/30', bannerBg: 'bg-cyan-500/10', activeIconHex: 'text-cyan-400' },
    blue: { glowText: 'text-blue-400', accentBorder: 'border-blue-400/30', bannerBg: 'bg-blue-500/10', activeIconHex: 'text-blue-400' },
    purple: { glowText: 'text-purple-400', accentBorder: 'border-purple-400/30', bannerBg: 'bg-purple-500/10', activeIconHex: 'text-purple-400' },
    emerald: { glowText: 'text-emerald-400', accentBorder: 'border-emerald-400/30', bannerBg: 'bg-emerald-500/10', activeIconHex: 'text-emerald-400' },
    crimson: { glowText: 'text-red-400', accentBorder: 'border-red-400/30', bannerBg: 'bg-red-500/10', activeIconHex: 'text-red-400' },
  };

  const style = themeColors[currentPalette];

  return (
    <div className="space-y-12">
      {/* CINEMATIC HERO SECTION */}
      <section className="relative min-h-[500px] flex items-center justify-center border-b border-white/10 overflow-hidden rounded-2xl glass-card py-16 px-4 md:px-8">
        {/* Holographic scanning overlay effect */}
        <div className="absolute inset-0 crt-overlay pointer-events-none"></div>
        <div className="absolute top-4 left-4 border border-cyan-400/20 px-2 py-0.5 rounded text-[8px] font-mono text-cyan-400 tracking-widest uppercase">
          SECTOR: MAIN_CONCENTRIC_CORE
        </div>

        {/* Floating particles background mockup (CSS animations) */}
        <div className="absolute inset-0 opacity-20 pointer-events-none select-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
          <div className="absolute top-2/3 left-1/3 w-3.5 h-3.5 rounded-full bg-indigo-500 animate-pulse delay-700"></div>
          <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></div>
        </div>

        <div className="max-w-3xl text-center space-y-6 relative z-10">
          <h2 className={`text-[10px] font-mono tracking-[0.3em] uppercase ${style.glowText}`}>
            ▲ Core mainframes online // aetheris alpha OS
          </h2>
          
          <h1 className="text-4xl md:text-5xl font-sans font-black tracking-tight text-white uppercase leading-none">
            Building The Cities <br className="hidden md:block"/>Of Tomorrow
          </h1>

          <p className="text-sm text-slate-400 font-sans tracking-wide leading-relaxed max-w-xl mx-auto">
            AI-Powered Urban Intelligence for a Smarter, Safer, and Carbon-Negative Sovereign Future. Secure, seamless synchronization of public assets.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
            <button
              onClick={() => onChangePage('preview')}
              className="w-full sm:w-auto px-6 py-2.5 text-xs font-bold font-mono tracking-widest bg-cyan-400 hover:bg-cyan-500 text-slate-950 rounded uppercase shadow-lg shadow-cyan-400/10 cursor-pointer select-none"
            >
              Explore Console
            </button>
            <button
              onClick={onOpenAI}
              className="w-full sm:w-auto px-6 py-2.5 text-xs font-mono tracking-widest border border-white/10 hover:border-cyan-400/30 bg-white/[0.02] text-slate-200 hover:bg-white/[0.05] rounded uppercase cursor-pointer select-none"
            >
              Consult AI Analyst
            </button>
          </div>
        </div>
      </section>

      {/* METRIC CARD BAR */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(SYSTEM_METRICS).slice(1, 5).map(([key, metric]) => (
          <div key={key} className="glass-card p-4 rounded-xl border border-white/5 relative group select-none hover:border-white/10 transition">
            <div className="text-[9px] font-mono tracking-wider text-white/50 mb-1">{metric.label}</div>
            <div className="text-xl font-sans font-black text-white tracking-tight">{metric.value}</div>
            <div className="flex items-center gap-1 text-[9px] font-mono mt-1 text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{metric.change} ON LOCAL SCALE</span>
            </div>
          </div>
        ))}
      </section>

      {/* SMART URBAN FEATURES SECTION */}
      <section className="space-y-6">
        <div className="flex items-end justify-between border-b border-white/5 pb-2">
          <div>
            <h3 className="text-xs font-mono text-cyan-400 tracking-wider uppercase">// COGNITIVE OPERATIONS LAYERS</h3>
            <h2 className="text-xl font-sans font-bold text-slate-100 uppercase tracking-tight">Active Smart Infrastructure Nodes</h2>
          </div>
          <span className="text-[8px] font-mono text-white/30 hidden sm:inline">6 DEPLOYED SEGMENTS OPERATING</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featureCards.map((card, idx) => (
            <div
              key={idx}
              onClick={() => onChangePage(card.page)}
              className="glass-card p-5 border border-white/5 rounded-xl block hover:bg-slate-900/40 hover:border-cyan-400/20 hover:scale-[1.01] transition-all cursor-pointer select-none group relative"
            >
              <div className="flex items-start justify-between">
                <div className="p-2.5 rounded border border-white/5 bg-white/[0.01] text-white/60 group-hover:text-cyan-400 group-hover:border-cyan-400/20 transition mb-4">
                  <card.icon className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-cyan-400 transition" />
              </div>
              
              <h4 className="text-sm font-sans font-extrabold text-slate-200 group-hover:text-white uppercase tracking-wider mb-2">
                {card.title}
              </h4>
              
              <p className="text-[11px] font-sans text-white/55 leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DETAILED SECTION — TRAFFIC SIMULATION PANEL */}
      <section className="glass-card p-6 rounded-2xl border border-white/5 relative overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <span className="text-[9px] font-mono text-cyan-400 tracking-widest uppercase">// RE-ROUTE DEMO MODULE</span>
          <h2 className="text-2xl font-sans font-black tracking-tight text-white uppercase leading-tight">
            INTELLIGENT DYNAMIC MOBILITY
          </h2>
          <p className="text-xs text-white/60 font-sans leading-relaxed">
            Our neural-scheduling models program intersection timing loops dynamically. Commuters bypass congestion via localized light-rail and vehicle re-routing commands inside our quantum DMV engine.
          </p>

          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-300">
            <div className="p-2.5 rounded bg-white/[0.02] border border-white/5">
              • CONGESTION: <span className="text-glow-cyan text-cyan-400">14.5% RANGE</span>
            </div>
            <div className="p-2.5 rounded bg-white/[0.02] border border-white/5">
              • VEHICLE FLOW: <span className="text-glow-cyan text-cyan-400">99.7% ACCURACY</span>
            </div>
          </div>

          <button
            onClick={() => onChangePage('preview')}
            className={`px-5 py-2 text-[9px] font-mono border border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10 transition uppercase tracking-widest rounded cursor-pointer border-glow-cyan`}
          >
            Launch Live Traffic Console
          </button>
        </div>

        {/* CSS Mock HUD Visualizer (Looks gorgeous, guarantees 100% build safety) */}
        <div className="glass-card border border-white/10 p-4 rounded-xl space-y-3 font-mono relative">
          <div className="flex items-center justify-between text-[8px] text-white/50 border-b border-white/5 pb-1.5 uppercase">
            <span>MOBILE TELEMETRY MAP LAYER</span>
            <span className="animate-pulse flex items-center gap-1 text-cyan-400 h-2">● LIVE</span>
          </div>

          {/* Glowing node track animation map */}
          <div className="relative h-32 border border-white/5 bg-slate-950/80 rounded flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 cyber-grid opacity-30"></div>
            
            {/* Pulsing focal point */}
            <div className="absolute top-1/2 left-1/3 w-3 h-3 bg-cyan-400 rounded-full animate-ping opacity-75"></div>
            <div className="absolute top-1/2 left-1/3 w-2.5 h-2.5 bg-cyan-400 rounded-full"></div>
            
            <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-indigo-500 rounded-full animate-ping"></div>
            <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>

            {/* Glowing routes */}
            <svg className="absolute w-full h-full stroke-cyan-500/20" viewBox="0 0 300 120" strokeWidth="1">
              <path d="M 10 60 Q 100 20 190 70 T 300 60" fill="none" strokeDasharray="5,5"></path>
              <path d="M 50 100 C 120 50, 150 120, 280 10" fill="none" strokeDasharray="3,3"></path>
            </svg>

            <span className="absolute bottom-2 left-2 text-[8px] text-white/40 uppercase">SECTOR GRID 4C COOP</span>
          </div>

          <div className="flex justify-between items-center text-[8px] text-slate-400 uppercase">
            <span>CO-OP VEHICLE TRACKING: <span className="text-white">Active</span></span>
            <span>ERROR RATIO: <span className="text-emerald-400">0.00%</span></span>
          </div>
        </div>
      </section>
    </div>
  );
}
