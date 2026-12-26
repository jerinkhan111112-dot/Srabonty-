import React, { useEffect, useState } from 'react';
import { RealisticHeart } from './RealisticVectors';

interface SceneJustForYouProps {
  onNext: () => void;
}

const MESSAGES = [
  'You Have World Cutest Smile😩🫶',
  'Youre Very Sweet😩🫢🌺',
  'Happy Birthday Srabonty, May Your Heart Stay Forever Bright 🌺🎂',
  'Every Moment With You Feels Softer & Happier, Srabonty 🥺💖',
  'Always Stay My Favorite Person & Sweetest Best Friend, Srabonty 🫶✨',
];

function splitGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

const TYPED_SEGMENTS = MESSAGES.map((m) => splitGraphemes(m));

const SPARK_OFFSETS = [
  { bx: '-54px', by: '-36px' },
  { bx: '56px', by: '-34px' },
  { bx: '-32px', by: '-48px' },
  { bx: '30px', by: '-50px' },
  { bx: '-66px', by: '8px' },
  { bx: '68px', by: '10px' },
  { bx: '-24px', by: '36px' },
  { bx: '26px', by: '34px' },
];

export const SceneJustForYou: React.FC<SceneJustForYouProps> = ({ onNext }) => {
  // activeBoxIdx: -1 while boxes are still spawning; 0..4 while typing that box; 5 when all done
  const [activeBoxIdx, setActiveBoxIdx] = useState<number>(-1);
  const [typedCounts, setTypedCounts] = useState<number[]>([0, 0, 0, 0, 0]);
  const [burstKeys, setBurstKeys] = useState<Record<number, number>>({});
  const allCompleted = activeBoxIdx >= MESSAGES.length;

  // Step 1: Wait until all 5 boxes finish their staggered spawn animation, then auto-start Box 1
  useEffect(() => {
    const startTimer = window.setTimeout(() => {
      setActiveBoxIdx(0);
      setBurstKeys((prev) => ({ ...prev, 0: 1 }));
    }, 1750);
    return () => window.clearTimeout(startTimer);
  }, []);

  // Step 2: Type out the current active box character-by-character, then auto-reveal the next box
  useEffect(() => {
    if (activeBoxIdx < 0 || activeBoxIdx >= MESSAGES.length) return;

    const total = TYPED_SEGMENTS[activeBoxIdx].length;
    const currentCount = typedCounts[activeBoxIdx];

    if (currentCount < total) {
      const charTimer = window.setTimeout(() => {
        setTypedCounts((prev) => {
          const next = [...prev];
          next[activeBoxIdx] = prev[activeBoxIdx] + 1;
          return next;
        });
      }, 38);
      return () => window.clearTimeout(charTimer);
    }

    // Current box finished typing -> gentle pause, then auto-reveal the box below it
    const nextBoxTimer = window.setTimeout(() => {
      const nextIdx = activeBoxIdx + 1;
      setActiveBoxIdx(nextIdx);
      if (nextIdx < MESSAGES.length) {
        setBurstKeys((prev) => ({ ...prev, [nextIdx]: (prev[nextIdx] ?? 0) + 1 }));
      }
    }, 420);

    return () => window.clearTimeout(nextBoxTimer);
  }, [activeBoxIdx, typedCounts]);

  return (
    <section className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-5 py-12">
      <div className="animate-scene flex w-full max-w-lg flex-col items-center text-center">
        {/* Glowing circular emblem with beating heart vector */}
        <div className="relative mb-5 flex h-24 w-24 items-center justify-center rounded-full border border-rose-300/25 bg-[#1b0912]/85 shadow-[0_0_50px_rgba(225,29,72,0.45)] sm:h-28 sm:w-28">
          <div className="animate-glow-pulse absolute inset-0 rounded-full bg-rose-500/25 blur-xl" />
          <RealisticHeart
            size={48}
            idSuffix="jfy-emblem"
            className="animate-heartbeat relative z-10 drop-shadow-[0_0_16px_rgba(244,63,94,0.75)]"
          />
        </div>

        {/* Heading directly under the heart */}
        <h2
          className="font-script mb-8 text-5xl leading-tight text-rose-100 sm:text-6xl"
          style={{ textShadow: '0 0 24px rgba(244, 63, 94, 0.45)' }}
        >
          Just For You
          <span className="ml-2 inline-block align-middle text-3xl sm:text-4xl" aria-hidden="true">
            😭❤️‍🩹
          </span>
        </h2>

        {/* 5 boxes, 1 box per line, staggered spawn -> auto-reveal sequentially with typing animation */}
        <div className="flex w-full flex-col gap-3.5">
          {MESSAGES.map((message, index) => {
            const isOpen = activeBoxIdx >= index;
            const segments = TYPED_SEGMENTS[index];
            const shownText = segments.slice(0, typedCounts[index]).join('');
            const isTyping = activeBoxIdx === index && typedCounts[index] < segments.length;

            return (
              <div
                key={index}
                aria-label={isOpen ? message : `Heart box ${index + 1}`}
                className={`animate-box-spawn relative flex min-h-[60px] w-full items-center justify-center overflow-hidden rounded-2xl border px-5 py-3.5 transition-all duration-500 ${
                  isOpen
                    ? 'border-rose-300/35 bg-gradient-to-r from-[#210a15]/92 via-[#2b0d1b]/95 to-[#210a15]/92 shadow-[0_10px_30px_rgba(0,0,0,0.45),0_0_24px_rgba(244,63,94,0.22)]'
                    : 'border-rose-200/18 bg-[#24101a]/75 shadow-[0_8px_24px_rgba(0,0,0,0.4)]'
                }`}
                style={{ animationDelay: `${220 + index * 190}ms` }}
              >
                {/* Heart sparkle burst right as each box auto-reveals */}
                {burstKeys[index] && (
                  <span
                    key={burstKeys[index]}
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    {SPARK_OFFSETS.map((off, sIdx) => (
                      <span
                        key={sIdx}
                        className="absolute h-2 w-2 rounded-full bg-rose-300 shadow-[0_0_8px_#fda4af]"
                        style={{
                          animation: 'sparkBurst 620ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
                          ['--bx' as string]: off.bx,
                          ['--by' as string]: off.by,
                        }}
                      />
                    ))}
                  </span>
                )}

                {!isOpen ? (
                  /* Strictly ONLY a centered heart icon before auto-reveal */
                  <RealisticHeart size={26} idSuffix={`box-h-${index}`} />
                ) : (
                  <span className="font-romantic relative z-10 text-lg font-medium leading-snug tracking-wide text-rose-50 sm:text-xl">
                    {shownText}
                    {isTyping && (
                      <span
                        className="animate-cursor ml-0.5 inline-block h-5 w-[2px] align-middle bg-rose-300"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Next button appears ONLY after all 5 boxes finish revealing & typing */}
        <div className="mt-10 flex min-h-[56px] items-center justify-center">
          {allCompleted && (
            <button
              type="button"
              onClick={onNext}
              className="btn-romantic font-romantic animate-text-rise inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-10 py-3 text-xl font-semibold tracking-wide text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070307]"
            >
              <span>Next</span>
              <span aria-hidden="true">🫶</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
