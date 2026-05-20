import { useState, FormEvent } from 'react';
import { PageId, ConsoleColorPalette, SmartService, BlogPost, FaqItem, TeamMember, PricingPlan } from '../types';
import { 
  Building2, 
  MapPin, 
  Mail, 
  Phone, 
  ArrowUpRight, 
  ShieldCheck, 
  Briefcase, 
  HelpCircle, 
  CreditCard,
  Target, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  Search,
  BookOpen
} from 'lucide-react';
import { SMART_SERVICES, BLOG_POSTS, FAQS, TEAM_MEMBERS, PRICING_PLANS } from '../data';

/* ------------------------------------------------------------
   ABOUT SMART CITY PAGE VIEW
   ------------------------------------------------------------ */
export function About({ currentPalette }: { currentPalette: ConsoleColorPalette }) {
  const milestones = [
    { year: '2021', title: 'Aetheris Project Conception', desc: 'Global software blueprints established by deep-cognitive computer vision pioneers.' },
    { year: '2023', title: 'Mainframe Main Sub-Core Operational', desc: 'Central server node deployed with passive biometric zero-knowledge tokenization.' },
    { year: '2025', title: 'Fusion Core Superconductor Ignition', desc: 'Helium-3 reactors mapped to downtown residential solar collectors successfully.' },
    { year: '2026', title: 'Alpha Autonomous Operations', desc: 'Aetheris achieves fully automated sovereign carbon neutrality benchmarks.' }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-xs font-mono text-cyan-400 tracking-wider">// PLATFORM ORIGIN DECK</h2>
        <h1 className="text-2xl font-sans font-black text-white uppercase tracking-tight">reimagining connected ecosystems</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <p className="text-sm font-sans text-slate-200 leading-relaxed uppercase font-black">
            The fundamental mission of AETHERIS is to synchronize human equilibrium with hyper-scaled spatial technologies.
          </p>
          <p className="text-xs font-sans text-slate-400 leading-relaxed">
            By embedding custom edge-coprocessors and helium fusion matrices directly into urban structures, our Operating System manages traffic flows, carbon sinks, and emergency sentinels autonomously.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-3.5 border border-white/5 bg-white/[0.01] rounded-xl text-center">
              <div className="text-2xl font-sans font-black text-cyan-400 text-glow-cyan">4.2M+</div>
              <div className="text-[9px] font-mono text-white/50 uppercase tracking-widest mt-1">OPERATIONAL ASSETS IN-SYNC</div>
            </div>
            <div className="p-3.5 border border-white/5 bg-white/[0.01] rounded-xl text-center">
              <div className="text-2xl font-sans font-black text-cyan-400 text-glow-cyan">0.03%</div>
              <div className="text-[9px] font-mono text-white/50 uppercase tracking-widest mt-1">CENTRIC SYSTEM LATENCY</div>
            </div>
          </div>
        </div>

        {/* Chronological timeline layout of smart city milestones */}
        <div className="glass-card p-5 border border-white/10 rounded-2xl relative">
          <h3 className="text-xs font-mono text-white uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
            Holographic Milestone Chronology
          </h3>
          <div className="space-y-4 font-mono text-[10px] leading-relaxed relative">
            <div className="absolute left-1.5 top-2 bottom-2 w-[1px] bg-cyan-400/25"></div>
            {milestones.map((mil, idx) => (
              <div key={idx} className="relative pl-6 flex flex-col gap-0.5">
                {/* Visual marker */}
                <span className="absolute left-0 top-1 w-3.5 h-3.5 rounded-full border-2 border-cyan-400 bg-slate-900 z-10"></span>
                <span className="text-cyan-400 font-bold uppercase">{mil.year} — {mil.title}</span>
                <span className="text-white/45 uppercase text-[9px] mt-0.5">{mil.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------
   SMART SERVICES CATALOG VIEW
   ------------------------------------------------------------ */
export function Services({ currentPalette }: { currentPalette: ConsoleColorPalette }) {
  const [selectedService, setSelectedService] = useState<SmartService | null>(null);

  return (
    <div className="space-y-8">
      <div className="border-b border-white/10 pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-xs font-mono text-cyan-400 tracking-wider">// OPERATIONS PORTAL</h2>
          <h1 className="text-2xl font-sans font-black text-white uppercase tracking-tight">Autonomous Municipal Services</h1>
        </div>
        <span className="text-[8px] font-mono text-white/30 tracking-widest uppercase hidden md:inline">
          ALL CHANNELS WORKING AT OPT-STAGE
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SMART_SERVICES.map((srv) => (
          <div
            key={srv.id}
            onClick={() => setSelectedService(srv)}
            className="glass-card p-5 border border-white/5 rounded-2xl block hover:bg-slate-900/40 hover:border-cyan-400/20 hover:scale-[1.01] transition-all cursor-pointer relative group"
          >
            <div className="text-glow-cyan text-cyan-400 font-bold font-mono text-[9px] uppercase tracking-widest mb-2 flex items-center justify-between">
              <span>{srv.category} node</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
            </div>

            <h3 className="text-sm font-sans font-black tracking-tight text-white mb-2 uppercase">
              {srv.title}
            </h3>

            <p className="text-[11px] font-sans text-white/55 leading-relaxed mb-4">
              {srv.description}
            </p>

            <div className="flex justify-between items-center text-[10px] font-mono pt-3 border-t border-white/5 text-slate-300">
              <span className="uppercase text-white/40">Load index:</span>
              <span className="text-cyan-400 text-glow-cyan font-bold block">{srv.efficiencyValue}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Popup Modal Overlay relative */}
      {selectedService && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="glass-card border border-white/15 max-w-lg w-full rounded-2xl p-6 relative shadow-2xl space-y-4">
            <div className="absolute top-4 right-4 text-[10px] font-mono">
              <button 
                onClick={() => setSelectedService(null)}
                className="text-white/40 hover:text-white transition cursor-pointer select-none"
              >
                [ CLOSE CAPSULE ]
              </button>
            </div>

            <span className="text-[9px] font-mono text-cyan-400 text-glow-cyan uppercase tracking-widest block">
              SYSTEM SUITE SPECIFICATION PROTOCOL // {selectedService.category}
            </span>

            <h2 className="text-lg font-sans font-black text-white uppercase tracking-wider">{selectedService.title}</h2>
            
            <p className="text-xs font-sans text-slate-300 leading-relaxed">
              {selectedService.longDescription}
            </p>

            <div className="p-3 rounded-lg bg-white/[0.01] border border-white/5 text-[9px] font-mono text-slate-400 space-y-1">
              <div>• NODE STATUS CODE: <span className="text-emerald-400">OPERATIONAL_v38</span></div>
              <div>• RESPONSE SLA LAG: <span className="text-white">MILLISECOND INTERVAL REALTIME LOOPS</span></div>
              <div>• DECENTRALIZED INTEGRATION: <span className="text-white">QUANTUM BROADCAST LEDGER SIGNED</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------
   BLOG / INTELLIGENCE REPORTS VIEW
   ------------------------------------------------------------ */
export function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <div className="space-y-8">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-xs font-mono text-cyan-400 tracking-wider">// CENTRAL BROADCAST CHANNELS</h2>
        <h1 className="text-2xl font-sans font-black text-white uppercase tracking-tight">Mainframe Intelligence reports</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {BLOG_POSTS.map((post) => (
          <div
            key={post.id}
            className="glass-card rounded-2xl border border-white/5 overflow-hidden flex flex-col justify-between"
          >
            {/* Aesthetic digital circuit vector placeholder for high performance */}
            <div className="h-44 bg-slate-900 border-b border-white/5 p-4 flex flex-col justify-between relative font-mono text-[9px] text-white/40 overflow-hidden">
              <div className="absolute inset-0 cyber-grid opacity-30"></div>
              <span className="bg-slate-950/80 px-2 py-0.5 rounded border border-white/5 relative z-10 self-start text-cyan-400">
                {post.category}
              </span>
              <BookOpen className="w-8 h-8 text-cyan-500/10 absolute bottom-4 right-4" />
              <div className="relative z-10 uppercase">
                <div>AUTHOR: {post.author}</div>
                <div>ROLE: {post.authorRole}</div>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <span className="text-[8px] font-mono text-white/35 uppercase">{post.date} • {post.readTime} read</span>
                <h3 className="text-sm font-sans font-black text-white leading-tight uppercase group-hover:text-cyan-400">
                  {post.title}
                </h3>
                <p className="text-[11px] font-sans text-white/50 leading-relaxed">
                  {post.summary}
                </p>
              </div>

              <button
                onClick={() => setSelectedPost(post)}
                className="text-[9px] font-mono border border-cyan-400/20 bg-cyan-400/5 hover:bg-cyan-400/15 text-cyan-400 px-3 py-1.5 rounded transition uppercase font-bold tracking-widest text-center block cursor-pointer select-none border-glow-cyan"
              >
                Decrypt Full Log File
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Reader Modal Decrypt */}
      {selectedPost && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="glass-card border border-white/15 max-w-2xl w-full rounded-2xl p-6 relative shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto hide-scrollbar">
            <div className="absolute top-4 right-4 text-[10px] font-mono">
              <button 
                onClick={() => setSelectedPost(null)}
                className="text-white/40 hover:text-white transition cursor-pointer select-none"
              >
                [ CLOSE READER ]
              </button>
            </div>

            <div className="border-b border-white/5 pb-2 text-[8px] font-mono text-white/35 uppercase">
              DECRYPTED FEED: {selectedPost.id} // {selectedPost.date}
            </div>

            <h2 className="text-xl font-sans font-black text-white uppercase tracking-tight leading-tight pt-1">
              {selectedPost.title}
            </h2>

            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
                {selectedPost.author} ({selectedPost.authorRole})
              </span>
            </div>

            <div className="text-xs font-sans text-slate-300 leading-relaxed uppercase space-y-3 whitespace-pre-line border-t border-white/5 pt-3">
              {selectedPost.content}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------
   FAQ ACCORDION SYSTEM VIEW
   ------------------------------------------------------------ */
export function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-xs font-mono text-cyan-400 tracking-wider">// COGNITIVE PROTOCOLS QUESTIONS</h2>
        <h1 className="text-2xl font-sans font-black text-white uppercase tracking-tight">Civic Mainframe Accordion</h1>
      </div>

      <div className="max-w-xl mx-auto space-y-3">
        {FAQS.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="glass-card border border-white/5 rounded-xl transition"
            >
              <button
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full text-left p-4 flex items-center justify-between text-xs font-mono uppercase text-slate-200 hover:text-white tracking-wide transition cursor-pointer select-none"
              >
                <span>{faq.question}</span>
                {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
              
              {isOpen && (
                <div className="px-4 pb-4 text-[11px] font-sans text-white/55 leading-relaxed uppercase border-t border-white/5 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------
   PRICING PLAN LAYOUT CONFIG VIEW
   ------------------------------------------------------------ */
export function Pricing() {
  const [currencyToggle, setCurrencyToggle] = useState<'USD' | 'NODE_CREDITS'>('USD');

  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xs font-mono text-cyan-400 tracking-wider">// INFRASTRUCTURE QUOTA MODELS</h2>
          <h1 className="text-2xl font-sans font-black text-white uppercase tracking-tight">Mainframe Clusters Subscriptions</h1>
        </div>
        
        {/* Toggle pricing metric */}
        <div className="flex gap-1.5 bg-slate-900 border border-white/10 p-1 rounded-lg">
          <button 
            onClick={() => setCurrencyToggle('USD')}
            className={`px-3 py-1 rounded text-[8px] font-mono uppercase tracking-widest cursor-pointer select-none transition ${
              currencyToggle === 'USD' ? 'bg-cyan-400 text-slate-950 font-black' : 'text-white/40'
            }`}
          >
            Sovereign USD
          </button>
          <button 
            onClick={() => setCurrencyToggle('NODE_CREDITS')}
            className={`px-3 py-1 rounded text-[8px] font-mono uppercase tracking-widest cursor-pointer select-none transition ${
              currencyToggle === 'NODE_CREDITS' ? 'bg-cyan-400 text-slate-950 font-black' : 'text-white/40'
            }`}
          >
            Sovereign Credits
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {PRICING_PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`glass-card rounded-2xl p-5 flex flex-col justify-between border relative ${
              plan.isPopular ? 'border-cyan-400/40 shadow-[0_0_20px_rgba(34,211,238,0.1)]' : 'border-white/5'
            }`}
          >
            {plan.isPopular && (
              <span className="absolute top-3 right-3 text-[7px] font-mono bg-cyan-400 text-slate-950 px-2 py-0.5 rounded font-black tracking-widest uppercase">
                MOST ACTIVE SUITE
              </span>
            )}

            <div className="space-y-3">
              <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest block font-bold">
                CLUSTER NODES MATRIX: {plan.nodeLimit}
              </span>
              
              <h3 className="text-base font-sans font-black text-white uppercase tracking-wider">{plan.name}</h3>
              
              <div className="pb-3 border-b border-white/5 flex items-baseline gap-1.5 font-sans">
                <span className="text-2xl font-black text-cyan-400 text-glow-cyan">
                  {currencyToggle === 'USD' ? plan.price : `${(Number(plan.price.replace(/[^0-9]/g, '')) * 1.5).toLocaleString()} Ҕ`}
                </span>
                <span className="text-[10px] text-white/40 uppercase font-mono">{plan.billing}</span>
              </div>

              <p className="text-[11px] text-white/50 leading-relaxed font-sans mt-2">{plan.description}</p>

              <ul className="space-y-2 pt-2 text-[10px] font-mono text-slate-300">
                {plan.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-1.5 truncate">
                    <span className="text-cyan-400 select-none">•</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button className={`w-full text-center mt-6 p-2 rounded text-[10px] font-mono uppercase tracking-widest transition cursor-pointer select-none font-black ${
              plan.isPopular 
                ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-500' 
                : 'border border-white/10 hover:border-cyan-400/30 text-white hover:bg-white/[0.02]'
            }`}>
              Synchronize Mainframe Cluster
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------
   TEAM / DIRECTORY MEMBERS PANEL VIEW
   ------------------------------------------------------------ */
export function Team() {
  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-xs font-mono text-cyan-400 tracking-wider">// MAIN SYSTEM OFFICIAL DIRECTORY</h2>
        <h1 className="text-2xl font-sans font-black text-white uppercase tracking-tight">Mainframe operations team</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {TEAM_MEMBERS.map((member) => (
          <div key={member.id} className="glass-card rounded-2xl overflow-hidden border border-white/5">
            {/* Visual background placeholder vector for teams */}
            <div className="h-28 bg-slate-900/60 p-4 border-b border-white/5 relative font-mono text-[9px] text-white/35 flex flex-col justify-between overflow-hidden">
              <div className="absolute inset-0 cyber-grid opacity-30"></div>
              <div className="flex justify-between items-center relative z-10 uppercase">
                <span>{member.division}</span>
                <span className={member.status === 'online' ? 'text-emerald-400 animate-pulse' : 'text-slate-400'}>
                  ● {member.status}
                </span>
              </div>
              <Briefcase className="w-10 h-10 text-cyan-500/5 absolute bottom-4 right-4" />
            </div>

            <div className="p-4 space-y-3 relative">
              <div className="space-y-0.5">
                <h3 className="text-xs font-sans font-bold text-slate-100 uppercase tracking-wide">{member.name}</h3>
                <span className="block text-[8px] font-mono text-cyan-400 uppercase tracking-widest">{member.role}</span>
              </div>

              <p className="text-[10px] font-sans text-white/50 leading-relaxed uppercase">
                {member.bio}
              </p>

              <div className="p-2 border border-white/5 bg-white/[0.01] rounded text-[8px] font-mono text-slate-400 flex justify-between items-center uppercase">
                <span>OPTIMIZE RATE:</span>
                <span className="text-white font-bold">{member.efficiencyRating}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------
   CONTACT PANEL COORDINATE DETAILS FORM
   ------------------------------------------------------------ */
export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', query: '' });
  const [commsFeedback, setCommsFeedback] = useState(false);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.query) return;

    setCommsFeedback(true);
    setFormData({ name: '', email: '', query: '' });
    setTimeout(() => {
      setCommsFeedback(false);
    }, 4500);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-xs font-mono text-cyan-400 tracking-wider">// COMMS DIRECT NODES</h2>
        <h1 className="text-2xl font-sans font-black text-white uppercase tracking-tight">Connect with the future</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Visual Local Coordinates detail cards */}
        <div className="space-y-4">
          <p className="text-sm font-sans text-slate-200 uppercase font-black leading-relaxed">
            Directly communicate with Central Sovereign Aetheris Administrative Clusters.
          </p>
          <p className="text-xs font-sans text-slate-400 leading-relaxed">
            Operators monitor queries around the millisecond clock. Typical decryption turnaround times average 12 minutes.
          </p>

          <div className="pt-2 space-y-2.5 text-[10px] font-mono text-slate-300">
            <div className="flex items-center gap-3 p-3 border border-white/5 bg-white/[0.01] rounded-xl font-bold">
              <MapPin className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>COORDINATES: Area 2 Core Sector Alpha, Aetheris Megastructure</span>
            </div>
            <div className="flex items-center gap-3 p-3 border border-white/5 bg-white/[0.01] rounded-xl font-bold">
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>TRANSMISSION REF: COMMS@AETHERIS-SOVEREIGN.GOV</span>
            </div>
            <div className="flex items-center gap-3 p-3 border border-white/5 bg-white/[0.01] rounded-xl font-bold">
              <Phone className="w-4 h-4 text-cyan-400" />
              <span>SECURE PHONE LINE: +971-SOV-AETHERIS</span>
            </div>
          </div>
        </div>

        {/* Contact form */}
        <div className="glass-card p-5 border border-white/10 rounded-2xl relative">
          <h3 className="text-xs font-mono text-white uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
            Direct Mainframe Query Capsule Form
          </h3>

          {commsFeedback ? (
            <div className="p-4 bg-emerald-500/5 rounded-lg border border-emerald-400/30 text-center font-mono text-[10px] text-emerald-300 space-y-1 animate-pulse">
              <div>✔ TRANSMISSION RESOLVED SUCCESSFULLY</div>
              <div className="text-white/40 uppercase">LEDGER BLOCK SIGNATURE RECORDED</div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-3 font-mono text-[10px]">
              <div className="space-y-1">
                <label className="text-white/60">OPERATIVE IDENTITY NAME:</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Operator Vane"
                  className="w-full bg-slate-950 border border-white/10 p-2 text-slate-100 placeholder-white/20 focus:outline-none focus:border-cyan-400 rounded transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-white/60">SECURE COMMS FEEDBACK EMAIL:</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="operator@sovereign.gov"
                  className="w-full bg-slate-950 border border-white/10 p-2 text-slate-100 placeholder-white/20 focus:outline-none focus:border-cyan-400 rounded transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-white/60">NODE STRESS METRIC QUERY:</label>
                <textarea
                  required
                  value={formData.query}
                  onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                  rows={3}
                  placeholder="Request system diagnostics details..."
                  className="w-full bg-slate-950 border border-white/10 p-2 text-slate-100 placeholder-white/20 focus:outline-none focus:border-cyan-400 rounded transition"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full text-center p-2 rounded text-[10px] font-mono text-slate-950 font-bold bg-cyan-400 hover:bg-cyan-500 transition uppercase tracking-widest cursor-pointer select-none"
              >
                Launch Query Capsule
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
