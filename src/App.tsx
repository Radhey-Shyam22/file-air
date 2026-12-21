import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Upload, Download, ShieldCheck, Share2,
  Menu, X, ArrowRight, Lock, Mail, Sparkles
} from "lucide-react";
import UploadSection from "./components/UploadSection";
import DownloadSection from "./components/DownloadSection";

type AccessTab = "send" | "receive";

export default function App() {
  const [activeTab, setActiveTab] = useState<AccessTab>("send");
  const [urlKey, setUrlKey] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  const mainCardRef = useRef<HTMLDivElement>(null);

  // Hook into URL search params for quick keys (e.g., ?key=X7A8D3)
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const key = searchParams.get("key");
    if (key && key.trim().length === 6) {
      setUrlKey(key.trim().toUpperCase());
      setActiveTab("receive");
      setTimeout(() => {
        scrollToMainCard();
      }, 500);
    }
  }, []);

  const scrollToMainCard = () => {
    mainCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-tr from-[#fbfbfe] via-[#f5f5fc] to-[#fcfcfe] text-slate-800 font-sans flex flex-col justify-between selection:bg-indigo-100 selection:text-indigo-900 overflow-x-clip">
      
      {/* Decorative Blur Overlays for Premium Light Theme */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10" aria-hidden="true">
        <div className="absolute top-[5%] left-[-10%] w-[60%] h-[40%] rounded-full bg-violet-200/40 blur-[130px]" />
        <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-100/40 blur-[120px]" />
        <div className="absolute bottom-[20%] left-[10%] w-[40%] h-[40%] rounded-full bg-pink-100/30 blur-[130px]" />
      </div>

      {/* Top Header Navigation bar */}
      <nav className="w-full bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-40 transition-all duration-300">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 sm:h-[72px] items-center gap-3">
            {/* Logo area */}
            <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => window.location.reload()}>
              <div className="h-9 w-9 sm:h-10 sm:w-10 bg-gradient-to-tr from-violet-600 via-indigo-600 to-indigo-500 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-600/20 shrink-0">
                <Share2 className="w-4.5 h-4.5 sm:w-5 sm:h-5 transform -rotate-12" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center">
                  <span className="text-xl font-black tracking-tight text-slate-950">
                    iX
                  </span>
                  <span className="text-xl font-semibold tracking-tight text-indigo-600 ml-1">
                    Transfer
                  </span>
                </div>
              </div>
            </div>

            {/* Desktop Nav Items */}
            <div className="hidden md:flex items-center gap-1 bg-slate-100/60 p-1.5 rounded-xl border border-slate-200/30">
              <button 
                onClick={() => { setActiveTab("send"); scrollToMainCard(); }}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${activeTab === 'send' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}
              >
                Home
              </button>
              <button 
                onClick={() => {
                  const el = document.getElementById("about-section");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-50 transition-all cursor-pointer"
              >
                About
              </button>
              <button 
                onClick={() => {
                  const el = document.getElementById("footer-section");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-50 transition-all cursor-pointer"
              >
                Contact
              </button>
            </div>

            {/* Mobile menu trigger */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile slide-out overlay menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-100 bg-white"
            >
              <div className="px-5 pt-3 pb-5 space-y-1.5 flex flex-col">
                <button 
                  onClick={() => { setActiveTab("send"); setMenuOpen(false); scrollToMainCard(); }}
                  className="px-4 py-3 text-left text-sm font-bold text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-xl transition cursor-pointer"
                >
                  Home / Upload File
                </button>
                <button 
                  onClick={() => { setActiveTab("receive"); setMenuOpen(false); scrollToMainCard(); }}
                  className="px-4 py-3 text-left text-sm font-bold text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-xl transition cursor-pointer"
                >
                  Retrieve File
                </button>
                <button 
                  onClick={() => {
                    setMenuOpen(false);
                    const el = document.getElementById("about-section");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-4 py-3 text-left text-sm font-bold text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-xl transition cursor-pointer"
                >
                  About
                </button>
                <button 
                  onClick={() => {
                    setMenuOpen(false);
                    const el = document.getElementById("footer-section");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-4 py-3 text-left text-sm font-bold text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-xl transition cursor-pointer"
                >
                  Contact
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Container */}
      <main className="flex-1 w-full min-w-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12 space-y-12 sm:space-y-16">
        
        {/* 1. HERO HEADER SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-2 sm:pt-6">
          
          {/* Hero Left Content Text */}
          <div className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6 text-center lg:text-left">
            <div className="inline-flex max-w-full items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 shrink-0 animate-pulse" />
              <span className="leading-tight">Fast • Private • No Login</span>
            </div>
            
            <div className="space-y-2.5">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-black tracking-tight text-slate-950 leading-[1.12]">
                Instant &amp; Secure <br />
                <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 bg-clip-text text-transparent">
                  File Transfer
                </span>
              </h1>
              <p className="text-sm sm:text-base text-slate-500 font-medium max-w-md mx-auto lg:mx-0 leading-relaxed">
                Send files across any device in seconds with a simple key or QR code—no account needed.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-3.5 pt-1 sm:pt-2 max-w-sm sm:max-w-none mx-auto lg:mx-0">
              <button
                onClick={() => {
                  setActiveTab("send");
                  scrollToMainCard();
                }}
                className="w-full sm:w-auto h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-full px-8 transition-all duration-300 shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/35 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Upload className="w-4 h-4 shrink-0" />
                <span>Send File</span>
              </button>
              
              <button
                onClick={() => {
                  setActiveTab("receive");
                  scrollToMainCard();
                }}
                className="w-full sm:w-auto h-12 bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm rounded-full px-8 border border-slate-200 transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 shrink-0 text-indigo-500" />
                <span>Receive File</span>
              </button>
            </div>
          </div>

          {/* Hero Right Floating Graphics Illustration (Replicating exact image structure) */}
          <div className="lg:col-span-6 min-w-0 w-full relative flex items-center justify-center min-h-[240px] sm:min-h-[340px] md:min-h-[400px] overflow-hidden sm:overflow-visible">
            
            {/* Hologram Circle Pedestal Rings */}
            <div className="absolute w-[220px] sm:w-[240px] h-[64px] sm:h-[70px] border border-indigo-500/10 rounded-full bottom-5 sm:bottom-8 rotate-[12deg] flex items-center justify-center animate-pulse-slow">
              <div className="w-[165px] sm:w-[180px] h-[46px] sm:h-[50px] border border-indigo-500/20 rounded-full border-dashed" />
            </div>
            
            {/* Ambient Background Gradient Orb */}
            <div className="absolute w-48 sm:w-56 h-48 sm:h-56 rounded-full bg-indigo-500/10 blur-[60px] top-[15%] pointer-events-none -z-10" />

            {/* Glowing Cloud Core Graphic */}
            <div className="relative animate-float-cloud flex items-center justify-center transform scale-75 sm:scale-95 lg:scale-100">
              
              {/* Back Soft Ring */}
              <div className="absolute w-44 h-44 rounded-full bg-[#eef2ff] border border-indigo-50/60 shadow-inner translate-y-3" />
              
              {/* 3D Glossy White Cloud Cloud structure */}
              <div className="relative z-10 w-48 h-32 bg-white/95 rounded-full flex items-center justify-center shadow-[0_20px_40px_-15px_rgba(99,102,241,0.22)] border border-indigo-50/50">
                
                {/* Visual bumps that compose a beautiful vector cloud shape */}
                <div className="absolute -top-6 left-8 w-24 h-24 bg-white rounded-full" />
                <div className="absolute -top-4 right-10 w-16 h-16 bg-white rounded-full" />
                <div className="absolute top-4 -left-4 w-16 h-16 bg-white rounded-full" />
                <div className="absolute top-4 -right-2 w-12 h-12 bg-white rounded-full" />
                
                {/* Center Giant arrow pointing UP in cloud */}
                <div className="relative z-20 flex flex-col items-center justify-center mt-4">
                  <div className="h-14 w-14 bg-gradient-to-tr from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center text-white shadow-md shadow-indigo-600/20 animate-pulse">
                    <ArrowRight className="w-7 h-7 transform -rotate-90 stroke-[3]" />
                  </div>
                </div>
              </div>

              {/* Pedestal Base Oval disc under cloud */}
              <div className="absolute -bottom-8 w-32 h-6 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-15 blur-md rounded-full shadow-lg z-0" />
            </div>

            {/* Orbiting Document Formats Blocks (Red, Blue, Green, Purple matches image) */}
            
            {/* PDF (Red block top-left) */}
            <div className="hidden sm:flex absolute top-[8%] left-[12%] z-20 animate-float-doc1">
              <div className="bg-white p-3 rounded-2xl border border-rose-100 shadow-[0_12px_24px_-10px_rgba(244,63,94,0.15)] flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 font-extrabold text-xs font-mono">
                  PDF
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-800">Project_Report</p>
                  <p className="text-[8px] font-bold text-slate-400 font-mono">4.2 MB</p>
                </div>
              </div>
            </div>

            {/* DOC (Blue block top-right) */}
            <div className="hidden sm:flex absolute top-[5%] right-[8%] z-20 animate-float-doc2">
              <div className="bg-white p-3 rounded-2xl border border-blue-100 shadow-[0_12px_24px_-10px_rgba(59,130,246,0.15)] flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-500 font-extrabold text-xs font-mono">
                  DOC
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-800">Meeting_Notes</p>
                  <p className="text-[8px] font-bold text-slate-400 font-mono">1.8 MB</p>
                </div>
              </div>
            </div>

            {/* PNG (Green block bottom-left) */}
            <div className="hidden sm:flex absolute bottom-[18%] left-[4%] z-20 animate-float-doc3">
              <div className="bg-white p-3 rounded-2xl border border-emerald-100 shadow-[0_12px_24px_-10px_rgba(16,185,129,0.15)] flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 font-extrabold text-xs font-mono">
                  PNG
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-800">Design_Asset</p>
                  <p className="text-[8px] font-bold text-slate-400 font-mono">12.5 MB</p>
                </div>
              </div>
            </div>

            {/* JPG (Purple block middle-right) */}
            <div className="hidden sm:flex absolute bottom-[24%] right-[0%] z-20 animate-float-doc1">
              <div className="bg-white p-3 rounded-2xl border border-violet-100 shadow-[0_12px_24px_-10px_rgba(139,92,246,0.15)] flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-500 font-extrabold text-xs font-mono">
                  JPG
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-800">Camera_Roll</p>
                  <p className="text-[8px] font-bold text-slate-400 font-mono">6.8 MB</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 2. MAIN ACTIVE CONTROL CANVAS CARD - UPLOAD YOUR FILES */}
        <div 
          ref={mainCardRef}
          id="main-control-card" 
          className="w-full min-w-0 bg-white rounded-2xl sm:rounded-3xl border border-slate-200/60 shadow-[0_20px_50px_-20px_rgba(99,102,241,0.08)] overflow-hidden flex flex-col scroll-mt-24"
        >
          {/* Header Area of Card */}
          <div className="p-4 sm:p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                {activeTab === "send" ? <Upload className="w-5 h-5 animate-pulse" /> : <Download className="w-5 h-5 animate-pulse" />}
              </div>
              <div className="text-left min-w-0">
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                  {activeTab === "send" ? "Upload Your Files" : "Retrieve Your Shared Files"}
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block truncate">
                  {activeTab === "send" ? "Temporary Cloud Hosting Protocol" : "Security Verified Link Handshake"}
                </span>
              </div>
            </div>

            {/* Tabs inside Card Capsule */}
            <div className="grid grid-cols-2 gap-1 bg-slate-200/40 p-1 rounded-2xl border border-slate-200/20 w-full sm:w-64 shrink-0 shadow-inner">
              <button
                id="tab-send"
                onClick={() => {
                  setActiveTab("send");
                  if (window.history.pushState) {
                    const newurl = window.location.protocol + "//" + window.location.host + window.location.pathname;
                    window.history.pushState({ path: newurl }, "", newurl);
                  }
                }}
                className={`py-2 px-3 rounded-xl text-[10px] font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === "send"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-100/50"
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                Send
              </button>

              <button
                id="tab-receive"
                onClick={() => setActiveTab("receive")}
                className={`py-2 px-3 rounded-xl text-[10px] font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === "receive"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-100/50"
                }`}
              >
                <Download className="w-3.5 h-3.5" />
                Retrieve
              </button>
            </div>
          </div>

          {/* Sub-modules Content Structure */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 min-w-0">
            
            {/* Functional Upload Section Or Download Section */}
            <div className="lg:col-span-8 min-w-0 flex flex-col justify-center min-h-[280px] sm:min-h-[350px]">
              {activeTab === "send" ? (
                <UploadSection onUploadSuccess={() => {}} />
              ) : (
                <DownloadSection 
                  initialKey={urlKey} 
                  onDownloadExecuted={() => {}} 
                />
              )}
            </div>

            {/* Supported Formats Preview card column (Perfect match of mock layout right side) */}
            <div className="lg:col-span-4 min-w-0 p-4 sm:p-6 md:p-8 bg-slate-50/20 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="text-left pb-2 border-b border-slate-100">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    Supported Formats
                  </h4>
                  <p className="text-[10px] font-medium text-slate-400 mt-0.5">
                    Any files smaller than 100 MB
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  
                  {/* PDF Card */}
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center hover:border-indigo-200 transition-all shadow-2xs group">
                    <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-500 border border-rose-100 flex items-center justify-center font-black text-xs font-mono shadow-inner group-hover:scale-105 transition-transform">
                      PDF
                    </div>
                    <span className="text-[10px] font-bold text-slate-700 mt-2">PDF</span>
                  </div>

                  {/* DOC Card */}
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center hover:border-indigo-200 transition-all shadow-2xs group">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 border border-blue-100 flex items-center justify-center font-black text-xs font-mono shadow-inner group-hover:scale-105 transition-transform">
                      DOC
                    </div>
                    <span className="text-[10px] font-bold text-slate-700 mt-2">DOC</span>
                  </div>

                  {/* JPG Card */}
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center hover:border-indigo-200 transition-all shadow-2xs group">
                    <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-500 border border-violet-100 flex items-center justify-center font-black text-xs font-mono shadow-inner group-hover:scale-105 transition-transform">
                      JPG
                    </div>
                    <span className="text-[10px] font-bold text-slate-700 mt-2">JPG</span>
                  </div>

                  {/* PNG Card */}
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center hover:border-indigo-200 transition-all shadow-2xs group">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-500 border border-emerald-100 flex items-center justify-center font-black text-xs font-mono shadow-inner group-hover:scale-105 transition-transform">
                      PNG
                    </div>
                    <span className="text-[10px] font-bold text-slate-700 mt-2">PNG</span>
                  </div>

                </div>
              </div>

              {/* Secure note */}
              <div className="mt-6 pt-4 border-t border-slate-100 text-left space-y-2">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-600">
                  <Lock className="w-3.5 h-3.5" />
                  <span>ISO 27001 End Node</span>
                </div>
                <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
                  Decryption key files reside solely inside the client's cache buffer memory and never write persistently to unencrypted cloud databases.
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* ABOUT US SECTION */}
        <div className="w-full min-w-0 pt-2 sm:pt-4">
          <div id="about-section" className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-slate-200/60 shadow-sm text-left flex flex-col sm:flex-row gap-5 sm:gap-8 items-start sm:items-center hover:shadow-md transition min-w-0">
            <div className="flex-1 min-w-0 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="text-base sm:text-lg font-extrabold text-slate-900">
                  About iX Transfer
                </h4>
              </div>
              
              <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed max-w-2xl">
                iX Transfer is a next-generation file transfer platform that ensures speed, security and simplicity. We make file sharing effortless for individuals and businesses around the world.
              </p>
              
              <button 
                onClick={() => alert("iX Transfer utilizes peer-encrypted memory caches with automatic sector physical wiping. Formed in 2026, we guarantee active disk security.")}
                className="h-9 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider px-5 rounded-lg transition shadow-xs cursor-pointer"
              >
                Read More
              </button>
            </div>

            {/* Custom vector shield icon */}
            <div className="w-24 h-24 sm:w-[120px] sm:h-[120px] bg-indigo-50/40 rounded-2xl border border-indigo-100 flex items-center justify-center shrink-0 self-center shadow-inner relative overflow-hidden">
              <div className="absolute w-24 h-24 rounded-full bg-indigo-500/5 -bottom-4 -left-4" />
              <ShieldCheck className="w-10 h-10 sm:w-12 sm:h-12 text-indigo-500 animate-pulse relative z-10" />
            </div>
          </div>
        </div>

      </main>

      {/* FOOTER */}
      <footer 
        id="footer-section" 
        className="w-full bg-gradient-to-b from-indigo-900 via-zinc-950 to-black text-slate-300 pt-14 pb-8 border-t border-slate-800/20 relative overflow-hidden mt-14 sm:mt-16"
      >
        {/* Glow behind footer */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
        <div className="absolute top-[-30%] left-[25%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[130px] pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8 pb-10">
          
          {/* Logo & short tagline */}
          <div className="space-y-4 max-w-md">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 bg-indigo-500 rounded-lg flex items-center justify-center text-white shadow-md shrink-0">
                <Share2 className="w-4.5 h-4.5 transform -rotate-12" />
              </div>
              <div className="flex items-center">
                <span className="text-xl font-black text-white tracking-tight">
                  iX
                </span>
                <span className="text-xl font-light text-slate-400 ml-1">
                  Transfer
                </span>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed">
              Fast, Secure, Reliable. <br />
              Secure, temporary and automated physical wiping file transfers for the future.
            </p>
          </div>

          {/* Direct Contact Email */}
          <div className="space-y-2.5">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Contact
            </p>
            <a
              href="mailto:radheybt2004@gmail.com"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-indigo-600/25 border border-white/10 hover:border-indigo-400 text-xs sm:text-sm font-medium text-white transition-all break-all"
            >
              <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>radheybt2004@gmail.com</span>
            </a>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-white/5 text-center text-[10px] text-slate-500">
          <p>© {new Date().getFullYear()} iX Transfer. All Rights Reserved.</p>
        </div>

      </footer>

    </div>
  );
}
