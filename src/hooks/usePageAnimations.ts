import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared editorial rendering & scroll-reveal animation hook
 * applied consistently across every page of MemoryBox Studio.
 */
export function usePageAnimations(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Immediate hero stagger on page mount
      const heroItems = el.querySelectorAll('.page-enter-stagger');
      if (heroItems.length) {
        gsap.from(heroItems, {
          y: 26,
          opacity: 0,
          duration: 1.0,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      // Editorial text reveals
      gsap.utils.toArray<HTMLElement>('.reveal-text').forEach((node) => {
        gsap.from(node, {
          y: 26,
          opacity: 0,
          duration: 0.95,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: node,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Image veil / clip-path reveals
      gsap.utils.toArray<HTMLElement>('.reveal-image').forEach((node) => {
        gsap.from(node, {
          clipPath: 'inset(7% 0% 0% 0%)',
          opacity: 0,
          y: 30,
          duration: 1.15,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: {
            trigger: node,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Animated milestone counters
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((node) => {
        const target = Number(node.dataset.count || 0);
        const suffix = node.dataset.suffix || '';
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 92%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = `${Math.round(counter.val)}${suffix}`;
          },
        });
      });

      // Subtle hairline rule unfold
      gsap.utils.toArray<HTMLElement>('.mg-short-rule').forEach((node) => {
        gsap.from(node, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.9,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: node,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, el);

    // Ensure ScrollTrigger positions recalculate after lazy assets settle
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [containerRef]);
}
