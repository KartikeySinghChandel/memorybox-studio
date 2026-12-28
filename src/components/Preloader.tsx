import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';
import { BRAND } from '../data/siteData';

interface PreloaderProps {
  onEnter: (withSound: boolean) => void;
}

export function Preloader({ onEnter }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    document.body.classList.add('is-locked');
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setReady(true),
      });

      tl.fromTo(
        '.preloader-logo-wrap',
        { opacity: 0, y: 18, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 1.0, ease: 'power3.out' }
      )
        .fromTo(
          '.preloader-eyebrow, .preloader-tagline',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.14, ease: 'power2.out' },
          '-=0.5'
        )
        .to(
          barRef.current,
          { scaleX: 1, duration: 1.1, ease: 'power2.inOut' },
          '-=0.65'
        )
        .fromTo(
          '.preloader-actions',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' },
          '-=0.2'
        );
    }, rootRef);

    return () => {
      ctx.revert();
      document.body.classList.remove('is-locked');
    };
  }, []);

  const handleEnter = (withSound: boolean) => {
    if (exiting) return;
    setExiting(true);

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.classList.remove('is-locked');
        onEnter(withSound);
      },
    });

    tl.to(innerRef.current, {
      opacity: 0,
      y: -22,
      duration: 0.5,
      ease: 'power2.in',
    })
      .to(
        topCurtainRef.current,
        { yPercent: -100, duration: 1.05, ease: 'expo.inOut' },
        '-=0.15'
      )
      .to(
        bottomCurtainRef.current,
        { yPercent: 100, duration: 1.05, ease: 'expo.inOut' },
        '<'
      );
  };

  return (
    <div
      ref={rootRef}
      className={`preloader ${exiting ? 'is-exit' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to MemoryBox Studio"
    >
      <div ref={topCurtainRef} className="preloader-curtain preloader-curtain--top" />
      <div ref={bottomCurtainRef} className="preloader-curtain preloader-curtain--bottom" />

      <div ref={innerRef} className="preloader-inner">
        <div className="preloader-logo-wrap">
          <img
            src={BRAND.logo}
            alt="MemoryBox — The Wedding Studio"
            className="preloader-logo"
          />
        </div>

        <p className="preloader-eyebrow">Gwalior · Destination Weddings Across India</p>
        <p className="preloader-tagline">{BRAND.tagline}</p>

        <div className="preloader-progress" aria-hidden="true">
          <div ref={barRef} className="preloader-progress-bar" />
        </div>

        <div className="preloader-actions" style={{ opacity: ready ? 1 : undefined }}>
          <button
            type="button"
            className="preloader-enter"
            onClick={() => handleEnter(true)}
          >
            <Volume2 size={14} strokeWidth={1.5} />
            Enter with Sound
          </button>
          <button
            type="button"
            className="preloader-enter preloader-enter--quiet"
            onClick={() => handleEnter(false)}
          >
            <VolumeX size={13} strokeWidth={1.5} />
            Enter silently
          </button>
        </div>
      </div>
    </div>
  );
}
