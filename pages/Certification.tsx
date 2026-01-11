import React from 'react';
import { Award, CheckCircle2, ShieldCheck, Linkedin, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Certification: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FDFDFD] overflow-hidden">
      
      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-amber-50/50 to-transparent rounded-full blur-[100px] -mr-40 -mt-40"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-slate-100 to-transparent rounded-full blur-[80px] -ml-20 -mb-20"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.015]"></div>
      </div>

      <div className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-100 mb-6">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="text-xs font-bold text-amber-700 tracking-widest uppercase">Gold Standard Certification</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
                Validate Your <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600">AI Expertise.</span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed font-light">
                This isn't just a PDF. It's proof that you've built production-grade AI systems, audited by industry experts.
            </p>
        </div>

        {/* --- The Certificate Visual --- */}
        <div className="relative max-w-5xl mx-auto mb-24 perspective-1000">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-200 to-amber-100 blur-[80px] opacity-40 transform scale-90"></div>
            
            {/* Certificate Frame */}
            <div className="relative bg-white aspect-[1.4/1] md:aspect-[1.5/1] rounded shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] border-8 border-double border-slate-100 p-8 md:p-12 flex flex-col items-center justify-between text-center overflow-hidden group hover:scale-[1.01] transition-transform duration-700 ease-out">
                
                {/* Guilloche Pattern Simulation (Background) */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                     style={{ backgroundImage: `radial-gradient(circle at center, #000 1px, transparent 1px)`, backgroundSize: '20px 20px' }}>
                </div>
                <div className="absolute top-0 left-0 w-full h-full border-[16px] border-slate-50 pointer-events-none"></div>
                <div className="absolute top-4 left-4 w-[calc(100%-32px)] h-[calc(100%-32px)] border border-slate-200 pointer-events-none"></div>

                {/* Cert Content */}
                <div className="relative z-10 w-full flex flex-col h-full items-center">
                    
                    {/* Top Logo */}
                    <div className="mb-8 md:mb-12">
                         <Award className="w-16 h-16 md:w-20 md:h-20 text-slate-900 mx-auto mb-4" />
                         <div className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-[0.3em]">SmartLearners.ai</div>
                    </div>

                    {/* Main Text */}
                    <div className="flex-grow flex flex-col justify-center">
                        <h2 className="text-3xl md:text-5xl font-serif text-slate-900 mb-4 md:mb-6">Certificate of Completion</h2>
                        <p className="text-slate-500 italic text-lg md:text-xl mb-6 md:mb-8 font-serif">This certifies that</p>
                        
                        <div className="text-5xl md:text-7xl font-script text-amber-600 mb-6 md:mb-8 p-4 border-b border-slate-200 min-w-[300px] mx-auto transform -rotate-2">
                            Your Name Here
                        </div>
                        
                        <p className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                            has successfully completed the <strong className="text-slate-900">Applied Artificial Intelligence Engineering</strong> program, demonstrating proficiency in LLMs, RAG Architectures, and Agentic Workflows.
                        </p>
                    </div>

                    {/* Footer / Signatures */}
                    <div className="w-full grid grid-cols-2 gap-20 md:gap-40 mt-12 md:mt-16">
                        <div className="text-center">
                            <div className="h-12 md:h-16 flex items-end justify-center pb-2">
                                <span className="font-script text-3xl text-slate-800">Authorized Signature</span>
                            </div>
                            <div className="border-t border-slate-300 pt-2 text-xs font-bold text-slate-400 uppercase tracking-wider">Lead Instructor</div>
                        </div>
                        <div className="text-center">
                            <div className="h-12 md:h-16 flex items-end justify-center pb-2">
                                {/* Gold Seal Simulation */}
                                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-500 rounded-full shadow-lg flex items-center justify-center relative">
                                    <div className="absolute inset-1 border border-amber-200 rounded-full border-dashed"></div>
                                    <ShieldCheck className="w-8 h-8 md:w-10 md:h-10 text-white drop-shadow-md" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ID */}
                    <div className="absolute bottom-4 right-4 text-[10px] text-slate-300 font-mono">
                        ID: SL-AI-2024-XXXX
                    </div>
                </div>
            </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {[
                {
                    title: "Verifiable Credential",
                    desc: "Each certificate has a unique ID hosted on our permanent ledger. Recruiters can verify your skills instantly.",
                    icon: ShieldCheck,
                    color: "text-blue-500",
                    bg: "bg-blue-50"
                },
                {
                    title: "LinkedIn Integrated",
                    desc: "One-click add to your LinkedIn profile. Showcase your 'AI Engineer' status to your professional network.",
                    icon: Linkedin,
                    color: "text-blue-700",
                    bg: "bg-blue-50"
                },
                {
                    title: "Portfolio Backed",
                    desc: "This isn't just for watching videos. This certification proves you successfully shipped 3 complex projects.",
                    icon: CheckCircle2,
                    color: "text-green-600",
                    bg: "bg-green-50"
                }
            ].map((feature, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-6`}>
                        <feature.icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                    <p className="text-slate-500 leading-relaxed text-sm">{feature.desc}</p>
                </div>
            ))}
        </div>

        {/* Final CTA */}
        <div className="relative rounded-3xl bg-slate-900 overflow-hidden px-8 py-16 md:p-20 text-center">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2"></div>
            
            <div className="relative z-10 max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to earn yours?</h2>
                <p className="text-slate-400 text-lg mb-10">
                    Join the next cohort. Start building, start shipping, and get certified.
                </p>
                <Link to="/register" className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-brand-50 transition-all hover:scale-105 active:scale-95">
                    Start Your Application
                    <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Certification;