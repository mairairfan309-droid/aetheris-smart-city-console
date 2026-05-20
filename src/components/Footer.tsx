import { PageId, ConsoleColorPalette } from '../types';
import { Mail, ShieldCheck, Cpu, Layers } from 'lucide-react';

interface FooterProps {
  onChangePage: (page: PageId) => void;
  currentPalette: ConsoleColorPalette;
}

export default function Footer({ onChangePage, currentPalette }: FooterProps) {
  const links = [
    { label: 'Commune Hub', id: 'home' as PageId },
    { label: 'Analytics Screen', id: 'analytics' as PageId },
    { label: 'AI Cognition', id: 'ai-monitoring' as PageId },
    { label: 'Services Catalog', id: 'services' as PageId },
    { label: 'Intelligence Reports', id: 'blog' as PageId },
  ];

  const secondaryLinks = [
    { label: 'Operations Team', id: 'team' as PageId },
    { label: 'Platform Accordion', id: 'faq' as PageId },
    { label: 'Subscription Nodes', id: 'pricing' as PageId },
    { label: 'Sovereign Console', id: 'preview' as PageId },
  ];

  const paletteAccent: Record<ConsoleColorPalette, string> = {
    cyan: 'text-cyan-400',
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    emerald: 'text-emerald-400',
    crimson: 'text-red-400',
  };

  const paletteBorder: Record<ConsoleColorPalette, string> = {
    cyan: 'border-cyan-400/20',
    blue: 'border-blue-400/20',
    purple: 'border-purple-400/20',
    emerald: 'border-emerald-400/20',
    crimson: 'border-red-400/20',
  };

  return (
    <footer className="relative bg-slate-950 border-t border-white/15 overflow-hidden pt-12 pb-8">
      {/* Dynamic Cyber Vector Skyline Background (Pure CSS & SVG magic!) */}
      <div className="absolute inset-x-0 bottom-0 h-24 opacity-15 pointer-events-none select-none z-0">
        <svg className="w-full h-full fill-none stroke-cyan-500/30" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0,80 L80,80 L80,50 L120,50 L120,80 L200,80 L200,40 L260,40 L260,80 L320,80 L320,20 L380,20 L380,80 L440,80 L440,60 L500,60 L500,80 L583,80 L583,30 L640,30 L640,80 L720,80 L720,10 L800,10 L800,80 L880,80 L880,45 L940,45 L940,80 L1020,80 L1020,30 L1080,30 L1080,80 L1150,80 L1150,55 L1210,55 L1210,80 L1300,80 L1300,20 L1380,20 L1380,80 L1440,80" strokeWidth="1"></path>
          <path d="M0,90 L60,90 L60,70 L110,70 L110,90 L180,90 L180,55 L240,55 L240,90 L290,90 L290,40 L350,40 L350,90 L410,90 L410,75 L480,75 L480,90 L550,90 L550,45 L600,45 L600,90 L680,90 L680,30 L760,30 L760,90 L850,90 L850,55 L910,55 L910,90 L1000,90 L1000,50 L1060,50 L1060,90 L1120,90 L1120,70 L1180,70 L1180,90 L1260,90 L1260,35 L1340,35 L1340,90 L1440,90" strokeWidth="0.5" strokeDasharray="3,3"></path>
        </svg>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 relative z-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Core Description Column */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4 group cursor-pointer" onClick={() => onChangePage('home')}>
            <Layers className={`w-5 h-5 ${paletteAccent[currentPalette]}`} />
            <span className="text-xs font-sans font-extrabold tracking-widest text-slate-100">
              AETHERIS CONSTRUCT
            </span>
          </div>
          <p className="text-[11px] font-sans text-white/50 leading-relaxed max-w-xs mb-4">
            Securing safe human equilibrium and operational optimization across masterplanned mega-scale spaces. Built for sovereign futures.
          </p>
          <div className="flex items-center gap-2 text-[8px] font-mono text-white/40">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>ENCRYPTION AUTH: SOP-124-LEDGER</span>
          </div>
        </div>

        {/* Links lists 1 */}
        <div>
          <h4 className="text-[10px] font-mono text-white/80 uppercase tracking-widest mb-3 border-l border-cyan-400 pl-2">
            Central Channels
          </h4>
          <ul className="space-y-1.5 text-[10px] font-sans text-white/45 uppercase tracking-wide">
            {links.map((link) => (
              <li key={link.id}>
                <button 
                  onClick={() => onChangePage(link.id)}
                  className="hover:text-white transition cursor-pointer select-none"
                >
                  // {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Links list 2 */}
        <div>
          <h4 className="text-[10px] font-mono text-white/80 uppercase tracking-widest mb-3 border-l border-cyan-400 pl-2">
            Admin Matrix
          </h4>
          <ul className="space-y-1.5 text-[10px] font-sans text-white/45 uppercase tracking-wide">
            {secondaryLinks.map((link) => (
              <li key={link.id}>
                <button 
                  onClick={() => onChangePage(link.id)}
                  className="hover:text-white transition cursor-pointer select-none"
                >
                  // {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Subscription Newsletter Tray */}
        <div>
          <h4 className="text-[10px] font-mono text-white/80 uppercase tracking-widest mb-3 border-l border-cyan-400 pl-2">
            Mainframe Broadcasts
          </h4>
          <p className="text-[10px] font-sans text-white/50 mb-3 leading-relaxed">
            Subscribe to secure carbon reports and orbital schedule changes. Direct feeds.
          </p>
          <div className="flex gap-1 bg-slate-900 border border-white/10 p-1.5 rounded-lg max-w-xs">
            <input 
              type="email" 
              placeholder="operator@sovereign.gov"
              className="flex-1 bg-transparent text-[10px] font-mono text-white focus:outline-none px-1 placeholder-white/30"
            />
            <button className={`p-1 px-2 text-[9px] font-mono bg-cyan-400 hover:bg-cyan-500 text-slate-950 rounded transition font-bold select-none cursor-pointer`}>
              LINK
            </button>
          </div>
        </div>
      </div>

      {/* Under-Footer system signatures */}
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[8px] font-mono text-white/40 tracking-wider">
        <span>© 2026 AETHERIS SOVEREIGN MAIN SYSTEM. ALL SECURED RIGHTS CONSERVED.</span>
        <div className="flex items-center gap-4 mt-2 sm:mt-0">
          <span>LATENCY: 5ms SECURE LINK</span>
          <span>LOCATION COORDINATES: 25.2048° N, 55.2708° E</span>
        </div>
      </div>
    </footer>
  );
}
