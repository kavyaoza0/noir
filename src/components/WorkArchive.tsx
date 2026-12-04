import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { PROJECTS_DATA, ProjectItem } from '../data/assets';
import { soundEngine } from '../utils/sound';
import { initClipPathHeadline } from '../utils/animations';
import SpotlightCard from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

export default function WorkArchive() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Touch swipe support for mobile
  const touchStartXRef = useRef<number>(0);
  const touchStartYRef = useRef<number>(0);
  const isHorizontalSwipeRef = useRef<boolean | null>(null);

  useEffect(() => {
    if (!containerRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const getTotalScroll = () => {
        if (!track) return 0;
        const extraPad = window.innerWidth < 768 ? 48 : 96;
        return Math.max(track.scrollWidth - window.innerWidth + extraPad, 0);
      };

      // Main horizontal track scroll animation
      gsap.to(track, {
        x: () => -getTotalScroll(),
        ease: 'none',
        scrollTrigger: {
          id: 'work-archive-trigger',
          trigger: containerRef.current,
          start: 'top top',
          end: () => `+=${getTotalScroll()}`,
          pin: true,
          anticipatePin: 1,
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              Math.floor(self.progress * (PROJECTS_DATA.length + 0.5)),
              PROJECTS_DATA.length - 1
            );
            setCurrentIndex(Math.max(0, idx));
          },
        },
      });

      // Animated headline reveal
      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('.clip-headline-line');
        initClipPathHeadline(lines, {
          trigger: containerRef.current || undefined,
          stagger: 0.12,
          duration: 1.1,
          start: 'top 90%',
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleOpenModal = (project: ProjectItem) => {
    soundEngine.playClick(850);
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    soundEngine.playClick(450);
    setSelectedProject(null);
  };

  const handleStep = (direction: number) => {
    soundEngine.playClick(650);
    const newIdx = Math.min(Math.max(currentIndex + direction, 0), PROJECTS_DATA.length - 1);
    setCurrentIndex(newIdx);
    const st = ScrollTrigger.getById('work-archive-trigger');
    if (!st) return;
    const progress = Math.min(Math.max((newIdx + 0.15) / (PROJECTS_DATA.length), 0), 1);
    const targetScroll = st.start + progress * (st.end - st.start);
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  // Touch handlers to enable horizontal swiping on mobile devices
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
    isHorizontalSwipeRef.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const diffX = touchStartXRef.current - currentX;
    const diffY = touchStartYRef.current - currentY;

    if (isHorizontalSwipeRef.current === null) {
      if (Math.abs(diffX) > 6 || Math.abs(diffY) > 6) {
        isHorizontalSwipeRef.current = Math.abs(diffX) > Math.abs(diffY);
      }
    }

    if (isHorizontalSwipeRef.current) {
      window.scrollBy({ top: diffX * 1.35, behavior: 'auto' });
      touchStartXRef.current = currentX;
      touchStartYRef.current = currentY;
    }
  };

  return (
    <section
      id="work"
      ref={containerRef}
      className="relative w-full min-h-[100dvh] h-[100dvh] bg-[#050505] overflow-hidden flex flex-col justify-between py-6 sm:py-8 md:py-10 border-b border-white/5 select-none"
    >
      {/* Top Header Row */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 flex items-center justify-between text-xs font-mono text-white/50 tracking-widest z-20">
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <span className="text-white font-semibold">07. SELECTED WORKS ARCHIVE</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">CURATED DOSSIERS</span>
        </div>
        <div className="flex items-center gap-2 text-right">
          <span className="text-[#d6ff38] font-bold">{PROJECTS_DATA.length} COMMISSIONS</span>
        </div>
      </div>

      {/* Horizontally scrolling track */}
      <div
        className="my-auto overflow-visible touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
      >
        <div
          ref={trackRef}
          className="gpu-layer flex items-center gap-5 sm:gap-8 md:gap-12 px-4 sm:px-8 md:px-12 w-max"
          style={{ willChange: 'transform', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}
        >
          {/* Introductory Card */}
          <div className="w-[270px] sm:w-[320px] md:w-[380px] shrink-0 flex flex-col justify-center pr-2 sm:pr-6">
            <span className="text-[10px] sm:text-xs font-mono text-[#d6ff38] tracking-widest uppercase mb-2 sm:mb-4 block font-semibold">
              Curated Output
            </span>
            <h3
              ref={headlineRef}
              className="text-2xl sm:text-4xl md:text-5xl font-['Syne'] font-extrabold text-white leading-[1.02] uppercase tracking-tight text-balance"
            >
              <span className="block overflow-hidden pb-1">
                <span className="clip-headline-line block">Artifacts of</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="clip-headline-line block text-[#d6ff38]">Spatial</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="clip-headline-line block">Exploration</span>
              </span>
            </h3>
            <p className="mt-3 sm:mt-6 text-xs sm:text-sm font-['Plus_Jakarta_Sans'] text-white/60 leading-relaxed">
              Every commission represents a customized technological pipeline. Drag, swipe, or click
              to examine case studies.
            </p>
          </div>

          {/* Project Cards with 3D Tilt */}
          {PROJECTS_DATA.map((project, index) => (
            <SpotlightCard
              key={project.id}
              onClick={() => handleOpenModal(project)}
              tilt={true}
              maxTilt={6}
              className="gpu-layer group relative w-[260px] sm:w-[340px] md:w-[400px] lg:w-[460px] aspect-[4/3] shrink-0 rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0c] cursor-pointer transition-all duration-300 hover:border-[#d6ff38]/60 hover:shadow-2xl hover:shadow-[#d6ff38]/10"
              style={{ willChange: 'transform', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="gpu-layer w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                style={{ willChange: 'transform', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}
              />

              {/* Measured contrast scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300 pointer-events-none" />

              {/* Card Meta Content */}
              <div className="absolute inset-0 p-5 sm:p-6 md:p-8 flex flex-col justify-between z-20 pointer-events-none">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-mono text-[#d6ff38] tracking-widest font-bold">
                    0{index + 1}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#d6ff38] group-hover:text-black transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-mono text-white/60 tracking-wider mb-1 uppercase">
                    {project.client} · {project.year}
                  </div>
                  <h4 className="text-xl sm:text-2xl md:text-3xl font-['Syne'] font-bold text-white uppercase tracking-tight group-hover:text-[#d6ff38] transition-colors leading-tight">
                    {project.title}
                  </h4>
                  <p className="mt-1.5 sm:mt-2 text-xs font-['Plus_Jakarta_Sans'] text-white/70 line-clamp-2">
                    {project.discipline}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Bottom Track Meta & Mobile Navigation */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 flex items-center justify-between text-xs font-mono text-white/40 z-20">
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">CLICK ANY PROJECT TO INSPECT DOSSIER</span>
          <span className="sm:hidden text-white/60">SWIPE OR TAP TO BROWSE</span>
        </div>

        {/* Stepper Navigation Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleStep(-1)}
            aria-label="Previous project"
            className="w-8 h-8 rounded-full border border-white/20 bg-white/5 hover:border-[#d6ff38] hover:text-[#d6ff38] flex items-center justify-center text-white/70 transition-colors cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-white font-bold tabular-nums min-w-[4ch] text-center">
            0{currentIndex + 1} / 0{PROJECTS_DATA.length}
          </span>
          <button
            onClick={() => handleStep(1)}
            aria-label="Next project"
            className="w-8 h-8 rounded-full border border-white/20 bg-white/5 hover:border-[#d6ff38] hover:text-[#d6ff38] flex items-center justify-center text-white/70 transition-colors cursor-pointer active:scale-95"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox / Modal Dossier */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 md:p-10 animate-fade-in">
          <div className="relative w-full max-w-4xl max-h-[90vh] sm:max-h-[88vh] bg-[#0c0c10] border border-white/15 rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-2xl">
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-[#d6ff38] hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close dossier"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Image Pane */}
            <div className="h-[180px] sm:h-[220px] md:h-auto md:w-1/2 aspect-auto relative bg-black shrink-0">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-transparent to-transparent md:hidden" />
            </div>

            {/* Right Information Pane */}
            <div className="md:w-1/2 p-5 sm:p-8 md:p-10 flex flex-col justify-between overflow-y-auto max-h-[calc(90vh-180px)] md:max-h-none">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#d6ff38] tracking-widest uppercase mb-2">
                  <span>{selectedProject.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.year}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-['Syne'] font-extrabold text-white tracking-tight uppercase leading-tight">
                  {selectedProject.title}
                </h3>

                <p className="mt-2 text-xs font-mono text-white/50 tracking-wider">
                  {selectedProject.discipline}
                </p>

                <p className="mt-5 text-sm font-['Plus_Jakarta_Sans'] text-white/80 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="mt-6 space-y-3 pt-6 border-t border-white/10 text-xs font-mono">
                  <div>
                    <span className="text-white/40 block mb-1">COLOR MATRIX</span>
                    <span className="text-white/80">{selectedProject.palette}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block mb-1">IMPACT & METRICS</span>
                    <span className="text-[#d6ff38] font-semibold">{selectedProject.metrics}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono text-white/40">ARCHIVE ID: {selectedProject.id}</span>
                <button
                  onClick={handleCloseModal}
                  className="px-5 py-2.5 text-xs font-semibold text-black bg-[#d6ff38] hover:bg-white rounded-md transition-colors cursor-pointer"
                >
                  Close Dossier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
