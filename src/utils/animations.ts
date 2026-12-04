import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP animation function that performs a staggered,
 * clip-path polygon reveal on individual headline lines as they enter the viewport.
 * 
 * Target elements should ideally have `.clip-line` or children with `.clip-reveal-item`.
 */
export function initClipPathHeadline(
  target: HTMLElement | HTMLElement[] | NodeList | NodeListOf<HTMLElement> | string,
  options: {
    trigger?: HTMLElement | string;
    stagger?: number;
    duration?: number;
    start?: string;
    delay?: number;
  } = {}
) {
  const {
    trigger = target,
    stagger = 0.12,
    duration = 1.1,
    start = 'top 88%',
    delay = 0,
  } = options;

  let elements: HTMLElement[] = [];
  if (typeof target === 'string') {
    elements = gsap.utils.toArray<HTMLElement>(target);
  } else if (target instanceof NodeList || Array.isArray(target)) {
    elements = Array.from(target as any);
  } else if (target) {
    elements = [target as HTMLElement];
  }

  if (!elements.length) return null;

  const isMobile = typeof window !== 'undefined' && (window.innerWidth < 768 || 'ontouchstart' in window);

  // If mobile, use transform & opacity without polygon clipPath to prevent WebKit clipping glitches
  if (isMobile) {
    return gsap.fromTo(
      elements,
      {
        yPercent: 80,
        opacity: 0.15,
      },
      {
        yPercent: 0,
        opacity: 1,
        duration: Math.min(duration, 0.9),
        stagger,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: trigger as gsap.DOMTarget,
          start: 'top 95%',
          toggleActions: 'play none none none',
        },
      }
    );
  }

  return gsap.fromTo(
    elements,
    {
      clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
      yPercent: 100,
      opacity: 0.15,
    },
    {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      yPercent: 0,
      opacity: 1,
      duration,
      stagger,
      delay,
      ease: 'power4.out',
      onComplete: () => {
        elements.forEach((el) => {
          el.style.clipPath = 'none';
        });
      },
      scrollTrigger: {
        trigger: trigger as gsap.DOMTarget,
        start,
        toggleActions: 'play none none reverse',
      },
    }
  );
}

/**
 * Magnetic button interaction helper
 * Pulls the button towards the cursor on mousemove with smooth spring dampening
 */
export function initMagneticElement(element: HTMLElement, strength = 0.35) {
  if (!element || typeof window === 'undefined' || window.innerWidth < 1024) return () => {};

  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    gsap.to(element, {
      x: distanceX * strength,
      y: distanceY * strength,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.4)',
    });
  };

  element.addEventListener('mousemove', handleMouseMove);
  element.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    element.removeEventListener('mousemove', handleMouseMove);
    element.removeEventListener('mouseleave', handleMouseLeave);
  };
}

/**
 * Convenience batch helper for scanning and animating all elements
 * marked with [data-clip-reveal] inside a parent container.
 */
export function registerClipPathHeadlines(container?: HTMLElement | null) {
  const scope = container || document;
  const headlineWrappers = scope.querySelectorAll<HTMLElement>('[data-clip-parent]');

  const animations: gsap.core.Tween[] = [];

  headlineWrappers.forEach((wrapper) => {
    const lines = wrapper.querySelectorAll<HTMLElement>('[data-clip-line]');
    if (lines.length > 0) {
      const anim = gsap.fromTo(
        lines,
        {
          clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
          yPercent: 105,
          opacity: 0.1,
        },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          yPercent: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.12,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
      animations.push(anim);
    }
  });

  return animations;
}
