import { useState, useRef, useEffect } from 'react';
import { ConsoleColorPalette } from '../types';
import { Send, Sparkles, Cpu, AlertTriangle, RefreshCw, X } from 'lucide-react';

interface AIAnalystProps {
  currentPalette: ConsoleColorPalette;
  isOpen: boolean;
  onClose: () => void;
  onTriggerAlert?: (message: string) => void;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function AIAnalyst({ currentPalette, isOpen, onClose, onTriggerAlert }: AIAnalystProps) {
  const [inputPrompt, setInputPrompt] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: '### SYSTEM READY: AETHERIS AI MAINFRAME V3.12\n\nGreetings, Operative. I am *AETHERIS ONLINE*, monitoring Fusion Core Alpha, Dynamic Mobilities, and civilian sentries across all 12 sovereign quadrants.\n\nQuery any telemetry or select one of our preset neural models below to simulate system stresses!'
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const presets = [
    { label: 'Forecast Traffic Bottlenecks', prompt: 'Forecast traffic congestion indices across the main bridges for the next 12 hours.' },
    { label: 'Verify Fusion Core Core Kelvin Stress', prompt: 'Perform a thermal sensor diagnostics stress test on Fusion Core Alpha superconductors.' },
    { label: 'Query Sentry Batteries', prompt: 'Give me battery levels, spatial positions, and response times of high-altitude civil drones.' },
    { label: 'Initiate Carbon Sink Purge', prompt: 'Draft a plan to activate physical atmospheric scrubbers in Sector 3 and Sector 7.' }
  ];

  const valuePalette: Record<ConsoleColorPalette, { text: string; bg: string; border: string; glow: string; accent: string }> = {
    cyan: { text: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', glow: 'shadow-[0_0_15px_rgba(34,211,238,0.25)]', accent: 'text-cyan-400' },
    blue: { text: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30', glow: 'shadow-[0_0_15px_rgba(59,130,246,0.25)]', accent: 'text-blue-400' },
    purple: { text: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/30', glow: 'shadow-[0_0_15px_rgba(139,92,246,0.25)]', accent: 'text-purple-400' },
    emerald: { text: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', glow: 'shadow-[0_0_15px_rgba(16,185,129,0.25)]', accent: 'text-emerald-400' },
    crimson: { text: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30', glow: 'shadow-[0_0_15px_rgba(239,68,68,0.25)]', accent: 'text-red-400' }
  };

  const style = valuePalette[currentPalette];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = async (promptToSend: string) => {
    if (!promptToSend.trim() || isLoading) return;

    const userMsg = { role: 'user' as const, text: promptToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsLoading(true);

    try {
      const chatHistory = messages.slice(1); // Skip initial warm-up system greeting for context compression
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptToSend, history: chatHistory })
      });
      const data = await res.json();
      
      if (data.error) {
        setMessages((prev) => [...prev, { role: 'model', text: `### [SYSTEM FAILSAFE INTERRUPTED]\n\nDiagnostic anomaly detected: ${data.error}` }]);
      } else {
        setMessages((prev) => [...prev, { role: 'model', text: data.text }]);
        // If the workspace wants feedback alert trigger
        if (onTriggerAlert && (promptToSend.toLowerCase().includes('core') || promptToSend.toLowerCase().includes('purge'))) {
          onTriggerAlert(`AI Command Executed: ${promptToSend.slice(0, 30)}...`);
        }
      }
    } catch (err: any) {
      setMessages((prev) => [...prev, { role: 'model', text: `### [OFFLINE NODE EXCEPTION]\n\nUnable to reach central cloud neural coprocessor over server networks.` }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[450px] bg-slate-955/95 border-l border-white/10 z-50 flex flex-col glass-card h-screen">
      {/* HUD Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-slate-900/40 relative">
        <div className="absolute top-0 left-0 w-3 h-[1px] bg-cyan-400"></div>
        <div className="absolute top-0 left-0 w-[1px] h-3 bg-cyan-400"></div>

        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping absolute"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 relative z-10 mr-1.5"></div>
          <div>
            <h3 className="text-xs font-mono font-bold tracking-wider text-white uppercase flex items-center gap-1">
              Aetheris Mainframe Node <Cpu className="w-3.5 h-3.5 inline text-cyan-400 text-glow-cyan animate-pulse" />
            </h3>
            <span className="text-[8px] font-mono text-white/40 tracking-widest uppercase">Secured Quantum Connection</span>
          </div>
        </div>

        <button onClick={onClose} className="p-1 rounded-md hover:bg-white/5 text-white/60 hover:text-white transition">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Stats Mini HUD */}
      <div className="bg-slate-900/60 p-2 border-b border-white/5 grid grid-cols-3 text-center text-[9px] font-mono text-white/50">
        <div>COPROCESSOR: <span className="text-glow-cyan text-cyan-400">ACTIVE</span></div>
        <div>LATENCY: <span className="text-white">12 ms</span></div>
        <div>ENTROPY: <span className="text-emerald-400">0.03%</span></div>
      </div>

      {/* Messages Window */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-xs scrollbar uppercase leading-relaxed text-white/80">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div className={`text-[8px] font-mono mb-1 text-white/45 uppercase tracking-wider`}>
              {msg.role === 'user' ? '► USER COMMAND' : '◀ MAINFRAME TELEMETRY'}
            </div>
            <div
              className={`p-3 rounded-lg leading-relaxed text-left relative max-w-[90%] whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'bg-slate-800 border border-white/10 text-white shadow-md'
                  : 'glass-card border border-cyan-500/20 text-white/90 shadow-[0_0_15px_rgba(34,211,238,0.05)]'
              }`}
            >
              {msg.role === 'model' && (
                <div className="absolute top-0 right-0 w-12 h-1 px-1 bg-cyan-400/20 rounded-bl text-[7px] text-cyan-400/80 font-mono tracking-widest text-center">
                  99.9%
                </div>
              )}
              {msg.text.split('\n\n').map((paragraph, pIdx) => {
                if (paragraph.startsWith('###')) {
                  return (
                    <h4 key={pIdx} className="text-[11px] font-mono font-bold text-cyan-400 tracking-wider mb-2 mt-1 uppercase text-glow-cyan">
                      {paragraph.replace('###', '').trim()}
                    </h4>
                  );
                }
                if (paragraph.startsWith('**') || paragraph.startsWith('*')) {
                  return (
                    <p key={pIdx} className="mb-2 italic text-cyan-300">
                      {paragraph.replace(/\*+/g, '').trim()}
                    </p>
                  );
                }
                return <p key={pIdx} className="mb-1.5 last:mb-0 text-white/80 leading-normal">{paragraph}</p>;
              })}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex flex-col items-start">
            <div className="text-[8px] font-mono mb-1 text-white/45 tracking-wider">◀ ANALYST PROCESSING...</div>
            <div className="glass-card border border-white/10 p-3 rounded-lg flex items-center gap-2 text-white/50 text-[10px] font-mono">
              <RefreshCw className="w-3 h-3 text-cyan-400 animate-spin" />
              <span>Querying orbital co-processors...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Preset Command Matrix */}
      <div className="p-3 border-t border-white/10 bg-slate-900/35">
        <div className="text-[8px] font-mono text-white/50 tracking-widest uppercase mb-2">Select Stress Model Matrix:</div>
        <div className="grid grid-cols-2 gap-1.5">
          {presets.map((preset, index) => (
            <button
              key={index}
              onClick={() => handleSubmit(preset.prompt)}
              disabled={isLoading}
              className="text-[9px] text-left font-mono border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-cyan-400/30 p-2 rounded-md transition text-slate-300 select-none block overflow-hidden text-ellipsis whitespace-nowrap"
              title={preset.prompt}
            >
              • {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Tray */}
      <div className="p-3 border-t border-white/10 bg-slate-900/70 flex gap-2">
        <input
          type="text"
          value={inputPrompt}
          onChange={(e) => setInputPrompt(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit(inputPrompt)}
          placeholder="Command Mainframe (e.g. status)..."
          disabled={isLoading}
          className="flex-1 bg-slate-950/90 text-white border border-white/10 rounded-md p-2 text-xs font-mono focus:outline-none focus:border-cyan-400 transition"
        />
        <button
          onClick={() => handleSubmit(inputPrompt)}
          disabled={isLoading || !inputPrompt.trim()}
          className={`px-3 focus:outline-none transition rounded-md flex items-center justify-center cursor-pointer ${
            inputPrompt.trim() && !isLoading
              ? 'bg-cyan-500 hover:bg-cyan-600 text-slate-950 border border-cyan-400'
              : 'bg-white/10 text-white/30 border border-white/5 cursor-not-allowed'
          }`}
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Footer warning */}
      <div className="p-1 px-3 text-[7px] text-center font-mono text-white/35 bg-slate-950 uppercase tracking-widest">
        Aetheris mainframe runs in full sovereign secure isolation
      </div>
    </div>
  );
}
