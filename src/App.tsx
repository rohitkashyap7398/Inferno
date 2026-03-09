/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  Trophy, 
  Users, 
  Target, 
  Zap, 
  Shield, 
  Crown, 
  TrendingUp, 
  MessageSquare, 
  Share2, 
  Heart, 
  ShoppingCart, 
  Star, 
  ChevronRight,
  Menu,
  X,
  Moon,
  Sun,
  Eye,
  ThumbsUp,
  Clock
} from 'lucide-react';

// --- Components ---

const FireAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    class Particle {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      life: number;
      maxLife: number;
      color: string;
      wobble: number;

      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 100;
        this.size = Math.random() * 40 + 20;
        this.speedY = Math.random() * 2.5 + 1.5;
        this.speedX = (Math.random() - 0.5) * 2;
        this.maxLife = Math.random() * 80 + 40;
        this.life = this.maxLife;
        this.wobble = Math.random() * Math.PI * 2;
        
        const r = 255;
        const g = Math.floor(Math.random() * 120 + 30);
        const b = 0;
        this.color = `rgba(${r}, ${g}, ${b}, 0.25)`;
      }

      update() {
        this.y -= this.speedY;
        this.x += Math.sin(this.wobble) * 0.8 + this.speedX;
        this.wobble += 0.05;
        this.life--;
        this.size *= 0.98;
        if (this.life <= 0 || this.size <= 1) this.reset();
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
        gradient.addColorStop(0, this.color);
        gradient.addColorStop(0.4, `rgba(255, 100, 0, 0.1)`);
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    class Ember {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      life: number;

      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 100;
        this.size = Math.random() * 2 + 1;
        this.speedY = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 2;
        this.life = Math.random() * 200 + 100;
      }

      update() {
        this.y -= this.speedY;
        this.x += this.speedX;
        this.life--;
        if (this.life <= 0) this.reset();
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, ${Math.random() * 150 + 100}, 0, ${this.life / 300})`;
        ctx.fill();
      }
    }

    const particles: Particle[] = Array.from({ length: 80 }, () => new Particle());
    const embers: Ember[] = Array.from({ length: 60 }, () => new Ember());

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => { p.update(); p.draw(); });
      embers.forEach(e => { e.update(); e.draw(); });
      requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-full h-full pointer-events-none z-[0] opacity-30 mix-blend-screen blur-[2px] contrast-[1.2]"
    />
  );
};

interface ToastProps {
  message: string;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ x: 120, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 120, opacity: 0 }}
      className="glass px-5 py-3 rounded-xl font-mono text-[10px] tracking-[2px] uppercase text-[var(--text)] border-em/40 flex items-center gap-2 shadow-2xl"
    >
      {message}
    </motion.div>
  );
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDayMode, setIsDayMode] = useState(false);
  const [isMobMenuOpen, setIsMobMenuOpen] = useState(false);
  const [toasts, setToasts] = useState<{ id: number, msg: string }[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLCanvasElement>(null);

  // --- Effects ---

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
      // Ring follows with lag via CSS transition or manual lerp
      if (ringRef.current) {
        ringRef.current.style.left = `${e.clientX}px`;
        ringRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Particles logic
  useEffect(() => {
    if (!particlesRef.current) return;
    const canvas = particlesRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    const handleResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const pts = Array.from({ length: 65 }).map(() => ({
      x: Math.random() * W,
      y: Math.random() * H + 500,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(Math.random() * 0.65 + 0.2),
      sz: Math.random() * 2.2 + 0.3,
      life: 0,
      max: Math.random() * 200 + 80,
      c: Math.random() > 0.5 ? [255, 69, 0] : [139, 0, 0]
    }));

    let animationId: number;
    const render = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(p => {
        p.x = (p.x + W) % W;
        p.y += p.vy;
        p.x += p.vx;
        p.life++;
        if (p.life > p.max) {
          p.x = Math.random() * W;
          p.y = H + 10;
          p.life = 0;
        }
        const a = Math.sin((p.life / p.max) * Math.PI) * 0.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.sz, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c[0]}, ${p.c[1]}, ${p.c[2]}, ${a})`;
        ctx.fill();
      });
      animationId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [loading]);

  const showToast = (msg: string) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg }]);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addRipple = (e: React.MouseEvent) => {
    const el = e.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    el.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-em/30 selection:text-white ${isDayMode ? 'day-mode' : ''}`}>
      <FireAnimation />
      {/* Custom Cursor */}
      <div 
        ref={cursorRef} 
        className="fixed w-[10px] h-[10px] bg-em rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-screen transition-[width,height] duration-200 hidden md:block"
      />
      <div 
        ref={ringRef} 
        className="fixed w-[34px] h-[34px] border-[1.5px] border-em/55 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 mix-blend-screen transition-all duration-300 ease-out hidden md:block"
      />

      {/* Atmosphere & Background */}
      <div className="fixed inset-[-20%] bg-[radial-gradient(circle_at_15%_20%,rgba(139,0,0,0.2)_0%,transparent_45%),radial-gradient(circle_at_85%_75%,rgba(255,69,0,0.1)_0%,transparent_45%),radial-gradient(circle_at_50%_50%,rgba(30,5,5,0.6)_0%,transparent_70%)] blur-[80px] z-[-2] pointer-events-none animate-[atmS_25s_ease-in-out_infinite_alternate]" />
      <canvas ref={particlesRef} className="fixed inset-0 z-[-1] pointer-events-none" />

      {/* Loader */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            exit={{ opacity: 0, visibility: 'hidden' }}
            className="fixed inset-0 bg-[#050505] z-[99999] flex flex-col items-center justify-center gap-6"
          >
            <div className="font-oswald font-bold text-[clamp(2.5rem,8vw,5rem)] tracking-[6px] uppercase bg-gradient-to-br from-em via-white to-bl bg-clip-text text-transparent animate-[ldPulse_1.5s_ease-in-out_infinite] glitch" data-glitch="INFERNO">
              INFERNO
            </div>
            <div className="w-[min(280px,70vw)] h-[2px] bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-bl via-em to-orange-400 rounded-full animate-[ldFill_1.9s_cubic-bezier(0.4,0,0.2,1)_forwards]" />
            </div>
            <div className="font-mono text-[10px] tracking-[4px] uppercase text-white/30 animate-[blink_1s_ease-in-out_infinite]">
              Loading Arena...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Container */}
      <div className="fixed bottom-[clamp(16px,3vh,32px)] right-[clamp(14px,3vw,32px)] z-[9990] flex flex-col gap-2 max-w-[min(280px,85vw)]">
        <AnimatePresence>
          {toasts.map(t => (
            <Toast key={t.id} message={t.msg} onClose={() => removeToast(t.id)} />
          ))}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-[500] px-[clamp(16px,4vw,48px)] py-[clamp(12px,2vh,18px)] flex items-center justify-between transition-all duration-500 ${isScrolled ? 'nav-scrolled' : ''}`}>
        <a href="#" className="flex items-center gap-[10px] no-underline">
          <div className="w-8 h-8 md:w-9 md:h-9 min-w-[32px] bg-gradient-to-br from-em to-bl rounded-lg flex items-center justify-center text-[15px] md:text-[17px] relative overflow-hidden shadow-[0_0_20px_rgba(255,69,0,0.4)] animate-[iconGlow_3s_ease-in-out_infinite]">
            🔥
          </div>
          <span className="font-oswald font-bold text-[clamp(16px,2.5vw,22px)] tracking-[3px] md:tracking-[4px] text-white uppercase">Inferno</span>
        </a>

        <div className="hidden md:flex gap-[clamp(14px,2.5vw,32px)] items-center">
          {['Tournaments', 'Community', 'News', 'Store', 'Team'].map(link => (
            <a 
              key={link}
              href={`#${link.toLowerCase()}`} 
              className="font-mono text-[clamp(8px,1.1vw,10px)] tracking-[3px] uppercase text-white/40 no-underline transition-colors duration-200 relative pb-1 hover:text-white group"
            >
              {link}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-em transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-[10px]">
          <div 
            onClick={() => {
              setIsDayMode(!isDayMode);
              showToast(isDayMode ? '🌙 Night Mode On' : '🔥 Day Mode On');
            }}
            className="relative w-[62px] h-[30px] rounded-full overflow-hidden cursor-pointer border border-white/10 shadow-[inset_0_2px_8px_rgba(0,0,0,0.6)] flex-shrink-0"
          >
            <div className={`absolute inset-0 transition-all duration-500 ${isDayMode ? 'bg-gradient-to-r from-em to-orange-400' : 'bg-gradient-to-r from-[#1a0533] to-[#2d1055]'}`} />
            <div className={`absolute top-[3px] w-6 h-6 bg-[#0a0a0a] rounded-full transition-all duration-400 cubic-bezier(0.34,1.56,0.64,1) z-[2] ${isDayMode ? 'left-[35px]' : 'left-[3px]'}`} />
            <div className="absolute inset-0 flex items-center justify-between px-[7px] text-[10px] z-[3] pointer-events-none">
              <span>🌙</span><span>🔥</span>
            </div>
          </div>

          <button 
            onClick={(e) => { addRipple(e); showToast('🎮 Welcome to the Arena!'); }}
            className="px-[clamp(12px,2vw,22px)] py-[9px] bg-gradient-to-br from-em to-bl border-none rounded-md font-mono text-[clamp(8px,1vw,10px)] tracking-[2px] text-white uppercase cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,69,0,0.5)] whitespace-nowrap overflow-hidden relative"
          >
            Enter Arena
          </button>

          <button 
            onClick={() => setIsMobMenuOpen(!isMobMenuOpen)}
            className="md:hidden flex flex-col gap-[5px] cursor-pointer p-1 bg-none border-none"
          >
            <span className={`block w-6 h-[2px] bg-em rounded-full transition-all duration-300 ${isMobMenuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`block w-6 h-[2px] bg-em rounded-full transition-all duration-300 ${isMobMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-[2px] bg-em rounded-full transition-all duration-300 ${isMobMenuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-[#050505]/97 backdrop-blur-3xl z-[400] flex flex-col items-center justify-center gap-7"
          >
            {['Tournaments', 'Community', 'News', 'Store', 'Team'].map(link => (
              <a 
                key={link}
                href={`#${link.toLowerCase()}`} 
                onClick={() => setIsMobMenuOpen(false)}
                className="font-oswald font-bold text-[clamp(2rem,6vw,3.2rem)] tracking-[4px] uppercase text-white/50 no-underline transition-colors duration-200 hover:text-em"
              >
                {link}
              </a>
            ))}
            <button 
              onClick={() => setIsMobMenuOpen(false)}
              className="mt-4 px-8 py-3 bg-gradient-to-br from-em to-bl border-none rounded-md font-mono text-sm tracking-[2px] text-white uppercase cursor-pointer transition-all duration-200"
            >
              Enter Arena
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="hero" className="relative h-svh min-h-[600px] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&q=80" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-[0.22] grayscale-[30%]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/15 via-[#050505]/65 to-[#050505]" />
        </div>
        <div className="absolute inset-0 scanlines-overlay z-[1]" />
        
        <div className="relative z-[2] max-w-[min(1000px,92vw)] px-[clamp(16px,4vw,32px)]">
          <div className="inline-flex items-center gap-2 px-[18px] py-[7px] rounded-full bg-em/12 border border-em/30 font-mono text-[clamp(7px,1.1vw,9px)] tracking-[3px] uppercase text-em mb-[clamp(18px,3.5vh,34px)] animate-[badgePulse_3s_ease-in-out_infinite] fire-ring">
            🔥 Season 2026 Now Live
          </div>
          
          <h1 className="font-oswald font-bold italic uppercase leading-[0.88] tracking-[-2px] mb-[clamp(14px,2.5vh,26px)] glitch text-[var(--text)]" data-glitch="INFERNO GAMING">
            <span className="block text-[clamp(3rem,11vw,9.5rem)] opacity-0 translate-y-20 animate-[sUp_1.2s_cubic-bezier(0.16,1,0.3,1)_0.35s_forwards]">Inferno</span>
            <span className="block text-[clamp(3rem,11vw,9.5rem)] text-em drop-shadow-[0_0_80px_rgba(255,69,0,0.6)] opacity-0 translate-y-20 animate-[sUp_1.2s_cubic-bezier(0.16,1,0.3,1)_0.5s_forwards] fire-flicker">Gaming</span>
          </h1>
          
          <p className="text-[var(--text-muted)] text-[clamp(13px,2.2vw,17px)] leading-[1.65] max-w-[min(580px,90%)] mx-auto mb-[clamp(22px,3.5vh,34px)] opacity-0 animate-[sUp_1s_ease_0.95s_forwards]">
            The definitive platform for elite players. Compete, connect, and conquer on a global stage.
          </p>
          
          <div className="flex gap-[10px] justify-center flex-wrap opacity-0 animate-[sUp_1s_ease_1.15s_forwards]">
            <button 
              onClick={(e) => { addRipple(e); showToast('🎮 Welcome to the Arena!'); }}
              className="px-[clamp(22px,3.5vw,38px)] py-[clamp(12px,1.8vh,16px)] bg-gradient-to-br from-em to-bl border-none rounded-lg font-oswald font-semibold text-[clamp(10px,1.4vw,13px)] tracking-[3px] uppercase text-white cursor-pointer transition-all duration-200 hover:scale-[1.04] hover:-translate-y-[2px] hover:shadow-[0_14px_40px_rgba(255,69,0,0.5)] relative overflow-hidden whitespace-nowrap"
            >
              ⚔ Enter Arena
            </button>
            <button className="px-[clamp(22px,3.5vw,38px)] py-[clamp(12px,1.8vh,16px)] bg-white/5 border border-white/15 rounded-lg font-oswald font-semibold text-[clamp(10px,1.4vw,13px)] tracking-[3px] uppercase text-white cursor-pointer flex items-center gap-2 transition-all duration-200 hover:bg-white/10 hover:border-em/40 hover:-translate-y-[2px] whitespace-nowrap">
              ▶ Watch Trailer
            </button>
          </div>
          
          <div className="flex gap-[clamp(18px,4vw,48px)] justify-center mt-[clamp(32px,5vh,60px)] pt-[clamp(22px,3.5vh,38px)] border-t border-white/5 opacity-0 animate-[sUp_1s_ease_1.45s_forwards] flex-wrap">
            {[
              { val: '2.4M+', lbl: 'Players' },
              { val: '8K+', lbl: 'Tournaments' },
              { val: '$2M+', lbl: 'Prize Pool' },
              { val: '120', lbl: 'Countries' }
            ].map(stat => (
              <div key={stat.lbl}>
                <div className="font-oswald font-bold text-[clamp(18px,3.5vw,28px)] text-em">{stat.val}</div>
                <div className="text-[clamp(7px,1.1vw,9px)] tracking-[3px] uppercase text-white/35 mt-[3px]">{stat.lbl}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="absolute bottom-[clamp(18px,3.5vh,34px)] left-1/2 -translate-x-1/2 flex flex-col items-center gap-[7px] animate-[bounce_2.2s_ease-in-out_infinite] z-[2]">
          <div className="text-[7px] tracking-[4px] uppercase text-white/20 font-mono">Scroll</div>
          <div className="w-[1px] h-[34px] bg-gradient-to-b from-em/80 to-transparent" />
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden py-3 border-y border-white/5">
        <div className="flex gap-[60px] animate-[marqueeAnim_18s_linear_infinite] whitespace-nowrap">
          {Array.from({ length: 4 }).map((_, i) => (
            <React.Fragment key={i}>
              <span className="font-oswald font-bold italic text-[clamp(12px,1.5vw,14px)] tracking-[4px] uppercase text-white/15">INFERNO GAMING</span>
              <span className="text-em/40 font-bold">✦</span>
              <span className="font-oswald font-bold italic text-[clamp(12px,1.5vw,14px)] tracking-[4px] uppercase text-white/15">SEASON 2026</span>
              <span className="text-em/40 font-bold">✦</span>
              <span className="font-oswald font-bold italic text-[clamp(12px,1.5vw,14px)] tracking-[4px] uppercase text-white/15">ELITE PLATFORM</span>
              <span className="text-em/40 font-bold">✦</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <section className="py-[clamp(38px,6vh,65px)] px-[clamp(16px,4vw,48px)] border-y border-white/5">
        <div className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-[clamp(14px,2.5vw,32px)]">
          {[
            { icon: <Zap className="w-5 h-5" />, val: '2.4M+', lbl: 'Active Players', delay: '0s' },
            { icon: <Trophy className="w-5 h-5" />, val: '8,000+', lbl: 'Monthly Tournaments', delay: '0.5s' },
            { icon: <Crown className="w-5 h-5" />, val: '$2M+', lbl: 'Prize Pools', delay: '1s' },
            { icon: <Target className="w-5 h-5" />, val: '99.9%', lbl: 'Uptime', delay: '1.5s' }
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <div 
                className="w-11 h-11 mx-auto mb-[13px] rounded-full bg-em/12 border border-em/25 flex items-center justify-center text-[17px] transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(255,69,0,0.4)] animate-[float_5s_ease-in-out_infinite]"
                style={{ animationDelay: stat.delay }}
              >
                {stat.icon}
              </div>
            <div className="font-oswald font-bold text-[clamp(24px,3.5vw,38px)] text-[var(--text)]">{stat.val}</div>
            <div className="text-[clamp(7px,1.1vw,9px)] tracking-[3px] uppercase text-[var(--text-muted)] mt-[7px] font-mono">{stat.lbl}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-em/30 to-transparent" />

      {/* Bento Grid Section */}
      <section className="py-[clamp(55px,9vh,105px)] px-[clamp(16px,4vw,48px)]">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex items-center gap-3 mb-[13px]">
            <div className="w-7 h-[1px] bg-em flex-shrink-0" />
            <div className="text-[clamp(7px,1.1vw,9px)] tracking-[4px] uppercase text-em font-mono">Platform Features</div>
          </div>
          <h2 className="font-oswald font-bold italic uppercase tracking-[-1px] text-[clamp(2rem,4.5vw,4.5rem)] leading-none mb-[clamp(26px,4.5vw,46px)] text-[var(--text)]">
            Built for <span className="text-em">Elite</span><br />Players
          </h2>

          <div className="grid grid-cols-12 md:grid-rows-[repeat(5,clamp(56px,7vh,80px))] gap-3">
            <div className="col-span-12 md:col-span-7 md:row-span-5 relative overflow-hidden rounded-[20px] bg-gradient-to-br from-[#1a0505] to-[#0a0202] border border-em/15 cursor-pointer transition-all duration-300 hover:border-em/40 hover:shadow-[0_0_40px_rgba(255,69,0,0.12)] group min-h-[300px] md:min-h-0">
              <img 
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&q=80" 
                alt="" 
                className="absolute inset-0 w-full h-full object-cover opacity-20 transition-all duration-800 ease-in-out group-hover:scale-[1.08] group-hover:opacity-35"
                referrerPolicy="no-referrer"
              />
              <div className="relative h-full p-[clamp(18px,2.5vw,32px)] flex flex-col justify-between">
                <div className="w-[clamp(40px,5vw,56px)] h-[clamp(40px,5vw,56px)] rounded-2xl bg-em/20 border border-em/30 flex items-center justify-center text-[clamp(16px,2.5vw,24px)]">
                  ⚔️
                </div>
                <div>
                  <div className="inline-flex items-center gap-[6px] px-[14px] py-[5px] bg-em/10 border border-em/25 rounded-[3px] text-[8px] tracking-[3px] uppercase text-em font-mono mb-[10px]">
                    Tournament Engine
                  </div>
                  <div className="font-oswald font-bold italic text-[clamp(20px,3vw,36px)] uppercase leading-[1.1] text-[var(--text)]">
                    Compete at<br />Global Scale
                  </div>
                  <p className="text-[clamp(11px,1.4vw,14px)] text-[var(--text-muted)] leading-[1.6] max-w-[320px] my-4">
                    Professional bracket management, live scoring, real-time leaderboards for 120+ countries.
                  </p>
                  <button className="px-5 py-[10px] bg-white/5 border border-white/15 rounded-lg font-oswald font-semibold text-[11px] tracking-[3px] uppercase text-white cursor-pointer transition-all duration-200 hover:bg-white/10 hover:border-em/40 hover:-translate-y-[2px]">
                    Explore →
                  </button>
                </div>
              </div>
            </div>

            <div className="col-span-6 md:col-span-5 md:row-span-1 rounded-[14px] bg-white/[0.02] border border-white/5 backdrop-blur-xl flex items-center gap-3 px-[14px] py-4 md:py-0 cursor-pointer transition-all duration-200 hover:scale-[1.03] hover:bg-white/[0.04] hover:border-em/20">
              <div className="w-7 h-7 rounded-lg bg-em/20 border border-em/40 flex items-center justify-center text-[13px] flex-shrink-0">⚡</div>
              <div>
                <div className="font-oswald font-bold text-[13px] text-[var(--text)]">&lt;8ms</div>
                <div className="text-[8px] tracking-[2px] uppercase text-[var(--text-muted)] font-mono">Low Latency</div>
              </div>
            </div>

            <div className="col-span-6 md:col-span-5 md:row-span-1 rounded-[14px] bg-white/[0.02] border border-white/5 backdrop-blur-xl flex items-center gap-3 px-[14px] py-4 md:py-0 cursor-pointer transition-all duration-200 hover:scale-[1.03] hover:bg-white/[0.04] hover:border-em/20">
              <div className="w-7 h-7 rounded-lg bg-bl/30 border border-bl/50 flex items-center justify-center text-[13px] flex-shrink-0">🛡️</div>
              <div>
                <div className="font-oswald font-bold text-[13px] text-[var(--text)]">AI Shield</div>
                <div className="text-[8px] tracking-[2px] uppercase text-[var(--text-muted)] font-mono">Anti-Cheat</div>
              </div>
            </div>

            <div className="col-span-12 md:col-span-5 md:row-span-3 rounded-2xl overflow-hidden relative cursor-pointer bg-white/[0.02] border border-white/5 group min-h-[200px] md:min-h-0">
              <img 
                src="https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80" 
                alt="" 
                className="w-full h-full object-cover opacity-25 transition-all duration-700 group-hover:scale-[1.08]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 p-[clamp(12px,2vw,22px)] flex flex-col justify-end">
                <div className="inline-flex items-center gap-[6px] px-[14px] py-[5px] bg-em/10 border border-em/25 rounded-[3px] text-[8px] tracking-[3px] uppercase text-em font-mono mb-[7px] w-fit">
                  Live Arena
                </div>
                <div className="font-oswald font-bold italic text-[clamp(16px,2.2vw,22px)] uppercase text-[var(--text)]">Watch. Learn. Dominate.</div>
                <div className="text-[11px] text-[var(--text-muted)] mt-[5px]">Twitch · YouTube · RTMP</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-em/30 to-transparent" />

      {/* Game Modes Section */}
      <section id="modes" className="py-[clamp(60px,10vh,120px)] px-[clamp(16px,4vw,48px)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
            <div className="max-w-xl">
              <div className="font-mono text-[10px] tracking-[4px] uppercase text-em mb-3">Diverse Challenges</div>
              <h2 className="font-oswald font-bold italic text-[clamp(2.2rem,5vw,4rem)] uppercase leading-none tracking-tight">Battle <span className="text-em">Formats</span></h2>
              <p className="text-white/40 mt-6 leading-relaxed">From tactical squad-based combat to high-stakes solo duels, Inferno offers a variety of competitive formats for every playstyle.</p>
            </div>
            <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-oswald font-bold uppercase tracking-[2px] hover:bg-white/10 hover:border-em/40 transition-all">
              View All Formats
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Squad Tactics', players: '4v4', icon: <Users />, color: 'from-blue-500/20' },
              { title: 'Solo Duel', players: '1v1', icon: <Target />, color: 'from-em/20' },
              { title: 'Battle Royale', players: '100 Players', icon: <Crown />, color: 'from-purple-500/20' },
              { title: 'Capture Point', players: '6v6', icon: <Shield />, color: 'from-green-500/20' }
            ].map((mode, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className={`p-8 rounded-2xl bg-gradient-to-br ${mode.color} to-transparent border border-white/10 hover:border-white/20 transition-all group`}
              >
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:text-em transition-colors">
                  {mode.icon}
                </div>
                <h3 className="font-oswald font-bold text-2xl uppercase italic mb-2">{mode.title}</h3>
                <div className="font-mono text-[10px] text-white/40 uppercase tracking-[2px]">{mode.players}</div>
                <div className="mt-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/20 group-hover:text-em transition-colors">
                  Learn More <ChevronRight className="w-3 h-3" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leaderboard Section */}
      <section id="leaderboard" className="py-[clamp(60px,10vh,120px)] px-[clamp(16px,4vw,48px)] relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-6">
            <div>
              <div className="font-mono text-[10px] tracking-[4px] uppercase text-em mb-3">Elite Rankings</div>
              <h2 className="font-oswald font-bold italic text-[clamp(2.2rem,5vw,4rem)] uppercase leading-none tracking-tight">Global <span className="text-em">Leaderboard</span></h2>
            </div>
            <div className="flex gap-2 sm:gap-3 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
              {['Daily', 'Weekly', 'All Time'].map(tab => (
                <button key={tab} className={`px-4 sm:px-5 py-2 rounded-md font-mono text-[9px] sm:text-[10px] tracking-[2px] uppercase border transition-all duration-300 whitespace-nowrap ${tab === 'Weekly' ? 'bg-em border-em text-white' : 'bg-white/5 border-white/10 text-white/40 hover:text-white hover:border-white/30'}`}>
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:gap-4">
            {[
              { rank: '01', name: 'ShadowReaper', team: 'Vortex', score: '24,500', trend: 'up' },
              { rank: '02', name: 'NeonPulse', team: 'Inferno', score: '23,120', trend: 'up' },
              { rank: '03', name: 'CyberGhost', team: 'Titan', score: '22,900', trend: 'down' },
              { rank: '04', name: 'VoidWalker', team: 'Zenith', score: '21,450', trend: 'up' },
              { rank: '05', name: 'BlazeFury', team: 'Inferno', score: '20,800', trend: 'neutral' }
            ].map((player, idx) => (
              <motion.div 
                key={player.rank}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 bg-white/5 border border-white/10 rounded-xl overflow-hidden transition-all duration-300 hover:bg-white/10 hover:border-em/30 gap-4 sm:gap-0"
              >
                <div className="flex items-center gap-4 sm:gap-8 w-full sm:w-auto">
                  <div className="font-oswald font-bold text-2xl sm:text-3xl text-white/20 group-hover:text-em/40 transition-colors w-8 sm:w-auto">{player.rank}</div>
                  <div className="flex items-center gap-3 sm:gap-4 flex-1">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-em/20 to-bl/20 border border-white/10 flex items-center justify-center text-lg sm:text-xl shrink-0">
                      {player.name[0]}
                    </div>
                    <div>
                      <div className="font-oswald font-bold text-lg sm:text-xl tracking-wide truncate max-w-[150px] sm:max-w-none">{player.name}</div>
                      <div className="font-mono text-[9px] sm:text-[10px] text-white/40 uppercase tracking-widest">{player.team}</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-8 sm:gap-12 w-full sm:w-auto border-t border-white/5 sm:border-none pt-3 sm:pt-0">
                  <div className="text-left sm:text-right">
                    <div className="font-mono text-[9px] sm:text-[10px] text-white/40 uppercase tracking-widest mb-1">Score</div>
                    <div className="font-oswald font-bold text-xl sm:text-2xl text-em">{player.score}</div>
                  </div>
                  <div className={`text-xl sm:text-2xl ${player.trend === 'up' ? 'text-green-500' : player.trend === 'down' ? 'text-red-500' : 'text-white/20'}`}>
                    {player.trend === 'up' ? '↗' : player.trend === 'down' ? '↘' : '→'}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-[clamp(60px,10vh,120px)] px-[clamp(16px,4vw,48px)] bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <div className="font-mono text-[10px] tracking-[4px] uppercase text-em mb-3">Visual Experience</div>
            <h2 className="font-oswald font-bold italic text-[clamp(2.2rem,5vw,4rem)] uppercase leading-none tracking-tight">Arena <span className="text-em">Moments</span></h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              { url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80', size: 'col-span-1 sm:col-span-2 md:row-span-2' },
              { url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80', size: 'col-span-1' },
              { url: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80', size: 'col-span-1' },
              { url: 'https://images.unsplash.com/photo-1552824730-ce71abc0e586?w=800&q=80', size: 'col-span-1 sm:col-span-2 md:col-span-3' }
            ].map((img, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.02 }}
                viewport={{ once: true }}
                className={`relative overflow-hidden rounded-2xl border border-white/10 group min-h-[200px] ${img.size}`}
              >
                <img 
                  src={img.url} 
                  alt="Gallery" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 sm:p-8">
                  <div>
                    <div className="font-oswald font-bold text-xl sm:text-2xl uppercase italic tracking-wider">Battlefield Alpha</div>
                    <div className="font-mono text-[9px] sm:text-[10px] text-em uppercase tracking-[3px] mt-1">Captured 2026</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-[clamp(60px,10vh,120px)] px-[clamp(16px,4vw,48px)] relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="font-mono text-[10px] tracking-[4px] uppercase text-em mb-3">Why Inferno?</div>
              <h2 className="font-oswald font-bold italic text-[clamp(2.2rem,5vw,4rem)] uppercase leading-none tracking-tight mb-8">Next-Gen <span className="text-em">Gaming</span> Ecosystem</h2>
              <div className="grid gap-6 sm:gap-8">
                {[
                  { icon: <Zap />, title: 'Zero Latency', desc: 'Proprietary network protocols ensuring sub-5ms response times globally.' },
                  { icon: <Shield />, title: 'Anti-Cheat Elite', desc: 'Kernel-level protection combined with AI behavioral analysis.' },
                  { icon: <Trophy />, title: 'Pro Circuit', desc: 'Direct path to professional esports with verified scouting systems.' }
                ].map((feat, i) => (
                  <div key={i} className="flex gap-4 sm:gap-6">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl bg-em/10 border border-em/20 flex items-center justify-center text-em">
                      {feat.icon}
                    </div>
                    <div>
                      <h3 className="font-oswald font-bold text-lg sm:text-xl uppercase tracking-wide mb-2">{feat.title}</h3>
                      <p className="text-white/40 text-xs sm:text-sm leading-relaxed">{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative mt-8 lg:mt-0">
              <div className="absolute -inset-4 bg-gradient-to-br from-em/20 to-bl/20 blur-3xl rounded-full opacity-50" />
              <div className="relative rounded-3xl border border-white/10 overflow-hidden shadow-2xl aspect-video sm:aspect-auto">
                <img 
                  src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80" 
                  alt="Features" 
                  className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-8 p-4 sm:p-6 glass rounded-xl border-em/30">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-em flex items-center justify-center animate-pulse">
                      <Crown className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-oswald font-bold text-base sm:text-lg uppercase">Join the Elite</div>
                      <div className="font-mono text-[8px] sm:text-[9px] text-white/40 uppercase tracking-[2px]">Verified Pro Status</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-[clamp(60px,10vh,120px)] px-[clamp(16px,4vw,48px)] bg-black/10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <div className="font-mono text-[10px] tracking-[4px] uppercase text-em mb-3">Support Center</div>
            <h2 className="font-oswald font-bold italic text-[clamp(2.2rem,5vw,4rem)] uppercase leading-none tracking-tight">Frequently Asked <span className="text-em">Questions</span></h2>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {[
              { q: "How do I join a tournament?", a: "Simply navigate to the Tournaments section, select your game, and click 'Register'. Ensure your profile is verified." },
              { q: "What are Inferno Credits?", a: "Inferno Credits are our platform currency used for tournament entries, store items, and exclusive community badges." },
              { q: "Is the anti-cheat mandatory?", a: "Yes, to ensure fair play, all competitive matches require our kernel-level anti-cheat system to be active." },
              { q: "Can I host my own tournament?", a: "Verified community leaders can host custom tournaments with prize pools. Apply via the Community tab." }
            ].map((item, i) => (
              <details key={i} className="group glass rounded-xl border-white/5 overflow-hidden">
                <summary className="flex items-center justify-between p-5 sm:p-6 cursor-pointer list-none font-oswald font-bold text-base sm:text-lg uppercase tracking-wide hover:text-em transition-colors">
                  <span className="pr-4">{item.q}</span>
                  <ChevronRight className="w-5 h-5 shrink-0 transition-transform group-open:rotate-90" />
                </summary>
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-white/40 text-xs sm:text-sm leading-relaxed border-t border-white/5 pt-4">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Tournaments Section */}
      <section id="tournaments" className="py-[clamp(55px,9vh,105px)] px-[clamp(16px,4vw,48px)] bg-white/[0.007]">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex justify-between items-end mb-[clamp(26px,4.5vw,46px)] flex-wrap gap-[14px]">
            <div>
              <div className="flex items-center gap-3 mb-[13px]">
                <div className="w-7 h-[1px] bg-em flex-shrink-0" />
                <div className="text-[clamp(7px,1.1vw,9px)] tracking-[4px] uppercase text-em font-mono">Compete Now</div>
              </div>
              <h2 className="font-oswald font-bold italic uppercase tracking-[-1px] text-[clamp(2rem,4.5vw,4.5rem)] leading-none text-[var(--text)]">
                Active <span className="text-em">Tournaments</span>
              </h2>
            </div>
            <button className="bg-none border-none font-mono text-[10px] tracking-[2px] uppercase text-[var(--text-muted)] cursor-pointer transition-colors duration-200 hover:text-em p-0">
              View All →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { 
                img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80', 
                name: 'Inferno World Championship', 
                prize: '$50,000', 
                teams: '32', 
                date: 'MAR 20', 
                fill: '87.5', 
                slots: '28/32',
                status: 'LIVE'
              },
              { 
                img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80', 
                name: 'Shadow League Season 4', 
                prize: '$25,000', 
                teams: '64', 
                date: 'MAR 25', 
                fill: '79.7', 
                slots: '51/64',
                status: 'OPEN'
              },
              { 
                img: 'https://images.unsplash.com/photo-1605898960710-990715918641?w=800&q=80', 
                name: 'Tactical Masters Cup', 
                prize: '$10,000', 
                teams: '16', 
                date: 'APR 01', 
                fill: '75', 
                slots: '12/16',
                status: 'SOON'
              }
            ].map((t, i) => (
              <div key={i} className="glass rounded-[18px] overflow-hidden cursor-pointer transition-all duration-350 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)] group">
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={t.img} 
                    alt="" 
                    className="w-full h-full object-cover brightness-[0.55] transition-transform duration-700 group-hover:scale-[1.12]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent opacity-60" />
                  <div className="absolute top-3 left-3">
                    <span className={`px-3 py-[5px] text-[8px] font-mono tracking-[2px] rounded-md ${t.status === 'LIVE' ? 'bg-em text-white' : 'bg-white/10 backdrop-blur-md text-white'}`}>
                      {t.status === 'LIVE' ? '● LIVE' : t.status}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="flex items-center gap-[5px] px-3 py-[5px] bg-black/60 backdrop-blur-md rounded-full text-[9px] font-mono text-amber-500">
                      🏆 {t.prize}
                    </span>
                  </div>
                </div>
                <div className="p-[clamp(14px,2vw,22px)]">
                  <div className="font-oswald font-bold italic uppercase text-[clamp(15px,2vw,20px)] leading-[1.2] mb-[10px] transition-colors duration-200 group-hover:text-em text-[var(--text)]">
                    {t.name}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] mb-3 flex-wrap gap-[6px]">
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {t.teams} teams</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {t.date}</span>
                    <span 
                      className="text-em text-[10px] tracking-[1px] cursor-pointer font-mono hover:underline"
                      onClick={(e) => { e.stopPropagation(); showToast('⚔️ Joining tournament...'); }}
                    >
                      Join →
                    </span>
                  </div>
                  <div className="h-[3px] bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${t.fill}%` }}
                      transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full bg-gradient-to-r from-em to-orange-400 rounded-full"
                    />
                  </div>
                  <div className="flex justify-between text-[9px] text-[var(--text-muted)] mt-1 font-mono">
                    <span>Slots filled</span>
                    <span>{t.slots}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-em/30 to-transparent" />

      {/* Social Feed Section */}
      <section id="community" className="py-[clamp(55px,9vh,105px)] px-[clamp(16px,4vw,48px)]">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(24px,4.5vw,64px)] items-start">
            <div>
              <div className="flex items-center gap-3 mb-[13px]">
                <div className="w-7 h-[1px] bg-em flex-shrink-0" />
                <div className="text-[clamp(7px,1.1vw,9px)] tracking-[4px] uppercase text-em font-mono">Community</div>
              </div>
              <h2 className="font-oswald font-bold italic uppercase tracking-[-1px] text-[clamp(2rem,4.5vw,4.5rem)] leading-none mb-[clamp(20px,3.5vw,34px)] text-[var(--text)]">
                Social <span className="text-em">Feed</span>
              </h2>
              
              {[
                { user: 'NightCrawler', time: '2h ago', text: 'Just finished the main quest in Elden Ring. What an absolute masterpiece. The final boss was insane!', likes: 124, av: '1' },
                { user: 'CyberVixen', time: '5h ago', text: 'Anyone up for some tactical matches tonight? Looking for a solid squad for the new tournament.', likes: 89, av: '2', color: '#8B0000' },
                { user: 'ShadowByte', time: '1d ago', text: 'New personal record — 28 kills in a single match. Inferno ranked system is absolutely elite.', likes: 203, av: '3' }
              ].map((post, i) => (
                <div key={i} className="glass rounded-2xl p-[clamp(14px,2vw,22px)] mb-[10px] border-l-[3px] border-em cursor-pointer transition-all duration-200 hover:translate-x-[5px] hover:shadow-[3px_0_20px_rgba(255,69,0,0.08)]" style={{ borderLeftColor: post.color }}>
                  <div className="flex gap-3">
                    <img src={`https://i.pravatar.cc/150?u=${post.av}`} alt="" className="w-[42px] h-[42px] rounded-full object-cover border-2 border-em/30 flex-shrink-0" referrerPolicy="no-referrer" />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between mb-[6px] gap-2">
                        <span className="font-oswald font-bold text-[15px] text-[var(--text)]">{post.user}</span>
                        <span className="text-[9px] text-[var(--text-muted)] font-mono whitespace-nowrap">{post.time}</span>
                      </div>
                      <p className="text-[clamp(12px,1.5vw,14px)] text-[var(--text-muted)] leading-[1.6] mb-[9px]">{post.text}</p>
                      <div className="flex gap-[14px]">
                        <button className="bg-none border-none text-[10px] tracking-[2px] uppercase cursor-pointer flex items-center gap-1 p-0 transition-colors duration-200 font-mono text-[var(--text-muted)] hover:text-em">
                          <Heart className="w-3 h-3" /> {post.likes}
                        </button>
                        <button className="bg-none border-none text-[10px] tracking-[2px] uppercase cursor-pointer flex items-center gap-1 p-0 transition-colors duration-200 font-mono text-[var(--text-muted)] hover:text-em">
                          <MessageSquare className="w-3 h-3" /> Reply
                        </button>
                        <button className="bg-none border-none text-[10px] tracking-[2px] uppercase cursor-pointer flex items-center gap-1 p-0 transition-colors duration-200 font-mono text-[var(--text-muted)] hover:text-em">
                          <Share2 className="w-3 h-3" /> Share
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative rounded-[18px] overflow-hidden min-h-[clamp(340px,45vh,520px)] cursor-pointer group">
              <img 
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1000&q=80" 
                alt="Featured" 
                className="absolute inset-0 w-full h-full object-cover brightness-[0.38] transition-transform duration-800 group-hover:scale-[1.08]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-transparent to-transparent p-[clamp(16px,2.5vw,28px)] flex flex-col justify-between">
                <div className="flex justify-end">
                  <span className="px-[14px] py-[6px] bg-em/30 border border-em/40 backdrop-blur-md rounded-md text-[9px] tracking-[2px] uppercase font-mono">Featured Story</span>
                </div>
                <div>
                  <div className="flex gap-[14px] text-[10px] text-[var(--text-muted)] font-mono mb-[7px] flex-wrap">
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> 24.5K views</span>
                    <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> 3.2K likes</span>
                  </div>
                  <div className="font-oswald font-bold italic text-[clamp(24px,3.5vw,38px)] uppercase leading-[1.1] my-2 text-[var(--text)]">The Art of<br />Esports Strategy</div>
                  <p className="text-[clamp(11px,1.4vw,14px)] text-[var(--text-muted)] leading-[1.5] mb-[14px]">Deep dive into psychological warfare behind competitive gaming.</p>
                  <button className="bg-none border-none font-oswald text-[clamp(10px,1.4vw,13px)] tracking-[3px] uppercase text-em cursor-pointer flex items-center gap-2 p-0 transition-all duration-200 hover:gap-[14px]">
                    Read More →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-em/30 to-transparent" />

      {/* News Section */}
      <section id="news" className="py-[clamp(55px,9vh,105px)] px-[clamp(16px,4vw,48px)] bg-white/[0.008]">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex justify-between items-end mb-[clamp(26px,4.5vw,46px)] flex-wrap gap-[14px]">
            <div>
              <div className="flex items-center gap-3 mb-[13px]">
                <div className="w-7 h-[1px] bg-em flex-shrink-0" />
                <div className="text-[clamp(7px,1.1vw,9px)] tracking-[4px] uppercase text-em font-mono">Updates</div>
              </div>
              <h2 className="font-oswald font-bold italic uppercase tracking-[-1px] text-[clamp(2rem,4.5vw,4.5rem)] leading-none text-[var(--text)]">
                Latest <span className="text-em">News</span>
              </h2>
            </div>
            <button className="bg-none border-none font-mono text-[10px] tracking-[2px] uppercase text-[var(--text-muted)] cursor-pointer transition-colors duration-200 hover:text-em p-0">
              View All →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80', cat: 'Action RPG', date: 'MAR 12, 2026', ttl: 'Shadow of the Erdtree: New Gameplay Details', exc: 'Explore the new realm of the Land of Shadow with our exclusive deep dive into the upcoming expansion.' },
              { img: 'https://images.unsplash.com/photo-1605898960710-990715918641?w=800&q=80', cat: 'Sci-Fi', date: 'MAR 10, 2026', ttl: 'Cyberpunk 2077: Project Orion Updates', exc: 'CD Projekt Red shares early concept art and narrative direction for the highly anticipated sequel.' },
              { img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80', cat: 'Esports', date: 'MAR 08, 2026', ttl: 'Esports: The Rise of Tactical Shooters', exc: 'How the competitive landscape is shifting towards high-stakes tactical gameplay in 2026.' }
            ].map((news, i) => (
              <div key={i} className="glass rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] group">
                <div className="aspect-video overflow-hidden relative">
                  <img src={news.img} alt="" className="w-full h-full object-cover brightness-[0.65] transition-transform duration-700 group-hover:scale-[1.1]" referrerPolicy="no-referrer" />
                  <span className="absolute top-[14px] left-[14px] px-[10px] py-1 bg-em text-[8px] tracking-[2px] uppercase font-mono rounded-[3px]">{news.cat}</span>
                </div>
                <div className="p-[clamp(14px,2vw,22px)]">
                  <div className="text-[9px] tracking-[2px] uppercase text-[var(--text-muted)] font-mono mb-2">{news.date}</div>
                  <div className="font-oswald font-bold uppercase text-[clamp(14px,1.8vw,18px)] leading-[1.2] mb-2 transition-colors duration-200 group-hover:text-em text-[var(--text)]">{news.ttl}</div>
                  <p className="text-[clamp(11px,1.4vw,13px)] text-[var(--text-muted)] leading-[1.6] line-clamp-2">{news.exc}</p>
                  <button className="bg-none border-none font-mono text-[9px] tracking-[2px] uppercase text-em cursor-pointer flex items-center gap-[6px] p-0 mt-[10px] transition-all duration-200 hover:gap-[10px]">
                    Read More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-em/30 to-transparent" />

      {/* Store Section */}
      <section id="store" className="py-[clamp(55px,9vh,105px)] px-[clamp(16px,4vw,48px)]">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-[clamp(32px,5.5vw,58px)]">
            <div className="flex items-center justify-center gap-3 mb-[13px]">
              <div className="w-7 h-[1px] bg-em flex-shrink-0" />
              <div className="text-[clamp(7px,1.1vw,9px)] tracking-[4px] uppercase text-em font-mono">Merchandise</div>
              <div className="w-7 h-[1px] bg-em flex-shrink-0" />
            </div>
            <h2 className="font-oswald font-bold italic uppercase tracking-[-1px] text-[clamp(2.6rem,6.5vw,6rem)] leading-none text-[var(--text)]">
              Inferno <span className="text-em">Store</span>
            </h2>
            <p className="text-[clamp(8px,1.2vw,10px)] tracking-[4px] uppercase text-[var(--text-muted)] font-mono mt-[9px]">Exclusive Gear for Elite Players</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { img: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&q=80', cat: 'Hardware', name: 'Inferno Pro Headset', price: '$129.99', reviews: '247' },
              { img: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&q=80', cat: 'Hardware', name: 'Glitch Mechanical Keyboard', price: '$159.99', reviews: '189' },
              { img: 'https://images.unsplash.com/photo-1600080972464-8e5f35802446?w=400&q=80', cat: 'Hardware', name: 'Void Edition Controller', price: '$79.99', reviews: '312' }
            ].map((prod, i) => (
              <div key={i} className="glass rounded-[18px] p-[clamp(16px,2.2vw,26px)] text-center cursor-pointer transition-all duration-300 hover:-translate-y-[10px] hover:shadow-[0_30px_70px_rgba(0,0,0,0.5)] group">
                <div className="aspect-square rounded-2xl bg-white/[0.03] overflow-hidden flex items-center justify-center mb-4 relative">
                  <img src={prod.img} alt="" className="max-w-full max-h-full object-contain p-[14px] transition-transform duration-700 group-hover:scale-[1.12]" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/[0.06] to-transparent -translate-x-full transition-transform duration-[550ms] ease-in-out group-hover:translate-x-full" />
                </div>
                <div className="text-[8px] tracking-[3px] uppercase text-[var(--text-muted)] font-mono mb-[7px]">{prod.cat}</div>
                <div className="font-oswald font-bold uppercase text-[clamp(14px,1.8vw,18px)] mb-[10px] text-[var(--text)]">{prod.name}</div>
                <div className="flex justify-center gap-[3px] mb-[10px]">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="w-3 h-3 fill-amber-500 text-amber-500" />
                  ))}
                  <span className="text-[10px] text-[var(--text-muted)] ml-[5px]">({prod.reviews})</span>
                </div>
                <div className="font-oswald font-bold text-[clamp(22px,3vw,32px)] text-em mb-4">{prod.price}</div>
                <button 
                  onClick={(e) => { addRipple(e); showToast('🛒 Added to cart!'); }}
                  className="w-full py-3 border border-em/30 bg-em/12 rounded-xl font-oswald font-semibold text-[clamp(9px,1.2vw,12px)] tracking-[3px] uppercase text-white cursor-pointer transition-all duration-250 flex items-center justify-center gap-2 overflow-hidden relative hover:bg-em/25 hover:border-em/60 hover:shadow-[0_0_20px_rgba(255,69,0,0.2)]"
                >
                  <ShoppingCart className="w-4 h-4" /> Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-em/30 to-transparent" />

      {/* Team Section */}
      <section id="team" className="py-[clamp(55px,9vh,105px)] px-[clamp(16px,4vw,48px)] bg-white/[0.007]">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-[clamp(32px,5.5vw,58px)]">
            <div className="flex items-center justify-center gap-3 mb-[13px]">
              <div className="w-7 h-[1px] bg-em flex-shrink-0" />
              <div className="text-[clamp(7px,1.1vw,9px)] tracking-[4px] uppercase text-em font-mono">Administration 2026</div>
              <div className="w-7 h-[1px] bg-em flex-shrink-0" />
            </div>
            <h2 className="font-oswald font-bold italic uppercase tracking-[-1px] text-[clamp(2rem,4.5vw,4.5rem)] leading-none text-[var(--text)]">
              Meet the <span className="text-em">Team</span>
            </h2>
            <div className="w-20 h-[3px] bg-gradient-to-r from-em to-bl mx-auto mt-[14px]" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Astaroth Schörder', role: 'Co-Founder', av: '10', online: true },
              { name: 'Koda Hakim', role: 'Founder & CEO', av: '11', online: true },
              { name: 'Chloe D\'ionxony', role: 'Co-Founder', av: '12', online: false },
              { name: 'Marcus Veil', role: 'Head of Esports', av: '13', online: true }
            ].map((member, i) => (
              <div key={i} className="glass rounded-2xl p-[clamp(16px,2.2vw,28px)] text-center cursor-pointer relative overflow-hidden transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] group">
                <div className="absolute inset-0 bg-gradient-to-br from-em/8 via-transparent to-bl/6 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none" />
                <div className="relative w-[clamp(60px,7vw,80px)] h-[clamp(60px,7vw,80px)] mx-auto mb-[13px]">
                  <img src={`https://i.pravatar.cc/150?u=${member.av}`} alt="" className="w-full h-full rounded-full object-cover border-2 border-em/30 transition-all duration-400 group-hover:scale-[1.08] group-hover:border-em/80" referrerPolicy="no-referrer" />
                  <div className="absolute inset-[-4px] border-2 border-em rounded-full opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-[1.06]" />
                  {member.online && <div className="absolute bottom-[2px] right-[2px] w-3 h-3 rounded-full bg-green-500 border-2 border-[#050505] animate-[onlinePulse_2s_ease-in-out_infinite]" />}
                </div>
                <div className="font-oswald font-bold uppercase text-[clamp(12px,1.6vw,16px)] transition-colors duration-200 group-hover:text-em mb-1 text-[var(--text)]">{member.name}</div>
                <div className="text-[clamp(7px,1vw,10px)] tracking-[2px] uppercase text-[var(--text-muted)] font-mono mb-[11px]">{member.role}</div>
                <div className="flex justify-center gap-[3px] mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className={`w-3 h-3 fill-amber-500 text-amber-500 ${j === 4 && i > 1 ? 'opacity-15' : 'opacity-100'}`} />
                  ))}
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); showToast('👤 Opening profile...'); }}
                  className="w-full py-[9px] border border-em/20 rounded-lg bg-none font-mono text-[clamp(7px,1vw,9px)] tracking-[2px] uppercase text-em cursor-pointer transition-all duration-200 hover:bg-em/10 hover:border-em/50"
                >
                  View Profile
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-em/30 to-transparent" />

      {/* Newsletter Section */}
      <section id="newsletter" className="py-[clamp(60px,10vh,120px)] px-[clamp(16px,4vw,48px)] relative overflow-hidden">
        <div className="max-w-4xl mx-auto glass p-8 sm:p-12 rounded-3xl border-em/20 relative">
          <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-em/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="font-mono text-[10px] tracking-[4px] uppercase text-em mb-3">Stay Updated</div>
              <h2 className="font-oswald font-bold italic text-3xl sm:text-4xl uppercase tracking-tight mb-4">Inferno <span className="text-em">Intel</span></h2>
              <p className="text-white/40 text-sm leading-relaxed max-w-md mx-auto lg:mx-0">Get exclusive tournament invites, pro tips, and early access to store drops delivered to your inbox.</p>
            </div>
            <div className="w-full lg:w-auto flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white/5 border border-white/10 rounded-lg px-6 py-3 outline-none focus:border-em/50 transition-all font-sans w-full sm:min-w-[260px]"
                />
                <button 
                  onClick={() => showToast('📩 Subscribed to Intel!')}
                  className="bg-em hover:bg-em/80 text-white px-6 py-3 rounded-lg font-oswald font-bold uppercase tracking-wider transition-all whitespace-nowrap"
                >
                  Subscribe
                </button>
              </div>
              <p className="text-[10px] text-white/20 text-center lg:text-left">By subscribing, you agree to our Terms of Service and Privacy Policy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-[clamp(55px,9vh,105px)] px-[clamp(16px,4vw,48px)]">
        <div className="max-w-[1280px] mx-auto">
          <div className="relative rounded-[24px] p-[clamp(36px,7vh,78px)_clamp(18px,5vw,80px)] text-center overflow-hidden bg-gradient-to-br from-em/12 via-bl/8 to-em/4 border border-em/20 group">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_top,rgba(255,69,0,0.15)_0%,transparent_65%)] pointer-events-none rounded-inherit" />
            <div className="inline-flex items-center gap-2 px-[18px] py-[7px] rounded-full bg-em/15 border border-em/30 text-[clamp(7px,1.1vw,9px)] tracking-[3px] uppercase text-em font-mono mb-5 animate-[badgePulse_3s_ease-in-out_infinite]">
              🔥 Join the Elite
            </div>
            <h2 className="font-oswald font-bold italic uppercase tracking-[-1px] text-[clamp(2.6rem,6.5vw,6rem)] leading-none mb-3 text-[var(--text)]">
              Don't Miss <span className="text-em">It</span>
            </h2>
            <p className="text-[clamp(13px,1.8vw,16px)] text-[var(--text-muted)] max-w-[min(500px,90%)] mx-auto mb-7 leading-[1.6]">
              Sign up and be part of the most competitive gaming community in 2026.
            </p>
            <div className="flex flex-col sm:flex-row gap-[10px] max-w-[min(440px,90%)] mx-auto justify-center">
              <input 
                type="email" 
                className="flex-1 min-w-[180px] px-[18px] py-[clamp(12px,1.8vh,16px)] bg-white/5 border border-white/10 rounded-lg text-[var(--text)] text-sm outline-none transition-all duration-200 focus:border-em/50 font-sans" 
                placeholder="Your email address" 
              />
              <button 
                onClick={(e) => { addRipple(e); showToast("✅ You're in the Arena!"); }}
                className="px-[clamp(22px,3.5vw,38px)] py-[clamp(12px,1.8vh,16px)] bg-gradient-to-br from-em to-bl border-none rounded-lg font-oswald font-semibold text-[clamp(10px,1.4vw,13px)] tracking-[3px] uppercase text-white cursor-pointer transition-all duration-200 hover:scale-[1.04] hover:-translate-y-[2px] hover:shadow-[0_14px_40px_rgba(255,69,0,0.5)]"
              >
                Join Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-[clamp(46px,7vh,76px)] px-[clamp(16px,4vw,48px)] pb-[clamp(22px,3.5vh,38px)] border-t border-white/5">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-[clamp(28px,4.5vw,60px)] mb-[clamp(32px,5vh,56px)]">
          <div>
            <div className="font-oswald font-bold text-[clamp(20px,2.8vw,28px)] tracking-[4px] flex items-center gap-[10px] mb-4 text-[var(--text)]">
              <div className="w-9 h-9 min-w-[36px] bg-gradient-to-br from-em to-bl rounded-lg flex items-center justify-center text-[17px]">🔥</div>
              INFERNO
            </div>
            <p className="text-[clamp(11px,1.4vw,13px)] text-[var(--text-muted)] leading-[1.6] max-w-[320px] mb-5">
              © 2026 Inferno Group Inc. The ultimate platform for elite gamers worldwide. Season 2026 is live.
            </p>
            <div className="flex gap-[clamp(12px,2.5vw,22px)] flex-wrap">
              {['Twitter', 'Discord', 'Twitch', 'YouTube'].map(soc => (
                <a key={soc} href="#" className="text-[clamp(8px,1.1vw,10px)] tracking-[2px] uppercase text-[var(--text-muted)] no-underline transition-colors duration-200 font-mono hover:text-em">{soc}</a>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col">
            <h4 className="font-oswald text-[clamp(11px,1.5vw,14px)] tracking-[3px] uppercase mb-4 text-[var(--text)]">Platform</h4>
            {['Tournaments', 'Leaderboards', 'Store', 'Community', 'Esports'].map(link => (
              <a key={link} href="#" className="block text-[clamp(8px,1.1vw,11px)] tracking-[2px] uppercase text-[var(--text-muted)] no-underline mb-[10px] transition-colors duration-200 font-mono hover:text-em">{link}</a>
            ))}
          </div>

          <div className="flex flex-col">
            <h4 className="font-oswald text-[clamp(11px,1.5vw,14px)] tracking-[3px] uppercase mb-4 text-[var(--text)]">Legal</h4>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Support'].map(link => (
              <a key={link} href="#" className="block text-[clamp(8px,1.1vw,11px)] tracking-[2px] uppercase text-[var(--text-muted)] no-underline mb-[10px] transition-colors duration-200 font-mono hover:text-em">{link}</a>
            ))}
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto pt-[26px] border-t border-white/5 flex justify-between items-center flex-wrap gap-[14px]">
          <div className="text-[clamp(7px,1vw,9px)] tracking-[3px] uppercase text-[var(--text-muted)] font-mono">
            Built with Passion for Gamers · 2026
          </div>
          <div className="flex items-center gap-[10px]">
            <span className="text-[9px] tracking-[3px] uppercase text-[var(--text-muted)] font-mono">Mode</span>
            <button 
              onClick={() => {
                setIsDayMode(!isDayMode);
                showToast(isDayMode ? '🌙 Night Mode On' : '🔥 Day Mode On');
              }}
              className="relative w-[62px] h-[30px] rounded-full overflow-hidden cursor-pointer border border-white/10 shadow-[inset_0_2px_8px_rgba(0,0,0,0.6)] flex-shrink-0"
            >
              <div className={`absolute inset-0 transition-all duration-500 ${isDayMode ? 'bg-gradient-to-r from-em to-orange-400' : 'bg-gradient-to-r from-[#1a0533] to-[#2d1055]'}`} />
              <div className={`absolute top-[3px] w-6 h-6 bg-[#0a0a0a] rounded-full transition-all duration-400 cubic-bezier(0.34,1.56,0.64,1) z-[2] ${isDayMode ? 'left-[35px]' : 'left-[3px]'}`} />
              <div className="absolute inset-0 flex items-center justify-between px-[7px] text-[10px] z-[3] pointer-events-none">
                <span>🌙</span><span>🔥</span>
              </div>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
