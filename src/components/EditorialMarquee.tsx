import React from 'react';

interface EditorialMarqueeProps {
  items?: string[];
  direction?: 'left' | 'right';
  className?: string;
}

const DEFAULT_ITEMS = [
  'ORGANIC MOTION',
  'MATHEMATICAL RIGOR',
  'LIQUID CHROME',
  'REAL-TIME WEBGL',
  'HANDMADE CODE',
  'MILAN & TOKYO',
  'PHYSICAL LIGHT',
  'TACTILE TOPOLOGY',
  'OBSIDIAN TITANIUM',
];

export default function EditorialMarquee({
  items = DEFAULT_ITEMS,
  className = '',
}: EditorialMarqueeProps) {
  // Duplicate array 3 times for continuous looping
  const repeated = [...items, ...items, ...items];

  return (
    <div
      className={`relative w-full py-4 sm:py-5 border-y border-white/10 bg-[#050505] overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {/* Edge gradient masks */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

      <div className="animate-marquee flex items-center gap-8 sm:gap-12">
        {repeated.map((item, index) => (
          <div key={index} className="flex items-center gap-8 sm:gap-12 shrink-0">
            <span className="font-['Syne'] text-xs sm:text-sm tracking-[0.25em] uppercase font-bold text-white/50 hover:text-[#d6ff38] transition-colors duration-200">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#d6ff38]/60 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
