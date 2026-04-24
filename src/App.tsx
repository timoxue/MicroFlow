import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, 
  Workflow, 
  ShieldCheck, 
  PieChart, 
  ChevronRight, 
  Activity, 
  Terminal, 
  Zap, 
  Layers, 
  Lock, 
  Search, 
  ExternalLink, 
  Box, 
  Dna, 
  TrendingUp, 
  Globe, 
  FileCode,
  ArrowUpRight,
  Menu,
  X,
  CreditCard,
  Rocket,
  CheckCircle2,
  Sparkles,
  Bot,
  BrainCircuit,
  Database,
  RefreshCcw,
  LucideIcon
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

// --- AI Initialization ---
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// --- Components ---

const AICoreIcon = () => (
  <div className="relative w-10 h-10 flex items-center justify-center overflow-hidden">
    {/* Concentric gravitational waves pulling inward */}
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        initial={{ scale: 1.5, opacity: 0, rotate: 0 }}
        animate={{ 
          scale: [1.5, 0.2], 
          opacity: [0, 0.8, 0],
          rotate: [0, 180] 
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          delay: i * 1,
          ease: "easeIn"
        }}
        className="absolute inset-0 border border-brand-gold/40 rounded-full"
      />
    ))}
    
    {/* Swirling energy particles */}
    {[0, 90, 180, 270].map((angle, i) => (
      <motion.div
        key={`p-${i}`}
        animate={{ 
          rotate: [angle, angle + 360],
          scale: [1, 0]
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity, 
          ease: "linear"
        }}
        className="absolute w-full h-full"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-brand-gold rounded-full shadow-[0_0_8px_rgba(255,184,0,0.8)]" />
      </motion.div>
    ))}

    <div className="relative z-10 w-3.5 h-3.5 bg-brand-gold rounded-sm shadow-[0_0_20px_rgba(255,184,0,1)] rotate-45" />
    
    <motion.div 
      animate={{ opacity: [0.4, 0.8, 0.4], scale: [0.8, 1.1, 0.8] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute inset-2 bg-brand-gold/30 blur-sm rounded-full"
    />
  </div>
);

const TokenFlow = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
      <svg className="w-full h-full" preserveAspectRatio="none">
        {/* Paths from Left to Hub */}
        {[140, 260, 380].map((y, i) => (
          <motion.g key={`left-${i}`}>
            <path 
              d={`M 80 ${y} Q 200 ${y} 400 300`} 
              stroke="url(#goldGradient)" 
              strokeWidth="1.5" 
              fill="none" 
              opacity="0.15" 
            />
            <motion.circle 
              r="2.5" 
              fill="#FFB800"
              style={{ offsetPath: `path('M 80 ${y} Q 200 ${y} 400 300')` }}
              animate={{ offsetDistance: ["0%", "100%"] }}
              transition={{ 
                duration: 3 + Math.random() * 2, 
                repeat: Infinity, 
                delay: i * 0.8,
                ease: "linear" 
              }}
              className="shadow-[0_0_8px_rgba(255,184,0,0.8)]"
            />
          </motion.g>
        ))}
        
        {/* Paths from Hub to Right */}
        {[120, 200, 280, 360, 440].map((y, i) => (
          <motion.g key={`right-${i}`}>
            <path 
              d={`M 600 300 Q 800 ${y} 1100 ${y}`} 
              stroke="url(#goldGradient)" 
              strokeWidth="1.5" 
              fill="none" 
              opacity="0.15" 
            />
            <motion.circle 
              r="2.5" 
              fill="#FFB800"
              style={{ offsetPath: `path('M 600 300 Q 800 ${y} 1100 ${y}')` }}
              animate={{ offsetDistance: ["0%", "100%"] }}
              transition={{ 
                duration: 2.5 + Math.random() * 2, 
                repeat: Infinity, 
                delay: i * 0.5,
                ease: "linear" 
              }}
              className="shadow-[0_0_8px_rgba(255,184,0,0.8)]"
            />
          </motion.g>
        ))}

        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFB800" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFB800" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FFB800" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

const IntelligenceLog = () => {
  const [logs, setLogs] = useState<string[]>([
    "SECURITY: Sandbox initialization for PII protection",
    "DISPATCH: Parallel execution started across 4 nodes",
    "ROUTE: Matching model cluster [Claude-3 / Gemini-Ultra]"
  ]);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const events = [
      "DETECT: User query context -> Biological Research",
      "ROUTE: Matching model cluster [Claude-3 / Gemini-Ultra]",
      "SECURITY: Sandbox initialization for PII protection",
      "SKILLS: Mining potential workflow from Agent interaction",
      "OPTIMIZE: KV Cache hit rate 92.4% -> Token saved: 1.2k",
      "DISPATCH: Parallel execution started across 4 nodes",
      "MONITOR: Real-time latency tracking -> 12ms optimal",
      "MEMORY: Vector database sync completed",
      "MODEL: Seedance-Pro instance ready"
    ];

    const interval = setInterval(() => {
      setLogs(prev => [...prev.slice(-5), events[Math.floor(Math.random() * events.length)]]);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden lg:block fixed left-8 bottom-32 w-[420px] glass-dark p-6 rounded-2xl border-2 border-brand-gold/20 font-mono text-[11px] leading-relaxed z-40 shadow-[0_0_40px_rgba(255,184,0,0.1)]">
      <div className="flex items-center justify-between text-brand-gold mb-3 border-b border-brand-gold/10 pb-3">
        <div className="flex items-center gap-3">
          <Activity size={16} className="animate-pulse" />
          <span className="uppercase tracking-widest font-black text-sm">Intelligent Core Log</span>
        </div>
        <div className="text-[10px] bg-brand-gold/10 px-2 py-0.5 rounded border border-brand-gold/20 animate-pulse">
          LIVE FEED
        </div>
      </div>
      <div className="space-y-2 text-white/50 h-32 overflow-hidden scroll-smooth">
        {logs.map((log, i) => (
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            key={i} 
            className="flex gap-3"
          >
            <span className="text-brand-gold font-bold shrink-0">[{new Date().toLocaleTimeString('en-US', { hour12: false })}]</span>
            <span className="flex-1 break-all">{log}</span>
          </motion.div>
        ))}
        <motion.div 
          animate={{ opacity: [1, 0] }} 
          transition={{ duration: 0.8, repeat: Infinity }}
          className="w-1.5 h-4 bg-brand-gold inline-block align-middle"
        />
      </div>
    </div>
  );
};

const DynamicContextScheduler = () => {
  const [context, setContext] = useState({
    industry: "Biological Research",
    priority: "URGENT",
    strategy: "Model-Mirroring",
    load: 72
  });

  useEffect(() => {
    const contexts = [
      { industry: "Financial Audit", priority: "SECURE", strategy: "Private-Cluster", load: 28 },
      { industry: "Logistics Chain", priority: "REALTIME", strategy: "Edge-Inference", load: 84 },
      { industry: "Clinical Trial", priority: "COMPLIANT", strategy: "Sandbox-Vault", load: 45 },
      { industry: "Smart Content", priority: "BURST", strategy: "Cloud-Scaling", load: 92 },
      { industry: "Risk Mining", priority: "HIGH", strategy: "VTE-Optimized", load: 63 }
    ];
    
    const interval = setInterval(() => {
      setContext(contexts[Math.floor(Math.random() * contexts.length)]);
    }, 4500);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden xl:block fixed right-8 bottom-32 w-[340px] glass-dark p-6 rounded-2xl border-2 border-brand-cyan/20 z-40 shadow-[0_0_40px_rgba(0,240,255,0.05)]">
      <div className="flex items-center justify-between mb-5 border-b border-brand-cyan/10 pb-4">
        <div className="flex items-center gap-3 text-brand-cyan">
          <Workflow size={18} className="animate-spin-slow" />
          <span className="uppercase tracking-widest font-black text-xs">Runtime Intelligence Hub</span>
        </div>
        <div className="flex gap-1.5 px-3 py-1 bg-brand-cyan/10 rounded-full border border-brand-cyan/20">
          {[1,2,3].map(i => (
            <motion.div 
              key={i}
              animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, delay: i * 0.3, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-brand-cyan shadow-[0_0_8px_#00F0FF]"
            />
          ))}
        </div>
      </div>
      
      <div className="space-y-5">
        {/* Industry Awareness */}
        <div className="group">
          <div className="flex justify-between text-[10px] text-white/30 uppercase mb-2 font-mono tracking-tighter">
            <span>Intent Perception</span>
            <span className="text-brand-cyan font-bold">Awareness active</span>
          </div>
          <div className="flex items-center gap-3 bg-white/[0.03] border border-white/10 p-3 rounded-xl hover:border-brand-cyan/40 transition-colors">
             <div className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse shadow-[0_0_12px_rgba(0,240,255,1)]" />
             <span className="text-[13px] font-bold text-white tracking-widest uppercase truncate">{context.industry}</span>
          </div>
        </div>

        {/* Compute Allocation Strategy */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-white/[0.02] p-3 rounded-lg border border-white/5">
             <div className="text-[9px] text-white/20 uppercase mb-1 font-mono">Policy</div>
             <div className="text-[12px] font-mono text-brand-cyan font-bold leading-none">{context.priority}</div>
           </div>
           <div className="bg-white/[0.02] p-3 rounded-lg border border-white/5">
             <div className="text-[9px] text-white/20 uppercase mb-1 font-mono">Routing</div>
             <div className="text-[12px] font-mono text-white/80 font-bold leading-none">{context.strategy}</div>
           </div>
        </div>

        {/* Mini Process Mining Meter */}
        <div className="pt-2">
          <div className="flex justify-between items-center text-[10px] text-white/30 uppercase mb-3 font-mono">
             <span>Process Mining Depth</span>
             <div className="flex items-center gap-1.5">
               <span className="text-white text-[11px] font-black">{context.load}%</span>
               <TrendingUp size={12} className="text-brand-cyan" />
             </div>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden flex gap-1">
             {Array.from({length: 15}).map((_, i) => (
                <motion.div 
                  key={i}
                  animate={{ 
                    backgroundColor: i / 15 * 100 < context.load ? '#00F0FF' : 'rgba(255,255,255,0.05)',
                    opacity: i / 15 * 100 < context.load ? [0.5, 1, 0.5] : 1,
                    boxShadow: i / 15 * 100 < context.load ? "0 0 10px rgba(0,240,255,0.3)" : "none"
                  }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                  className="h-full flex-1 rounded-sm"
                />
             ))}
          </div>
        </div>

        {/* Resource Dispatch Status */}
        <div className="flex items-center justify-between text-[10px] bg-brand-cyan/5 p-3 rounded-xl border border-brand-cyan/10">
           <div className="flex items-center gap-2">
             <ShieldCheck size={14} className="text-brand-cyan" />
             <span className="text-white/60 font-serif lowercase italic">status: <span className="text-brand-cyan not-italic font-mono font-bold uppercase transition-all">fine-grained sync</span></span>
           </div>
           <div className="text-[10px] font-mono text-white/30 tracking-tighter">NODE_0x{Math.floor(Math.random() * 999)}</div>
        </div>
      </div>
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-dark py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <AICoreIcon />
          <span className="text-xl font-extrabold tracking-tighter text-glow-gold ml-1 text-white">MicroFlow.AI</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['首页', '产品中心', '解决方案', '价格方案', '关于我们', '开发者文档'].map((item) => (
            <a key={item} href={`#${item}`} className="text-[13px] font-medium text-white/80 hover:text-brand-gold transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-[13px] font-semibold px-5 py-2.5 rounded hover:text-brand-gold transition-colors border border-brand-gold/15">控制台登录</button>
          <button className="bg-brand-gold text-brand-black text-[13px] font-bold px-6 py-2.5 rounded hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,184,0,0.3)]">
            预约演示
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass-dark py-8 px-6 md:hidden flex flex-col gap-6"
          >
            {['首页', '产品中心', '解决方案', '价格方案', '关于我们', '开发者文档'].map((item) => (
              <a key={item} href="#" className="text-lg font-medium text-white/80 hover:text-brand-gold">
                {item}
              </a>
            ))}
            <div className="flex flex-col gap-4 pt-4 border-t border-white/10">
              <button className="text-left font-medium text-white/80 hover:text-brand-gold transition-colors">控制台登录</button>
              <button className="bg-brand-gold text-brand-black font-bold px-6 py-3 rounded-full text-center shadow-[0_0_20px_rgba(255,184,0,0.3)]">
                预约专属演示
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const AIIntentionPredictor = () => {
  const [input, setInput] = useState("");
  const [prediction, setPrediction] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const analyzeIntent = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setPrediction(null);

    // Mock data fallback when no API key is available
    if (!ai) {
      await new Promise(resolve => setTimeout(resolve, 1200));
      const mockResults = [
        { primaryModel: "Claude-3.5-Sonnet", routingLogic: "基于语义分析选择最适合的推理引擎，平衡成本与性能", miningPotential: "可提炼数据清洗、报告生成等高复用技能", savings: "38%" },
        { primaryModel: "GPT-4o", routingLogic: "复杂推理任务自动路由至最强大模型，确保准确性", miningPotential: "多步骤分析流程可封装为可复用工作流", savings: "45%" },
        { primaryModel: "Gemini-Ultra", routingLogic: "多模态任务优先使用原生多模态模型，减少Token消耗", miningPotential: "图像分析流程可沉淀为标准化技能", savings: "52%" },
        { primaryModel: "Qwen-2.5-72B", routingLogic: "中文任务路由至本地部署模型，保障数据安全", miningPotential: "企业内部流程可封装为私有化技能库", savings: "62%" },
      ];
      setPrediction(mockResults[Math.floor(Math.random() * mockResults.length)]);
      setLoading(false);
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are a business AI expert for MicroFlow.AI.
        Given this user business task: "${input}",
        analyze how MicroFlow.AI would optimize it.
        Provide a concise JSON response with:
        "primaryModel": "the best AI model for this",
        "routingLogic": "one sentence on why",
        "miningPotential": "what skills could be extracted",
        "savings": "estimated token savings percentage"`,
        config: { responseMimeType: "application/json" }
      });
      setPrediction(JSON.parse(response.text));
    } catch (e) {
      console.error(e);
      setPrediction({ error: true });
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto mt-16 p-6 glass-dark rounded-2xl border border-brand-gold/20 relative group overflow-hidden">
      <div className="absolute -inset-1 bg-brand-gold/5 blur-xl group-hover:bg-brand-gold/10 transition-all" />
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <BrainCircuit className="text-brand-gold" />
        <h4 className="text-sm font-bold uppercase tracking-widest text-glow-gold">AI Intention Analyzer</h4>
      </div>
      <div className="flex gap-4 relative z-10">
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入您的业务需求，例如：分析这一批医疗影像数据..."
          className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-gold/50 transition-colors"
        />
        <button 
          onClick={analyzeIntent}
          disabled={loading}
          className="bg-brand-gold text-brand-black px-6 py-3 rounded-lg font-bold text-sm flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-[0_4px_20px_rgba(255,184,0,0.2)] disabled:opacity-50"
        >
          {loading ? <RefreshCcw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          分析调度
        </button>
      </div>

      <AnimatePresence>
        {prediction && !prediction.error && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-brand-gold/5 rounded-xl border border-brand-gold/10 grid grid-cols-2 gap-4 text-left relative z-10"
          >
            <div>
              <div className="text-[10px] text-white/30 uppercase font-bold mb-1">推荐引擎</div>
              <div className="text-brand-gold font-bold">{prediction.primaryModel}</div>
            </div>
            <div>
              <div className="text-[10px] text-white/30 uppercase font-bold mb-1">预估节省</div>
              <div className="text-brand-gold font-bold">{prediction.savings}</div>
            </div>
            <div className="col-span-2">
              <div className="text-[10px] text-white/30 uppercase font-bold mb-1">路由逻辑</div>
              <div className="text-xs text-white/70">{prediction.routingLogic}</div>
            </div>
            <div className="col-span-2">
              <div className="text-[10px] text-white/30 uppercase font-bold mb-1">Skills 沉淀潜力</div>
              <div className="text-xs text-white/70 italic px-2 border-l border-brand-gold/40">{prediction.miningPotential}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const VTEHub = () => {
  const [value, setValue] = useState(124.5);
  const [throughput, setThroughput] = useState(1260);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setValue(v => +(v + Math.random() * 0.1).toFixed(1));
      setThroughput(t => Math.floor(1250 + Math.random() * 50));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-80 h-80 flex items-center justify-center scale-110">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-brand-gold/10 blur-[100px] rounded-full animate-pulse-slow" />
      
      {/* Outer Rotating Ring */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 border-[4px] border-dashed border-brand-gold/10 rounded-full"
      />
      
      {/* Middle Flowing Ring */}
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute inset-8 border border-brand-gold/30 rounded-full before:content-[''] before:absolute before:inset-0 before:border-t-2 before:border-brand-gold before:rounded-full before:opacity-50"
      />

      {/* Inner Core */}
      <motion.div 
        animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-16 border-2 border-brand-gold/40 rounded-full flex items-center justify-center bg-brand-gold/5 shadow-[inset_0_0_40px_rgba(255,184,0,0.3)]"
      >
        <div className="relative w-full h-full flex items-center justify-center">
           <motion.div 
             animate={{ rotate: 360 }}
             transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
             className="absolute w-full h-full border border-brand-gold/10 rounded-full border-t-brand-gold/60" 
           />
           <div className="w-8 h-8 bg-brand-gold shadow-[0_0_30px_rgba(255,184,0,1)] rounded transform rotate-45 animate-pulse" />
        </div>
      </motion.div>
      
      <div className="relative z-10 text-center flex flex-col items-center justify-center">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[11px] text-brand-gold/70 uppercase font-black tracking-[0.3em] mb-3"
        >
          累计交付价值
        </motion.div>
        
        <div className="flex items-baseline justify-center gap-2">
          <motion.div 
            key={value}
            initial={{ y: 5, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-7xl font-black text-brand-gold text-glow-gold font-mono leading-none tracking-tighter"
          >
            {value}
          </motion.div>
          <div className="text-xs text-brand-gold/80 font-bold uppercase tracking-widest translate-y-[-10px]">万元</div>
        </div>

        <div className="text-[10px] text-white/40 uppercase font-bold mt-3 tracking-[0.4em]">MICROFLOW VTE CURRENCY</div>
        
        <div className="mt-10 flex flex-col items-center">
           <div className="w-10 h-10 bg-brand-gold/10 rounded-xl flex items-center justify-center border border-brand-gold/30 mb-2 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,184,0,0.2)]">
              <Database size={20} className="text-brand-gold" />
           </div>
           <div className="text-[11px] text-brand-gold font-black uppercase tracking-widest bg-brand-gold/10 px-4 py-1.5 rounded-full border border-brand-gold/20 backdrop-blur-sm">Value Transformation Engine</div>
        </div>
      </div>

      {/* Floating Metrics */}
      <motion.div 
        animate={value ? { y: [0, -4, 0] } : {}}
        transition={{ duration: 0.15, repeat: 1 }}
        className="absolute -bottom-14 glass-dark px-6 py-4 rounded-2xl border border-brand-gold/40 text-center shadow-[0_20px_60px_rgba(0,0,0,0.6)] z-20 min-w-[240px]"
      >
         <div className="text-[9px] text-white/40 uppercase font-black tracking-widest mb-2">
           实时吞吐量 (REAL-TIME THROUGHPUT)
         </div>
         <div className="flex items-center justify-center gap-4">
            <div className="relative">
              <div className="w-3 h-3 rounded-full bg-brand-gold animate-ping opacity-75" />
              <div className="absolute inset-0 w-3 h-3 rounded-full bg-brand-gold shadow-[0_0_12px_rgba(255,184,0,0.9)]" />
            </div>
            <motion.span 
              key={throughput}
              initial={{ scale: 1.1, y: -2 }}
              animate={{ scale: 1, y: 0 }}
              className="text-lg font-black font-mono text-white tracking-tight"
            >
              {throughput.toLocaleString()} <span className="text-[10px] text-white/40 font-bold ml-1">请求 / MIN</span>
            </motion.span>
         </div>
      </motion.div>
    </div>
  );
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-grid-white opacity-[0.05]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-gold/10 blur-[150px] rounded-full animate-pulse-slow" />
      
      {/* Scanning Line Effect */}
      <motion.div 
        animate={{ translateY: ["0vh", "100vh"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent z-10 pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-gold/30 bg-brand-gold/5 text-brand-gold text-xs font-bold uppercase tracking-widest mb-8">
            <Bot className="w-3 h-3" />
            Empowering Enterprise Intelligence
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 leading-[1.1] text-white">
            企业级AI
            <span className="text-gold-gradient text-glow-gold">生产力平台</span>
          </h1>
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
            消灭僵化流程。基于智能意图感知（Intention-Aware）的实时路由调度，让您的企业大脑永续进化。
          </p>

          {/* Four Pillars connected by golden line */}
          <div className="relative max-w-3xl mx-auto mb-12 px-4">
            {/* Golden connecting line - positioned to go through icon centers */}
            <div className="absolute top-0 bottom-0 left-0 right-0" style={{zIndex: 0}}>
              <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-[2px]">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                  className="w-full h-full origin-left"
                  style={{ background: "linear-gradient(90deg, transparent 0%, #FFB800 10%, #FFB800 90%, transparent 100%)" }}
                />
              </div>
              {/* Animated gold particles flowing left to right, fade at end */}
              {[0, 0.8, 1.6].map((delay, i) => (
                <motion.div
                  key={i}
                  className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-brand-gold shadow-[0_0_15px_rgba(255,184,0,1)]"
                  style={{ left: 0, right: 0 }}
                  animate={{
                    x: ["0px", "900px"],
                    opacity: [0, 1, 1, 0]
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: delay,
                    ease: "linear",
                    times: [0, 0.1, 0.85, 1]
                  }}
                />
              ))}
            </div>

            {/* Four icons - line goes through their centers */}
            <div className="relative flex justify-center items-center gap-8 sm:gap-12 md:gap-16" style={{zIndex: 1}}>
              {[
                { icon: Cpu, label: '模型管理', sub: '和优化' },
                { icon: Bot, label: 'AI员工', sub: '管理' },
                { icon: Zap, label: '词元Token', sub: '优化' },
                { icon: Database, label: 'AI资产', sub: '管理' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.15, duration: 0.6 }}
                  className="flex flex-col items-center group"
                >
                  {/* Node circle - line passes through center */}
                  <div className="relative">
                    <motion.div
                      animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.6 }}
                      className="absolute inset-0 rounded-full bg-brand-gold blur-md"
                    />
                    <div className="relative w-14 h-14 rounded-full bg-brand-black/80 border-2 border-brand-gold flex items-center justify-center shadow-[0_0_20px_rgba(255,184,0,0.4)] group-hover:bg-brand-gold/20 transition-all">
                      <item.icon size={22} className="text-brand-gold" />
                    </div>
                  </div>
                  {/* Label below */}
                  <div className="mt-4 text-center">
                    <div className="text-sm font-black text-white leading-tight">{item.label}</div>
                    <div className="text-sm font-black text-brand-gold leading-tight">{item.sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="bg-brand-gold text-brand-black text-base font-bold px-10 py-3.5 rounded hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,184,0,0.4)] flex items-center gap-2 group">
              打造您的专属Value Transformation Engine (VTE) <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform w-5 h-5" />
            </button>
            <button className="glass px-10 py-3.5 rounded text-base font-bold hover:bg-white/10 transition-all flex items-center gap-2 border border-brand-gold/20">
              开发者生态 <Globe className="w-5 h-5 text-brand-gold" />
            </button>
          </div>
        </motion.div>

        <AIIntentionPredictor />

        {/* Dashboard Preview Trigger */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-16 relative group"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-brand-gold to-brand-purple rounded-[40px] blur-3xl opacity-10 group-hover:opacity-20 transition-opacity" />
          
          <div className="relative glass-dark py-8 px-8 md:px-12 rounded-[40px] border border-white/5 overflow-hidden gold-glow-strong">
             <TokenFlow />
             {/* Header Stats */}
             <div className="flex flex-col md:flex-row justify-between gap-6 mb-12">
                <div className="flex items-start gap-4">
                   <Zap className="text-brand-gold mt-1" size={24} />
                   <div>
                      <h3 className="text-xl font-black text-white flex items-center gap-2">
                        VTE 价值转化引擎 <span className="text-white/30 font-normal uppercase text-xs italic opacity-50">(Value Transformation Engine)</span>
                      </h3>
                      <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest mt-1">实时监控算力投入与业务价值的闭环转化</p>
                   </div>
                </div>

                <div className="flex gap-8 justify-end items-center bg-white/5 px-8 py-4 rounded-2xl border border-white/5">
                   {[
                     { label: '在线智能体', val: '4' },
                     { label: '活跃任务', val: '12' },
                     { label: '任务成功率', val: '94.2%', color: 'text-brand-green' },
                     { label: '平均响应', val: '1.2s' },
                   ].map((s, i) => (
                     <div key={i} className="text-right border-r last:border-0 pr-8 last:pr-0 border-white/10">
                        <div className="text-[10px] text-white/30 uppercase font-bold mb-1 tracking-wider">{s.label}</div>
                        <div className={`text-xl font-black font-mono leading-none ${s.color || 'text-white'}`}>{s.val}</div>
                     </div>
                   ))}
                   <button className="p-2.5 glass rounded-lg hover:bg-white/10 transition-all text-white/40">
                      <ExternalLink size={18} />
                   </button>
                </div>
             </div>

             {/* Main Dashboard Grid */}
             <div className="grid grid-cols-12 gap-8 items-center lg:items-stretch">
                
                {/* Left: Inputs */}
                <div className="col-span-12 lg:col-span-3 space-y-4">
                   <div className="text-[10px] text-brand-cyan font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" /> 算力投入 (COMPUTE INPUTS)
                   </div>
                   
                   <div className="glass p-6 rounded-2xl border-white/5 group hover:border-brand-cyan/30 transition-all relative">
                      <div className="absolute top-4 right-4 bg-brand-gold/10 text-brand-gold px-2 py-0.5 rounded text-[8px] font-bold uppercase border border-brand-gold/20">AI 网关已激活</div>
                      <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-brand-cyan/10 rounded-xl flex items-center justify-center border border-brand-cyan/10 mb-4">
                           <Database className="text-brand-cyan" size={24} />
                        </div>
                        <div className="text-sm font-bold text-white mb-1">本地私有模型 (Local LLMs)</div>
                        <div className="text-[10px] text-white/40 mb-6">vLLM / Qwen-2.5-72B / Llama-3.3</div>
                        <div className="flex flex-col items-center">
                           <span className="text-5xl font-black font-mono text-brand-cyan leading-none mb-2">45.2</span>
                           <span className="text-[11px] text-white/30 uppercase font-black tracking-widest">TFLOPS</span>
                        </div>
                      </div>
                   </div>

                   <div className="glass p-6 rounded-2xl border-white/5 group hover:border-brand-purple/30 transition-all relative">
                      <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-brand-purple/10 rounded-xl flex items-center justify-center border border-brand-purple/10 mb-4">
                           <Globe className="text-brand-purple" size={24} />
                        </div>
                        <div className="text-sm font-bold text-white mb-1">云端商业模型 (Cloud APIs)</div>
                        <div className="text-[10px] text-white/40 mb-6">GPT-4o / Claude 3.5 / Gemini</div>
                        <div className="flex flex-col items-center">
                           <div className="flex items-baseline gap-2">
                              <span className="text-4xl font-black font-mono text-brand-gold">$12.4</span>
                              <span className="text-[11px] text-white/30 font-bold">/ 小时</span>
                           </div>
                           <div className="mt-3 text-[10px] text-brand-gold flex items-center gap-2 font-black uppercase tracking-widest border border-brand-gold/20 px-3 py-1 rounded-full">
                              <Zap size={10} /> 负载均衡
                           </div>
                        </div>
                      </div>
                   </div>

                   <div className="glass p-6 rounded-2xl border-white/5 group hover:border-brand-green/30 transition-all">
                      <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center border border-brand-green/10 mb-4 text-brand-green">
                           <ShieldCheck size={24} />
                        </div>
                        <div className="text-sm font-bold text-white mb-1">安全防护 (Security)</div>
                        <div className="text-[10px] text-white/40 mb-6 font-medium">数据脱敏 / 合规审计 / 访问控制</div>
                        <div className="flex flex-col items-center">
                           <span className="text-5xl font-black font-mono text-brand-green leading-none mb-2">100%</span>
                           <span className="text-[11px] text-white/30 uppercase font-black tracking-widest">合规率</span>
                        </div>
                        <div className="mt-4 bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-[9px] font-black uppercase flex items-center gap-2 border border-brand-green/20">
                           <RefreshCcw size={10} className="animate-spin-slow" /> 动态加密已激活
                        </div>
                      </div>
                   </div>
                </div>

                {/* Middle: Engine */}
                <div className="col-span-12 lg:col-span-6 flex flex-col items-center justify-center py-6">
                   <VTEHub />
                </div>

                {/* Right: Business Value */}
                <div className="col-span-12 lg:col-span-3 space-y-4">
                   <div className="text-xs text-brand-green font-black uppercase tracking-[0.3em] mb-6 flex items-center gap-2 justify-end">
                      业务产出 (BUSINESS VALUE) <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                   </div>

                   <div className="space-y-4">
                      {[
                        { title: '完品动态分析看板', sub: 'Analysis • 18m ago', icon: PieChart },
                        { title: '供应链风险评估', sub: 'Risk • 25m ago', icon: Zap },
                        { title: '客户满意度分析', sub: 'Insight • 30m ago', icon: Bot },
                        { title: '制剂工艺优化报告', sub: 'Report • 2m ago', icon: CheckCircle2 },
                        { title: '车间安全隐患识别', sub: 'Detection • 5m ago', icon: ShieldCheck },
                      ].map((item, i) => (
                        <div key={i} className="glass p-4 rounded-xl border-white/5 flex items-center justify-between group hover:bg-white/[0.05] transition-all cursor-pointer">
                           <div className="flex items-center gap-4">
                              <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-white/30 group-hover:text-brand-cyan transition-colors">
                                 <item.icon size={18} />
                              </div>
                              <div>
                                 <div className="text-sm font-black text-white">{item.title}</div>
                                 <div className="text-[10px] text-white/30 font-bold uppercase tracking-widest mt-0.5">{item.sub}</div>
                              </div>
                           </div>
                           <ChevronRight size={16} className="text-white/20 group-hover:translate-x-1 transition-transform" />
                        </div>
                      ))}
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                      <div className="glass p-6 rounded-xl border-white/5">
                         <div className="flex justify-between items-center mb-3">
                            <div className="text-[10px] text-white/30 uppercase font-black tracking-widest">效率提升</div>
                            <span className="text-sm font-black text-brand-green">+34%</span>
                         </div>
                         <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: '75%' }}
                              className="h-full bg-brand-gold shadow-[0_0_10px_rgba(255,184,0,0.5)]" 
                            />
                         </div>
                      </div>
                      <div className="glass p-6 rounded-xl border-white/5">
                         <div className="flex justify-between items-center mb-3">
                            <div className="text-[10px] text-white/30 uppercase font-black tracking-widest">投资回报 (ROI)</div>
                            <span className="text-sm font-black text-brand-gold">245%</span>
                         </div>
                         <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                               initial={{ width: 0 }}
                               whileInView={{ width: '85%' }}
                               className="h-full bg-brand-purple" 
                            />
                         </div>
                      </div>
                   </div>

                   <div className="glass p-7 rounded-2xl border-brand-green/20 bg-brand-green/5 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                         <Activity size={56} className="text-brand-green" />
                      </div>
                      <div className="text-[12px] text-brand-green font-black uppercase tracking-[0.2em] mb-3">人力节省 (HUMAN LABOR SAVED)</div>
                      <div className="flex items-end justify-between relative z-10">
                         <div>
                            <span className="text-5xl font-black font-mono text-white leading-none">4,200</span>
                            <span className="text-sm text-brand-green/60 ml-2 uppercase font-bold tracking-widest">小时 / 月</span>
                         </div>
                         <TrendingUp className="text-brand-green" size={24} />
                      </div>
                   </div>
                </div>
             </div>
             
             {/* Bottom Footer Info */}
             <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="text-[9px] text-white/20 uppercase font-mono tracking-widest leading-loose">
                   基于全平台 10 个部门的生产力综合评估指标。 <br />
                   数据更新频率：实时
                </div>
                <div className="flex gap-4">
                   <div className="text-right">
                      <div className="text-[8px] text-white/30 uppercase mb-0.5">平均延迟</div>
                      <div className="text-sm font-black font-mono text-brand-green">45ms</div>
                   </div>
                   <div className="text-right">
                      <div className="text-[8px] text-white/30 uppercase mb-0.5">每日拦截攻击</div>
                      <div className="text-sm font-black font-mono text-brand-gold">12</div>
                   </div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ProductCard = ({ icon: Icon, title, desc, 文案, badge, className }: any) => {
  return (
    <div className={`group relative glass p-8 rounded-xl overflow-hidden hover:bg-white/[0.06] transition-all flex flex-col justify-between ${className}`}>
      <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icon size={100} />
      </div>
      <div className="relative z-10 flex flex-col h-full">
        <div className="inline-block px-3 py-1 bg-brand-purple/20 border border-brand-purple/30 rounded-full text-[10px] font-bold text-brand-purple uppercase tracking-widest mb-4 align-self-start self-start">
          {badge}
        </div>
        <h3 className="text-xl font-bold mb-3 text-brand-cyan text-glow-cyan flex items-center gap-2 leading-tight">
          {title}
        </h3>
        <p className="text-white/40 text-xs leading-relaxed mb-4">{desc}</p>
        
        <div className="flex-grow flex items-center justify-center py-6 min-h-[120px]">
          {title.includes('路由') && (
            <div className="flex gap-4 items-center">
              <div className="w-8 h-8 border border-brand-cyan rounded-full bg-brand-cyan shadow-[0_0_10px_rgba(0,240,255,1)]" />
              <div className="h-px w-10 bg-gradient-to-r from-brand-cyan to-brand-purple" />
              <div className="w-8 h-8 border border-brand-cyan rounded-full opacity-50" />
              <div className="h-px w-10 bg-gradient-to-r from-brand-purple to-brand-cyan" />
              <div className="w-8 h-8 border border-brand-cyan rounded-full bg-brand-cyan shadow-[0_0_10px_rgba(0,240,255,1)]" />
            </div>
          )}
          {title.includes('挖掘') && (
            <div className="relative w-24 h-20 bg-brand-purple/30 [clip-path:polygon(0%_0%,100%_0%,70%_100%,30%_100%)] flex justify-center">
              <div className="absolute top-2 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_5px_white] animate-bounce" />
              <div className="absolute top-10 left-6 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_5px_white] animate-pulse" />
            </div>
          )}
          {title.includes('合规') && (
            <div className="w-16 h-20 border-2 border-brand-cyan rounded-b-[30px] flex items-center justify-center text-3xl">🛡️</div>
          )}
          {title.includes('业财') && (
            <div className="flex items-end gap-3 h-20">
              <div className="w-3 h-10 bg-brand-purple" />
              <div className="w-3 h-16 bg-brand-cyan shadow-[0_0_10px_rgba(0,240,255,0.5)]" />
              <div className="w-3 h-8 bg-brand-purple" />
              <div className="w-3 h-20 bg-brand-cyan shadow-[0_0_10px_rgba(0,240,255,0.5)]" />
            </div>
          )}
        </div>

        {title.includes('业财') && (
          <div className="text-right mt-2 font-mono">
            <div className="text-2xl text-brand-cyan font-extrabold leading-none uppercase">节省 42%</div>
            <div className="text-[10px] text-white/30 uppercase tracking-widest mt-1">较上季度成本优化</div>
          </div>
        )}

        {title.includes('路由') && (
          <div className="mt-2 font-mono text-2xl text-brand-cyan text-glow-cyan leading-none">99.9% 调度成功率</div>
        )}
      </div>
    </div>
  );
};

const ProductSection = () => {
  return (
    <section id="产品中心" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 uppercase tracking-tighter text-glow-cyan">
            核心引擎与技术 <span className="text-white">Core Component</span>
          </h2>
          <div className="w-16 h-1 bg-brand-cyan mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[240px]">
          <ProductCard 
            icon={Cpu}
            badge="核心调度引擎"
            title="ATS Agent 路由"
            className="lg:row-span-2"
            desc="基于企业 RBAC 权限与实时业务上下文，动态匹配性价比最高的 AI 引擎，实现毫秒级算力调度分配。"
          />
          <ProductCard 
            icon={Workflow}
            badge="数据提炼"
            title="Skills Mining"
            desc="深度流程挖掘，将海量交互日志提炼为企业发光的 Skills 资产，实现隐性知识化。"
          />
          <ProductCard 
            icon={Lock}
            badge="安全防线"
            title="零信任合规护盾"
            desc="用后即焚的动态沙箱与金融级脱敏护盾，确保核心专有数据在任何环境下绝不外流。"
          />
          <ProductCard 
            icon={PieChart}
            badge="成本可观测"
            title="Token 业财深度透视"
            className="lg:col-span-2"
            desc="全链路可观测，按部门、项目精细化分摊成本。自动优化缓存策略，显著降低 KV Cache 压力。"
          />
        </div>
      </div>
    </section>
  );
};

const SolutionSection = () => {
  const scenarios = [
    {
      title: '大型医药与生命科学',
      pain: '核心靶点数据极度机密，传统 BPM 无法适应动态科研探索。',
      solution: '通过私有化部署与边车代理模式，实现研发 Agent 在内网的断网沙箱执行。加速药物筛选，确保 IP 绝对安全。',
      icon: Dna
    },
    {
      title: '金融与央国企运营',
      pain: '多系统孤岛，合规要求极高。',
      solution: '开箱即用的“龙虾一体机”软硬一体解决方案。提供原厂品质的本地化智能体中枢，保障数据绝对驻留本地。',
      icon: TrendingUp
    },
    {
      title: '研发效能与 AI Coding platform',
      pain: '多模型 API 混乱，高频重复调用导致账单失控。',
      solution: '统一 API 纳管，针对代码补全场景建立 Token 语义缓存，显著降低 KV Cache 压力，利润率与响应速度双重提升任务。',
      icon: FileCode
    }
  ];

  return (
    <section id="解决方案" className="py-32 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-16 gap-8 flex-wrap">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter italic">
              行业解决方案 <span className="text-brand-purple">Impact</span>
            </h2>
            <p className="text-white/50">在不同高门槛行业中的降维打击能力。从生物科技到金融证券，我们重新定义企业级 AI 落地标准。</p>
          </div>
          <div className="flex-1 h-px bg-white/10 hidden md:block mb-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {scenarios.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="group p-8 rounded-3xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent"
            >
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-8 border border-white/5">
                <s.icon className="text-brand-purple w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-6">{s.title}</h3>
              <div className="space-y-6">
                <div>
                  <div className="text-[10px] font-bold text-red-500/80 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" /> 核心痛点
                  </div>
                  <p className="text-sm text-white/40">{s.pain}</p>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-brand-cyan uppercase tracking-widest mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" /> 解决方案
                  </div>
                  <p className="text-sm text-white/70">{s.solution}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingSection = () => {
  return (
    <section id="价格方案" className="py-32 bg-cyber-gradient">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter">订阅与定价 <span className="text-brand-cyan">TOKEN AS A SERVICE</span></h2>
          <p className="text-white/50">灵活的商业模式，实现企业 AI 投入的 ROI 最大化</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Standard */}
          <div className="glass p-10 rounded-3xl border border-white/5 flex flex-col">
            <h3 className="text-2xl font-bold mb-2">标准版 (Standard)</h3>
            <p className="text-white/40 text-sm mb-8">适合初创与小型团队</p>
            <div className="text-4xl font-black mb-8">Free <span className="text-lg font-normal text-white/30">/ Month</span></div>
            <ul className="space-y-4 mb-10 flex-1">
              {['基础 API 统一接入', '标准并发控制', '可视化 Token 账单'].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm text-white/70">
                  <CheckCircle2 className="w-5 h-5 text-brand-cyan" /> {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-4 rounded-xl border border-white/10 hover:bg-white/5 transition-all font-bold">立即尝试</button>
          </div>

          {/* Pro */}
          <div className="relative glass p-10 rounded-3xl border-2 border-brand-cyan shadow-[0_0_40px_rgba(0,242,255,0.15)] flex flex-col transform lg:scale-105 z-10">
            <div className="absolute top-0 right-10 -translate-y-1/2 px-4 py-1 bg-brand-cyan text-brand-black text-[10px] font-bold uppercase tracking-widest rounded-full">高亮推荐</div>
            <h3 className="text-2xl font-bold mb-2">专业版 (Pro)</h3>
            <p className="text-white/40 text-sm mb-8">适合中型企业核心业务</p>
            <div className="text-4xl font-black mb-8">$299 <span className="text-lg font-normal text-white/30">/ Month</span></div>
            <ul className="space-y-4 mb-10 flex-1">
              {['高级 Token 压缩与语义缓存', '多维度业财分析', '独家 Skills Mining 技术赋能', '全链路合规审计', '优先技术支持'].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm text-white/70">
                  <CheckCircle2 className="w-5 h-5 text-brand-cyan" /> {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-4 rounded-xl bg-brand-cyan text-brand-black font-bold shadow-[0_0_20px_rgba(0,242,255,0.3)] hover:scale-105 transition-transform">升级核心生产力</button>
          </div>

          {/* Enterprise */}
          <div className="glass p-10 rounded-3xl border border-white/5 flex flex-col">
            <h3 className="text-2xl font-bold mb-2">企业版 (Enterprise)</h3>
            <p className="text-white/40 text-sm mb-8">适合大型集团与高密企业</p>
            <div className="text-4xl font-black mb-8">Custom</div>
            <ul className="space-y-4 mb-10 flex-1">
              {['支持私有化部署', '“龙虾一体机”软硬一体', '定制化业务规则风险监控', '7x24 专属专家支持', 'SLA 业务连续性保障'].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm text-white/70">
                  <CheckCircle2 className="w-5 h-5 text-brand-purple" /> {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-bold">预约演示</button>
          </div>
        </div>
      </div>
    </section>
  );
};

const CoreMantra = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          {[
            { word: '用得起', desc: '全链路 Token 治理与智能路由，将 AI 落地门槛降低 70%' },
            { word: '控得住', desc: '金融级安全沙箱与零信任架构，算力调度全流程可观测' },
            { word: '留得下', desc: '隐性知识 Skills 化，将 Agent 交互转化为企业核心资产' }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="text-center group"
            >
              <div className="relative inline-block mb-6">
                <div className="absolute -inset-4 bg-brand-gold/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <h3 className="text-5xl font-black text-gold-gradient text-glow-gold tracking-tight relative z-10">
                  {item.word}
                </h3>
              </div>
              <p className="text-white/40 text-sm leading-relaxed max-w-[200px] mx-auto group-hover:text-white/60 transition-colors">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  const [isWaking, setIsWaking] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const systems = ['ERP', 'CRM', 'SRM', 'PMS', 'OA', 'PLM'];
  const models = ['ChatGPT', 'Gemini', 'Claude', 'DeepSeek', 'Qwen', 'Seedance'];

  return (
    <section id="关于我们" className="py-40 relative overflow-hidden" ref={containerRef}>
       {/* Intelligence Flow from Text to Core - Centered in the middle part */}
       <div className="absolute inset-0 pointer-events-none z-20">
          <svg className="w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice">
            {isWaking && [0, 1, 2, 3, 4].map((i) => (
              <motion.path 
                key={i}
                d={`M 450 ${350 + i * 25} C 600 ${350 + i * 50}, 750 ${450 - i * 50}, 950 400`}
                stroke="url(#wiseFlowGradient)"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 0.6, 0] }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  delay: i * 0.4,
                  ease: "easeInOut"
                }}
              />
            ))}
            <defs>
              <linearGradient id="wiseFlowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFB800" stopOpacity="0" />
                <stop offset="50%" stopColor="#FFB800" stopOpacity="1" />
                <stop offset="100%" stopColor="#FFB800" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
       </div>

       <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-32 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            onViewportEnter={() => setIsWaking(true)}
            onViewportLeave={() => setIsWaking(false)}
            viewport={{ once: false, amount: 0.5 }}
            className="space-y-8"
          >
            <h2 className="text-7xl font-black tracking-tighter leading-[0.9] mb-12 uppercase italic relative">
              让企业有生命，<br />
              <motion.span 
                animate={isWaking ? { 
                  color: ['#FFFFFF', '#FFB800', '#FFFFFF'],
                  textShadow: ['0 0 0px #FFB800', '0 0 40px #FFB800', '0 0 0px #FFB800'] 
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-brand-gold relative inline-block"
              >
                有智慧。
                {isWaking && (
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-brand-gold/30 rounded-full blur-2xl"
                  />
                )}
              </motion.span>
            </h2>
            <div className="space-y-6 text-white/70 text-xl leading-relaxed font-light">
              <p>
                传统的企业 IT（如 BPM 和 ERP）是企业的“脊髓反射”，僵化且沉重。大模型时代的到来，需要一个真正的“新大脑皮层”。
              </p>
              <p>
                凭借核心团队在顶级跨国软件企业与大型医药集团多年的深水区 IT 治理实战经验，我们深刻理解<span className="text-brand-gold font-bold">“用得起、控得住、留得下”</span>才是企业级 AI 落地的生死线。
              </p>
              <p className="font-bold text-white/90 border-l-4 border-brand-gold pl-8 py-3 bg-brand-gold/10">
                因此，MicroFlow.AI 应运而生。我们不造模型，我们打造驾驭全域算力的中枢神经。
              </p>
            </div>
          </motion.div>

          <div className="relative h-[650px] flex items-center justify-center">
            <div className="absolute -inset-20 bg-brand-gold/15 blur-[150px] rounded-full" />
            
            {/* System Labels Orbiting - Placed OUTSIDE the glass for perfect visibility */}
            <div className="absolute inset-x-[-100px] inset-y-[-100px] pointer-events-none z-30">
              {systems.map((sys, idx) => (
                <motion.div
                  key={sys}
                  initial={{ opacity: 0 }}
                  animate={isWaking ? { 
                    opacity: [0.3, 0.8, 0.3],
                    scale: [1, 1.15, 1],
                    filter: ['drop-shadow(0 0 0px rgba(255,184,0,0))', 'drop-shadow(0 0 10px rgba(255,184,0,0.4))', 'drop-shadow(0 0 0px rgba(255,184,0,0))']
                  } : { opacity: 0.1 }}
                  transition={{ duration: 4, delay: idx * 0.5, repeat: Infinity }}
                  className="absolute text-xs font-black text-white px-3 py-1.5 rounded-lg bg-black/40 border border-white/20 backdrop-blur-md shadow-2xl"
                  style={{
                    left: `${50 + 45 * Math.cos((idx * 60) * Math.PI / 180)}%`,
                    top: `${50 + 45 * Math.sin((idx * 60) * Math.PI / 180)}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  {sys}
                </motion.div>
              ))}
              
              {models.map((mod, idx) => (
                <motion.div
                  key={mod}
                  initial={{ opacity: 0 }}
                  animate={isWaking ? { 
                    opacity: [0.5, 1, 0.5],
                    y: [-10, 10, -10],
                    scale: [1, 1.1, 1]
                  } : { opacity: 0.2 }}
                  transition={{ duration: 5, delay: idx * 0.8, repeat: Infinity }}
                  className="absolute text-sm font-black text-brand-gold italic font-mono tracking-tighter"
                  style={{
                    left: `${50 + 30 * Math.cos((idx * 60 + 30) * Math.PI / 180)}%`,
                    top: `${50 + 30 * Math.sin((idx * 60 + 30) * Math.PI / 180)}%`,
                    transform: 'translate(-50%, -50%)',
                    textShadow: '0 0 15px rgba(255,184,0,0.5)'
                  }}
                >
                  {mod}
                </motion.div>
              ))}
            </div>

            <div className="relative glass-dark aspect-square w-[500px] rounded-[80px] flex items-center justify-center p-16 overflow-hidden group border border-brand-gold/30 shadow-[0_0_80px_rgba(255,184,0,0.2)]">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,184,0,0.1)_0%,transparent_70%)]" />
               <div className="absolute inset-0 bg-grid-white opacity-5 group-hover:scale-110 transition-transform duration-1000" />
               
               {/* Animated Brain Structure - Centered Brain */}
               <motion.div 
                 animate={isWaking ? { 
                   scale: [1, 1.08, 1],
                   opacity: [0.7, 1, 0.7]
                 } : {}}
                 transition={{ duration: 4, repeat: Infinity }}
                 className="relative z-10 w-full h-full flex items-center justify-center"
               >
                 <svg width="320" height="320" viewBox="0 0 100 100" className="drop-shadow-[0_0_40px_rgba(255,184,0,0.7)]">
                   <motion.circle 
                     cx="50" cy="50" r="35" 
                     stroke="#FFB800" 
                     strokeWidth="0.5" 
                     fill="none" 
                     strokeDasharray="5 5"
                     animate={{ rotate: 360 }}
                     transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                   />
                   <motion.path 
                     d="M50 10 L90 50 L50 90 L10 50 Z" 
                     stroke="#FFB800" 
                     strokeWidth="2" 
                     fill="rgba(255,184,0,0.2)"
                     animate={isWaking ? { 
                       opacity: [0.4, 1, 0.4],
                       strokeWidth: [2, 4, 2],
                       filter: ["blur(0px)", "blur(3px)", "blur(0px)"]
                     } : {}}
                     transition={{ duration: 3, repeat: Infinity }}
                   />
                   {/* Neural connections */}
                   {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                     <motion.line 
                        key={angle}
                        x1="50" y1="50"
                        x2={50 + 45 * Math.cos(angle * Math.PI / 180)}
                        y2={50 + 45 * Math.sin(angle * Math.PI / 180)}
                        stroke="#FFB800"
                        strokeWidth="1"
                        strokeOpacity="0.4"
                        animate={isWaking ? { strokeOpacity: [0.2, 0.8, 0.2] } : {}}
                        transition={{ duration: 2.5, repeat: Infinity, delay: angle / 100 }}
                     />
                   ))}
                   <motion.circle 
                     cx="50" cy="50" r="12" 
                     fill="#FFB800"
                     animate={{ scale: [1, 1.4, 1] }}
                     transition={{ duration: 2, repeat: Infinity }}
                     className="shadow-[0_0_30px_rgba(255,184,0,1)]"
                   />
                 </svg>
               </motion.div>

               {/* Geometric Orbitals */}
               <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-10 border-2 border-dashed border-brand-gold/15 rounded-full"
               />
            </div>
          </div>
       </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-16 border-t border-white/5 bg-brand-black/90 relative z-10">
      <div className="max-w-[1680px] mx-auto px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-base text-white/50 font-bold font-sans tracking-wide">
            © 2026 MICROFLOW.AI - 企业级 AI 治理标准制定者
          </div>
          <div className="flex flex-wrap justify-center gap-10 text-sm text-white/40 font-mono items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
              <span>节点状态: <span className="text-brand-green font-bold">正常</span></span>
            </div>
            <div className="flex items-center gap-2">
              <span>当前吞吐: <span className="text-white font-bold">1.2M TPM</span></span>
            </div>
            <div className="flex items-center gap-2">
              <span>平均延迟: <span className="text-brand-gold font-bold">12ms</span></span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="font-sans selection:bg-brand-cyan/30 flex flex-col min-h-screen">
      <Navbar />
      <IntelligenceLog />
      <DynamicContextScheduler />
      <main>
        <HeroSection />
        <CoreMantra />
        <ProductSection />
        <SolutionSection />
        <PricingSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}
