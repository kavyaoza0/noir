import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ASSET_MANIFEST } from '../data/assets';
import { initClipPathHeadline } from '../utils/animations';
import { soundEngine } from '../utils/sound';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollVideoOne() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const bottomPercentRef = useRef<HTMLSpanElement>(null);

  const [activeChapter, setActiveChapter] = useState(0);
  const activeChapterRef = useRef<number>(0);

  const targetProgressRef = useRef<number>(0);
  const currentProgressRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);
  const lastSeekTimeRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);

  const videoAsset = ASSET_MANIFEST.videos.sequenceOne;

  const chapters = [
    {
      roman: 'I',
      title: 'THE DARK VOID',
      subtitle: 'Atmospheric silence',
      desc: 'Silence before illumination. Darkness establishes the spatial envelope before photons activate the void.',
      progressTarget: 0.1,
    },
    {
      roman: 'II',
      title: 'KINETIC FREQUENCY',
      subtitle: 'Waveforms in perspective',
      desc: 'The matrix pulses into life. Luminescent ribbons undulate through space as your scroll drives the camera forward.',
      progressTarget: 0.5,
    },
    {
      roman: 'III',
      title: 'HARMONIC EQUILIBRIUM',
      subtitle: 'Pure spatial presence',
      desc: 'Light, geometry, and human pacing settle into a serene, meditative ambient field.',
      progressTarget: 0.9,
    },
  ];

  // Initialize headline animation
  useEffect(() => {
    if (headlineRef.current) {
      const lines = headlineRef.current.querySelectorAll('.clip-headline-line');
      initClipPathHeadline(lines, {
        trigger: containerRef.current || undefined,
        stagger: 0.12,
        duration: 1.1,
      });
    }
  }, []);

  // Video preload and hardware acceleration warmup
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.load();

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          video.pause();
        })
        .catch(() => {
          // Autoplay policy handled on scroll
        });
    }

    const handleSeeked = () => {
      isSeekingRef.current = false;
    };
    video.addEventListener('seeked', handleSeeked);

    return () => {
      video.removeEventListener('seeked', handleSeeked);
    };
  }, []);

  // High-performance smooth seek loop
  useEffect(() => {
    const video = videoRef.current;
    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    const updateLoop = () => {
      if (isVisible) {
        currentProgressRef.current += (targetProgressRef.current - currentProgressRef.current) * 0.28;
        const progress = currentProgressRef.current;

        const pct = Math.min(Math.max(Math.round(progress * 100), 0), 100);
        if (percentRef.current) {
          percentRef.current.textContent = `${pct}%`;
        }
        if (bottomBarRef.current) {
          bottomBarRef.current.style.transform = `scaleX(${progress}) translateZ(0)`;
        }
        if (bottomPercentRef.current) {
          bottomPercentRef.current.textContent = `${pct}%`;
        }

        const nextChapter = progress < 0.35 ? 0 : progress < 0.7 ? 1 : 2;
        if (nextChapter !== activeChapterRef.current) {
          activeChapterRef.current = nextChapter;
          setActiveChapter(nextChapter);
        }

        if (video && video.duration && !isNaN(video.duration) && video.readyState >= 1) {
          const dur = video.duration || 10.0;
          const targetTime = Math.min(Math.max(progress * dur, 0.01), dur - 0.04);
          const diff = Math.abs(video.currentTime - targetTime);

          const now = performance.now();
          if (diff > 0.018 && (!isSeekingRef.current || now - lastSeekTimeRef.current > 75)) {
            isSeekingRef.current = true;
            lastSeekTimeRef.current = now;
            video.currentTime = targetTime;
          }
        }
      }

      rafIdRef.current = requestAnimationFrame(updateLoop);
    };

    rafIdRef.current = requestAnimationFrame(updateLoop);
    return () => {
      observer.disconnect();
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  // GSAP ScrollTrigger Pinned Controller
  useEffect(() => {
    if (!containerRef.current || !videoWrapperRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        id: 'film-reel-trigger',
        trigger: containerRef.current,
        start: 'top top',
        end: '+=200%',
        pin: true,
        anticipatePin: 1,
        scrub: 0.5,
        onUpdate: (self) => {
          targetProgressRef.current = self.progress;

          const p = self.progress;
          const scale = 0.90 + Math.sin(p * Math.PI) * 0.10;
          const radius = Math.max(0, 24 - p * 24);

          if (videoWrapperRef.current) {
            videoWrapperRef.current.style.transform = `scale(${scale.toFixed(4)}) translateZ(0)`;
            videoWrapperRef.current.style.borderRadius = `${radius.toFixed(1)}px`;
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const jumpToChapter = (chapterIdx: number) => {
    soundEngine.playClick(750);
    const st = ScrollTrigger.getById('film-reel-trigger');
    if (!st) return;
    const targetP = chapters[chapterIdx].progressTarget;
    const targetScroll = st.start + targetP * (st.end - st.start);
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  return (
    <section
      id="cinematic-one"
      ref={containerRef}
      className="relative w-full min-h-[100dvh] h-[100dvh] bg-[#050505] overflow-hidden select-none border-b border-white/5 flex flex-col justify-between py-6 sm:py-8 md:py-10 px-4 sm:px-8 md:px-12 lg:px-16"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[550px] bg-[#d6ff38]/[0.02] blur-[180px] pointer-events-none rounded-full" />

      {/* Top Editorial Header */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between text-xs font-mono text-white/50 tracking-widest pb-3 sm:pb-4 border-b border-white/10 z-20">
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <span className="text-white font-semibold">05. THE FILM REEL</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">SCROLL-CONTROLLED PROJECTION</span>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <span className="hidden md:inline text-white/40">{chapters[activeChapter].title}</span>
          <span ref={percentRef} className="text-[#d6ff38] font-bold tabular-nums">
            0%
          </span>
        </div>
      </div>

      {/* Main Stage: Inset Scaling Frame with Direct Video Scrubbing */}
      <div className="relative w-full h-[46vh] sm:h-[60vh] md:h-[68vh] lg:h-[72vh] max-w-6xl mx-auto my-auto flex items-center justify-center z-10">
        <div
          ref={videoWrapperRef}
          className="gpu-layer relative w-full h-full overflow-hidden border border-white/15 bg-black shadow-2xl transition-transform duration-75 ease-out"
          style={{
            transform: 'scale(0.90) translateZ(0)',
            borderRadius: '24px',
            willChange: 'transform',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          {/* Instant 1:1 Keyframe Video */}
          <video
            ref={videoRef}
            src={videoAsset.src}
            poster={videoAsset.poster}
            muted
            playsInline
            preload="auto"
            className="gpu-layer w-full h-full object-cover opacity-90"
            style={{
              willChange: 'transform',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'translateZ(0)',
            }}
          />

          {/* Luxury Cinematic Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/30 pointer-events-none" />

          {/* Dynamic Editorial Typography Overlaid on the Video */}
          <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-4 sm:left-6 md:left-8 right-4 sm:right-6 md:right-8 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
            <div className="max-w-xl space-y-1.5 sm:space-y-2 pointer-events-none">
              <span className="text-[10px] sm:text-xs font-mono text-[#d6ff38] tracking-widest uppercase block font-semibold">
                Chapter {chapters[activeChapter].roman} · {chapters[activeChapter].subtitle}
              </span>
              <h3
                ref={headlineRef}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-['Syne'] font-extrabold text-white tracking-tight uppercase leading-[0.98] text-balance"
              >
                <span className="block overflow-hidden pb-1">
                  <span className="clip-headline-line block">
                    {chapters[activeChapter].title}
                  </span>
                </span>
              </h3>
              <p className="text-[11px] sm:text-xs md:text-sm font-['Plus_Jakarta_Sans'] text-white/75 max-w-md pt-0.5 sm:pt-1 leading-relaxed line-clamp-2 sm:line-clamp-none">
                {chapters[activeChapter].desc}
              </p>
            </div>

            {/* Clickable Chapter Steppers */}
            <div className="flex items-center gap-3 sm:gap-4 md:gap-6 text-xs font-mono shrink-0">
              {chapters.map((ch, idx) => (
                <button
                  key={ch.roman}
                  onClick={() => jumpToChapter(idx)}
                  className={`flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 rounded transition-all cursor-pointer backdrop-blur-md ${
                    activeChapter === idx
                      ? 'bg-white/10 text-white font-bold border border-[#d6ff38]/60 shadow-lg'
                      : 'text-white/40 hover:text-white border border-transparent'
                  }`}
                  aria-label={`Jump to chapter ${ch.roman}`}
                >
                  <span className={activeChapter === idx ? 'text-[#d6ff38]' : 'text-white/40'}>
                    {ch.roman}
                  </span>
                  <span className="hidden md:inline">{ch.title.split(' ')[1] || ch.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Minimal Timeline Scrub Indicator */}
      <div className="max-w-7xl mx-auto w-full pt-3 sm:pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/40 z-20">
        <span className="hidden sm:inline">SCROLL TO ADVANCE FILM · REVERSE TO REWIND</span>
        <span className="sm:hidden text-white/60">SCROLL TO ADVANCE</span>

        <div className="flex items-center gap-3 sm:gap-4">
          <span>PROGRESS</span>
          <div className="w-24 sm:w-36 h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              ref={bottomBarRef}
              className="gpu-layer h-full bg-[#d6ff38] origin-left w-full"
              style={{
                transform: 'scaleX(0) translateZ(0)',
                willChange: 'transform',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
            />
          </div>
          <span ref={bottomPercentRef} className="text-white font-bold tabular-nums min-w-[3ch]">
            0%
          </span>
        </div>
      </div>
    </section>
  );
}
