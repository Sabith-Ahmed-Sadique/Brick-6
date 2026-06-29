import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Lock, 
  Layers, 
  Cpu, 
  Award, 
  ChevronRight, 
  CreditCard,
  AlertTriangle,
  Scale
} from 'lucide-react';
import ThreeGame from './components/ThreeGame';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Game States
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover' | 'toppling'>('idle');
  const [score, setScore] = useState(0);
  const [integrity, setIntegrity] = useState(100);
  const [balance, setBalance] = useState(0);
  const [failureReason, setFailureReason] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const startGame = () => {
    window.dispatchEvent(new CustomEvent('start-game'));
    setGameState('playing');
  };

  const handleManualDrop = () => {
    window.dispatchEvent(new CustomEvent('trigger-drop'));
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-[#D4AF37] selection:text-neutral-950 overflow-x-hidden">
      <style>{`
        .font-serif { font-family: 'Playfair Display', Georgia, Cambria, "Times New Roman", Times, serif; }
      `}</style>

      {/* ==========================================
          NAVIGATION BAR
          ========================================== */}
      <nav id="app-navigation-bar" className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-4 bg-neutral-950/90 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.8)]' : 'py-6 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div id="brand-logo-container" className="flex items-center space-x-3">
            <span id="brand-logo" className="text-xl md:text-2xl font-serif font-semibold tracking-widest text-neutral-100 flex items-center gap-2">
              L'ARGILE
            </span>
          </div>

          <div id="nav-navigation-links" className="hidden md:flex items-center space-x-10 text-xs tracking-widest uppercase font-medium text-neutral-400">
            <a id="nav-link-simulator" href="#the-game" className="hover:text-[#D4AF37] transition-colors duration-300">Construction Simulator</a>
            <a id="nav-link-specs" href="#the-specs" className="hover:text-[#D4AF37] transition-colors duration-300">Specifications</a>
            <a id="nav-link-checkout" href="#the-checkout" className="hover:text-[#D4AF37] transition-colors duration-300">Acquisition</a>
          </div>

          <div>
            <a id="btn-acquire-now-nav" href="#the-checkout" className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#f3d075] to-[#D4AF37] text-neutral-950 font-semibold text-xs uppercase tracking-wider hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0">
              <span>Acquire Now</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </nav>

      {/* ==========================================
          PAGE 1: HERO - REALISTIC BRICK WALL
          ========================================== */}
      <section id="hero-section" className="relative min-h-[110vh] flex flex-col justify-start items-center px-6 pt-32 pb-32 z-10 overflow-hidden bg-neutral-950">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[60vw] h-[60vh] bg-[#D4AF37]/5 rounded-full filter blur-[150px] pointer-events-none" />

        {/* Hero Typography at Eye Level */}
        <motion.div 
          id="hero-typography-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-center z-20 mt-4 mb-20"
        >
          <span id="hero-tagline" className="text-xs tracking-[0.4em] uppercase text-[#D4AF37] font-medium mb-4 block">
            An Icon of Architectural Mastery
          </span>
          <h1 id="hero-title" className="text-4xl md:text-7xl lg:text-8xl font-serif font-light tracking-tight max-w-4xl leading-none text-white mb-6">
            The Foundation <span className="italic text-[#D4AF37] font-normal">of Legacy.</span>
          </h1>
          <p id="hero-description" className="text-neutral-400 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            Forged from high-iron Tuscan silt, stabilized under pressure, and kiln-fired to perfection. Build your empire with the ultimate material of civilization.
          </p>
        </motion.div>

        {/* Realistic Brick Building Animation (With Cement Gaps) */}
        <div id="brick-wall-container" className="relative w-full max-w-4xl flex justify-center z-10 pt-10">
          <div className="flex flex-col gap-[6px] bg-neutral-500 p-2 rounded-t-sm border-b-8 border-neutral-600 shadow-[0_30px_60px_rgba(0,0,0,0.8)]">
            {[...Array(6)].map((_, rIndex) => (
              <div 
                key={rIndex} 
                className={`flex gap-[6px] h-12 md:h-16 overflow-hidden justify-center ${rIndex % 2 === 0 ? '-mx-8' : ''}`}
              >
                {[...Array(8)].map((_, cIndex) => (
                  <motion.div
                    key={`${rIndex}-${cIndex}`}
                    initial={{ y: -1000 - (Math.random() * 500), opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ 
                      type: 'spring', 
                      stiffness: 100, 
                      damping: 15, 
                      delay: 0.1 + (rIndex * 0.1) + (Math.random() * 0.2) 
                    }}
                    className="w-20 md:w-32 bg-[#8A3324] rounded-[2px] shadow-[inset_0_0_15px_rgba(0,0,0,0.5),inset_2px_2px_5px_rgba(255,255,255,0.1)] border border-black/40 relative overflow-hidden flex-shrink-0"
                  >
                    {/* Realistic Texture Noise Overlay */}
                    <div className="absolute inset-0 opacity-[0.15] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8cGF0aCBkPSJNMCAwaDR2NEgweiIgZmlsbD0ibm9uZSIvPgo8Y2lyY2xlIGN4PSIxIiBjeT0iMSIgcj0iMSIgZmlsbD0iIzAwMCIgZmlsbC1vcGFjaXR5PSIwLjEiLz4KPC9zdmc+')] bg-repeat" />
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          PAGE 2: THE GAME (Sunny Construction)
          ========================================== */}
      <section id="the-game" className="relative min-h-[100vh] w-full bg-gradient-to-b from-[#4DA8DA] to-[#87CEEB] z-20 flex flex-col items-center justify-start pt-24 pb-12 overflow-hidden border-y border-white/10">
        <div className="absolute inset-0 pointer-events-none">
          {/* Faint ambient grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />
        </div>

        {/* Game Headers */}
        <div id="game-intro-header" className="text-center z-30 pointer-events-none px-4 mb-8">
          <h2 className="text-4xl md:text-5xl font-serif text-white drop-shadow-md mb-2">Structural Engineering Simulator</h2>
          <p className="text-sky-900 font-medium max-w-2xl mx-auto drop-shadow-sm text-sm leading-relaxed bg-white/30 backdrop-blur-md py-2 px-4 rounded-full">
            Drop shapes to construct the tallest building. Avoid interior voids and imbalanced loads.
          </p>
        </div>

        {/* Game UI HUD */}
        <div id="game-ui-hud" className="w-full max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-end gap-4 mb-4 px-4 z-20">
          <div className="flex gap-4">
            <div id="hud-score-card" className="bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/40 flex flex-col items-center shadow-lg">
              <span className="text-[10px] tracking-widest text-sky-800 uppercase font-bold mb-1">Height</span>
              <span className="text-3xl font-bold text-sky-600 font-mono leading-none">{score}</span>
            </div>
          </div>

          <div className="flex gap-4 flex-col sm:flex-row w-full sm:w-auto">
            <div id="hud-integrity-card" className="bg-white/90 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/40 flex flex-col shadow-lg w-full sm:w-48">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[10px] tracking-wider text-sky-800 uppercase font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Integrity
                </span>
                <span className={`text-xs font-mono font-bold ${integrity < 40 ? 'text-red-500' : 'text-emerald-500'}`}>{integrity}%</span>
              </div>
              <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
                <div className={`h-full transition-all duration-300 ${integrity < 40 ? 'bg-red-500' : 'bg-emerald-500'}`} style={{ width: `${integrity}%` }} />
              </div>
            </div>

            <div id="hud-balance-card" className="bg-white/90 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/40 flex flex-col shadow-lg w-full sm:w-48">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[10px] tracking-wider text-sky-800 uppercase font-bold flex items-center gap-1">
                  <Scale className="w-3 h-3" /> Load Balance
                </span>
                <span className={`text-xs font-mono font-bold ${Math.abs(balance) > 50 ? 'text-orange-500' : 'text-sky-500'}`}>{Math.abs(balance)}% {balance < 0 ? 'L' : balance > 0 ? 'R' : ''}</span>
              </div>
              <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden relative flex items-center justify-center">
                <div className="absolute w-[2px] h-full bg-black/50 z-10" />
                <div className="absolute h-full bg-sky-500 transition-all duration-300" style={{ width: `${Math.abs(balance) / 2}%`, [balance < 0 ? 'right' : 'left']: '50%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* 3D Game Canvas Container (Taller Size) */}
        <div id="game-canvas-wrapper" className="relative w-full max-w-6xl h-[75vh] rounded-3xl overflow-hidden border-4 border-white/30 shadow-[0_20px_60px_rgba(0,0,0,0.3)] bg-[#4DA8DA] mx-4">
          <ThreeGame 
            score={score} 
            setScore={setScore} 
            gameState={gameState} 
            setGameState={setGameState}
            integrity={integrity} 
            setIntegrity={setIntegrity} 
            balance={balance} 
            setBalance={setBalance}
            failureReason={failureReason} 
            setFailureReason={setFailureReason}
          />

          <AnimatePresence>
            {gameState === 'idle' && (
              <motion.div 
                id="game-idle-overlay"
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                className="absolute inset-0 bg-sky-900/40 backdrop-blur-sm flex flex-col justify-center items-center text-center p-6 z-20 pointer-events-auto"
              >
                <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center mb-6 shadow-xl">
                  <Layers className="w-10 h-10 text-[#D4AF37]" />
                </div>
                <h3 className="text-4xl font-serif text-white mb-4 drop-shadow-md">Begin Construction</h3>
                <p className="text-sm text-white max-w-md mb-8 leading-relaxed font-medium bg-black/20 p-4 rounded-xl backdrop-blur-md">
                  Tetris-style structural shapes will appear. Click or tap to drop them onto the foundation. Keep your structure balanced and minimize empty voids.
                </p>
                <button 
                  id="btn-start-simulator"
                  onClick={startGame} 
                  className="px-12 py-5 bg-[#D4AF37] text-neutral-950 font-bold uppercase tracking-widest text-sm rounded-full shadow-[0_10px_30px_rgba(212,175,55,0.4)] hover:scale-105 hover:bg-white transition-all duration-300"
                >
                  Start Simulator
                </button>
              </motion.div>
            )}

            {gameState === 'gameover' && (
              <motion.div 
                id="game-over-overlay"
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                className="absolute inset-0 bg-red-900/60 backdrop-blur-md flex flex-col justify-center items-center text-center p-6 z-20 pointer-events-auto"
              >
                <div className="w-24 h-24 rounded-full bg-red-500/20 flex items-center justify-center mb-6 border-2 border-white/50 shadow-[0_0_60px_rgba(239,68,68,0.5)]">
                  <AlertTriangle className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-5xl font-serif text-white mb-4 drop-shadow-md">Structure Collapsed</h3>
                <p className="text-base text-red-100 max-w-md mb-2 font-medium">{failureReason}</p>
                <p className="text-sm text-white/80 mb-10">
                  Maximum height achieved: <span className="text-[#D4AF37] font-bold font-mono text-xl">{score}</span> Units.
                </p>
                <button 
                  id="btn-rebuild-simulator"
                  onClick={startGame} 
                  className="px-12 py-5 bg-white text-red-900 font-bold uppercase tracking-widest text-sm rounded-full shadow-2xl hover:bg-neutral-200 hover:scale-105 transition-all duration-300"
                >
                  Clear Rubble &amp; Rebuild
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {gameState === 'playing' && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 pointer-events-auto">
              <button 
                id="btn-drop-material"
                onClick={handleManualDrop} 
                className="px-16 py-6 bg-white/90 backdrop-blur-md text-sky-900 border-2 border-sky-200 rounded-full font-bold uppercase text-sm tracking-widest shadow-[0_20px_40px_rgba(0,0,0,0.2)] hover:bg-[#D4AF37] hover:text-white hover:border-[#D4AF37] active:scale-95 transition-all duration-150"
              >
                Drop Material (Tap/Space)
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ==========================================
          PAGE 3: PRODUCT SPECIFICATIONS
          ========================================== */}
      <section id="the-specs" className="relative py-32 bg-neutral-950 z-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#D4AF37]/5 to-transparent rounded-3xl filter blur-xl pointer-events-none" />
            <div id="card-specs-panel" className="relative bg-neutral-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 overflow-hidden shadow-2xl">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37] font-semibold block mb-1">Authentic Registry</span>
                  <h3 className="text-xl font-serif text-white">Item No. 0001-A</h3>
                </div>
                <Award className="w-8 h-8 text-[#D4AF37] stroke-[1.2]" />
              </div>

              <div className="space-y-6">
                {[
                  { label: "Compressive Strength", value: "120 MPa (Extreme Spec)" },
                  { label: "Material Composition", value: "High-Iron Tuscan Silt & Gold Dust Tracer" },
                  { label: "Kiln Firing Temperature", value: "1,200°C for Seventy-Two Hours" },
                  { label: "Thermal Inertia Coefficient", value: "Masterclass-Grade Insulation" },
                  { label: "Dimensions", value: "240 mm x 115 mm x 71 mm" }
                ].map((spec, idx) => (
                  <div key={idx} className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-xs text-neutral-400 font-medium tracking-wide">{spec.label}</span>
                    <span className="text-xs text-neutral-100 font-semibold text-right">{spec.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex items-center justify-between text-[11px] text-neutral-500 uppercase tracking-widest">
                <span>* Includes Certificate of Authenticity</span>
                <span>Crafted in Italy</span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-8">
            <span className="text-xs tracking-[0.35em] uppercase text-[#D4AF37] font-semibold flex items-center gap-2">
              <span className="w-6 h-[1px] bg-[#D4AF37]" /> The Art of Structure
            </span>
            <h2 className="text-3xl md:text-5xl font-serif leading-tight text-white">Not Just a Material.<br />An Heirloom of Design.</h2>
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
              Our ultra-premium red clay brick is optimized for legacy architecture. Every element has been analyzed down to the molecular level to guarantee a lifetimes-long resilience that defies the elements.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div id="grid-item-density" className="p-5 rounded-xl bg-white/5 border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-300">
                <Layers className="w-6 h-6 text-[#D4AF37] mb-3 stroke-[1.5]" />
                <h4 className="text-sm font-semibold text-white mb-1">Density & Balance</h4>
                <p className="text-xs text-neutral-400">Frictionless alignment for perfect tolerances.</p>
              </div>
              <div id="grid-item-thermals" className="p-5 rounded-xl bg-white/5 border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-300">
                <Cpu className="w-6 h-6 text-[#D4AF37] mb-3 stroke-[1.5]" />
                <h4 className="text-sm font-semibold text-white mb-1">Optimized Thermals</h4>
                <p className="text-xs text-neutral-400">Naturally insulates, maintaining perfect equilibrium.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          PAGE 4: CHECKOUT / ACQUISITION
          ========================================== */}
      <section id="the-checkout" className="relative py-32 bg-neutral-950 z-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] font-semibold block">Exclusive Possession</span>
            <h2 className="text-3xl md:text-5xl font-serif text-white leading-tight">An Investment in Uncompromised Quality.</h2>
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
              When you purchase an L'argile ultra-premium clay brick, you aren't just buying building materials. You are securing a piece of architectural heritage. Each brick comes with a hand-signed registry certificate.
            </p>
            <div className="space-y-4 pt-4">
              <div className="flex items-start space-x-3">
                <ShieldCheck className="w-5 h-5 text-[#D4AF37] mt-1 shrink-0" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-neutral-100 font-bold">Secure Delivery Protection</h4>
                  <p className="text-xs text-neutral-400">Shipped inside secure custom high-density molded cases.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Lock className="w-5 h-5 text-[#D4AF37] mt-1 shrink-0" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-neutral-100 font-bold">100-Year Structural Guarantee</h4>
                  <p className="text-xs text-neutral-400">Our materials are guaranteed against wear for over a century.</p>
                </div>
              </div>
            </div>
          </div>

          <div id="form-acquisition-wrapper" className="lg:col-span-7 bg-neutral-900/40 border border-white/10 rounded-2xl p-6 md:p-10 relative overflow-hidden backdrop-blur-xl shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full filter blur-xl pointer-events-none" />
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/5 pb-6 mb-8 gap-4">
              <div>
                <span className="text-xs tracking-wider text-neutral-400 block uppercase">Single Brick Unit</span>
                <span className="text-2xl font-serif text-white mt-1">L'argile Premier Clay Brick</span>
              </div>
              <div className="text-right">
                <span className="text-neutral-400 text-xs block line-through">$1,250.00</span>
                <span className="text-2xl font-semibold text-[#D4AF37] font-mono">$850.00 <span className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-normal">USD</span></span>
              </div>
            </div>

            <form id="form-acquisition" onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-neutral-400 mb-2 font-bold">First Name</label>
                  <input id="input-first-name" type="text" placeholder="Winston" className="w-full bg-neutral-950 border border-white/10 rounded-lg px-4 py-3 text-xs text-neutral-100 focus:outline-none focus:border-[#D4AF37]/80 transition-colors" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-neutral-400 mb-2 font-bold">Last Name</label>
                  <input id="input-last-name" type="text" placeholder="Churchill" className="w-full bg-neutral-950 border border-white/10 rounded-lg px-4 py-3 text-xs text-neutral-100 focus:outline-none focus:border-[#D4AF37]/80 transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-neutral-400 mb-2 font-bold">Email Address</label>
                <input id="input-email" type="email" placeholder="winston@legacy-estates.com" className="w-full bg-neutral-950 border border-white/10 rounded-lg px-4 py-3 text-xs text-neutral-100 focus:outline-none focus:border-[#D4AF37]/80 transition-colors" />
              </div>
              <div className="p-4 bg-neutral-950/80 rounded-xl border border-white/5 space-y-4">
                <div className="flex justify-between items-center text-[10px] text-neutral-400 uppercase tracking-widest font-bold">
                  <span className="flex items-center gap-1.5"><CreditCard className="w-3.5 h-3.5 text-[#D4AF37]" /> Credit / Debit Card</span>
                  <span className="flex items-center gap-1 text-emerald-500"><Lock className="w-3 h-3" /> Encrypted</span>
                </div>
                <div className="relative">
                  <input id="input-card-number" type="text" placeholder="4111  2222  3333  4444" className="w-full bg-neutral-900 border border-white/5 rounded-lg pl-10 pr-4 py-3 text-xs text-neutral-100 font-mono tracking-widest focus:outline-none focus:border-[#D4AF37]/80 transition-colors" />
                  <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-600" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input id="input-card-expiry" type="text" placeholder="MM / YY" className="w-full bg-neutral-900 border border-white/5 rounded-lg px-4 py-3 text-xs text-neutral-100 text-center font-mono focus:outline-none focus:border-[#D4AF37]/80 transition-colors" />
                  <input id="input-card-cvv" type="text" placeholder="CVV" className="w-full bg-neutral-900 border border-white/5 rounded-lg px-4 py-3 text-xs text-neutral-100 text-center font-mono focus:outline-none focus:border-[#D4AF37]/80 transition-colors" />
                </div>
              </div>
              <button id="btn-acquire-submit" type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#b99326] text-neutral-950 font-bold uppercase tracking-widest text-xs hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300">
                Acquire Exclusive Unit
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ==========================================
          FOOTER / CLIMAX ASSEMBLY
          ========================================== */}
      <footer id="app-footer" className="relative bg-gradient-to-b from-neutral-950 via-[#1a0a07] to-[#3a150e] border-t border-white/5 pt-20 pb-12 px-6 z-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,1)_25%,rgba(255,255,255,1)_50%,transparent_50%,transparent_75%,rgba(255,255,255,1)_75%,rgba(255,255,255,1)_100%)] bg-[length:20px_20px] pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center space-y-6 z-10 mb-20 relative">
          <span className="text-xs tracking-[0.4em] uppercase text-[#D4AF37] font-semibold">The Final Assemblage</span>
          <h2 className="text-3xl md:text-5xl font-serif text-white">Your Legacy Secured</h2>
          <p className="text-neutral-400 text-sm max-w-xl mx-auto">A monument to structural luxury stands forever. The foundation is set.</p>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/10 pt-12 relative z-10">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-sm font-serif font-bold tracking-widest text-neutral-100">L'ARGILE PREMIÈRE</span>
            <span className="text-[10px] text-neutral-500 uppercase tracking-widest">© {new Date().getFullYear()} L'ARGILE. ALL RIGHT RESERVED.</span>
          </div>
          <div className="flex space-x-8 text-xs text-neutral-400 tracking-wider">
            <a href="#the-specs" className="hover:text-[#D4AF37] transition-colors">Privacy</a>
            <a href="#the-checkout" className="hover:text-[#D4AF37] transition-colors">Terms of Sale</a>
            <a href="#the-game" className="hover:text-[#D4AF37] transition-colors">Registry Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
