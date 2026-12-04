import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Send, CheckCircle2, Globe2 } from 'lucide-react';
import { soundEngine } from '../utils/sound';
import { initClipPathHeadline, initMagneticElement } from '../utils/animations';
import SpotlightCard from './SpotlightCard';

export default function Closing() {
  const containerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const backToTopRef = useRef<HTMLButtonElement>(null);

  const [times, setTimes] = useState({
    milan: '',
    tokyo: '',
    newYork: '',
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    scope: 'Interactive Web & WebGL',
    message: '',
  });

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      const formatTime = (timeZone: string) =>
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          timeZone,
        });

      setTimes({
        milan: formatTime('Europe/Rome'),
        tokyo: formatTime('Asia/Tokyo'),
        newYork: formatTime('America/New_York'),
      });
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (headlineRef.current) {
      const lines = headlineRef.current.querySelectorAll('.clip-headline-line');
      initClipPathHeadline(lines as unknown as HTMLElement, {
        trigger: containerRef.current || undefined,
        stagger: 0.12,
        duration: 1.2,
      });
    }

    const cleanMagnetic = backToTopRef.current ? initMagneticElement(backToTopRef.current, 0.3) : undefined;
    return () => {
      cleanMagnetic?.();
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    soundEngine.playBassThud(95);
    setFormSubmitted(true);
  };

  const handleScrollToTop = () => {
    soundEngine.playClick(600);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      ref={containerRef}
      className="relative min-h-[100dvh] bg-[#050505] flex flex-col justify-between pt-16 sm:pt-24 pb-8 sm:pb-12 px-4 sm:px-8 md:px-12 lg:px-16 text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-white/50 tracking-widest pb-6 sm:pb-8 border-b border-white/10">
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <span className="text-white font-semibold">12 / INITIATE DIALOGUE</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">COMMISSIONS & COLLABORATIONS</span>
          </div>
          <div className="text-right">
            <span className="text-[#d6ff38] font-bold">2026/27 INTAKE</span>
          </div>
        </div>

        {/* Main Split */}
        <div className="my-12 sm:my-16 md:my-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <h2
              ref={headlineRef}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-['Syne'] font-extrabold text-white tracking-tighter uppercase leading-[0.92]"
            >
              <span className="block overflow-hidden pb-1">
                <span className="clip-headline-line block">Let us build</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="clip-headline-line block text-[#d6ff38]">the future</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="clip-headline-line block">together.</span>
              </span>
            </h2>

            <p className="text-sm sm:text-base md:text-lg font-['Plus_Jakarta_Sans'] text-white/70 max-w-lg leading-relaxed">
              We partner with selected brands, cultural institutions, and ambitious studios worldwide.
              Our production calendar accepts 6 major commissions annually to preserve obsessive quality.
            </p>

            {/* Atelier World Clocks */}
            <div className="pt-4 space-y-4 text-xs font-mono">
              <div className="text-white/40 uppercase tracking-widest text-[11px] flex items-center gap-2">
                <Globe2 className="w-3.5 h-3.5 text-[#d6ff38]" />
                <span>Synchronized Atelier Clocks</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/10">
                <div className="flex items-center justify-between sm:block">
                  <span className="text-white/40 block text-[10px]">MILAN · CET</span>
                  <span className="text-white font-bold tabular-nums text-sm sm:text-base">
                    {times.milan || '15:00:00'}
                  </span>
                </div>
                <div className="flex items-center justify-between sm:block">
                  <span className="text-white/40 block text-[10px]">TOKYO · JST</span>
                  <span className="text-[#d6ff38] font-bold tabular-nums text-sm sm:text-base">
                    {times.tokyo || '23:00:00'}
                  </span>
                </div>
                <div className="flex items-center justify-between sm:block">
                  <span className="text-white/40 block text-[10px]">NEW YORK · EST</span>
                  <span className="text-white font-bold tabular-nums text-sm sm:text-base">
                    {times.newYork || '09:00:00'}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-4 text-white/60">
                <span className="text-white/30">DIRECT INQUIRIES</span>
                <a
                  href="mailto:contact@noirform.studio"
                  className="text-white hover:text-[#d6ff38] transition-colors underline font-medium"
                >
                  contact@noirform.studio
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Commission Form */}
          <div className="lg:col-span-6">
            <SpotlightCard
              spotlightColor="rgba(214, 255, 56, 0.14)"
              className="bg-[#0a0a0d] border border-white/10 rounded-2xl p-7 md:p-10 shadow-2xl group"
            >
              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#d6ff38]/10 border border-[#d6ff38] flex items-center justify-center mx-auto text-[#d6ff38]">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-['Syne'] font-bold text-white uppercase">
                    Dossier Received
                  </h3>
                  <p className="text-sm font-['Plus_Jakarta_Sans'] text-white/70 max-w-md mx-auto">
                    Thank you, {formData.name}. Our creative director will review your brief within 24
                    hours and provide initial spatial insights.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 px-5 py-2 text-xs font-mono text-white/60 hover:text-white border border-white/20 rounded transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <h3 className="text-xl font-['Syne'] font-bold text-white uppercase tracking-tight">
                      Commission Request
                    </h3>
                    <span className="text-xs font-mono text-[#d6ff38] font-semibold">2026/27 AVAILABILITY</span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-white/60 tracking-wider">
                      NAME / PRINCIPAL
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Elena Vance"
                      value={formData.name}
                      onFocus={() => soundEngine.playClick(650)}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 min-h-[46px] bg-[#121217] border border-white/10 rounded-md text-white text-sm focus:outline-none focus:border-[#d6ff38] transition-colors placeholder:text-white/25"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-white/60 tracking-wider">
                      ORGANIZATION & EMAIL
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. elena@vance.design"
                      value={formData.email}
                      onFocus={() => soundEngine.playClick(650)}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 min-h-[46px] bg-[#121217] border border-white/10 rounded-md text-white text-sm focus:outline-none focus:border-[#d6ff38] transition-colors placeholder:text-white/25"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-white/60 tracking-wider">
                      ENGAGEMENT SCOPE
                    </label>
                    <select
                      value={formData.scope}
                      onFocus={() => soundEngine.playClick(650)}
                      onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                      className="w-full px-4 py-3.5 min-h-[46px] bg-[#121217] border border-white/10 rounded-md text-white text-sm focus:outline-none focus:border-[#d6ff38] transition-colors"
                    >
                      <option value="Interactive Web & WebGL">Interactive Web & WebGL Experience</option>
                      <option value="Cinematic Direction & Film">Cinematic Art Direction & Film</option>
                      <option value="3D Spatial Installation">3D Spatial & Generative Installation</option>
                      <option value="Complete Brand Identity">Full Experimental Brand Architecture</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-white/60 tracking-wider">
                      PROJECT VISION & TIMELINE
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Briefly describe your goals, aesthetic expectations, and target launch window..."
                      value={formData.message}
                      onFocus={() => soundEngine.playClick(650)}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3.5 bg-[#121217] border border-white/10 rounded-md text-white text-sm focus:outline-none focus:border-[#d6ff38] transition-colors placeholder:text-white/25 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 min-h-[48px] bg-[#d6ff38] hover:bg-white text-black font-['Plus_Jakarta_Sans'] font-bold text-xs uppercase tracking-widest rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#d6ff38]/10"
                  >
                    <span>Submit Commission Dossier</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </SpotlightCard>
          </div>
        </div>

        {/* Monumental Wordmark Footer */}
        <div className="pt-16 pb-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-baseline justify-between gap-6 mb-8">
            <span className="text-5xl sm:text-7xl md:text-9xl lg:text-[12rem] xl:text-[14rem] font-['Syne'] font-extrabold text-white/95 leading-none tracking-tighter select-none">
              NOIR<span className="text-[#d6ff38]">/</span>FORM
            </span>

            <button
              ref={backToTopRef}
              onClick={handleScrollToTop}
              className="group flex items-center gap-2 text-xs font-mono text-white/60 hover:text-[#d6ff38] transition-colors cursor-pointer py-2 px-3 border border-white/10 rounded-full hover:border-[#d6ff38]/40"
            >
              <span>BACK TO SUMMIT</span>
              <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Colophon & Copyright */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-['Plus_Jakarta_Sans'] text-white/40 pt-6 border-t border-white/5">
            <div>
              <span>© {new Date().getFullYear()} NOIR / FORM Studio Inc. All rights reserved.</span>
            </div>

            <div className="flex items-center gap-6">
              <a href="#manifesto" className="hover:text-white transition-colors">
                Manifesto
              </a>
              <a href="#work" className="hover:text-white transition-colors">
                Archives
              </a>
              <a href="#capabilities" className="hover:text-white transition-colors">
                Disciplines
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                Dialogue
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
