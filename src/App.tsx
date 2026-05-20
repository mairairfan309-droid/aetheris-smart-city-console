import { useState, useEffect } from 'react';
import { PageId, ConsoleColorPalette, UrbanAlert } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ThemeCustomizer from './components/ThemeCustomizer';
import AIAnalyst from './components/AIAnalyst';
import Home from './pages/Home';
import Analytics from './pages/Analytics';
import AIMonitoring from './pages/AIMonitoring';
import DashboardPreview from './pages/DashboardPreview';
import { 
  About, 
  Services, 
  Blog, 
  FAQ, 
  Pricing, 
  Team, 
  Contact 
} from './pages/OperationsPages';
import { INITIAL_ALERTS } from './data';
import { Bell, ShieldCheck, Cpu, Sliders, Play, Volume2, Sparkles, Server } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [currentPalette, setCurrentPalette] = useState<ConsoleColorPalette>('cyan');
  const [isAIAnalystOpen, setIsAIAnalystOpen] = useState(false);
  const [systemAlerts, setSystemAlerts] = useState<UrbanAlert[]>(INITIAL_ALERTS);

  // Floating Alert Banner Broker State
  const [broadcastAlert, setBroadcastAlert] = useState<string | null>(null);

  const triggerBroadcastAlert = (message: string) => {
    setBroadcastAlert(message);
    // Auto purge in 5s
    setTimeout(() => {
      setBroadcastAlert(null);
    }, 5000);
  };

  // Pre-load dynamic styling based on console layout palette selection
  const bodyThemes: Record<ConsoleColorPalette, string> = {
    cyan: 'theme-cyan selection:bg-cyan-500/20 selection:text-cyan-300',
    blue: 'theme-blue selection:bg-blue-500/20 selection:text-blue-300',
    purple: 'theme-purple selection:bg-purple-500/20 selection:text-purple-300',
    emerald: 'theme-emerald selection:bg-emerald-500/20 selection:text-emerald-300',
    crimson: 'theme-crimson selection:bg-red-500/20 selection:text-red-300',
  };

  const ringGlows: Record<ConsoleColorPalette, string> = {
    cyan: 'border-cyan-400/30 shadow-[0_0_20px_rgba(34,211,238,0.15)]',
    blue: 'border-blue-400/30 shadow-[0_0_20px_rgba(59,130,246,0.15)]',
    purple: 'border-purple-400/30 shadow-[0_0_20px_rgba(139,92,246,0.15)]',
    emerald: 'border-emerald-400/30 shadow-[0_0_20px_rgba(16,185,129,0.15)]',
    crimson: 'border-red-400/30 shadow-[0_0_20px_rgba(239,68,68,0.15)]',
  };

  const activeAlertCount = systemAlerts.filter(a => a.status === 'active').length;

  return (
    <div className={`min-h-screen bg-cyber-navy text-slate-100 font-sans antialiased relative overflow-x-hidden ${bodyThemes[currentPalette]}`}>
      {/* Background radial atmosphere glow glow circles matching the palette! */}
      <div className="absolute top-0 inset-x-0 h-[600px] pointer-events-none overflow-hidden select-none z-0">
        <div className={`absolute top-[-300px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full blur-[160px] opacity-15 transition-all duration-1000 ${
          currentPalette === 'cyan' ? 'bg-cyan-500' :
          currentPalette === 'blue' ? 'bg-blue-500' :
          currentPalette === 'purple' ? 'bg-purple-500' :
          currentPalette === 'emerald' ? 'bg-emerald-500' : 'bg-red-500'
        }`}></div>
      </div>

      {/* PERSISTENT HEADER HUD */}
      <Navbar 
        currentPage={currentPage}
        onChangePage={setCurrentPage}
        currentPalette={currentPalette}
        onOpenAIAnalyst={() => setIsAIAnalystOpen(true)}
        activeAlertCount={activeAlertCount}
      />

      {/* INTERACTIVE BROADCAST POPUP BANNER */}
      {broadcastAlert && (
        <div className="fixed top-20 left-12 right-12 md:left-auto md:right-8 md:max-w-md z-50 animate-fade-in-up">
          <div className="glass-card border border-rose-500/30 p-4 rounded-xl shadow-2xl bg-slate-950/95 flex items-start gap-3 border-glow-rose">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping mt-1 flex-shrink-0"></span>
            <div className="flex-1 space-y-0.5">
              <h4 className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-widest">◀ ALARM BROADCAST INITIATED</h4>
              <p className="text-[10px] font-sans text-slate-200 uppercase leading-normal">{broadcastAlert}</p>
            </div>
          </div>
        </div>
      )}

      {/* MAIN SYSTEM CONTAINER WRAP */}
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 py-8 relative z-10 flex flex-col lg:flex-row gap-8">
        {/* Core dynamic pages router outlet */}
        <section className="flex-1 min-w-0">
          {currentPage === 'home' && (
            <Home 
              onChangePage={setCurrentPage} 
              currentPalette={currentPalette} 
              onOpenAI={() => setIsAIAnalystOpen(true)}
            />
          )}
          {currentPage === 'analytics' && <Analytics currentPalette={currentPalette} />}
          {currentPage === 'ai-monitoring' && <AIMonitoring currentPalette={currentPalette} />}
          {currentPage === 'preview' && (
            <DashboardPreview 
              currentPalette={currentPalette} 
              onOpenAIAnalyst={() => setIsAIAnalystOpen(true)}
              onTriggerAlert={triggerBroadcastAlert}
            />
          )}
          {currentPage === 'services' && <Services currentPalette={currentPalette} />}
          {currentPage === 'about' && <About currentPalette={currentPalette} />}
          {currentPage === 'blog' && <Blog />}
          {currentPage === 'faq' && <FAQ />}
          {currentPage === 'pricing' && <Pricing />}
          {currentPage === 'team' && <Team />}
          {currentPage === 'contact' && <Contact />}
        </section>

        {/* PERSISTENT SIDEBAR UTILITIES LAYOUT PANEL (Fits bento philosophy beautifully) */}
        <aside className="w-full lg:w-80 flex-shrink-0 space-y-6">
          {/* Diagnostic Widget */}
          <div className="glass-card border border-white/5 p-4 rounded-xl space-y-3 relative select-none">
            <div className="flex items-center gap-1.5 border-b border-white/5 pb-2 text-[10px] font-mono text-white/50">
              <Server className="w-4 h-4 text-cyan-400" />
              <span className="uppercase">MUNICIPAL LINK OVERVIEW</span>
            </div>
            
            <div className="grid grid-cols-2 gap-2 text-[9px] font-mono text-slate-300">
              <div className="p-2 border border-white/5 bg-white/[0.01] rounded">
                SECURE IP: <span className="text-white block">3000:LOCAL</span>
              </div>
              <div className="p-2 border border-white/5 bg-white/[0.01] rounded">
                GIGA-CHIPS: <span className="text-cyan-400 block tracking-widest font-bold">100% OK</span>
              </div>
            </div>

            <button
              onClick={() => setCurrentPage('preview')}
              className="w-full text-center border border-white/10 hover:border-cyan-400/30 bg-white/[0.01] hover:bg-cyan-500/10 text-white hover:text-cyan-400 p-2 rounded text-[9px] font-mono uppercase tracking-widest transition cursor-pointer select-none"
            >
              // Open System Controls
            </button>
          </div>

          {/* Theme customizer controller stack */}
          <ThemeCustomizer 
            currentPalette={currentPalette}
            onChangePalette={setCurrentPalette}
          />
        </aside>
      </main>

      {/* FULL PERSISTENT AI CHAT DRAWER */}
      <AIAnalyst 
        currentPalette={currentPalette}
        isOpen={isAIAnalystOpen}
        onClose={() => setIsAIAnalystOpen(false)}
        onTriggerAlert={triggerBroadcastAlert}
      />

      {/* FOOTER BAR */}
      <Footer 
        onChangePage={setCurrentPage}
        currentPalette={currentPalette}
      />
    </div>
  );
}
