import React, { useEffect, useState } from 'react';
import { RealisticHeart, RealisticRose } from './RealisticVectors';

interface SceneIntroCalendarProps {
  onNext: () => void;
}

type IntroPhase = 'hello' | 'countdown' | 'calendar' | 'reveal';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// December 2026 starts on Tuesday (index 2) and has 31 days
const DEC_START_OFFSET = 2;
const DEC_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const DIAL_TICKS = Array.from({ length: 12 }, (_, i) => i * 30);

export const SceneIntroCalendar: React.FC<SceneIntroCalendarProps> = ({ onNext }) => {
  const [phase, setPhase] = useState<IntroPhase>('hello');
  const [countdown, setCountdown] = useState<number>(3);
  const [activeDay, setActiveDay] = useState<number>(1);
  const [stoppedOn30, setStoppedOn30] = useState<boolean>(false);

  // Phase 1: Hello animation (no button underneath), then 3s countdown
  useEffect(() => {
    const t = window.setTimeout(() => {
      setPhase('countdown');
    }, 2350);
    return () => window.clearTimeout(t);
  }, []);

  // Phase 2: 3-second countdown (3 -> 2 -> 1 -> calendar)
  useEffect(() => {
    if (phase !== 'countdown') return;
    setCountdown(3);
    const t2 = window.setTimeout(() => setCountdown(2), 1000);
    const t1 = window.setTimeout(() => setCountdown(1), 2000);
    const tDone = window.setTimeout(() => setPhase('calendar'), 3000);
    return () => {
      window.clearTimeout(t2);
      window.clearTimeout(t1);
      window.clearTimeout(tDone);
    };
  }, [phase]);

  // Phase 3: Sweep & zoom across all dates of December, stopping on 30 December
  useEffect(() => {
    if (phase !== 'calendar') return;
    let cancelled = false;
    const timers: number[] = [];
    setActiveDay(1);
    setStoppedOn30(false);

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
    };

    const stepThrough = (day: number) => {
      if (cancelled) return;
      setActiveDay(day);

      if (day === 30) {
        setStoppedOn30(true);
        schedule(() => {
          if (!cancelled) setPhase('reveal');
        }, 1250);
        return;
      }

      // Smooth cinematic acceleration then gentle slow-down approaching 30
      let delay = 82;
      if (day <= 3) delay = 145;
      else if (day <= 20) delay = 62;
      else if (day <= 26) delay = 98;
      else if (day === 27) delay = 155;
      else if (day === 28) delay = 230;
      else if (day === 29) delay = 360;

      schedule(() => stepThrough(day + 1), delay);
    };

    schedule(() => stepThrough(1), 520);
    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [phase]);

  return (
    <section className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-5 py-10">
      {/* Subtle arched romantic halo vignette framing the startup stage */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-[34rem] w-[34rem] -translate-y-1/2 rounded-full blur-[95px] sm:h-[42rem] sm:w-[42rem]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(225, 29, 72, 0.22) 0%, rgba(157, 23, 77, 0.1) 42%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Phases 1 & 2: Elevated luxury Hello screen + 3s jewel countdown dial (no button underneath) */}
      {(phase === 'hello' || phase === 'countdown') && (
        <div className="animate-scene relative flex w-full max-w-xl flex-col items-center rounded-[2.5rem] border border-rose-200/12 bg-gradient-to-b from-[#1a0811]/55 via-[#12050b]/42 to-[#1d0712]/55 px-6 py-12 text-center shadow-[0_30px_100px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,228,230,0.14)] backdrop-blur-md sm:px-14 sm:py-16">
          {/* Delicate rose-gold corner filigree accents */}
          <span
            className="pointer-events-none absolute left-5 top-5 h-7 w-7 rounded-tl-xl border-l border-t border-rose-300/30"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute right-5 top-5 h-7 w-7 rounded-tr-xl border-r border-t border-rose-300/30"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-5 left-5 h-7 w-7 rounded-bl-xl border-b border-l border-rose-300/30"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-5 right-5 h-7 w-7 rounded-br-xl border-b border-r border-rose-300/30"
            aria-hidden="true"
          />

          {/* Layered orbital rose-gold medallion */}
          <div className="relative mb-7 flex h-40 w-40 items-center justify-center sm:h-44 sm:w-44">
            {/* Soft radial crimson glow */}
            <div className="animate-glow-pulse absolute inset-1 rounded-full bg-rose-500/28 blur-2xl" />

            {/* Outer slowly orbiting hairline ring with pearl nodes */}
            <svg
              className="animate-orbit absolute inset-0 h-full w-full"
              viewBox="0 0 180 180"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="90"
                cy="90"
                r="84"
                stroke="url(#orb-grad-1)"
                strokeWidth="0.9"
                strokeDasharray="4 6"
              />
              <circle cx="90" cy="6" r="3" fill="#fecdd3" />
              <circle cx="90" cy="174" r="2.2" fill="#fda4af" opacity="0.8" />
              <defs>
                <linearGradient id="orb-grad-1" x1="0" y1="0" x2="180" y2="180">
                  <stop offset="0%" stopColor="#fde68a" stopOpacity="0.65" />
                  <stop offset="50%" stopColor="#fb7185" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#be123c" stopOpacity="0.25" />
                </linearGradient>
              </defs>
            </svg>

            {/* Inner counter-rotating fine ring */}
            <svg
              className="animate-orbit-reverse absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)]"
              viewBox="0 0 140 140"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="70"
                cy="70"
                r="66"
                stroke="rgba(254, 205, 211, 0.28)"
                strokeWidth="0.8"
              />
              <circle cx="136" cy="70" r="2.4" fill="#fde68a" />
              <circle cx="4" cy="70" r="2.4" fill="#fda4af" />
            </svg>

            {/* Inner velvet glass disc */}
            <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-rose-200/30 bg-gradient-to-br from-[#2d0c1c]/95 via-[#18060f]/95 to-[#280a18]/95 shadow-[inset_0_2px_18px_rgba(251,113,133,0.22),0_0_40px_rgba(225,29,72,0.38)] sm:h-32 sm:w-32">
              <RealisticHeart
                size={68}
                idSuffix="hello-emblem"
                className="animate-heartbeat relative z-10 drop-shadow-[0_0_22px_rgba(244,63,94,0.8)]"
              />
            </div>
          </div>

          {/* Lush gradient romantic calligraphy Hello */}
          <h1
            className="animate-hello font-script bg-gradient-to-b from-[#fff1f2] via-[#ff8aa3] to-[#f43f5e] bg-clip-text px-2 text-7xl leading-[1.15] text-transparent sm:text-8xl md:text-9xl"
            style={{
              filter:
                'drop-shadow(0 0 26px rgba(244, 63, 94, 0.48)) drop-shadow(0 6px 18px rgba(76, 5, 25, 0.65))',
            }}
          >
            Hello
          </h1>

          {/* Ornamental hairline flourish */}
          <div className="mt-4 flex items-center justify-center gap-3.5" aria-hidden="true">
            <span className="h-px w-14 bg-gradient-to-r from-transparent via-amber-200/45 to-rose-300/65 sm:w-20" />
            <span className="h-1.5 w-1.5 rotate-45 bg-rose-200/80 shadow-[0_0_10px_#fda4af]" />
            <span className="h-px w-14 bg-gradient-to-l from-transparent via-amber-200/45 to-rose-300/65 sm:w-20" />
          </div>

          {/* 3-second jewel countdown dial directly below Hello */}
          <div className="mt-8 flex h-28 items-center justify-center">
            {phase === 'countdown' && (
              <div
                key={countdown}
                className="animate-dec30 relative flex h-28 w-28 items-center justify-center"
              >
                <div className="absolute inset-2 rounded-full bg-rose-500/20 blur-xl" />
                <svg className="h-full w-full -rotate-90" viewBox="0 0 112 112" aria-hidden="true">
                  {/* Fine clockwork tick marks */}
                  {DIAL_TICKS.map((deg) => (
                    <line
                      key={deg}
                      x1="56"
                      y1="4"
                      x2="56"
                      y2="9"
                      stroke="rgba(253, 230, 138, 0.38)"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      transform={`rotate(${deg} 56 56)`}
                    />
                  ))}
                  <circle
                    cx="56"
                    cy="56"
                    r="40"
                    fill="rgba(30, 8, 18, 0.78)"
                    stroke="rgba(251, 113, 133, 0.22)"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r="40"
                    fill="none"
                    stroke="url(#cd-grad)"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    strokeDasharray="251.327"
                    style={{
                      animation: 'ringCountdown 0.96s linear forwards',
                    }}
                  />
                  <defs>
                    <linearGradient id="cd-grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#fef08a" />
                      <stop offset="50%" stopColor="#fda4af" />
                      <stop offset="100%" stopColor="#e11d48" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="font-romantic tabular-nums absolute text-5xl font-semibold text-rose-50 drop-shadow-[0_0_18px_rgba(244,63,94,0.8)]">
                  {countdown}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Phase 3: Romantic December Calendar zooming through dates & locking on 30 */}
      {phase === 'calendar' && (
        <div className="animate-scene flex w-full max-w-md flex-col items-center">
          <div className="relative w-full overflow-hidden rounded-[2rem] border border-rose-200/24 bg-gradient-to-b from-[#1a0811]/90 via-[#12060c]/88 to-[#190710]/92 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.7),0_0_65px_rgba(190,18,60,0.28),inset_0_1px_0_rgba(255,228,230,0.16)] backdrop-blur-xl sm:p-8">
            <div className="mb-5 flex items-baseline justify-between border-b border-rose-200/15 pb-4">
              <h2 className="font-script bg-gradient-to-r from-rose-100 via-rose-300 to-amber-100 bg-clip-text text-4xl text-transparent drop-shadow-[0_0_18px_rgba(244,63,94,0.45)] sm:text-5xl">
                December
              </h2>
              <span className="font-romantic tabular-nums text-xl italic tracking-wider text-amber-100/80">
                2026
              </span>
            </div>

            <div className="mb-2 grid grid-cols-7 gap-1 text-center">
              {WEEKDAYS.map((wd) => (
                <span
                  key={wd}
                  className="font-romantic text-xs font-medium tracking-wider text-rose-200/55 sm:text-sm"
                >
                  {wd}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
              {Array.from({ length: DEC_START_OFFSET }).map((_, idx) => (
                <div key={`empty-${idx}`} className="aspect-square" />
              ))}

              {DEC_DAYS.map((day) => {
                const isActive = day === activeDay;
                const isDec30 = day === 30;
                const isLocked = stoppedOn30 && isDec30;
                const isPassed = day < activeDay;

                return (
                  <div
                    key={day}
                    className={`relative flex aspect-square items-center justify-center rounded-xl transition-transform duration-200 ease-out ${
                      isLocked
                        ? 'z-20 scale-150'
                        : isActive
                        ? 'z-10 scale-125 bg-gradient-to-br from-rose-500/35 to-amber-300/15 ring-1 ring-amber-200/55 shadow-[0_0_24px_rgba(244,63,94,0.65)]'
                        : isPassed
                        ? 'opacity-45'
                        : 'opacity-72'
                    }`}
                  >
                    {isLocked && (
                      <RealisticHeart
                        size={54}
                        idSuffix="cal-30"
                        className="animate-heartbeat absolute inset-0 m-auto drop-shadow-[0_0_20px_rgba(244,63,94,0.95)]"
                      />
                    )}
                    <span
                      className={`font-romantic tabular-nums relative z-10 text-base sm:text-lg ${
                        isLocked
                          ? 'font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]'
                          : isActive
                          ? 'font-semibold text-rose-50'
                          : 'text-rose-100/85'
                      }`}
                    >
                      {day}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 text-center">
              <span className="font-romantic text-base italic tracking-wide text-rose-200/80">
                {stoppedOn30 ? 'December 30 — A Very Special Day' : `Finding the special date · Dec ${activeDay}`}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Phase 4: Grand 30 Dec Reveal — Love on background, 30 on top, Birthday wish & Next button */}
      {phase === 'reveal' && (
        <div className="animate-scene flex flex-col items-center text-center">
          <p className="font-romantic animate-text-rise mb-3 text-lg italic tracking-[0.26em] text-amber-100/85 sm:text-xl">
            December
          </p>

          {/* Big Love vector on background with 30 crisp on top + delicate flanking roses */}
          <div className="animate-dec30 relative flex h-60 w-60 items-center justify-center sm:h-72 sm:w-72">
            <div className="animate-glow-pulse absolute inset-4 rounded-full bg-rose-500/38 blur-3xl" />
            <svg
              className="animate-orbit absolute inset-0 h-full w-full opacity-60"
              viewBox="0 0 260 260"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="130"
                cy="130"
                r="122"
                stroke="rgba(253, 230, 138, 0.3)"
                strokeWidth="0.9"
                strokeDasharray="3 8"
              />
            </svg>
            <RealisticRose
              size={44}
              idSuffix="rev-flank-l"
              className="animate-float absolute -left-5 top-1/2 -translate-y-1/2 -rotate-12 opacity-90 sm:-left-10"
            />
            <RealisticRose
              size={44}
              idSuffix="rev-flank-r"
              className="animate-float absolute -right-5 top-1/2 -translate-y-1/2 rotate-12 opacity-90 sm:-right-10"
            />
            <RealisticHeart
              size={240}
              idSuffix="reveal-30"
              className="animate-heartbeat h-[88%] w-[88%] drop-shadow-[0_0_48px_rgba(225,29,72,0.82)]"
            />
            <span
              className="font-romantic tabular-nums absolute -mt-3 text-7xl font-bold tracking-tight text-white sm:-mt-4 sm:text-8xl"
              style={{
                textShadow: '0 6px 24px rgba(76, 5, 25, 0.8), 0 0 20px rgba(255, 241, 242, 0.4)',
              }}
            >
              30
            </span>
          </div>

          <h2
            className="font-script animate-text-rise mt-5 max-w-2xl text-balance bg-gradient-to-b from-[#fff1f2] via-[#fda4af] to-[#fb7185] bg-clip-text px-2 text-5xl leading-[1.2] text-transparent sm:text-6xl md:text-7xl"
            style={{
              animationDelay: '220ms',
              filter: 'drop-shadow(0 0 26px rgba(244, 63, 94, 0.5))',
            }}
          >
            Happy Birthday My Dear Best Friend .!
          </h2>

          <div className="animate-text-rise mt-10" style={{ animationDelay: '520ms' }}>
            <button
              type="button"
              onClick={onNext}
              className="btn-romantic font-romantic inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-10 py-3 text-xl font-semibold tracking-wide text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070307]"
            >
              <span>Next</span>
              <span aria-hidden="true">🫶</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
