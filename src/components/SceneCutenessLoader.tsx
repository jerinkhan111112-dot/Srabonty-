import React, { useEffect, useState } from 'react';
import { RealisticHeart } from './RealisticVectors';

interface SceneCutenessLoaderProps {
  onComplete: () => void;
}

const TARGET_PERCENT = 99999999999;

export const SceneCutenessLoader: React.FC<SceneCutenessLoaderProps> = ({ onComplete }) => {
  const [percent, setPercent] = useState<number>(0);
  const [barWidth, setBarWidth] = useState<number>(0);
  const [isOverflowing, setIsOverflowing] = useState<boolean>(false);
  const [isDone, setIsDone] = useState<boolean>(false);

  useEffect(() => {
    const start = performance.now();
    let rafId = 0;
    let finishTimeout: number | undefined;

    const totalNormalMs = 2100; // 0% -> 100%
    const totalSurgeMs = 2300; // 100% -> 99999999999%

    const tick = (now: number) => {
      const elapsed = now - start;

      if (elapsed <= totalNormalMs) {
        const t = elapsed / totalNormalMs;
        // Smooth ease-out curve to 100%
        const eased = 1 - Math.pow(1 - t, 2.2);
        const val = Math.min(100, Math.round(eased * 100));
        setPercent(val);
        setBarWidth(val);
        setIsOverflowing(false);
        rafId = requestAnimationFrame(tick);
      } else if (elapsed <= totalNormalMs + totalSurgeMs) {
        const t = (elapsed - totalNormalMs) / totalSurgeMs;
        setIsOverflowing(true);
        setBarWidth(100);
        // Smooth exponential climb from 100 up to 99,999,999,999
        const expVal = Math.round(Math.pow(TARGET_PERCENT / 100, Math.pow(t, 1.35)) * 100);
        setPercent(Math.min(TARGET_PERCENT, expVal));
        rafId = requestAnimationFrame(tick);
      } else {
        setPercent(TARGET_PERCENT);
        setBarWidth(100);
        setIsOverflowing(true);
        setIsDone(true);
        finishTimeout = window.setTimeout(() => {
          onComplete();
        }, 1600);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (finishTimeout) window.clearTimeout(finishTimeout);
    };
  }, [onComplete]);

  return (
    <section className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-5 py-10">
      <div className="animate-scene relative w-full max-w-lg rounded-3xl border border-rose-300/20 bg-[#14070e]/86 px-7 py-10 text-center shadow-[0_28px_90px_rgba(0,0,0,0.72),0_0_70px_rgba(225,29,72,0.22)] backdrop-blur-xl sm:px-10 sm:py-12">
        {/* Soft corner glow behind the card */}
        <div
          className={`pointer-events-none absolute inset-x-10 -top-10 h-20 rounded-full blur-3xl transition-opacity duration-500 ${
            isOverflowing ? 'bg-rose-500/50 opacity-100' : 'bg-rose-500/25 opacity-70'
          }`}
        />

        <div className="relative z-10 flex flex-col items-center">
          <RealisticHeart
            size={36}
            idSuffix="loader-top"
            className={`mb-4 transition-transform duration-300 ${
              isOverflowing ? 'animate-heartbeat scale-115' : 'animate-float'
            }`}
          />

          <p className="font-romantic text-xl italic tracking-wide text-rose-200/85 sm:text-2xl">
            Measuring your cuteness...
          </p>

          {/* Percentage prominently shown ABOVE the loading bar */}
          <div className="mt-4 flex min-h-[3.5rem] items-center justify-center sm:min-h-[4.25rem]">
            <span
              className={`font-romantic tabular-nums font-bold tracking-tight transition-all duration-300 ${
                isOverflowing
                  ? 'text-3xl text-[#ff8aa3] drop-shadow-[0_0_24px_rgba(244,63,94,0.8)] sm:text-4xl'
                  : 'text-5xl text-rose-100 drop-shadow-[0_0_16px_rgba(244,63,94,0.45)] sm:text-6xl'
              }`}
            >
              {percent}%
            </span>
          </div>

          {/* Sleek romantic glowing load bar */}
          <div className="relative mt-5 h-4 w-full overflow-hidden rounded-full border border-rose-200/18 bg-[#280e1a] p-0.5 shadow-inner sm:h-5">
            <div
              className={`relative h-full overflow-hidden rounded-full transition-[width] duration-75 ease-linear ${
                isOverflowing
                  ? 'bg-gradient-to-r from-pink-500 via-rose-400 to-amber-200 shadow-[0_0_26px_rgba(244,63,94,0.9)]'
                  : 'bg-gradient-to-r from-rose-700 via-rose-500 to-pink-300 shadow-[0_0_18px_rgba(244,63,94,0.65)]'
              }`}
              style={{ width: `${barWidth}%` }}
            >
              <div className="animate-shimmer absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
            </div>
          </div>

          {/* Text below loading bar */}
          <div className="mt-6 flex min-h-[4.2rem] flex-col items-center justify-center gap-1.5">
            <p className="font-romantic text-lg italic tracking-wide text-rose-200/80 sm:text-xl">
              Calculating Your Cute ness
            </p>
            <p
              className={`font-romantic text-xl font-semibold tracking-wide transition-all duration-500 sm:text-2xl ${
                isOverflowing
                  ? 'translate-y-0 text-[#ff8aa3] opacity-100 drop-shadow-[0_0_14px_rgba(244,63,94,0.5)]'
                  : 'translate-y-2 text-rose-300/0 opacity-0'
              }`}
            >
              Yourreeee Too Cuteee😭❤️‍🩹
            </p>
          </div>

          {isDone && (
            <button
              type="button"
              onClick={onComplete}
              className="font-romantic animate-text-rise mt-3 text-base italic text-rose-200/80 underline decoration-rose-400/50 underline-offset-4 transition-colors hover:text-white cursor-pointer"
            >
              Opening your surprise...
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
