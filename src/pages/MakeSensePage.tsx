import { ArrowRight, ChevronLeft, ChevronRight, Layers, Play } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import stadiumPolaroidImg from '../assets/images/american_football_stadium_polaroid_1794689429742.jpg';
import {
  AnalogyArtwork,
  ConceptMiniIcon,
  type MakeSenseConceptId,
} from '../components/make-sense/AnalogyArtwork';
import { FrontOfficeLab, type FrontOfficeMode } from '../components/make-sense/FrontOfficeLab';
import {
  SeeItInActionField,
  type SeeItInActionKind,
} from '../components/make-sense/SeeItInActionField';

interface AnalogyConcept {
  id: MakeSenseConceptId;
  category: string;
  shortLabel: string;
  headline: string;
  explanation: string;
  ctaLabel: string;
  target:
    | { section: 'front-office'; mode: FrontOfficeMode }
    | { section: 'field'; play: SeeItInActionKind };
}

const ANALOGY_CONCEPTS: AnalogyConcept[] = [
  {
    id: 'nfl-draft',
    category: 'NFL DRAFT',
    shortLabel: 'NFL Draft',
    headline: 'Like picking your next roommate — except the decision could cost millions.',
    explanation:
      'Each year, NFL teams select new players (mostly from college) in the Draft. Teams generally pick in reverse order of their previous season’s record, so the teams that struggled most get the first choices.',
    ctaLabel: 'Try It Yourself',
    target: { section: 'front-office', mode: 'draft' },
  },
  {
    id: 'salary-cap',
    category: 'SALARY CAP',
    shortLabel: 'Salary Cap',
    headline:
      'Building a dream team is easy. Paying for everyone? That’s the plot twist.',
    explanation:
      'Every NFL team operates under the same league-wide spending ceiling for player salaries each season. Because no team can exceed the cap, signing one superstar means making careful budget choices across the rest of the roster.',
    ctaLabel: 'Try It Yourself',
    target: { section: 'front-office', mode: 'cap' },
  },
  {
    id: 'trades',
    category: 'TRADES',
    shortLabel: 'Trades',
    headline: 'Swapping roster players for future draft picks.',
    explanation:
      'Teams can trade active players, future Draft picks, or both with another franchise before the league deadline. Contenders often send away Draft picks for proven veterans, while rebuilding teams collect picks to build for tomorrow.',
    ctaLabel: 'Explore Front Office',
    target: { section: 'front-office', mode: 'draft' },
  },
  {
    id: 'play-action',
    category: 'PLAY ACTION',
    shortLabel: 'Play Action',
    headline: 'Faking a run handoff to open a passing lane.',
    explanation:
      'The quarterback pretends to hand the football to a running back before pulling it back to throw. When defenders step toward the fake run, receivers gain open space behind them downfield.',
    ctaLabel: 'See It in Action',
    target: { section: 'field', play: 'play-action' },
  },
  {
    id: 'zone-defense',
    category: 'ZONE DEFENSE',
    shortLabel: 'Zone Defense',
    headline: 'Defending an area of the field instead of one player.',
    explanation:
      'In zone coverage, each defender protects a designated patch of grass and reads the quarterback’s eyes rather than trailing one specific receiver across the entire field.',
    ctaLabel: 'See It in Action',
    target: { section: 'field', play: 'zone-defense' },
  },
  {
    id: 'fourth-down',
    category: 'FOURTH DOWN',
    shortLabel: 'Fourth Down',
    headline: 'The final attempt before possession changes.',
    explanation:
      'An offense gets four downs to gain 10 yards. Reaching 4th down creates a high-stakes choice: risk turning the ball over by going for it, kick a 3-point field goal, or punt the ball deep.',
    ctaLabel: 'See It in Action',
    target: { section: 'field', play: 'fourth-down' },
  },
];

export function MakeSensePage() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [frontOfficeMode, setFrontOfficeMode] = useState<FrontOfficeMode>('draft');
  const [activePlay, setActivePlay] = useState<SeeItInActionKind>('play-action');

  const currentConcept = ANALOGY_CONCEPTS[activeIndex] ?? ANALOGY_CONCEPTS[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? ANALOGY_CONCEPTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= ANALOGY_CONCEPTS.length - 1 ? 0 : prev + 1));
  };

  const handleConceptAction = (concept: AnalogyConcept) => {
    if (concept.target.section === 'front-office') {
      setFrontOfficeMode(concept.target.mode);
      scrollToSection('front-office-lab');
    } else {
      setActivePlay(concept.target.play);
      scrollToSection('see-it-in-action');
    }
  };

  return (
    <div className="bg-[#FAF6F0] text-[#261816] overflow-x-clip">
      {/* SECTION 1: EDITORIAL HERO */}
      <section className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-10 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 relative z-10">
            <div className="flex items-center gap-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5C0E1B]">
                MAKE IT MAKE SENSE
              </p>
              <span aria-hidden="true" className="h-[1px] w-16 bg-[#5C0E1B]/45" />
            </div>

            <div className="mt-3 relative inline-block">
              {/* Hand-drawn Burgundy Spark Marks */}
              <svg
                viewBox="0 0 42 42"
                fill="none"
                aria-hidden="true"
                className="hidden sm:block w-8 h-8 text-[#5C0E1B] absolute -top-5 -right-8"
              >
                <path
                  d="M8 22L18 6M20 26L34 14M25 33L39 29"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>

              <h1 className="leading-[0.88] text-[#5C0E1B]">
                <span className="block font-condensed font-bold uppercase text-[4.1rem] sm:text-[5.5rem] lg:text-[6.2rem] tracking-[-0.02em]">
                  IT&apos;S GIVING...
                </span>
                <span className="mt-1 inline-block relative font-serif italic font-bold text-[3.5rem] sm:text-[4.9rem] lg:text-[5.5rem] tracking-[-0.03em]">
                  FOOTBALL.
                  {/* Hand-drawn Pink Underline */}
                  <svg
                    viewBox="0 0 360 18"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="w-full h-3.5 sm:h-4 mt-1 text-[#F49AA8]"
                  >
                    <path
                      d="M4 11C95 4 240 4 356 12"
                      stroke="currentColor"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
            </div>

            <p className="mt-4 font-serif italic text-lg sm:text-xl text-[#5C0E1B]/90 max-w-md leading-snug">
              The game, explained in ways you didn&apos;t see coming.
            </p>
          </div>

          {/* Right: Tilted Stadium Polaroid over Butter-Yellow Organic Shape */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-4">
            {/* Soft Butter-Yellow Organic Blob */}
            <svg
              viewBox="0 0 420 340"
              fill="none"
              aria-hidden="true"
              className="w-[108%] max-w-[440px] h-auto text-[#F8E8A6]"
            >
              <path
                d="M220 18C314 12 396 68 404 162C412 256 322 324 206 320C90 316 14 252 18 164C22 76 126 24 220 18Z"
                fill="currentColor"
              />
            </svg>

            {/* Tilted Editorial Polaroid Frame */}
            <div className="absolute w-[78%] max-w-[330px] bg-[#FFFDF9] p-2.5 sm:p-3 pb-6 sm:pb-7 rounded-[4px] shadow-[0_22px_45px_-18px_rgba(92,14,27,0.34)] border border-[#5C0E1B]/10 rotate-[4.5deg]">
              <div className="aspect-[4/3] overflow-hidden bg-[#261816]">
                <img
                  src={stadiumPolaroidImg}
                  alt="Warm golden-hour view of a crowded American football stadium with yard lines and yellow goalposts"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Hand-drawn Burgundy Outline Heart Accent */}
            <svg
              viewBox="0 0 44 44"
              fill="none"
              aria-hidden="true"
              className="w-9 h-9 text-[#5C0E1B] absolute bottom-2 right-4 sm:right-6 rotate-[12deg]"
            >
              <path
                d="M22 36C22 36 8 26.5 8 16.8C8 12.2 11.6 9 15.8 9C18.5 9 20.8 10.5 22 12.6C23.2 10.5 25.5 9 28.2 9C32.4 9 36 12.2 36 16.8C36 26.5 22 36 22 36Z"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Two Centered Hero Action Buttons */}
        <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('the-analogies')}
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] min-w-[210px] px-7 py-3 rounded-full bg-[#5C0E1B] hover:bg-[#460913] text-[#FAF6F0] text-sm font-bold shadow-[0_12px_26px_-12px_rgba(92,14,27,0.65)] transition-all cursor-pointer whitespace-nowrap"
          >
            <Layers className="w-4 h-4 stroke-[2]" aria-hidden="true" />
            <span>The Analogies</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('see-it-in-action')}
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] min-w-[210px] px-7 py-3 rounded-full bg-[#FFFDF9] hover:bg-[#F8E8A6]/45 text-[#5C0E1B] border border-[#5C0E1B]/45 text-sm font-bold transition-all cursor-pointer whitespace-nowrap"
          >
            <span className="w-5 h-5 rounded-[4px] border border-[#5C0E1B]/70 inline-flex items-center justify-center">
              <Play className="w-3 h-3 fill-current" aria-hidden="true" />
            </span>
            <span>See It in Action</span>
          </button>
        </div>
      </section>

      {/* SECTION 2: THE ANALOGIES CAROUSEL + MORE CONCEPTS SELECTOR */}
      <section
        id="the-analogies"
        aria-label="Football analogies carousel"
        className="relative max-w-6xl mx-auto px-5 sm:px-8 pb-12 sm:pb-16"
      >
        <div className="relative flex items-center gap-3 sm:gap-5">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous analogy"
            className="hidden sm:flex w-10 h-10 rounded-full bg-[#FAD6DC]/75 hover:bg-[#FAD6DC] text-[#5C0E1B] items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
          </button>

          {/* Main Carousel Container */}
          <div className="flex-1 rounded-[32px] bg-[#FAF1E7] border border-[#5C0E1B]/12 shadow-[0_24px_48px_-32px_rgba(92,14,27,0.24)] px-6 py-8 sm:px-10 sm:py-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 items-center min-h-[280px]">
              {/* Left: Editorial Concept Artwork */}
              <div className="md:col-span-5 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentConcept.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.35, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.35 }}
                    transition={{ duration: 0.24 }}
                    className="w-full flex items-center justify-center"
                  >
                    <AnalogyArtwork id={currentConcept.id} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right: Category Label + Headline + Concise Rule + Action Button */}
              <div className="md:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentConcept.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="inline-block px-4 py-1 rounded-full bg-[#F8E8A6] text-[#5C0E1B] text-[11px] font-bold uppercase tracking-[0.16em]">
                      {currentConcept.category}
                    </span>

                    <h2 className="mt-3.5 font-serif italic font-bold text-[#5C0E1B] text-[1.85rem] sm:text-[2.25rem] leading-[1.1] tracking-[-0.02em]">
                      {currentConcept.headline}
                    </h2>

                    {/* Pink Hand-Drawn Accent Line Under Headline */}
                    <svg
                      viewBox="0 0 280 12"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="w-56 sm:w-64 h-2.5 mt-2.5 text-[#F49AA8]"
                    >
                      <path
                        d="M2 7C92 3 190 4 278 8"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>

                    <p className="mt-3.5 text-sm sm:text-[15px] text-[#3B181C]/90 leading-relaxed max-w-xl">
                      {currentConcept.explanation}
                    </p>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => handleConceptAction(currentConcept)}
                        className="inline-flex items-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-full bg-[#5C0E1B] hover:bg-[#460913] text-[#FAF6F0] text-sm font-bold shadow-[0_10px_22px_-10px_rgba(92,14,27,0.55)] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{currentConcept.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next analogy"
            className="hidden sm:flex w-10 h-10 rounded-full bg-[#FAD6DC]/75 hover:bg-[#FAD6DC] text-[#5C0E1B] items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
          </button>
        </div>

        {/* Pagination Dots + Mobile Arrows */}
        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous analogy"
            className="sm:hidden w-9 h-9 rounded-full bg-[#FAD6DC] text-[#5C0E1B] flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Select analogy slide">
            {ANALOGY_CONCEPTS.map((concept, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={concept.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Show ${concept.shortLabel}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'w-7 bg-[#5C0E1B]'
                      : 'w-2.5 bg-[#FAD6DC] hover:bg-[#E79AA7]'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next analogy"
            className="sm:hidden w-9 h-9 rounded-full bg-[#FAD6DC] text-[#5C0E1B] flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
          </button>
        </div>

        {/* MORE CONCEPTS TO EXPLORE STRIP */}
        <div className="mt-10 pt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-3 relative">
            <div className="relative inline-block">
              <svg
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
                className="w-7 h-7 text-[#5C0E1B] absolute -top-5 -right-7"
              >
                <path
                  d="M7 18L13 5M18 22L28 11M23 28L34 24"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
              <h3 className="font-serif italic font-bold text-[#5C0E1B] text-[1.65rem] leading-[1.08]">
                More Concepts
                <br />
                to Explore
              </h3>
            </div>
          </div>

          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {ANALOGY_CONCEPTS.map((concept, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={concept.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setActiveIndex(idx);
                    scrollToSection('the-analogies');
                  }}
                  className={`rounded-2xl px-3 py-4 flex flex-col items-center justify-center gap-2 text-center transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#FAD6DC] text-[#5C0E1B] border border-[#5C0E1B]/20 shadow-[0_10px_22px_-14px_rgba(92,14,27,0.35)] -translate-y-0.5'
                      : 'bg-[#FFFDF9] text-[#5C0E1B] border border-[#5C0E1B]/12 hover:bg-[#FAF1E7] hover:border-[#5C0E1B]/30'
                  }`}
                >
                  <ConceptMiniIcon id={concept.id} className="w-6 h-6 text-[#5C0E1B]" />
                  <span className="text-[12px] font-semibold leading-tight">
                    {concept.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Soft Blush & Butter Organic Divider Accent */}
      <div aria-hidden="true" className="relative h-6 sm:h-8 overflow-hidden">
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="w-full h-full text-[#FAD6DC]/65"
        >
          <path
            d="M0 32C280 8 520 44 760 20C1020 -4 1240 34 1440 16V48H0V32Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* SECTION 3: INTERACTIVE FRONT OFFICE LAB (NFL DRAFT + SALARY CAP) */}
      <div className="bg-[#FFF9F2] border-t border-[#5C0E1B]/8">
        <FrontOfficeLab mode={frontOfficeMode} onModeChange={setFrontOfficeMode} />
      </div>

      {/* SECTION 4: INTERACTIVE ANIMATED FIELD (PLAY ACTION, ZONE DEFENSE, FOURTH DOWN) */}
      <SeeItInActionField activePlay={activePlay} onPlayChange={setActivePlay} />
    </div>
  );
}
