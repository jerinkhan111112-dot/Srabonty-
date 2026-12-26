import React, { useMemo } from 'react';
import {
  RealisticBirthdayCake,
  RealisticFlower,
  RealisticGiftBox,
  RealisticHeart,
  RealisticRose,
} from './RealisticVectors';

export type BackdropMode = 'celebration' | 'ambient' | 'hearts';

interface AmbientBackdropProps {
  mode: BackdropMode;
}

interface Star {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
}

interface FallingParticle {
  id: number;
  kind: 'rose' | 'flower' | 'gift' | 'cake' | 'heart';
  left: string;
  size: number;
  duration: string;
  delay: string;
  swayDuration: string;
  swayAmp: string;
  driftX: string;
  rotStart: string;
  rotEnd: string;
  opacity: number;
  blur: number;
  zIndex: number;
}

// Deterministic pseudo-random helper so particles never jump across re-renders
function seeded(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({ mode }) => {
  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: 42 }, (_, i) => ({
      id: i,
      left: `${(seeded(i + 1) * 100).toFixed(2)}%`,
      top: `${(seeded(i + 101) * 100).toFixed(2)}%`,
      size: 1.2 + seeded(i + 201) * 2.2,
      duration: `${(3.2 + seeded(i + 301) * 4.5).toFixed(2)}s`,
      delay: `${(seeded(i + 401) * 5).toFixed(2)}s`,
    }));
  }, []);

  const celebrationItems = useMemo<FallingParticle[]>(() => {
    const kinds: Array<'rose' | 'flower' | 'gift' | 'cake'> = ['rose', 'flower', 'gift', 'cake'];
    return Array.from({ length: 22 }, (_, i) => {
      const r1 = seeded(i * 7 + 11);
      const r2 = seeded(i * 7 + 23);
      const r3 = seeded(i * 7 + 37);
      const r4 = seeded(i * 7 + 53);
      const depth = seeded(i * 7 + 71);
      const size = Math.round(30 + depth * 30);
      return {
        id: i,
        kind: kinds[i % kinds.length],
        left: `${(2 + r1 * 92).toFixed(2)}%`,
        size,
        duration: `${(11 + (1 - depth) * 10 + r2 * 4).toFixed(2)}s`,
        delay: `${(-r3 * 22).toFixed(2)}s`,
        swayDuration: `${(3.4 + r4 * 3.2).toFixed(2)}s`,
        swayAmp: `${Math.round(12 + r2 * 26)}px`,
        driftX: `${Math.round(-28 + r3 * 56)}px`,
        rotStart: `${Math.round(-26 + r1 * 52)}deg`,
        rotEnd: `${Math.round(-45 + r4 * 90)}deg`,
        opacity: Number((0.46 + depth * 0.44).toFixed(2)),
        blur: depth < 0.25 ? 1.2 : 0,
        zIndex: depth > 0.65 ? 2 : 0,
      };
    });
  }, []);

  const heartItems = useMemo<FallingParticle[]>(() => {
    return Array.from({ length: 28 }, (_, i) => {
      const r1 = seeded(i * 11 + 5);
      const r2 = seeded(i * 11 + 19);
      const r3 = seeded(i * 11 + 41);
      const r4 = seeded(i * 11 + 67);
      const depth = seeded(i * 11 + 89);
      const size = Math.round(16 + depth * 32);
      return {
        id: i,
        kind: 'heart',
        left: `${(1 + r1 * 95).toFixed(2)}%`,
        size,
        duration: `${(8.5 + (1 - depth) * 8 + r2 * 3.5).toFixed(2)}s`,
        delay: `${(-r3 * 16).toFixed(2)}s`,
        swayDuration: `${(3 + r4 * 2.8).toFixed(2)}s`,
        swayAmp: `${Math.round(10 + r2 * 24)}px`,
        driftX: `${Math.round(-22 + r3 * 44)}px`,
        rotStart: `${Math.round(-18 + r1 * 36)}deg`,
        rotEnd: `${Math.round(-28 + r4 * 56)}deg`,
        opacity: Number((0.32 + depth * 0.56).toFixed(2)),
        blur: depth < 0.22 ? 1.4 : 0,
        zIndex: depth > 0.7 ? 2 : 0,
      };
    });
  }, []);

  const activeItems =
    mode === 'celebration' ? celebrationItems : mode === 'hearts' ? heartItems : [];

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden select-none" aria-hidden="true">
      {/* Ambient velvet rose glow pools */}
      <div
        className="animate-glow-pulse absolute -bottom-32 left-1/2 h-[34rem] w-[72rem] -translate-x-1/2 rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(225, 29, 72, 0.34) 0%, rgba(136, 19, 55, 0.16) 45%, transparent 72%)',
        }}
      />

      {/* Twinkling background dust stars */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="animate-twinkle absolute rounded-full bg-rose-100/80"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            ['--tw-duration' as string]: star.duration,
            ['--tw-delay' as string]: star.delay,
          }}
        />
      ))}

      {/* Realistic looping falling vector particles */}
      {activeItems.map((item) => (
        <div
          key={`${mode}-${item.id}`}
          className="animate-fall absolute -top-20"
          style={{
            left: item.left,
            zIndex: item.zIndex,
            filter: item.blur > 0 ? `blur(${item.blur}px)` : undefined,
            ['--fall-duration' as string]: item.duration,
            ['--fall-delay' as string]: item.delay,
            ['--drift-x' as string]: item.driftX,
            ['--rot-start' as string]: item.rotStart,
            ['--rot-end' as string]: item.rotEnd,
            ['--item-opacity' as string]: item.opacity,
          }}
        >
          <div
            className="animate-sway"
            style={{
              ['--sway-duration' as string]: item.swayDuration,
              ['--sway-amp' as string]: item.swayAmp,
              ['--fall-delay' as string]: item.delay,
            }}
          >
            {item.kind === 'rose' && (
              <RealisticRose size={item.size} idSuffix={`bg-r-${item.id}`} />
            )}
            {item.kind === 'flower' && (
              <RealisticFlower size={item.size} idSuffix={`bg-f-${item.id}`} />
            )}
            {item.kind === 'gift' && (
              <RealisticGiftBox size={item.size} idSuffix={`bg-g-${item.id}`} />
            )}
            {item.kind === 'cake' && (
              <RealisticBirthdayCake size={item.size} idSuffix={`bg-c-${item.id}`} />
            )}
            {item.kind === 'heart' && (
              <RealisticHeart size={item.size} idSuffix={`bg-h-${item.id}`} />
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
