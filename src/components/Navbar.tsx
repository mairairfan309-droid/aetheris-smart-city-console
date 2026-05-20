import { useState, useEffect } from 'react';
import { PageId, ConsoleColorPalette } from '../types';
import { 
  Building2, 
  Activity, 
  Cpu, 
  ShieldAlert, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  Layers, 
  Sparkles,
  Award,
  BookOpen
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  onChangePage: (page: PageId) => void;
  currentPalette: ConsoleColorPalette;
  onOpenAIAnalyst: () => void;
  activeAlertCount: number;
}

export default function Navbar({ 
  currentPage, 
  onChangePage, 
  currentPalette, 
  onOpenAIAnalyst,
  activeAlertCount 
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [systemTime, setSystemTime] = useState('21:36:36');

  // Real-time HUD Clock Updates
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setSystemTime(now.toISOString().substring(11, 19));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const menuItems: { id: PageId; label: string; icon: any; category: 'core' | 'support' }[] = [
    { id: 'home', label: 'COMMUNE HUB', icon: Building2, category: 'core' },
    { id: 'analytics', label: 'ANALYTICS SCREEN', icon: Activity, category: 'core' },
    { id: 'ai-monitoring', label: 'AI COGNITION', icon: Cpu, category: 'core' },
    { id: 'preview', label: 'CONTROL DASHBOARD', icon: Layers, category: 'core' },
    { id: 'services', label: 'SMART SERVICES', icon: Award, category: 'support' },
    { id: 'blog', label: 'INTELLIGENCE REPORT', icon: BookOpen, category: 'support' },
    { id: 'contact', label: 'COMMS CENTER', icon: MapPin, category: 'support' },
  ];

  const paletteGlowColors: Record<ConsoleColorPalette, string> = {
    cyan: 'text-cyan-400 text-glow-cyan',
    blue: 'text-blue-500 shadow-blue-500/10',
    purple: 'text-purple-500 shadow-purple-500/10',
    emerald: 'text-emerald-500 shadow-emerald-500/10',
    crimson: 'text-red-500 shadow-red-500/10',
  };

  const borderThemes: Record<ConsoleColorPalette, string> = {
    cyan: 'border-cyan-400/40',
    blue: 'border-blue-400/40',
    purple: 'border-purple-400/40',
    emerald: 'border-emerald-400/40',
    crimson: 'border-red-400/40',
  };

  const bgActiveThemes: Record<ConsoleColorPalette, string> = {
    cyan: 'bg-cyan-500/10 text-cyan-400 border border-cyan-400/30',
    blue: 'bg-blue-500/10 text-blue-400 border border-blue-400/30',
    purple: 'bg-purple-500/10 text-purple-400 border border-purple-400/30',
    emerald: 'bg-emerald-500/10 text-emerald-400 border border-emerald-400/30',
    crimson: 'bg-red-500/10 text-red-500 border border-red-500/30',
  };

  return (
    <>
      <header className="sticky top-0 w-full z-45 glass-card border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
        {/* Upper Micro-StatusBar */}
        <div className="border-b border-white/5 bg-slate-900/40 px-4 md:px-8 py-1.5 flex justify-between items-center text-[8px] font-mono tracking-widest text-white/50 select-none">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>GRID MAINFRAME FEED STATUS: ONLINE</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-white/40" />
              <span className="text-white/70 font-bold">{systemTime} UTC</span>
            </div>
            <span>NODE: CO-LAT_3000</span>
          </div>
        </div>

        {/* Core Header Navigation Box */}
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <button 
            onClick={() => onChangePage('home')}
            className="flex items-center gap-2 text-left cursor-pointer group"
          >
            <div className={`p-2 rounded border bg-white/[0.02] ${borderThemes[currentPalette]} transition group-hover:scale-105`}>
              <Layers className={`w-5 h-5 ${paletteGlowColors[currentPalette]}`} />
            </div>
            <div>
              <span className="text-sm font-sans font-black tracking-wider text-slate-100 flex items-center gap-1">
                AETHERIS <span className="text-[10px] font-mono tracking-widest font-normal text-white/60">CONSOL-V3</span>
              </span>
              <span className="block text-[8px] font-mono text-white/40 tracking-widest">SOVEREIGN NETWORK TERMINAL</span>
            </div>
          </button>

          {/* Desktop Core Router Links */}
          <nav className="hidden lg:flex items-center gap-2">
            {menuItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onChangePage(item.id)}
                  className={`text-[10px] uppercase font-mono tracking-wider px-3.5 py-1.5 rounded transition cursor-pointer select-none ${
                    isActive ? bgActiveThemes[currentPalette] : 'text-white/60 hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Hand Control Matrix */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => onChangePage('preview')}
              className="relative text-[9px] font-mono border border-cyan-400/20 bg-cyan-400/5 hover:bg-cyan-400/10 text-cyan-400 inline-flex items-center gap-1.5 px-3 py-1.5 rounded transition uppercase select-none cursor-pointer border-glow-cyan"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping absolute top-0.5 right-0.5"></div>
              <span>COMMAND DASHBOARD</span>
            </button>

            <button
              onClick={onOpenAIAnalyst}
              className="text-[9px] font-mono border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-cyan-400/30 text-white inline-flex items-center gap-1.5 px-3 py-1.5 rounded transition uppercase select-none cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
              <span>AI CHAT</span>
            </button>
          </div>

          {/* Mobile Menu Action Handlers */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={onOpenAIAnalyst}
              className="p-2 rounded border border-white/10 bg-white/[0.02] text-white/80"
              title="Query AI Mainframe"
            >
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded border border-white/10 bg-white/[0.02] text-white/80 select-none cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Floating Mobile Mainframe Menu Container */}
      {isMobileMenuOpen && (
        <div className="fixed inset-x-0 top-[88px] bg-slate-950/95 backdrop-blur-lg border-b border-white/10 z-40 p-4 shadow-2xl block lg:hidden">
          <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-3 border-b border-white/5 pb-1">
            Core Urban Modules
          </div>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {menuItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onChangePage(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 text-[10px] font-mono tracking-wider p-2.5 rounded transition text-left cursor-pointer ${
                    isActive ? bgActiveThemes[currentPalette] : 'text-white/75 bg-white/[0.01] hover:bg-white/[0.04]'
                  }`}
                >
                  <item.icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-3 border-b border-white/5 pb-1">
            Operations Mainframe Panels
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'about', label: 'ROADMAP' },
              { id: 'team', label: 'OPERATIONS TEAM' },
              { id: 'faq', label: 'FAQ SYSTEM' },
              { id: 'pricing', label: 'CLUSTER PLANS' },
            ].map((page) => (
              <button
                key={page.id}
                onClick={() => {
                  onChangePage(page.id as PageId);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-[9px] font-mono tracking-wider p-2 rounded transition text-left cursor-pointer ${
                  currentPage === page.id ? bgActiveThemes[currentPalette] : 'text-white/60 hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                // {page.label}
              </button>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 flex gap-2">
            <button
              onClick={() => {
                onChangePage('preview');
                setIsMobileMenuOpen(false);
              }}
              className="flex-1 text-center text-[10px] font-mono font-bold bg-cyan-400 hover:bg-cyan-500 text-slate-950 p-2.5 rounded select-none uppercase tracking-widest cursor-pointer"
            >
              Sovereign Console Preview
            </button>
          </div>
        </div>
      )}
    </>
  );
}
