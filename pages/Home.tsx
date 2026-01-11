import React, { useState, useEffect, useRef } from 'react';
import { Clock, Code, Award, Zap, ArrowRight, Terminal, Cpu, Database, Network, ChevronRight, MessageSquare, Search, GitBranch, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { left, top, width, height } = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      setMousePosition({ x, y });
    };

    const container = heroRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', () => setMousePosition({ x: 0, y: 0 }));
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', () => setMousePosition({ x: 0, y: 0 }));
      }
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen overflow-hidden bg-[#FAFAFA]">
      
      {/* --- HERO SECTION --- */}
      <section ref={heroRef} className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden perspective-1000">
        
        {/* Dynamic Background */}
        <div className="absolute inset-0 pointer-events-none z-0">
            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            
            {/* AI Background Images (Subtle Watermarks) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] md:w-full md:h-full z-0 overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] md:w-[800px] md:h-[800px] opacity-10 mix-blend-multiply translate-x-1/4 -translate-y-1/4 blur-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=2000" 
                      alt="AI Neural Network" 
                      className="w-full h-full object-cover"
                    />
                </div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] md:w-[900px] md:h-[900px] opacity-10 mix-blend-multiply -translate-x-1/4 translate-y-1/4 blur-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&q=80&w=2000" 
                      alt="AI Waves" 
                      className="w-full h-full object-cover"
                    />
                </div>
            </div>

            {/* Animated Gradient Orbs */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-100/40 rounded-full blur-[120px] mix-blend-multiply animate-blob"></div>
            <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-indigo-100/40 rounded-full blur-[120px] mix-blend-multiply animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-32 left-1/3 w-[600px] h-[600px] bg-purple-100/40 rounded-full blur-[120px] mix-blend-multiply animate-blob animation-delay-4000"></div>
            
            {/* Noise Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)] mb-8 animate-fade-in-up cursor-default hover:border-brand-200 transition-colors">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-bold text-slate-600 tracking-wide uppercase">Cohort 5 Now Enrolling</span>
            </div>

            {/* Headline */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold text-slate-900 tracking-tight leading-[1.05] mb-8 max-w-5xl mx-auto animate-fade-in-up [animation-delay:100ms]">
              Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-indigo-600 to-brand-600 animate-gradient-x">Autonomous</span> <br className="hidden md:block"/> AI Systems.
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed mb-10 font-light animate-fade-in-up [animation-delay:200ms]">
                Go beyond chat wrappers. Master the engineering behind <strong className="text-slate-900 font-semibold">Production RAG</strong>, <strong className="text-slate-900 font-semibold">Agentic Workflows</strong>, and <strong className="text-slate-900 font-semibold">Fine-Tuning</strong> in 5 intense weeks.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full mb-20 animate-fade-in-up [animation-delay:300ms]">
                <Link to="/curriculum" className="group relative px-8 py-4 rounded-full bg-slate-900 text-white font-bold text-lg overflow-hidden shadow-lg shadow-brand-500/20 hover:shadow-brand-500/40 transition-all hover:-translate-y-1">
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative flex items-center gap-2">
                        Start Learning <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                </Link>
                <Link to="/projects" className="px-8 py-4 rounded-full bg-white text-slate-700 font-bold text-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all hover:-translate-y-1 shadow-sm">
                    View Projects
                </Link>
            </div>

            {/* --- 3D INTERACTIVE VISUAL --- */}
            <div 
                className="relative w-full max-w-5xl mx-auto h-[400px] md:h-[500px] animate-fade-in-up [animation-delay:500ms]"
                style={{
                    transform: `perspective(1000px) rotateX(${mousePosition.y * -2}deg) rotateY(${mousePosition.x * 2}deg)`,
                    transition: 'transform 0.1s ease-out'
                }}
            >
                {/* Back Layer - Abstract Connection Graph */}
                <div 
                    className="absolute inset-0 bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden opacity-60 scale-95 origin-bottom transition-all duration-700 hover:opacity-80"
                    style={{ transform: `translateZ(-50px)` }}
                >
                    <div className="absolute inset-0 bg-slate-50" />
                    {/* Simulated Graph Lines */}
                    <svg className="absolute inset-0 w-full h-full opacity-20" stroke="currentColor">
                        <line x1="20%" y1="20%" x2="50%" y2="50%" className="text-indigo-500" strokeWidth="2" />
                        <line x1="80%" y1="30%" x2="50%" y2="50%" className="text-indigo-500" strokeWidth="2" />
                        <line x1="30%" y1="80%" x2="50%" y2="50%" className="text-indigo-500" strokeWidth="2" />
                    </svg>
                </div>

                {/* Middle Layer - Main IDE Window */}
                <div 
                    className="absolute inset-x-4 md:inset-x-20 top-0 bottom-10 bg-[#0F1117] rounded-xl border border-slate-800 shadow-[0_30px_60px_-12px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col transition-all duration-500 hover:shadow-[0_0_100px_-10px_rgba(99,102,241,0.25)] hover:border-indigo-500/40"
                    style={{ transform: `translateZ(0px)` }}
                >
                    {/* IDE Header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[#161B22] border-b border-white/5">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                        </div>
                        <div className="text-xs font-mono text-slate-500">agent_controller.py</div>
                        <div className="w-14"></div>
                    </div>
                    {/* IDE Content */}
                    <div className="flex-1 p-6 font-mono text-sm md:text-base text-slate-300 overflow-hidden relative">
                         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100%_2rem]"></div>
                         <div className="relative z-10 space-y-1">
                            <div className="flex"><span className="w-6 text-slate-600 select-none">1</span><span className="text-purple-400">class</span> <span className="text-yellow-200">AutonomousAgent</span>:</div>
                            <div className="flex"><span className="w-6 text-slate-600 select-none">2</span><span className="ml-4 text-purple-400">def</span> <span className="text-blue-400">__init__</span>(self, tools):</div>
                            <div className="flex"><span className="w-6 text-slate-600 select-none">3</span><span className="ml-8 text-cyan-400">self</span>.memory = <span className="text-green-400">VectorStore()</span></div>
                            <div className="flex"><span className="w-6 text-slate-600 select-none">4</span><span className="ml-8 text-cyan-400">self</span>.tools = tools</div>
                            <div className="flex"><span className="w-6 text-slate-600 select-none">5</span></div>
                            <div className="flex"><span className="w-6 text-slate-600 select-none">6</span><span className="ml-4 text-purple-400">async def</span> <span className="text-blue-400">reason</span>(self, query):</div>
                            <div className="flex"><span className="w-6 text-slate-600 select-none">7</span><span className="ml-8 text-slate-400"># Retrieve context from RAG</span></div>
                            <div className="flex"><span className="w-6 text-slate-600 select-none">8</span><span className="ml-8">context = <span className="text-purple-400">await</span> <span className="text-cyan-400">self</span>.memory.search(query)</span></div>
                            <div className="flex"><span className="w-6 text-slate-600 select-none">9</span><span className="ml-8">plan = <span className="text-purple-400">await</span> llm.generate_plan(query, context)</span></div>
                            <div className="flex"><span className="w-6 text-slate-600 select-none">10</span><span className="ml-8"><span className="text-purple-400">return</span> plan.execute()</span></div>
                            <div className="flex mt-2"><span className="w-6 text-slate-600 select-none">11</span><span className="ml-4 animate-pulse bg-blue-500/50 h-5 w-2 inline-block"></span></div>
                         </div>
                    </div>
                </div>

                {/* Front Layer - Floating Widgets (Parallax) */}
                
                {/* Widget 1: Database Success */}
                <div 
                    className="absolute top-10 -left-4 md:-left-12 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-3 animate-float transition-all duration-300 hover:shadow-[0_10px_40px_-10px_rgba(16,185,129,0.5)] hover:border-emerald-200"
                    style={{ 
                        transform: `translateZ(40px) translateX(${mousePosition.x * -10}px)`,
                        animationDelay: '0s'
                    }}
                >
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                        <Database className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Vector DB</div>
                        <div className="text-sm font-bold text-slate-900">Context Retrieved</div>
                    </div>
                    <div className="h-2 w-2 rounded-full bg-emerald-500 ml-2 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                </div>

                {/* Widget 2: Chat Output */}
                <div 
                    className="absolute bottom-20 -right-4 md:-right-8 bg-white p-4 rounded-xl shadow-xl border border-slate-100 max-w-[200px] animate-float transition-all duration-300 hover:shadow-[0_10px_40px_-10px_rgba(99,102,241,0.5)] hover:border-brand-200"
                    style={{ 
                        transform: `translateZ(60px) translateX(${mousePosition.x * -15}px)`,
                        animationDelay: '1.5s'
                    }}
                >
                    <div className="flex items-center gap-2 mb-2">
                         <div className="w-6 h-6 bg-brand-100 rounded-full flex items-center justify-center">
                            <MessageSquare className="w-3 h-3 text-brand-600" />
                         </div>
                         <span className="text-[10px] font-bold text-slate-400">Agent Response</span>
                    </div>
                    <div className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-2 rounded-lg">
                        Processing refund #4291 via Stripe API...
                    </div>
                </div>

                {/* Widget 3: Deployment Status */}
                <div 
                    className="absolute -bottom-6 left-1/4 bg-[#1F2937] text-white p-3 rounded-full shadow-2xl border border-slate-600 flex items-center gap-3 animate-float transition-all duration-300 hover:shadow-[0_0_30px_rgba(74,222,128,0.4)]"
                    style={{ 
                        transform: `translateZ(80px) translateY(${mousePosition.y * -10}px)`,
                        animationDelay: '0.8s'
                    }}
                >
                    <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)] animate-pulse"></div>
                    <span className="text-xs font-mono font-bold">System Online: v2.4.0</span>
                    <Globe className="w-4 h-4 text-slate-400" />
                </div>

            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-20 -mt-10 mb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white/90 backdrop-blur-xl border border-slate-200 shadow-2xl rounded-3xl p-10 md:p-14 transform transition hover:-translate-y-1 duration-500">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-100/0 md:divide-slate-200">
                    {[
                      { label: 'Weeks Duration', value: '5', icon: Clock },
                      { label: 'Weekly Commitment', value: '~8 Hrs', icon: Zap },
                      { label: 'Total Learning', value: '35 Hrs', icon: Terminal },
                      { label: 'Hands-on Projects', value: '3', icon: Code },
                    ].map((stat, idx) => (
                      <div key={idx} className="flex flex-col items-center group">
                        <div className="mb-4 text-slate-400 group-hover:text-brand-600 transition-colors bg-slate-50 p-3 rounded-2xl group-hover:bg-brand-50">
                            <stat.icon className="h-6 w-6" />
                        </div>
                        <p className="text-4xl font-extrabold text-slate-900 font-display mb-1">{stat.value}</p>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
                      </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* Bento Grid Highlights */}
      <section className="py-24 relative bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Everything you need to <br/>become an AI Engineer.</h2>
            <p className="text-xl text-slate-500 leading-relaxed">
              We've distilled the chaotic AI landscape into a structured, project-based curriculum. No fluff, just code.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-[350px]">
            {/* Card 1: Large */}
            <div className="md:col-span-2 relative group overflow-hidden rounded-[2rem] bg-slate-900 border border-slate-800 hover:shadow-2xl transition-all duration-500">
                <div className="absolute inset-0 opacity-40 mix-blend-overlay">
                    <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Network" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-10 w-full z-10">
                    <div className="w-12 h-12 rounded-xl bg-brand-500/20 backdrop-blur border border-brand-500/30 flex items-center justify-center mb-6">
                        <Network className="h-6 w-6 text-brand-400" />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-3">Modern AI Foundations</h3>
                    <p className="text-slate-300 text-lg max-w-lg">Deep dive into LLMs, Transformers, and embeddings. Understand the magic, then build with it.</p>
                </div>
            </div>

            {/* Card 2: RAG Architecture - UPGRADED */}
            <div className="relative group overflow-hidden rounded-[2rem] bg-[#0F172A] border border-slate-800 p-8 flex flex-col justify-between hover:shadow-2xl hover:shadow-brand-500/20 transition-all duration-300">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                {/* Animated Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20"></div>

                <div className="relative z-10">
                    <div className="h-14 w-14 bg-brand-500/10 rounded-2xl flex items-center justify-center text-brand-400 mb-6 border border-brand-500/20 shadow-[0_0_15px_rgba(59,130,246,0.3)] group-hover:scale-110 transition-transform">
                        <Database className="h-7 w-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">RAG Architecture</h3>
                    <p className="text-slate-400 leading-relaxed">Ground your AI with custom data. Master Vector DBs, embeddings, and semantic search pipelines.</p>
                </div>

                {/* Abstract Vector Visualization */}
                <div className="absolute bottom-4 right-4 flex gap-1 items-end opacity-50">
                   <div className="w-1 bg-brand-500 h-4 animate-[pulse_2s_infinite]"></div>
                   <div className="w-1 bg-brand-500 h-8 animate-[pulse_2s_infinite_200ms]"></div>
                   <div className="w-1 bg-brand-500 h-6 animate-[pulse_2s_infinite_400ms]"></div>
                   <div className="w-1 bg-brand-500 h-10 animate-[pulse_2s_infinite_600ms]"></div>
                </div>
            </div>

             {/* Card 3: Autonomous Agents - UPGRADED */}
             <div className="relative group overflow-hidden rounded-[2rem] bg-white border border-slate-200 p-8 flex flex-col justify-between hover:border-violet-500/50 hover:shadow-[0_0_40px_-10px_rgba(139,92,246,0.3)] transition-all duration-500">
                {/* Background Gradient Blob */}
                <div className="absolute top-1/2 right-0 -translate-y-1/2 w-32 h-32 bg-violet-500/20 blur-[60px] rounded-full group-hover:bg-violet-500/30 transition-colors"></div>

                <div className="relative z-10">
                    <div className="h-14 w-14 bg-violet-50 rounded-2xl flex items-center justify-center text-violet-600 mb-6 group-hover:scale-110 transition-transform shadow-sm">
                        <Cpu className="h-7 w-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">Autonomous Agents</h3>
                    <p className="text-slate-500 leading-relaxed">Build systems that reason. Implement tool calling, planning loops, and multi-agent orchestration.</p>
                </div>
                
                {/* Floating "Tool" Badges */}
                <div className="absolute top-8 right-8 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-x-4 group-hover:translate-x-0">
                    <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-mono text-slate-600 border border-slate-200 shadow-sm">google_search()</span>
                    <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-mono text-slate-600 border border-slate-200 shadow-sm">calc_profit()</span>
                </div>
            </div>

            {/* Card 4: Production Ready - UPGRADED */}
            <div className="md:col-span-2 relative group overflow-hidden rounded-[2rem] bg-[#1E293B] border border-slate-700 hover:shadow-2xl transition-all duration-300 flex flex-col md:flex-row">
                {/* Left Side: Content */}
                <div className="relative z-10 p-10 flex flex-col justify-center md:w-1/2">
                    <div className="inline-flex items-center gap-2 mb-4">
                         <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_#4ade80]"></div>
                         <span className="text-xs font-bold text-green-400 tracking-widest uppercase">Deployment</span>
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-4">Production Ready</h3>
                    <p className="text-slate-400 text-lg leading-relaxed mb-6">
                        Move beyond localhost. Learn CI/CD for LLMs, evaluation pipelines, and scalable cloud deployment.
                    </p>
                    <div className="flex gap-2">
                        <span className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300">Docker</span>
                        <span className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300">FastAPI</span>
                        <span className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300">LangSmith</span>
                    </div>
                </div>

                {/* Right Side: Visual/Terminal */}
                <div className="relative md:w-1/2 bg-[#0F172A] border-l border-slate-700/50 overflow-hidden">
                    {/* Fake Terminal Header */}
                    <div className="flex items-center gap-2 px-4 py-3 bg-[#1E293B] border-b border-slate-700/50">
                        <div className="w-3 h-3 rounded-full bg-slate-600"></div>
                        <div className="w-3 h-3 rounded-full bg-slate-600"></div>
                        <span className="text-xs text-slate-500 font-mono ml-2">deploy.sh</span>
                    </div>
                    {/* Scrolling Logs */}
                    <div className="p-4 font-mono text-xs text-slate-400 space-y-2 opacity-80">
                        <div className="flex"><span className="text-green-400 mr-2">➜</span> <span>Building container...</span></div>
                        <div className="flex"><span className="text-green-400 mr-2">➜</span> <span>Pushing to registry...</span></div>
                        <div className="flex"><span className="text-blue-400 mr-2">ℹ</span> <span>Verifying health checks...</span></div>
                        <div className="flex"><span className="text-green-400 mr-2">✓</span> <span className="text-white">Deployed to us-east-1</span></div>
                        <div className="mt-4 p-2 bg-slate-800/50 rounded border border-slate-700/50">
                            <div className="flex justify-between text-[10px] text-slate-500 uppercase tracking-wider mb-1">
                                <span>Latency</span>
                                <span>P99</span>
                            </div>
                            <div className="flex items-end gap-1 h-8">
                                 <div className="w-1 bg-green-500/50 h-[40%]"></div>
                                 <div className="w-1 bg-green-500/50 h-[60%]"></div>
                                 <div className="w-1 bg-green-500/50 h-[30%]"></div>
                                 <div className="w-1 bg-green-500/50 h-[80%]"></div>
                                 <div className="w-1 bg-green-500/50 h-[50%]"></div>
                                 <div className="w-1 bg-green-500/50 h-[40%]"></div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Glow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] to-transparent pointer-events-none"></div>
                </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Community Section */}
      <section className="py-32 bg-[#0B0F19] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-600/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-16">
                <div className="md:w-1/2">
                    <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-brand-300 text-xs font-bold uppercase tracking-widest mb-6">
                        Community
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Join the top 1% of <br/>AI Engineers.</h2>
                    <p className="text-slate-400 text-xl mb-10 leading-relaxed font-light">
                        This isn't just a course. It's a lifelong network of builders shipping real products at companies like Google, Amazon, and top startups.
                    </p>
                    <Link to="/certification" className="inline-flex items-center text-white font-bold text-lg hover:text-brand-400 transition-colors group">
                        Check Certification Details <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>
                
                <div className="md:w-1/2 grid grid-cols-2 gap-4">
                     {[
                        { title: "Weekly Live Q&A", sub: "With Industry Experts" },
                        { title: "Code Reviews", sub: "Personalized Feedback" },
                        { title: "Career Prep", sub: "Portfolio Building" },
                        { title: "Lifetime Access", sub: "To Course Updates" }
                     ].map((item, i) => (
                        <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors hover:border-white/20">
                            <h3 className="font-bold text-lg mb-2 text-white">{item.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{item.sub}</p>
                        </div>
                     ))}
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;