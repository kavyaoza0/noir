import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ASSET_MANIFEST } from '../data/assets';
import SpotlightCard from './SpotlightCard';

interface HeroProps {
  isLoaded: boolean;
}

export default function Hero({ isLoaded }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!isLoaded || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Split text reveal timeline
      const tl = gsap.timeline();

      tl.from('.hero-kicker', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
        .from(
          '.hero-line-inner',
          {
            yPercent: 120,
            duration: 1.2,
            stagger: 0.15,
            ease: 'power4.out',
          },
          '-=0.5'
        )
        .from(
          '.hero-sub',
          {
            y: 30,
            opacity: 0,
            duration: 1.0,
            ease: 'power3.out',
          },
          '-=0.8'
        )
        .from(
          '.hero-visual-card',
          {
            scale: 1.15,
            opacity: 0,
            duration: 1.4,
            ease: 'expo.out',
          },
          '-=1.0'
        )
        .from(
          '.hero-meta-item',
          {
            opacity: 0,
            y: 15,
            stagger: 0.1,
            duration: 0.6,
          },
          '-=0.8'
        );

      // Subtle mouse movement parallax on desktop
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const xOffset = (clientX / window.innerWidth - 0.5) * 20;
        const yOffset = (clientY / window.innerHeight - 0.5) * 20;

        if (imageRef.current) {
          gsap.to(imageRef.current, {
            x: xOffset,
            y: yOffset,
            duration: 1.2,
            ease: 'power1.out',
          });
        }
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, containerRef);

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] w-full flex flex-col justify-between pt-20 sm:pt-28 md:pt-32 pb-6 sm:pb-10 md:pb-12 px-4 sm:px-8 md:px-12 lg:px-16 overflow-hidden border-b border-white/5 select-none"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#d6ff38]/[0.025] blur-[140px] pointer-events-none rounded-full" />

      {/* Top Editorial Row */}
      <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 text-xs font-mono text-white/50 tracking-widest z-10">
        <div className="hero-kicker flex items-center gap-2 flex-wrap text-[11px] sm:text-xs">
          <span>THE 2026 EDITION</span>
          <span aria-hidden="true">·</span>
          <span>HUMAN CRAFT & CODE</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#d6ff38] font-bold">NOIR / FORM</span>
        </div>
        <div className="hero-meta-item hidden md:block text-right text-[11px] sm:text-xs text-white/40">
          <span>MILAN & TOKYO ATELIER</span>
        </div>
      </div>

      {/* Main Grid: Asymmetric Typography + Floating Visual Frame */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-center my-auto py-4 sm:py-8 lg:py-10 z-10">
        {/* Left Column: Monumental Headline */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <h1
            ref={headlineRef}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.94] sm:leading-[0.92] font-['Syne'] font-extrabold tracking-tighter text-white uppercase text-balance"
          >
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">Crafted</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block text-[#d6ff38]">By Humans,</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">Felt in Code</span>
            </span>
          </h1>

          <p className="hero-sub mt-4 sm:mt-6 md:mt-8 text-xs sm:text-base md:text-lg text-white/70 max-w-xl font-['Plus_Jakarta_Sans'] leading-relaxed">
            We believe digital experiences should feel handmade. Every transition, reflection,
            and keyframe is tuned with obsessive devotion—creating interactive spaces that breathe
            like living architecture.
          </p>

          <div className="hero-sub mt-5 sm:mt-8 md:mt-10 flex flex-wrap items-center gap-3.5 sm:gap-6">
            <a
              href="#three-chamber"
              className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 bg-white text-black font-['Plus_Jakarta_Sans'] font-bold text-xs tracking-wider uppercase hover:bg-[#d6ff38] transition-all duration-200 rounded-md shadow-xl hover:shadow-[#d6ff38]/20 hover:scale-[1.02] cursor-pointer min-h-[44px]"
            >
              <span>Explore 3D Atelier</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 text-xs font-semibold text-white/80 hover:text-[#d6ff38] transition-colors tracking-wider uppercase py-2.5 px-2 font-['Plus_Jakarta_Sans'] cursor-pointer min-h-[44px]"
            >
              <span>Selected Works</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Right Column: Layered Visual Anchor with 3D Tilt */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <SpotlightCard
            tilt={true}
            maxTilt={7}
            className="hero-visual-card gpu-layer relative w-full aspect-[16/9] sm:aspect-[16/10] lg:aspect-[3/4] max-w-sm sm:max-w-md mx-auto rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0c] shadow-2xl group cursor-pointer"
          >
            <img
              ref={imageRef}
              src={ASSET_MANIFEST.images.heroSculpture}
              alt="NOIR / FORM iridescent kinetic chrome sculpture"
              referrerPolicy="no-referrer"
              className="gpu-layer w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-1000 ease-out"
              style={{ willChange: 'transform', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}
            />
            {/* Subtle Gradient Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20 pointer-events-none" />

            <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-5 right-4 sm:right-5 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-white/80 z-20">
              <span>EDITION 01 — HANDMADE TOPOLOGY</span>
              <span className="text-[#d6ff38] font-bold">TACTILE SPECULAR</span>
            </div>
          </SpotlightCard>
        </div>
      </div>

      {/* Bottom Editorial Strip */}
      <div className="max-w-7xl mx-auto w-full flex items-end justify-between pt-4 sm:pt-6 border-t border-white/10 text-xs font-mono text-white/50 z-10">
        <div className="flex items-center gap-2">
          <span className="text-[#d6ff38] font-bold">01</span>
          <span aria-hidden="true">/</span>
          <span className="tracking-widest text-[10px] sm:text-[11px]">SCROLL TO ENTER ATELIER</span>
        </div>

        <a
          href="#manifesto"
          className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer group py-1"
          aria-label="Scroll to manifesto"
        >
          <span className="tracking-wider uppercase text-[10px] sm:text-[11px] font-medium hidden sm:inline">Descend</span>
          <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#d6ff38] group-hover:translate-y-1 transition-transform" />
        </a>
      </div>
    </section>
  );
}
