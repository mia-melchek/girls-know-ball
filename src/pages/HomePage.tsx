import { ArrowDown, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  DramaScallopBadge,
  GameDayMegaphoneIllustration,
  PlaybookDiagramIllustration,
  TeamPennantIllustration,
} from '../components/home/EditorialObjects';
import { ScrollFootballStage } from '../components/home/ScrollFootballStage';
import { useUserPreferences } from '../hooks/useUserPreferences';

export function HomePage() {
  const { favoriteTeam, completedLessons, totalLessons } = useUserPreferences();

  const journeyRef = useRef<HTMLDivElement>(null);
  const heroBallRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const sectionARef = useRef<HTMLElement>(null);
  const sectionBRef = useRef<HTMLElement>(null);
  const sectionCRef = useRef<HTMLElement>(null);
  const bottomCueRef = useRef<HTMLDivElement>(null);
  const senseSectionRef = useRef<HTMLElement>(null);

  const handleScrollToLearn = () => {
    sectionARef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleScrollToSense = () => {
    senseSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      ref={journeyRef}
      className="relative bg-[#FAF6F0] text-[#261816] overflow-x-clip"
    >
      {/* Subtle Blush-Pink Curved Connecting S-Path & Studio-Lit Scroll Football */}
      <ScrollFootballStage
        journeyRef={journeyRef}
        heroBallRef={heroBallRef}
        scrollCueRef={scrollCueRef}
        sectionARef={sectionARef}
        sectionBRef={sectionBRef}
        sectionCRef={sectionCRef}
        bottomCueRef={bottomCueRef}
      />

      {/* =================================================================== */}
      {/* 1. HERO — KNOW THE GAME                                             */}
      {/* =================================================================== */}
      <section
        aria-label="Girls Know Ball hero"
        className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-5 sm:pt-7 pb-3"
      >
        {/* Soft Blush-Pink Organic Oval Behind "THE GAME." */}
        <svg
          viewBox="0 0 540 390"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 right-0 sm:right-2 w-[270px] sm:w-[430px] lg:w-[510px] h-auto z-0"
        >
          <path
            d="M286 20C406 8 518 76 524 182C530 288 438 366 318 372C198 378 44 322 22 222C0 122 166 32 286 20Z"
            fill="#F6C8CF"
            fillOpacity="0.82"
          />
        </svg>

        {/* Hand-Drawn Cherry Spark Lines Top-Right */}
        <svg
          viewBox="0 0 68 58"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute top-2 right-5 lg:right-8 w-11 h-9 text-[#5C0E1B] z-20"
        >
          <path
            d="M14 42L32 10M34 48L58 26"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Eyebrow Kicker + Editorial Line */}
        <div className="relative z-20 flex items-center gap-3 sm:gap-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5C0E1B]">
            YOUR FOOTBALL ERA STARTS HERE.
          </p>
          <span
            aria-hidden="true"
            className="h-[1px] w-10 sm:w-20 bg-[#5C0E1B]/45 shrink-0"
          />
        </div>

        {/* Enormous Condensed Burgundy Headline */}
        <h1 className="relative z-20 mt-2 sm:mt-3 font-condensed font-bold uppercase text-[#5C0E1B] text-[clamp(2.85rem,11.6vw,9.1rem)] leading-[0.84] tracking-[-0.025em] select-none">
          KNOW THE GAME.
        </h1>

        {/* Subtle Olive Curved Ribbon Framing the Right-Side Hero Football */}
        <svg
          viewBox="0 0 760 220"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute right-0 top-[185px] lg:top-[220px] w-[540px] lg:w-[640px] h-auto z-0"
        >
          <path
            d="M190 156C116 146 110 88 214 68C354 42 586 58 648 120C688 160 638 198 518 196"
            stroke="#9FA57A"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

        {/* Lower Hero Composition: Intro & CTAs on Left | Football Inside Pink Shape + Sticker on Right */}
        <div className="relative z-20 mt-4 md:mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-4 items-center">
          {/* Left Copy & Two Prominent CTAs */}
          <div className="md:col-span-5 order-2 md:order-1">
            <p className="text-[0.95rem] sm:text-base leading-snug text-[#3B181C] max-w-[310px]">
              Football, but make it your thing. The plays, the players, and all
              the drama in between.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link
                to="/learn"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#5C0E1B] text-[#FAF6F0] hover:bg-[#410812] text-[13px] font-semibold shadow-[0_8px_18px_-6px_rgba(92,14,27,0.55)] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
              </Link>

              {/* Preserved The Drama shortcut (hidden from homepage) */}
              {false && (
                <Link
                  to="/drama"
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#FAF6F0]/90 text-[#5C0E1B] border border-[#5C0E1B]/40 hover:border-[#5C0E1B] hover:bg-[#F6C8CF]/30 text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Explore the Drama</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>

          {/* Right Composition: Football Centered Inside Pink Shape */}
          <div className="md:col-span-7 order-1 md:order-2 flex items-center justify-end gap-2 sm:gap-4">
            <div className="flex-1 flex justify-end md:justify-center">
              <div
                ref={heroBallRef}
                aria-hidden="true"
                className="w-[245px] sm:w-[320px] md:w-[345px] lg:w-[390px] aspect-[820/520] mt-1 sm:mt-2 pointer-events-none"
              />
            </div>

            {false && (
              <Link
                to="/drama"
                aria-label="Know the Drama — explore league storylines"
                className="group shrink-0 self-end inline-block transition-transform duration-200 hover:scale-[1.04] focus-visible:rounded-full"
              >
                <DramaScallopBadge className="w-28 h-28 sm:w-36 sm:h-36 lg:w-[152px] lg:h-[152px]" />
              </Link>
            )}
          </div>
        </div>

        {/* Integrated Scroll to Explore Cue */}
        <div
          ref={scrollCueRef}
          className="relative z-20 mt-2 sm:mt-3 flex flex-col items-center"
        >
          <button
            type="button"
            onClick={handleScrollToLearn}
            aria-label="Scroll to Learn section"
            className="group inline-flex flex-col items-center gap-1.5 text-[#5C0E1B] cursor-pointer py-1 px-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C0E1B]"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.22em]">
              Scroll to Explore
            </span>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#5C0E1B]/55 bg-[#FAF6F0] group-hover:bg-[#5C0E1B] group-hover:text-[#FAF6F0] transition-colors duration-200">
              <ArrowDown className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
            </span>
          </button>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. SECTION A — START WITH THE GAME (Butter Yellow + Tactics Board)  */}
      {/* =================================================================== */}
      <section
        ref={sectionARef}
        aria-labelledby="home-learn-heading"
        className="relative -mt-1 sm:-mt-2 pt-2 pb-4 sm:pb-6"
      >
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-4 items-center">
            {/* Left: Sweeping Butter-Yellow Organic Blob + Prominent Italic Serif Heading */}
            <div className="md:col-span-6 relative py-10 sm:py-14 px-4 sm:px-10">
              <svg
                viewBox="0 0 680 430"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -left-[24%] -top-2 w-[134%] h-[106%] z-0"
              >
                <path
                  d="M0 32C128 -14 374 18 524 72C636 112 674 172 648 242C618 322 478 394 312 412C146 430 22 394 0 360V32Z"
                  fill="#F8E8A6"
                />
              </svg>

              <div className="relative z-20">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5C0E1B]/85">
                  Learn
                </p>

                <div className="mt-1.5 relative inline-block">
                  <h2
                    id="home-learn-heading"
                    className="font-serif italic font-bold text-[#5C0E1B] text-[2.75rem] sm:text-[3.65rem] lg:text-[4.25rem] leading-[0.92] tracking-[-0.02em]"
                  >
                    Start with
                    <br />
                    the Game
                  </h2>

                  {/* Three Cherry Graphic Rays Beside Heading */}
                  <svg
                    viewBox="0 0 54 54"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute -right-14 top-1 w-10 h-10 text-[#5C0E1B]"
                  >
                    <path
                      d="M8 22L28 8M12 32L42 28M10 44L32 48"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <p className="mt-3.5 text-sm sm:text-[0.98rem] text-[#3B181C]/90 max-w-[270px] leading-snug">
                  The basics, plays, positions, and rules — made simple.
                </p>

                {completedLessons > 0 && (
                  <p className="mt-1.5 text-xs font-semibold text-[#5C0E1B]/80 tabular-nums">
                    {completedLessons} of {totalLessons} lessons completed
                  </p>
                )}

                <div className="mt-5">
                  <Link
                    to="/learn"
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#5C0E1B] text-[#FAF6F0] hover:bg-[#410812] text-[13px] font-semibold shadow-[0_8px_18px_-6px_rgba(92,14,27,0.45)] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Start Learning</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Integrated Hand-Drawn Tactics X's & O's */}
            <div className="md:col-span-6 relative z-20 flex items-center justify-center md:justify-end pr-0 md:pr-6">
              <PlaybookDiagramIllustration className="w-60 sm:w-72 lg:w-[315px] h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. SECTION B — BEYOND THE GAME (Interlocking Blush Megaphone + Cherry) */}
      {/* =================================================================== */}
      <section
        ref={sectionBRef}
        aria-labelledby="home-drama-heading"
        className="relative -mt-5 sm:-mt-10 py-3 sm:py-4"
      >
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-0 items-center">
            {/* Left: Blush Pink Organic Oval + Studio-Shaded Game Day Megaphone */}
            <div className="md:col-span-6 order-2 md:order-1 relative flex items-center justify-center py-2">
              <svg
                viewBox="0 0 540 360"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none w-full max-w-[490px] h-auto z-0"
              >
                <path
                  d="M276 28C414 14 516 86 508 186C500 286 382 344 238 338C94 332 14 274 22 182C30 90 138 42 276 28Z"
                  fill="#F6C8CF"
                  fillOpacity="0.9"
                />
              </svg>

              <GameDayMegaphoneIllustration className="absolute z-20 w-72 sm:w-88 lg:w-[395px] h-auto" />
            </div>

            {/* Right: Overlapping Deep Cherry Shape + Bold Contrasting Headline */}
            <div className="md:col-span-6 order-1 md:order-2 md:-ml-8 relative py-11 sm:py-16 px-7 sm:px-12 md:pl-16">
              <svg
                viewBox="0 0 700 430"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -left-2 -right-[26%] -top-2 w-[130%] h-[105%] z-0"
              >
                <path
                  d="M52 62C184 8 446 -16 700 28V394C516 436 220 422 86 352C-22 296 -18 92 52 62Z"
                  fill="#5C0E1B"
                />
              </svg>

              <div className="relative z-20">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F6C8CF]">
                  The Drama
                </p>

                <h2
                  id="home-drama-heading"
                  className="mt-1.5 font-serif italic font-bold text-[#FAF6F0] text-[2.75rem] sm:text-[3.65rem] lg:text-[4.25rem] leading-[0.92] tracking-[-0.02em]"
                >
                  Beyond
                  <br />
                  the Game
                </h2>

                <p className="mt-3.5 text-sm sm:text-[0.98rem] text-[#FAF6F0]/88 max-w-[270px] leading-snug">
                  Trades, rivalries, storylines, and the moments everyone&apos;s
                  talking about.
                </p>

                {false && (
                  <div className="mt-5">
                    <Link
                      to="/drama"
                      className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#FAF6F0] text-[#5C0E1B] hover:bg-[#F8E8A6] text-[13px] font-semibold shadow-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>Explore the Drama</span>
                      <ArrowRight className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. SECTION C — FIND YOUR TEAM (Cream Typography + Olive Pennant)    */}
      {/* =================================================================== */}
      <section
        ref={sectionCRef}
        aria-labelledby="home-teams-heading"
        className="relative -mt-3 sm:-mt-6 pt-3 pb-4"
      >
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-4 items-center">
            {/* Left: Cream Editorial Copy & Explore Teams CTA */}
            <div className="md:col-span-5 relative z-20 py-4 sm:py-6 md:pl-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5C0E1B]/85">
                Teams
              </p>

              <h2
                id="home-teams-heading"
                className="mt-1.5 font-serif italic font-bold text-[#5C0E1B] text-[2.75rem] sm:text-[3.65rem] lg:text-[4.25rem] leading-[0.92] tracking-[-0.02em]"
              >
                Find
                <br />
                Your Team
              </h2>

              <p className="mt-3.5 text-sm sm:text-[0.98rem] text-[#3B181C]/90 max-w-[275px] leading-snug">
                All 32 franchises, key players, and what makes each one unique.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  to="/teams"
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#5C0E1B] text-[#FAF6F0] hover:bg-[#410812] text-[13px] font-semibold shadow-[0_8px_18px_-6px_rgba(92,14,27,0.45)] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Explore Teams</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                </Link>

                {favoriteTeam && (
                  <Link
                    to="/my-team"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C0E1B] hover:text-[#410812] border-b border-[#5C0E1B]/40 hover:border-[#5C0E1B] py-1 transition-colors"
                  >
                    <span>My Team · {favoriteTeam.code}</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>

            {/* Right: Muted Olive-Green Oval + Felt 32 Teams Pennant */}
            <div className="md:col-span-7 relative flex items-center justify-center py-2">
              <svg
                viewBox="0 0 580 350"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none w-full max-w-[530px] h-auto z-0"
              >
                <path
                  d="M286 24C446 10 564 78 556 184C548 290 412 336 254 330C96 324 12 254 20 156C28 58 126 38 286 24Z"
                  fill="#9FA57A"
                  fillOpacity="0.92"
                />
              </svg>

              <TeamPennantIllustration className="absolute z-20 w-72 sm:w-92 lg:w-[420px] h-auto" />
            </div>
          </div>
        </div>

        {/* Bottom Path Endpoint Circle */}
        <div
          ref={bottomCueRef}
          className="relative z-20 mt-4 sm:mt-6 flex justify-center"
        >
          <button
            type="button"
            onClick={handleScrollToSense}
            aria-label="Scroll to Make It Make Sense"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#5C0E1B]/55 bg-[#FAF6F0] text-[#5C0E1B] hover:bg-[#5C0E1B] hover:text-[#FAF6F0] transition-colors duration-200 cursor-pointer"
          >
            <ArrowDown className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. COMPACT EDITORIAL STRIP — MAKE IT MAKE SENSE & GAME DAY          */}
      {/* =================================================================== */}
      <section
        ref={senseSectionRef}
        aria-label="Make It Make Sense and Game Day"
        className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-14"
      >
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6 py-8 px-6 sm:px-12">
          {/* Organic Butter-Yellow Ribbon Backdrop */}
          <svg
            viewBox="0 0 1120 170"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-0"
          >
            <path
              d="M36 22C280 -4 810 6 1076 26C1116 30 1126 92 1094 138C1062 178 780 166 510 162C230 158 24 166 10 114C-4 62 4 26 36 22Z"
              fill="#F8E8A6"
              fillOpacity="0.62"
            />
          </svg>

          <div className="relative z-20">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5C0E1B]/80">
              Make It Make Sense
            </p>
            <p className="mt-1 font-serif italic font-bold text-2xl sm:text-[1.85rem] text-[#5C0E1B] leading-snug">
              &ldquo;A Blitz is like a group project where everyone shows up at
              your desk at once.&rdquo;
            </p>
          </div>

          <div className="relative z-20 flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/make-it-make-sense"
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#5C0E1B] text-[#FAF6F0] hover:bg-[#410812] text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap"
            >
              <span>See More Analogies</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
            </Link>
            {false && (
              <Link
                to="/game-day"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#FAF6F0] text-[#5C0E1B] border border-[#5C0E1B]/35 hover:border-[#5C0E1B] text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap"
              >
                <span>Game Day Guide</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
