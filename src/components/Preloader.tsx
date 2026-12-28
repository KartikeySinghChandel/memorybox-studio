import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';

interface PreloaderProps {
  onEnter: (withSound: boolean) => void;
}

export function Preloader({ onEnter }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    document.body.classList.add('is-locked');
    const vid = videoRef.current;
    if (vid) {
      vid.play().catch(() => {
        // Fallback silently if browser blocks autoplay
      });
    }

    const ctx = gsap.context(() => {
      gsap.from('.video-preloader-actions', {
        y: 16,
        opacity: 0,
        duration: 0.9,
        delay: 0.45,
        ease: 'power3.out',
      });
    }, rootRef);

    return () => {
      ctx.revert();
      document.body.classList.remove('is-locked');
    };
  }, []);

  const handleEnter = (withSound: boolean) => {
    if (exiting) return;
    setExiting(true);

    gsap.to(rootRef.current, {
      opacity: 0,
      scale: 1.02,
      duration: 0.85,
      ease: 'power3.inOut',
      onComplete: () => {
        document.body.classList.remove('is-locked');
        onEnter(withSound);
      },
    });
  };

  return (
    <div
      ref={rootRef}
      className="video-preloader"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to MemoryBox Studio"
    >
      <video
        ref={videoRef}
        className="video-preloader-media"
        src="/videos/loading.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={() => handleEnter(false)}
      />

      <div className="video-preloader-scrim" aria-hidden="true" />

      <div className="video-preloader-actions">
        <button
          type="button"
          className="video-preloader-btn video-preloader-btn--primary"
          onClick={() => handleEnter(true)}
        >
          <Volume2 size={14} strokeWidth={1.5} />
          Enter with Sound
        </button>
        <button
          type="button"
          className="video-preloader-btn"
          onClick={() => handleEnter(false)}
        >
          <VolumeX size={14} strokeWidth={1.5} />
          Enter Studio
        </button>
      </div>
    </div>
  );
}
