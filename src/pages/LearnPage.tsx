import { ArrowRight, Check, ChevronDown, Clock } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MakeTheCallSection } from '../components/learn/MakeTheCallSection';
import { VisualComparisonStage } from '../components/learn/VisualComparisonStage';
import {
  DownMarkerIllustration,
  GameFlowLayersIcon,
  GoalpostCategoryIcon,
  HelmetCategoryIcon,
  PenaltyFlagIllustration,
  PlaysDiagramCircleIcon,
  WhistleIllustration,
} from '../components/learn/WhatHappenedObjects';
import { useUserPreferences } from '../hooks/useUserPreferences';
import { nflDataService } from '../services/nflDataService';

type PlaybookTopicId = 'plays' | 'positions' | 'rules' | 'flow';
type TopicFilter = 'all' | PlaybookTopicId;
type TermId = 'false-start' | 'holding' | 'first-down';

interface PlaybookTopic {
  id: PlaybookTopicId;
  label: string;
  lessonIds: string[];
  offsetClass: string;
}

const PLAYBOOK_TOPICS: PlaybookTopic[] = [
  {
    id: 'plays',
    label: 'Plays',
    lessonIds: ['offense', 'defense'],
    offsetClass: 'md:translate-y-4',
  },
  {
    id: 'positions',
    label: 'Positions',
    lessonIds: ['positions'],
    offsetClass: 'md:-translate-y-2',
  },
  {
    id: 'rules',
    label: 'The Rules',
    lessonIds: ['rules-scoring', 'penalties'],
    offsetClass: 'md:-translate-y-7',
  },
  {
    id: 'flow',
    label: 'Game Flow',
    lessonIds: ['football-101', 'downs-yardage', 'game-strategy'],
    offsetClass: 'md:translate-y-2',
  },
];

interface GameTermItem {
  id: TermId;
  title: string;
  shortDesc: string;
  circleBg: string;
  hasSparks?: boolean;
  ruleDetail: string;
  example: string;
  lessonSlug: string;
  lessonTitle: string;
}

const GAME_TERMS: GameTermItem[] = [
  {
    id: 'false-start',
    title: 'False Start',
    shortDesc: 'When the offense moves too early.',
    circleBg: '#F6C8CF',
    ruleDetail:
      'Once offensive players get set in their stance, nobody can flinch, jerk, or step forward before the ball is snapped. Referees blow the whistle immediately and walk the offense back 5 yards.',
    example:
      'Real game example: A loud stadium crowd makes it hard for a tackle to hear the quarterback’s cadence, so he twitches early on 3rd & 2 — turning a short pickup into 3rd & 7.',
    lessonSlug: 'penalties',
    lessonTitle: 'Penalties',
  },
  {
    id: 'holding',
    title: 'Holding',
    shortDesc: 'When a player illegally grabs an opponent.',
    circleBg: '#A5AA82',
    hasSparks: true,
    ruleDetail:
      'Blockers can push inside an opponent’s shoulder pads, but grabbing a jersey, hooking an arm, or pulling down a defender who is not carrying the ball draws a yellow flag — 10 yards on offense, or 5 yards plus an automatic 1st down on defense.',
    example:
      'Real game example: An edge rusher sprints past the tackle toward the quarterback, so the tackle grabs the back of his jersey to slow him down — wiping out a big gain.',
    lessonSlug: 'penalties',
    lessonTitle: 'Penalties',
  },
  {
    id: 'first-down',
    title: 'First Down',
    shortDesc: 'A new set of chances to keep moving the ball.',
    circleBg: '#F6C8CF',
    ruleDetail:
      'The offense gets four tries (downs) to advance at least 10 yards toward the end zone. Crossing the bright orange chain marker resets the count back to 1st & 10.',
    example:
      'Real game example: Facing 3rd & 6 at their own 40, a receiver catches a 9-yard slant route past the 46 — moving the chains and keeping the drive alive.',
    lessonSlug: 'downs-yardage',
    lessonTitle: 'Downs & Yardage',
  },
];

const TOPIC_LABELS: Record<PlaybookTopicId, string> = {
  plays: 'Plays',
  positions: 'Positions',
  rules: 'The Rules',
  flow: 'Game Flow',
};

export function LearnPage() {
  const lessons = nflDataService.getLessons();
  const comparisons = nflDataService.getExplainerComparisons();
  const { completedLessonIds, learningProgress, completedLessons, totalLessons } =
    useUserPreferences();
  const prefersReducedMotion = useReducedMotion();

  const [activeTopicFilter, setActiveTopicFilter] = useState<TopicFilter>('all');
  const [selectedTerm, setSelectedTerm] = useState<TermId | null>(null);
  const [heroDiagramHovered, setHeroDiagramHovered] = useState(false);

  const playbookRef = useRef<HTMLElement>(null);
  const libraryRef = useRef<HTMLElement>(null);

  const completedSet = new Set(completedLessonIds);
  const firstIncomplete = lessons.find((l) => !completedSet.has(l.id)) ?? lessons[0];
  const lastVisited = lessons.find((l) => l.id === learningProgress.lastModuleId);
  const resumeLesson =
    lastVisited && !completedSet.has(lastVisited.id) ? lastVisited : firstIncomplete;
  const hasStarted = completedLessons > 0 || Boolean(learningProgress.lastModuleId);
  const progressPercent =
    totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const handleScrollToTopics = () => {
    playbookRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleTopicClick = (topicId: PlaybookTopicId) => {
    setActiveTopicFilter(topicId);
    libraryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const getTopicForLesson = (lessonId: string): PlaybookTopicId => {
    const match = PLAYBOOK_TOPICS.find((t) => t.lessonIds.includes(lessonId));
    return match ? match.id : 'flow';
  };

  const filteredLessons =
    activeTopicFilter === 'all'
      ? lessons
      : lessons.filter((lesson) => {
          const topic = PLAYBOOK_TOPICS.find((t) => t.id === activeTopicFilter);
          return topic ? topic.lessonIds.includes(lesson.id) : true;
        });

  const activeTermObj = GAME_TERMS.find((t) => t.id === selectedTerm) ?? null;

  return (
    <div className="relative bg-[#FAF6F0] text-[#261816] overflow-x-clip">
      {/* =================================================================== */}
      {/* 1. HERO — LET'S TALK FOOTBALL                                       */}
      {/* =================================================================== */}
      <section
        aria-label="Learn hero"
        className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-7 sm:pt-10 pb-8 sm:pb-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-center">
          {/* Left: Editorial Italic Serif Heading + Blush Underline + CTAs */}
          <div className="md:col-span-6 relative z-20">
            <div className="flex items-center gap-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5C0E1B]">
                Learn
              </p>
              <span
                aria-hidden="true"
                className="h-[1px] w-16 sm:w-20 bg-[#5C0E1B]/40"
              />
            </div>

            <h1 className="mt-3 font-serif italic font-bold text-[#5C0E1B] text-[clamp(3.1rem,6.8vw,4.9rem)] leading-[0.94] tracking-[-0.02em]">
              Let&apos;s Talk
              <span className="block relative w-fit">
                Football.
                {/* Hand-Drawn Pink Brush Underline Beneath "Football." */}
                <svg
                  viewBox="0 0 260 18"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none block w-[88%] h-3.5 sm:h-4 mt-1 ml-2 text-[#F396A7]"
                >
                  <path
                    d="M4 11C68 5 178 3 254 11"
                    stroke="currentColor"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-[1.08rem] leading-snug text-[#3B181C] max-w-[330px]">
              The plays, the rules, the strategy.
              <br />
              Finally, it all makes sense.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={`/learn/${resumeLesson.slug}`}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#5C0E1B] text-[#FAF6F0] hover:bg-[#410812] text-[13.5px] font-semibold shadow-[0_10px_22px_-8px_rgba(92,14,27,0.5)] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={handleScrollToTopics}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#FFFDF9] text-[#5C0E1B] border border-[#5C0E1B]/35 hover:border-[#5C0E1B] hover:bg-[#FAD6DC]/35 text-[13.5px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>See the Topics</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: Blush-Pink Organic Blob with Oversized X/O Play Diagram (No Football Photo) */}
          <div className="md:col-span-6 relative flex items-center justify-center">
            <div
              onMouseEnter={() => setHeroDiagramHovered(true)}
              onMouseLeave={() => setHeroDiagramHovered(false)}
              className="relative w-full max-w-[460px] aspect-[520/360] flex items-center justify-center"
            >
              {/* 3 Cherry Spark Lines Top-Left */}
              <svg
                viewBox="0 0 58 54"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute left-10 top-1 w-11 h-10 text-[#5C0E1B] z-20"
              >
                <path
                  d="M12 42L6 16M25 36L28 8M38 42L52 24"
                  stroke="currentColor"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              </svg>

              {/* Soft Blush-Pink Organic Shape */}
              <svg
                viewBox="0 0 520 360"
                fill="none"
                aria-hidden="true"
                className="w-full h-full drop-shadow-[0_14px_30px_rgba(92,14,27,0.06)]"
              >
                <path
                  d="M276 34C386 6 492 38 506 130C520 222 440 318 296 334C152 350 28 310 18 214C8 118 166 62 276 34Z"
                  fill="#FAD6DC"
                />

                {/* Clean Oversized X's, O's & Sweeping Route Arrow */}
                <g
                  stroke="#5C0E1B"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                >
                  {/* Top Row: 3 Defenders (X) */}
                  <path d="M168 128L190 150M190 128L168 150" />
                  <path d="M242 114L264 136M264 114L242 136" />
                  <path d="M318 100L340 122M340 100L318 122" />

                  {/* Bottom Row: 4 Offensive Players (O) */}
                  <circle cx="152" cy="212" r="17" />
                  <circle cx="222" cy="202" r="17" />
                  <circle cx="292" cy="192" r="17" />
                  <circle cx="360" cy="182" r="17" />

                  {/* Animated Sweeping Route Arrow */}
                  <motion.path
                    d="M245 276C345 245 415 178 408 82"
                    initial={prefersReducedMotion ? false : { pathLength: 0.15, opacity: 0.7 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            scale: heroDiagramHovered ? 1.02 : 1,
                          }
                    }
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <motion.path
                    d="M388 102L407 79L426 102"
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ delay: 0.5, duration: 0.25 }}
                  />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. YOUR PLAYBOOK — EXPLORE THE ESSENTIALS (Blush Flowing Ribbon)    */}
      {/* =================================================================== */}
      <section
        id="your-playbook"
        ref={playbookRef}
        aria-labelledby="playbook-heading"
        className="relative py-12 sm:py-16"
      >
        {/* Full-Width Organic Blush-Pink Flowing Ribbon */}
        <svg
          viewBox="0 0 1440 310"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full z-0"
        >
          <path
            d="M0 54C190 -4 390 4 630 34C870 64 1140 -10 1440 42V256C1240 302 970 286 730 264C450 238 210 296 0 268V54Z"
            fill="#FAD6DC"
            fillOpacity="0.88"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
            {/* Left: Heading + Sparks */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5C0E1B]">
                  Your Playbook
                </p>
                <span
                  aria-hidden="true"
                  className="h-[1px] w-14 bg-[#5C0E1B]/40"
                />
              </div>

              <div className="relative inline-block mt-2">
                <h2
                  id="playbook-heading"
                  className="font-serif italic font-bold text-[#5C0E1B] text-[2.3rem] sm:text-[2.85rem] leading-[0.98] tracking-[-0.02em]"
                >
                  Explore
                  <br />
                  the Essentials.
                </h2>

                <svg
                  viewBox="0 0 54 54"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute -right-12 -top-1 w-9 h-9 text-[#5C0E1B]"
                >
                  <path
                    d="M8 22L28 8M12 32L42 26M10 44L32 48"
                    stroke="currentColor"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <p className="mt-2.5 text-xs font-medium text-[#5C0E1B]/80 tabular-nums">
                {completedLessons} of {totalLessons} lessons completed · Tap a topic to jump in
              </p>
            </div>

            {/* Right: 4 Circular Topics Connected by Smooth Olive-Green Curved Path */}
            <div className="lg:col-span-8 relative py-3">
              {/* Smooth Olive-Green Curved Connecting Path (Desktop) */}
              <svg
                viewBox="0 0 780 210"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none hidden md:block absolute -inset-x-4 -top-6 w-[104%] h-[230px] z-0"
              >
                {/* Connecting wave extending gently toward bottom field & curving right */}
                <path
                  d="M28 205C18 164 46 130 94 114C158 92 224 92 288 108C372 130 462 152 560 128C644 108 724 88 738 20"
                  stroke="#7D864F"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                {/* Curled arrow tip top-right */}
                <path
                  d="M726 30L738 17L750 31"
                  stroke="#7D864F"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Olive node markers along the curved path */}
                <circle cx="48" cy="148" r="7" fill="#7D864F" stroke="#FAF6F0" strokeWidth="2.5" />
                <circle cx="496" cy="136" r="7" fill="#7D864F" stroke="#FAF6F0" strokeWidth="2.5" />
              </svg>

              {/* 4 Circular Topic Elements */}
              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-4 justify-items-center">
                {PLAYBOOK_TOPICS.map((topic) => {
                  const doneCount = topic.lessonIds.filter((id) =>
                    completedSet.has(id)
                  ).length;
                  const allDone = doneCount === topic.lessonIds.length;
                  const isFocused = activeTopicFilter === topic.id;

                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleTopicClick(topic.id)}
                      aria-label={`${topic.label} — ${doneCount} of ${topic.lessonIds.length} lessons completed. Click to view lessons.`}
                      className={`group relative flex flex-col items-center justify-center w-[132px] h-[132px] sm:w-[144px] sm:h-[144px] rounded-full bg-[#FFFDF9] text-[#5C0E1B] shadow-[0_14px_30px_-10px_rgba(92,14,27,0.2)] transition-all duration-200 hover:-translate-y-1.5 hover:scale-[1.03] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5C0E1B] ${
                        topic.offsetClass
                      } ${
                        isFocused
                          ? 'ring-4 ring-[#5C0E1B] bg-[#FFF8EA]'
                          : 'border border-[#5C0E1B]/10'
                      }`}
                    >
                      {/* Existing Learning Progress Badge */}
                      {doneCount > 0 && (
                        <span
                          aria-hidden="true"
                          className={`absolute top-2 right-2 inline-flex items-center justify-center min-w-[24px] h-6 px-1.5 rounded-full text-[10px] font-bold tabular-nums shadow-sm ${
                            allDone
                              ? 'bg-[#6F7B43] text-[#FAF6F0]'
                              : 'bg-[#F8E8A6] text-[#5C0E1B] border border-[#5C0E1B]/20'
                          }`}
                        >
                          {allDone ? (
                            <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                          ) : (
                            `${doneCount}/${topic.lessonIds.length}`
                          )}
                        </span>
                      )}

                      {topic.id === 'plays' && (
                        <PlaysDiagramCircleIcon className="w-10 h-10 mb-1.5 text-[#5C0E1B]" />
                      )}
                      {topic.id === 'positions' && (
                        <HelmetCategoryIcon className="w-9 h-9 mb-1.5 text-[#5C0E1B]" />
                      )}
                      {topic.id === 'rules' && (
                        <GoalpostCategoryIcon className="w-9 h-9 mb-1.5 text-[#5C0E1B]" />
                      )}
                      {topic.id === 'flow' && (
                        <GameFlowLayersIcon className="w-9 h-9 mb-1.5 text-[#5C0E1B]" />
                      )}

                      <span className="text-[14.5px] font-bold tracking-tight whitespace-nowrap">
                        {topic.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. INTERACTIVE FIELD — MAKE THE CALL                                */}
      {/* =================================================================== */}
      <MakeTheCallSection />

      {/* =================================================================== */}
      {/* 4. WAIT… WHAT JUST HAPPENED? — FULL-WIDTH DEEP BURGUNDY SECTION     */}
      {/* =================================================================== */}
      <section
        aria-labelledby="game-terms-heading"
        className="relative bg-[#5C0E1B] text-[#FAF6F0] pt-10 pb-12 sm:pt-12 sm:pb-14 mt-4"
      >
        {/* Subtle Organic Curved Top Edge */}
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 sm:-top-11 left-0 w-full h-9 sm:h-12"
        >
          <path
            d="M0 24C260 54 620 42 980 18C1210 2 1350 4 1440 16V56H0V24Z"
            fill="#5C0E1B"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Heading & Vertical Divider */}
            <div className="lg:col-span-4 flex items-center justify-between gap-5">
              <div>
                <div className="flex items-center gap-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F6C8CF]">
                    Game Terms
                  </p>
                  <span
                    aria-hidden="true"
                    className="h-[1px] w-14 bg-[#F6C8CF]/45"
                  />
                </div>

                <h2
                  id="game-terms-heading"
                  className="mt-2 font-serif italic font-bold text-[#FAF6F0] text-[2.3rem] sm:text-[2.75rem] leading-[0.95] tracking-[-0.02em]"
                >
                  Wait…
                  <br />
                  What Just
                  <br />
                  Happened?
                </h2>
              </div>

              <span
                aria-hidden="true"
                className="hidden lg:block w-px h-32 bg-[#FAF6F0]/25 shrink-0"
              />
            </div>

            {/* Right: 3 Illustrated Terms Side-by-Side */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-5">
              {GAME_TERMS.map((term) => {
                const isSelected = selectedTerm === term.id;
                return (
                  <button
                    key={term.id}
                    type="button"
                    onClick={() =>
                      setSelectedTerm((prev) => (prev === term.id ? null : term.id))
                    }
                    aria-expanded={isSelected}
                    className={`group flex items-center gap-4 text-left rounded-2xl p-2 -m-2 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F8E8A6] ${
                      isSelected ? 'bg-[#450914]/80 ring-1 ring-[#F6C8CF]/40' : 'hover:bg-[#450914]/45'
                    }`}
                  >
                    <div className="relative shrink-0">
                      {term.hasSparks && (
                        <svg
                          viewBox="0 0 42 42"
                          fill="none"
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-3 right-0 w-7 h-7 text-[#FAF6F0] z-20"
                        >
                          <path
                            d="M10 28L12 10M20 30L28 12M28 34L38 24"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}

                      <div
                        className="w-24 h-24 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-[1.04]"
                        style={{ backgroundColor: term.circleBg }}
                      >
                        {term.id === 'false-start' && (
                          <WhistleIllustration className="w-20 h-20" />
                        )}
                        {term.id === 'holding' && (
                          <PenaltyFlagIllustration className="w-20 h-20" />
                        )}
                        {term.id === 'first-down' && (
                          <DownMarkerIllustration className="w-20 h-20" />
                        )}
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-lg font-extrabold text-[#FAF6F0] tracking-tight">
                          {term.title}
                        </h3>
                        <ChevronDown
                          className={`w-4 h-4 text-[#F6C8CF] transition-transform duration-150 shrink-0 ${
                            isSelected ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 text-xs sm:text-[13px] text-[#FAF6F0]/86 leading-snug">
                        {term.shortDesc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Smooth Expanded Term Explanation + Real Football Example */}
          {activeTermObj && (
            <motion.div
              key={activeTermObj.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 rounded-2xl bg-[#430914] border border-[#F6C8CF]/25 px-5 py-5 sm:px-7 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <div className="max-w-3xl space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F8E8A6]">
                  {activeTermObj.title} · Rule Breakdown
                </p>
                <p className="text-sm sm:text-[15px] text-[#FAF6F0]/92 leading-relaxed">
                  {activeTermObj.ruleDetail}
                </p>
                <p className="text-xs sm:text-sm text-[#F6C8CF]/95 leading-relaxed">
                  {activeTermObj.example}
                </p>
              </div>

              <Link
                to={`/learn/${activeTermObj.lessonSlug}`}
                className="inline-flex items-center gap-2 min-h-[40px] px-5 py-2 rounded-full bg-[#F8E8A6] text-[#5C0E1B] hover:bg-[#FAF6F0] text-xs font-bold transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
              >
                <span>Open {activeTermObj.lessonTitle}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. EXTENSIVE COMPARISONS (Preserved Interactive Side-by-Side Stage) */}
      {/* =================================================================== */}
      <section
        aria-label="Side-by-side football rule comparisons"
        className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-16 pb-10"
      >
        <VisualComparisonStage items={comparisons} />
      </section>

      {/* =================================================================== */}
      {/* 6. FULL 8-LESSON LIBRARY & PROGRESS TRACKING                        */}
      {/* =================================================================== */}
      <section
        id="lesson-library"
        ref={libraryRef}
        aria-labelledby="lesson-library-heading"
        className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-16 sm:pb-20"
      >
        <div className="border-t border-[#5C0E1B]/12 pt-10">
          {/* Header + Live Progress Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5C0E1B]">
                  Full Curriculum
                </p>
                <span
                  aria-hidden="true"
                  className="h-[1px] w-14 bg-[#5C0E1B]/35"
                />
              </div>
              <h2
                id="lesson-library-heading"
                className="mt-2 font-serif italic font-bold text-[#5C0E1B] text-3xl sm:text-4xl leading-tight"
              >
                All 8 Interactive Lessons.
              </h2>
            </div>

            {/* Existing Progress Tracking Preserved */}
            <div className="w-full md:w-80">
              <div className="flex items-center justify-between text-xs font-semibold text-[#5C0E1B] mb-2 tabular-nums">
                <span>
                  {hasStarted
                    ? `${completedLessons} of ${totalLessons} completed`
                    : 'Ready to begin'}
                </span>
                <span>{progressPercent}%</span>
              </div>
              <div
                className="w-full h-2.5 rounded-full bg-[#FAD6DC]/75 overflow-hidden"
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Overall curriculum completion"
              >
                <div
                  className="h-full bg-[#5C0E1B] rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Interactive Topic Filter Bar Synced with "Your Playbook" Circles */}
          <div
            role="tablist"
            aria-label="Filter lessons by Playbook topic"
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTopicFilter === 'all'}
              onClick={() => setActiveTopicFilter('all')}
              className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                activeTopicFilter === 'all'
                  ? 'bg-[#5C0E1B] text-[#FAF6F0]'
                  : 'bg-[#FFFDF9] text-[#5C0E1B] border border-[#5C0E1B]/20 hover:border-[#5C0E1B]'
              }`}
            >
              All 8 Lessons
            </button>

            {PLAYBOOK_TOPICS.map((topic) => {
              const isSelected = activeTopicFilter === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTopicFilter(topic.id)}
                  className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#5C0E1B] text-[#FAF6F0]'
                      : 'bg-[#FFFDF9] text-[#5C0E1B] border border-[#5C0E1B]/20 hover:border-[#5C0E1B]'
                  }`}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>

          {/* Editorial Lesson Library Grid */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredLessons.map((lesson) => {
              const isDone = completedSet.has(lesson.id);
              const topicId = getTopicForLesson(lesson.id);
              const topicLabel = TOPIC_LABELS[topicId];

              return (
                <Link
                  key={lesson.id}
                  to={`/learn/${lesson.slug}`}
                  className="group relative flex flex-col justify-between rounded-3xl bg-[#FFFDF9] border border-[#5C0E1B]/12 p-5 sm:p-6 shadow-[0_12px_28px_-16px_rgba(92,14,27,0.16)] hover:-translate-y-1 hover:border-[#5C0E1B]/35 transition-all duration-150"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#5C0E1B]/75 tabular-nums">
                        0{lesson.number} · {topicLabel}
                      </span>

                      {isDone && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#556134]">
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                          <span>Done</span>
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3.5 font-serif italic font-bold text-2xl text-[#5C0E1B] leading-tight group-hover:underline decoration-[#F396A7] underline-offset-4">
                      {lesson.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-[13px] text-[#3B181C]/85 leading-relaxed">
                      {lesson.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#5C0E1B]/10 flex items-center justify-between text-xs font-semibold text-[#5C0E1B]">
                    <span className="inline-flex items-center gap-1.5 text-[#6B5B57] font-medium tabular-nums">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lesson.readTimeMinutes} min · {lesson.quiz.length} Qs</span>
                    </span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <span>{isDone ? 'Review' : 'Start'}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
