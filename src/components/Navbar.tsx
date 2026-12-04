import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, ArrowUpRight } from 'lucide-react';
import { soundEngine } from '../utils/sound';

interface NavbarProps {
  onSoundChange?: (enabled: boolean) => void;
}

export default function Navbar({ onSoundChange }: NavbarProps) {
  const [audioActive, setAudioActive] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleSound = () => {
    const newState = soundEngine.toggle();
    setAudioActive(newState);
    onSoundChange?.(newState);
    if (newState) {
      soundEngine.playClick(900);
    }
  };

  const navLinks = [
    { label: 'Manifesto', href: '#manifesto' },
    { label: 'Liquid Chrome', href: '#three-chamber' },
    { label: 'Harmonic Inertia', href: '#editions-showcase' },
    { label: 'Film Reel', href: '#cinematic-one' },
    { label: 'Selected Works', href: '#work' },
    { label: 'Disciplines', href: '#capabilities' },
  ];

  const handleNavClick = (href: string) => {
    soundEngine.playClick(600);
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-white/[0.08] py-3.5 sm:py-4 shadow-2xl'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 flex items-center justify-between gap-6 sm:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-2 text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 font-['Syne'] transition-colors"
          >
            <span className="tracking-tighter">NOIR</span>
            <span className="text-[#d6ff38] transition-transform duration-300 group-hover:rotate-45 block">/</span>
            <span className="tracking-tighter">FORM</span>
          </a>

          {/* Zone 2: Concise single-line text navigation links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-medium text-white/70 tracking-wide font-['Plus_Jakarta_Sans']">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#d6ff38] hover:after:w-full after:transition-all after:duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Functional controls & primary action */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Audio State Toggle with Equalizer bars */}
            <button
              onClick={handleToggleSound}
              aria-label={audioActive ? 'Mute ambient soundscape' : 'Enable ambient soundscape'}
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 text-xs text-white/80 hover:text-white border border-white/10 hover:border-white/30 rounded-md transition-colors bg-white/[0.03] backdrop-blur-sm cursor-pointer"
              title={audioActive ? 'Audio ON' : 'Audio OFF'}
            >
              {audioActive ? (
                <>
                  <div className="flex items-end gap-0.5 h-3">
                    <span className="w-0.5 h-3 bg-[#d6ff38] animate-pulse" />
                    <span className="w-0.5 h-2 bg-[#d6ff38] animate-pulse" style={{ animationDelay: '150ms' }} />
                    <span className="w-0.5 h-3 bg-[#d6ff38] animate-pulse" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="hidden sm:inline font-mono text-[10px] text-[#d6ff38] font-bold">SOUND ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-white/40" />
                  <span className="hidden sm:inline font-mono text-[10px] text-white/50">SOUND OFF</span>
                </>
              )}
            </button>

            {/* Primary Action Button */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 text-xs font-bold text-black bg-[#d6ff38] hover:bg-white rounded-md transition-all duration-200 whitespace-nowrap shrink-0 tracking-wider font-['Plus_Jakarta_Sans'] cursor-pointer shadow-lg shadow-[#d6ff38]/10 hover:shadow-white/20"
            >
              <span>Commission</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Mobile / Tablet Hamburger Toggle */}
            <button
              onClick={() => {
                soundEngine.playClick(700);
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden p-2 text-white/80 hover:text-white cursor-pointer rounded-md border border-white/10 bg-white/[0.03]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-35 bg-[#050505]/96 backdrop-blur-2xl lg:hidden flex flex-col justify-between p-6 sm:p-10 pt-24 animate-fade-in select-none">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono text-[#d6ff38] uppercase tracking-widest block mb-4">
              Navigation Menu
            </span>
            <nav className="flex flex-col gap-4 text-2xl sm:text-3xl font-['Syne'] font-extrabold text-white">
              {navLinks.map((link, idx) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left py-2 border-b border-white/[0.07] hover:text-[#d6ff38] transition-colors flex items-center justify-between group cursor-pointer"
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-mono text-white/30 group-hover:text-[#d6ff38] transition-colors">
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col gap-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="w-full text-center py-3.5 text-sm font-bold text-black bg-[#d6ff38] rounded-md transition-colors"
            >
              Commission Studio
            </a>
            <div className="flex items-center justify-between text-[11px] font-mono text-white/40">
              <span>MILAN & TOKYO ATELIER</span>
              <span>2026 EDITION</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
