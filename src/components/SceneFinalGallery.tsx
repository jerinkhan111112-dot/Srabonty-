import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, X } from 'lucide-react';
import { RealisticHeart } from './RealisticVectors';

interface SceneFinalGalleryProps {
  onReplay: () => void;
}

interface PortraitPhoto {
  src: string;
  alt: string;
  objectPosition: string;
  desktopRotate: string;
  desktopOffsetY: string;
  isCenter?: boolean;
}

// Carefully cropped object-position values matched to each photo's composition
const PORTRAITS: PortraitPhoto[] = [
  {
    src: '/assets/aistudio/IMG_5352_195f531c.jpeg',
    alt: 'Srabonty portrait in white and red saree with jasmine flowers',
    objectPosition: '50% 18%',
    desktopRotate: '-7deg',
    desktopOffsetY: 'md:translate-y-6',
  },
  {
    src: '/assets/aistudio/IMG_5361_228afcb4.png',
    alt: 'Srabonty under a blooming pink flower arch with mehndi hand',
    objectPosition: '50% 28%',
    desktopRotate: '-3.5deg',
    desktopOffsetY: 'md:translate-y-2',
  },
  {
    src: '/assets/aistudio/IMG_5360_54965643.png',
    alt: 'Srabonty smiling with a finger heart in a bright yellow flower field',
    objectPosition: '50% 16%',
    desktopRotate: '0deg',
    desktopOffsetY: 'md:-translate-y-3',
    isCenter: true,
  },
  {
    src: '/assets/aistudio/IMG_5359_76272435.png',
    alt: 'Srabonty smiling warmly outdoors in a soft pink saree',
    objectPosition: '50% 20%',
    desktopRotate: '3.5deg',
    desktopOffsetY: 'md:translate-y-2',
  },
  {
    src: '/assets/aistudio/IMG_5358_9ded57ec.png',
    alt: 'Srabonty sitting peacefully in maroon and black attire',
    objectPosition: '50% 24%',
    desktopRotate: '7deg',
    desktopOffsetY: 'md:translate-y-6',
  },
];

export const SceneFinalGallery: React.FC<SceneFinalGalleryProps> = ({ onReplay }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const autoScrollCancelledRef = useRef<boolean>(false);

  // Start at top when entering final page, then after portrait frames settle, very slowly auto-scroll to the bottom
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    autoScrollCancelledRef.current = false;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = 0;
    let virtualY = 0;

    const cancelAutoScroll = () => {
      autoScrollCancelledRef.current = true;
      if (rafId) cancelAnimationFrame(rafId);
    };

    // Respect manual user scroll or touch so we never fight the user
    window.addEventListener('wheel', cancelAutoScroll, { passive: true });
    window.addEventListener('touchstart', cancelAutoScroll, { passive: true });
    window.addEventListener('pointerdown', cancelAutoScroll, { passive: true });

    const startDelay = window.setTimeout(() => {
      if (autoScrollCancelledRef.current) return;
      virtualY = window.scrollY;
      lastTime = performance.now();

      // Very gentle slow cinematic drift (~38 px/sec) that stops softly at the bottom
      const pxPerSecond = 38;

      const step = (now: number) => {
        if (autoScrollCancelledRef.current) return;
        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight
        );

        if (maxScroll <= 4 || virtualY >= maxScroll - 0.5) {
          if (maxScroll > 0) window.scrollTo(0, maxScroll);
          return;
        }

        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;
        virtualY = Math.min(maxScroll, virtualY + pxPerSecond * dt);
        window.scrollTo(0, virtualY);
        rafId = requestAnimationFrame(step);
      };

      rafId = requestAnimationFrame(step);
    }, 1850);

    return () => {
      autoScrollCancelledRef.current = true;
      window.clearTimeout(startDelay);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', cancelAutoScroll);
      window.removeEventListener('touchstart', cancelAutoScroll);
      window.removeEventListener('pointerdown', cancelAutoScroll);
    };
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    autoScrollCancelledRef.current = true;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % PORTRAITS.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + PORTRAITS.length) % PORTRAITS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  return (
    <section className="relative z-10 flex min-h-[125vh] w-full flex-col items-center px-4 pb-20 pt-16 sm:px-6 sm:pt-24 md:pb-28 md:pt-28">
      <div className="animate-scene flex w-full max-w-6xl flex-col items-center text-center">
        {/* Top framed photo gallery — all 5 photos cleanly cropped & set in romantic rose-gold frames */}
        <div className="mb-20 flex w-full flex-wrap items-center justify-center gap-4 sm:gap-5 md:mb-28 md:flex-nowrap md:gap-0 md:-space-x-3">
          {PORTRAITS.map((photo, idx) => (
            <div
              key={photo.src}
              className={`animate-frame-appear relative ${
                photo.isCenter
                  ? 'z-20 w-[46%] max-w-[235px] sm:w-[210px] md:w-[238px]'
                  : 'z-10 w-[44%] max-w-[195px] sm:w-[178px] md:w-[202px]'
              } ${photo.desktopOffsetY} hover:z-30`}
              style={{
                animationDelay: `${160 + idx * 140}ms`,
                ['--frame-rot' as string]: photo.desktopRotate,
                ['--frame-rot-start' as string]: `${parseFloat(photo.desktopRotate) * 1.4}deg`,
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View photo ${idx + 1}: ${photo.alt}`}
                className={`group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-rose-200/30 bg-[#1d0b14]/90 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_28px_rgba(225,29,72,0.25)] transition-transform duration-300 ease-out hover:-translate-y-2 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 ${
                  photo.isCenter
                    ? 'md:scale-[1.06] ring-1 ring-rose-300/40 shadow-[0_24px_60px_rgba(0,0,0,0.75),0_0_40px_rgba(244,63,94,0.38)]'
                    : ''
                }`}
              >
                {/* Inner cropped portrait container */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-gradient-to-br from-rose-950 to-[#14070e]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    style={{ objectPosition: photo.objectPosition }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12040a]/45 via-transparent to-rose-100/5" />
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Main romantic Birthday message below the framed photos */}
        <h1
          className="font-script animate-text-rise max-w-4xl text-balance text-5xl leading-[1.2] text-[#ff8aa3] sm:text-6xl md:text-7xl"
          style={{
            animationDelay: '840ms',
            textShadow: '0 0 32px rgba(244, 63, 94, 0.55), 0 0 64px rgba(190, 18, 60, 0.25)',
          }}
        >
          Happy Birthday My Dear Best Friend
          <span className="ml-2 inline-block align-middle text-4xl sm:text-5xl" aria-hidden="true">
            🌺🥰
          </span>
        </h1>

        {/* Soft decorative hairline divider with centered heart */}
        <div
          className="animate-text-rise my-8 flex items-center justify-center gap-4"
          style={{ animationDelay: '1040ms' }}
        >
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-rose-300/45 sm:w-28" />
          <RealisticHeart size={22} idSuffix="final-divider" className="animate-heartbeat" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-rose-300/45 sm:w-28" />
        </div>

        {/* Sincere apology message */}
        <p
          className="font-romantic animate-text-rise max-w-2xl text-balance text-2xl font-medium italic tracking-wide text-rose-100 sm:text-3xl"
          style={{
            animationDelay: '1200ms',
            textShadow: '0 0 18px rgba(244, 63, 94, 0.35)',
          }}
        >
          &amp; Please I&apos;m Sorry For My Behavior 🥺🥺.
        </p>

        {/* Creator credit */}
        <p
          className="font-romantic animate-text-rise mt-8 text-xl font-semibold tracking-wider text-rose-200/85 sm:text-2xl"
          style={{ animationDelay: '1400ms' }}
        >
          Created By Zishan.😇
        </p>

        {/* Quiet replay button */}
        <div className="animate-text-rise mt-14" style={{ animationDelay: '1600ms' }}>
          <button
            type="button"
            onClick={onReplay}
            className="font-romantic inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-rose-300/30 bg-[#1a0811]/70 px-7 py-2.5 text-lg italic tracking-wide text-rose-100/90 backdrop-blur-md transition-all duration-200 hover:border-rose-300/60 hover:bg-rose-500/20 hover:text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      {/* Fullscreen lightbox preview when tapping any portrait */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060205]/92 p-4 backdrop-blur-md"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Photo preview"
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close preview"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-rose-200/25 bg-[#1b0912]/80 text-rose-100 transition-colors hover:bg-rose-500/25 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex - 1 + PORTRAITS.length) % PORTRAITS.length);
            }}
            aria-label="Previous photo"
            className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full border border-rose-200/25 bg-[#1b0912]/80 text-rose-100 transition-colors hover:bg-rose-500/25 sm:left-6 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="relative max-h-[84vh] max-w-[90vw] overflow-hidden rounded-2xl border border-rose-200/30 bg-[#180710] p-2 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={PORTRAITS[selectedIndex].src}
              alt={PORTRAITS[selectedIndex].alt}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto rounded-xl object-contain"
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % PORTRAITS.length);
            }}
            aria-label="Next photo"
            className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full border border-rose-200/25 bg-[#1b0912]/80 text-rose-100 transition-colors hover:bg-rose-500/25 sm:right-6 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
};
