import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Bookmark,
  FileText,
  Layers,
  Users,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MonogramBadge } from '../components/MonogramBadge';
import {
  CURATED_DRAMA_STORIES,
  EDITORIAL_IMAGES,
  type DramaCategory,
} from '../data/editorialShowcaseData';
import { SAMPLE_DATA_DISCLAIMER } from '../data/sampleData';
import { useUserPreferences } from '../hooks/useUserPreferences';
import { nflDataService } from '../services/nflDataService';

type CategoryFilter = 'All' | DramaCategory;

const CATEGORY_TABS: {
  id: CategoryFilter;
  label: string;
  Icon: typeof Layers;
}[] = [
  { id: 'All', label: 'All Stories', Icon: Layers },
  { id: 'Trades', label: 'Trades', Icon: ArrowLeftRight },
  { id: 'Rivalries', label: 'Rivalries', Icon: Zap },
  { id: 'Contracts', label: 'Contracts', Icon: FileText },
  { id: 'Player Moves', label: 'Player Moves', Icon: Users },
];

export function DramaPage() {
  const { savedStoryIds, toggleSavedStory } = useUserPreferences();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [expandedStoryId, setExpandedStoryId] = useState<string | null>(null);

  const filteredStories = useMemo(() => {
    if (activeCategory === 'All') return CURATED_DRAMA_STORIES;
    return CURATED_DRAMA_STORIES.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const safeIndex = carouselIndex < filteredStories.length ? carouselIndex : 0;
  const featuredStory = filteredStories[safeIndex] ?? CURATED_DRAMA_STORIES[0];
  const isBriefingOpen = expandedStoryId === featuredStory.id;
  const isFeaturedSaved = savedStoryIds.includes(featuredStory.id);

  const secondaryStories = useMemo(() => {
    const others = CURATED_DRAMA_STORIES.filter((s) => s.id !== featuredStory.id);
    return others.slice(0, 3);
  }, [featuredStory.id]);

  const handleCategoryChange = (cat: CategoryFilter) => {
    setActiveCategory(cat);
    setCarouselIndex(0);
    setExpandedStoryId(null);
  };

  const handlePrev = () => {
    setExpandedStoryId(null);
    setCarouselIndex((prev) =>
      prev <= 0 ? filteredStories.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setExpandedStoryId(null);
    setCarouselIndex((prev) =>
      prev >= filteredStories.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="bg-[#FAF6F0] text-[#261816]">
      {/* Deep Burgundy Stadium Lights Hero */}
      <section className="relative bg-[#5B1822] text-[#FAF6F0] overflow-hidden">
        <img
          src={EDITORIAL_IMAGES.dramaHero}
          alt="Stadium floodlights glowing against an evening sky"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-65 mix-blend-luminosity select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#5B1822] via-[#5B1822]/85 to-[#B85A3A]/35"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
          <h1 className="leading-[0.96] tracking-[-0.03em] text-[#FAF6F0]">
            <span className="block font-sans font-black text-[3rem] sm:text-[4rem] lg:text-[4.5rem]">
              Know
            </span>
            <span className="block font-serif italic font-semibold text-[2.9rem] sm:text-[3.85rem] lg:text-[4.3rem]">
              the Drama.
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#FAF6F0]/88 max-w-md leading-relaxed">
            Trades, rivalries, contracts, and all the NFL storylines worth knowing.
          </p>
        </div>

        {/* Organic Curved Bottom Transition into Warm Cream */}
        <svg
          viewBox="0 0 1440 44"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="relative z-10 -mt-6 w-full h-7 sm:h-9 block"
        >
          <path
            d="M0 24C420 0 880 42 1440 12V44H0V24Z"
            fill="#FAF6F0"
          />
        </svg>
      </section>

      {/* Main Split: 2/3 Featured Story Carousel + 1/3 Vertical Category Rail */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Featured Story Carousel Banner */}
          <div className="lg:col-span-8 relative rounded-2xl overflow-hidden bg-[#1D110F] min-h-[300px] sm:min-h-[340px] flex items-end shadow-[0_26px_54px_-24px_rgba(38,24,22,0.48)]">
            <AnimatePresence mode="wait">
              <motion.img
                key={featuredStory.id}
                src={featuredStory.image}
                alt={featuredStory.imageAlt}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0.45, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.45 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 w-full h-full object-cover object-center select-none"
              />
            </AnimatePresence>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#170D0B]/92 via-[#170D0B]/60 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#170D0B]/88 via-transparent to-transparent"
            />

            {/* Top Carousel Navigation */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous story"
                className="w-9 h-9 rounded-full bg-[#170D0B]/55 hover:bg-[#5B1822] border border-[#FAF6F0]/30 text-[#FAF6F0] flex items-center justify-center cursor-pointer backdrop-blur-sm transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next story"
                className="w-9 h-9 rounded-full bg-[#170D0B]/55 hover:bg-[#5B1822] border border-[#FAF6F0]/30 text-[#FAF6F0] flex items-center justify-center cursor-pointer backdrop-blur-sm transition-colors"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative z-10 w-full p-6 sm:p-8 flex items-end justify-between gap-4">
              <div className="max-w-lg">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E6D5C4]">
                  Featured Story · {featuredStory.category}
                </p>
                <h2 className="mt-2 font-serif italic font-semibold text-2xl sm:text-[2.35rem] leading-[1.06] text-[#FAF6F0]">
                  {featuredStory.title}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleSavedStory(featuredStory.id)}
                  aria-pressed={isFeaturedSaved}
                  aria-label={isFeaturedSaved ? 'Remove bookmark' : 'Save story'}
                  className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer backdrop-blur-sm transition-colors ${
                    isFeaturedSaved
                      ? 'bg-[#FAF6F0] border-[#FAF6F0] text-[#5B1822]'
                      : 'bg-[#170D0B]/45 border-[#FAF6F0]/35 text-[#FAF6F0] hover:border-[#FAF6F0]'
                  }`}
                >
                  <Bookmark
                    className={`w-4 h-4 ${isFeaturedSaved ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setExpandedStoryId((id) =>
                      id === featuredStory.id ? null : featuredStory.id
                    )
                  }
                  aria-expanded={isBriefingOpen}
                  aria-label={isBriefingOpen ? 'Close story briefing' : 'Read story briefing'}
                  className="w-10 h-10 rounded-full bg-[#FAF6F0]/15 hover:bg-[#5B1822] border border-[#FAF6F0]/40 text-[#FAF6F0] flex items-center justify-center cursor-pointer backdrop-blur-sm transition-colors"
                >
                  <ArrowRight
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isBriefingOpen ? 'rotate-90' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Vertical Category Filter Rail */}
          <div
            role="group"
            aria-label="Filter drama stories by category"
            className="lg:col-span-4 flex flex-col justify-between gap-2.5"
          >
            {CATEGORY_TABS.map(({ id, label, Icon }) => {
              const active = activeCategory === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCategoryChange(id)}
                  className={`w-full min-h-[54px] px-5 py-3 rounded-xl flex items-center gap-3.5 text-left cursor-pointer transition-all duration-150 ${
                    active
                      ? 'bg-[#5B1822] text-[#FAF6F0] shadow-[0_12px_24px_-12px_rgba(91,24,34,0.6)]'
                      : 'bg-[#F2EAE0] hover:bg-[#E9DCCB] text-[#261816]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-[#FAF6F0]' : 'text-[#5B1822]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-serif italic text-lg">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Expandable Story Briefing Drawer */}
        <AnimatePresence>
          {isBriefingOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="mt-6 rounded-2xl bg-[#5B1822] text-[#FAF6F0] p-6 sm:p-8 shadow-xl"
            >
              <p className="text-sm sm:text-base text-[#FAF6F0]/88 leading-relaxed max-w-3xl">
                {featuredStory.deck}
              </p>

              <div className="mt-5 pt-5 border-t border-[#FAF6F0]/15 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E6D5C4]">
                    The Takeaway
                  </p>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-[#FAF6F0] leading-relaxed">
                    {featuredStory.takeaway}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E6D5C4]">
                    Why It Matters on Sunday
                  </p>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-[#FAF6F0]/90 leading-relaxed">
                    {featuredStory.whyItMatters}
                  </p>
                </div>
              </div>

              {featuredStory.teamsInvolved.length > 0 && (
                <div className="mt-5 pt-4 border-t border-[#FAF6F0]/15 flex flex-wrap items-center gap-3">
                  <span className="text-xs text-[#E6D5C4]">Teams in focus:</span>
                  {featuredStory.teamsInvolved.map((code) => {
                    const team = nflDataService.getTeamByCode(code);
                    if (!team) return null;
                    return (
                      <Link
                        key={code}
                        to={`/teams?selected=${code}`}
                        className="inline-flex items-center gap-2 pr-3 rounded-lg bg-[#FAF6F0]/10 hover:bg-[#FAF6F0]/20 transition-colors"
                      >
                        <MonogramBadge team={team} size="sm" />
                        <span className="text-xs font-medium text-[#FAF6F0]">
                          {team.city} {team.name}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Below the Fold: 3-Column Editorial Storyline Strip */}
        <div className="mt-10 pt-8 border-t border-[#261816]/10">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#6B5B57]">
              More Sample Storylines · {savedStoryIds.length} Saved
            </p>
            <p className="text-xs text-[#6B5B57]">{SAMPLE_DATA_DISCLAIMER}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {secondaryStories.map((story) => {
              const isSaved = savedStoryIds.includes(story.id);
              return (
                <div
                  key={story.id}
                  className="group rounded-2xl overflow-hidden bg-[#F2EAE0] flex flex-col justify-between shadow-[0_14px_30px_-22px_rgba(38,24,22,0.28)]"
                >
                  <div className="relative h-40 overflow-hidden bg-[#261816]">
                    <img
                      src={story.image}
                      alt={story.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 select-none"
                    />
                    <button
                      type="button"
                      onClick={() => toggleSavedStory(story.id)}
                      aria-pressed={isSaved}
                      aria-label={isSaved ? 'Remove bookmark' : `Save ${story.title}`}
                      className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer backdrop-blur-sm transition-colors ${
                        isSaved
                          ? 'bg-[#5B1822] text-[#FAF6F0]'
                          : 'bg-[#FAF6F0]/85 text-[#261816] hover:bg-[#5B1822] hover:text-[#FAF6F0]'
                      }`}
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('All');
                      const targetIdx = CURATED_DRAMA_STORIES.findIndex(
                        (s) => s.id === story.id
                      );
                      setCarouselIndex(targetIdx >= 0 ? targetIdx : 0);
                      setExpandedStoryId(story.id);
                      window.scrollTo({ top: 180, behavior: 'smooth' });
                    }}
                    className="p-5 flex items-end justify-between gap-3 text-left cursor-pointer w-full"
                  >
                    <div>
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6B5B57]">
                        {story.category} · {story.readTime}
                      </span>
                      <h3 className="mt-1 font-serif italic font-semibold text-xl leading-snug text-[#261816] group-hover:text-[#5B1822] transition-colors">
                        {story.title}
                      </h3>
                    </div>

                    <span className="w-8 h-8 rounded-full border border-[#261816]/25 text-[#261816] group-hover:bg-[#5B1822] group-hover:border-[#5B1822] group-hover:text-[#FAF6F0] flex items-center justify-center shrink-0 transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
