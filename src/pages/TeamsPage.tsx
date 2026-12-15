import { ArrowRight, ChevronDown, Search, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { TeamDetailDrawer } from '../components/teams/TeamDetailDrawer';
import {
  InteractiveTeamClipboard,
  TeamsPennantIllustration,
  VIBE_PROMPTS,
  type VibePrompt,
} from '../components/teams/TeamsHeroArt';
import { TeamTileCard } from '../components/teams/TeamTileCard';
import { useUserPreferences } from '../hooks/useUserPreferences';
import { nflDataService } from '../services/nflDataService';
import type { Conference, Division, Team } from '../types/nfl';

interface RegionBlobConfig {
  id: Division;
  bg: string;
  underlineColor: string;
  blobPath: string;
  hasSparks?: boolean;
}

const REGION_BLOBS: RegionBlobConfig[] = [
  {
    id: 'East',
    bg: '#F8E8A6',
    underlineColor: '#F396A7',
    blobPath:
      'M138 14C208 8 256 48 252 108C248 168 194 206 118 202C42 198 8 156 14 96C20 36 68 20 138 14Z',
    hasSparks: true,
  },
  {
    id: 'North',
    bg: '#FAD6DC',
    underlineColor: '#EA9CA9',
    blobPath:
      'M126 12C200 6 254 44 254 106C254 168 202 204 128 204C54 204 10 162 12 102C14 42 52 18 126 12Z',
  },
  {
    id: 'South',
    bg: '#F8E8A6',
    underlineColor: '#F396A7',
    blobPath:
      'M134 16C206 10 256 54 250 112C244 170 190 206 120 202C50 198 10 154 14 94C18 34 62 22 134 16Z',
  },
  {
    id: 'West',
    bg: '#FAD6DC',
    underlineColor: '#EA9CA9',
    blobPath:
      'M128 14C202 10 254 50 252 108C250 166 196 204 126 202C56 200 10 158 14 98C18 38 54 18 128 14Z',
  },
];

const DIVISION_ORDER: Division[] = ['East', 'North', 'South', 'West'];

export function TeamsPage() {
  const teams = nflDataService.getTeams();
  const [searchParams] = useSearchParams();
  const { favoriteTeam, favoriteTeamCode, setFavoriteTeam } = useUserPreferences();
  const prefersReducedMotion = useReducedMotion();

  const initialSelectedTeam = nflDataService.getTeamByCode(
    searchParams.get('selected')
  );

  const [activeRegion, setActiveRegion] = useState<Division | null>(null);
  const [activeConference, setActiveConference] = useState<Conference | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerTeam, setDrawerTeam] = useState<Team | null>(
    initialSelectedTeam ?? null
  );
  const [selectedPrompt, setSelectedPrompt] = useState<VibePrompt>(VIBE_PROMPTS[0]);

  const regionPanelRef = useRef<HTMLDivElement>(null);
  const conferencePanelRef = useRef<HTMLDivElement>(null);

  const regionGroups = useMemo(() => {
    if (!activeRegion) return null;
    const afc = teams.filter(
      (t) => t.division === activeRegion && t.conference === 'AFC'
    );
    const nfc = teams.filter(
      (t) => t.division === activeRegion && t.conference === 'NFC'
    );
    return { afc, nfc };
  }, [teams, activeRegion]);

  const conferenceGroups = useMemo(() => {
    if (!activeConference) return null;
    return DIVISION_ORDER.map((div) => ({
      division: div,
      teams: teams.filter(
        (t) => t.conference === activeConference && t.division === div
      ),
    }));
  }, [teams, activeConference]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return teams.filter(
      (t) =>
        t.city.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q) ||
        `${t.conference} ${t.division}`.toLowerCase().includes(q)
    );
  }, [teams, searchQuery]);

  const vibeTeams = useMemo(() => {
    return selectedPrompt.suggestedCodes
      .map((code) => nflDataService.getTeamByCode(code))
      .filter((t): t is Team => Boolean(t));
  }, [selectedPrompt]);

  const handleRegionSelect = (division: Division) => {
    if (activeRegion === division) {
      setActiveRegion(null);
      return;
    }
    setActiveRegion(division);
    setActiveConference(null);
    requestAnimationFrame(() => {
      regionPanelRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
    });
  };

  const handleConferenceSelect = (conf: Conference) => {
    if (activeConference === conf) {
      setActiveConference(null);
      return;
    }
    setActiveConference(conf);
    setActiveRegion(null);
    requestAnimationFrame(() => {
      conferencePanelRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
    });
  };

  const handleToggleFavorite = (code: string) => {
    const isFav = favoriteTeamCode?.toUpperCase() === code.toUpperCase();
    setFavoriteTeam(isFav ? null : code);
  };

  return (
    <div className="relative bg-[#FAF6F0] text-[#261816] overflow-x-clip">
      {/* =================================================================== */}
      {/* 1. HERO — THE TEAMS                                                 */}
      {/* =================================================================== */}
      <section
        aria-label="The Teams hero"
        className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-7 sm:pt-10 pb-8 sm:pb-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left: Editorial Kicker, Italic Serif Heading + Blush Underline */}
          <div className="md:col-span-6 relative z-10">
            <div className="flex items-center gap-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5C0E1B]">
                Meet the League
              </p>
              <span
                aria-hidden="true"
                className="h-[1px] w-16 sm:w-20 bg-[#5C0E1B]/40"
              />
            </div>

            <h1 className="mt-3 font-serif italic font-bold text-[#5C0E1B] text-[clamp(3.15rem,6.8vw,4.95rem)] leading-[0.94] tracking-[-0.02em] w-fit">
              The Teams.
              <svg
                viewBox="0 0 240 18"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none block w-[68%] h-3.5 sm:h-4 mt-1 ml-auto mr-1 text-[#F396A7]"
              >
                <path
                  d="M4 11C68 5 174 4 236 11"
                  stroke="currentColor"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
              </svg>
            </h1>

            <p className="mt-3.5 text-base sm:text-[1.06rem] leading-snug text-[#3B181C] max-w-[340px]">
              32 teams. Two conferences. Eight divisions. A whole lot of personality.
            </p>

            {favoriteTeam && (
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
                <span className="font-semibold text-[#5C0E1B]">
                  Your team: {favoriteTeam.city} {favoriteTeam.name}
                </span>
                <span aria-hidden="true" className="text-[#5C0E1B]/35">
                  ·
                </span>
                <Link
                  to="/my-team"
                  className="inline-flex items-center gap-1 font-semibold text-[#5C0E1B] hover:text-[#410812] underline underline-offset-4 decoration-[#F396A7]"
                >
                  <span>My Team HQ</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          {/* Right: Burgundy Play-Diagram Pennant Over Butter-Yellow Organic Blob */}
          <div className="md:col-span-6 flex justify-center md:justify-end">
            <TeamsPennantIllustration className="w-full max-w-[430px] h-auto" />
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. EXPLORE BY DIVISION — BURGUNDY WAVE & 4 INTERACTIVE REGIONS      */}
      {/* =================================================================== */}
      <section
        aria-labelledby="explore-division-heading"
        className="relative bg-[#5C0E1B] text-[#FAF6F0] pt-10 pb-14 sm:pt-12 sm:pb-16"
      >
        {/* Smooth Organic Top Wave */}
        <svg
          viewBox="0 0 1440 58"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-9 sm:-top-12 left-0 w-full h-10 sm:h-14"
        >
          <path
            d="M0 32C280 -8 580 54 920 26C1180 6 1340 16 1440 28V58H0V32Z"
            fill="#5C0E1B"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
          {/* Centered Section Eyebrow */}
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span aria-hidden="true" className="h-[1px] w-14 sm:w-28 bg-[#FAF6F0]/35" />
            <h2
              id="explore-division-heading"
              className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#FAF6F0] text-center"
            >
              Explore by Division
            </h2>
            <span aria-hidden="true" className="h-[1px] w-14 sm:w-28 bg-[#FAF6F0]/35" />
          </div>

          {/* 4 Large Organic Region Blobs (East, North, South, West) */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {REGION_BLOBS.map((region) => {
              const isSelected = activeRegion === region.id;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => handleRegionSelect(region.id)}
                  aria-expanded={isSelected}
                  aria-controls="expanded-region-panel"
                  className={`group relative flex flex-col items-center justify-center aspect-[260/212] px-4 py-6 cursor-pointer transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F8E8A6] ${
                    isSelected
                      ? '-translate-y-1.5 scale-[1.03]'
                      : 'hover:-translate-y-1 hover:scale-[1.02]'
                  }`}
                >
                  {/* 3 Cream Spark Lines Top-Left of East Blob */}
                  {region.hasSparks && (
                    <svg
                      viewBox="0 0 54 54"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none hidden sm:block absolute left-1 -top-3 w-10 h-10 text-[#FAF6F0] z-20"
                    >
                      <path
                        d="M12 40L8 16M25 35L28 8M36 42L48 26"
                        stroke="currentColor"
                        strokeWidth="3.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}

                  {/* Organic Rounded SVG Shape */}
                  <svg
                    viewBox="0 0 264 216"
                    fill="none"
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 w-full h-full transition-all duration-200 ${
                      isSelected
                        ? 'drop-shadow-[0_18px_32px_rgba(24,4,8,0.45)]'
                        : 'drop-shadow-[0_12px_22px_rgba(24,4,8,0.28)]'
                    }`}
                  >
                    <path
                      d={region.blobPath}
                      fill={region.bg}
                      stroke={isSelected ? '#FAF6F0' : 'transparent'}
                      strokeWidth={isSelected ? '5' : '0'}
                    />
                  </svg>

                  {/* Region Label + Curved Underline + Circular Arrow Badge */}
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <span className="font-serif italic font-bold text-[#5C0E1B] text-[2rem] sm:text-[2.6rem] leading-none tracking-[-0.02em]">
                      {region.id}
                    </span>

                    <svg
                      viewBox="0 0 110 10"
                      fill="none"
                      aria-hidden="true"
                      className="w-20 sm:w-24 h-2.5 mt-1.5"
                    >
                      <path
                        d="M4 6C36 2.5 76 2.5 106 6"
                        stroke={region.underlineColor}
                        strokeWidth="3.8"
                        strokeLinecap="round"
                      />
                    </svg>

                    <span
                      className={`mt-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-150 ${
                        isSelected
                          ? 'bg-[#261816] text-[#F8E8A6] rotate-90'
                          : 'bg-[#5C0E1B] text-[#FAF6F0] group-hover:scale-110'
                      }`}
                    >
                      <ArrowRight className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Smoothly Revealed Expanded 8-Team Region Panel */}
          <div ref={regionPanelRef} id="expanded-region-panel">
            <AnimatePresence mode="wait">
              {activeRegion && regionGroups && (
                <motion.div
                  key={activeRegion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-8 rounded-3xl bg-[#430914] border border-[#F6C8CF]/25 p-5 sm:p-8 shadow-[0_24px_48px_-20px_rgba(20,4,7,0.65)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#FAF6F0]/15">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F8E8A6]">
                        {activeRegion} Region · 8 Franchises
                      </p>
                      <h3 className="mt-1 font-serif italic font-bold text-2xl sm:text-3xl text-[#FAF6F0]">
                        AFC {activeRegion} &amp; NFC {activeRegion}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveRegion(null)}
                      aria-label={`Close ${activeRegion} teams`}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full bg-[#FAF6F0]/12 hover:bg-[#FAF6F0]/22 text-[#FAF6F0] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Close {activeRegion}</span>
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Two Clearly Labeled Conference Groups: AFC & NFC */}
                  <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-7">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F6C8CF] mb-3.5">
                        AFC {activeRegion}
                      </p>
                      <div className="grid grid-cols-2 gap-3.5">
                        {regionGroups.afc.map((team) => (
                          <TeamTileCard
                            key={team.code}
                            team={team}
                            isSelected={drawerTeam?.code === team.code}
                            isFavorite={
                              favoriteTeamCode?.toUpperCase() ===
                              team.code.toUpperCase()
                            }
                            onSelect={setDrawerTeam}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F8E8A6] mb-3.5">
                        NFC {activeRegion}
                      </p>
                      <div className="grid grid-cols-2 gap-3.5">
                        {regionGroups.nfc.map((team) => (
                          <TeamTileCard
                            key={team.code}
                            team={team}
                            isSelected={drawerTeam?.code === team.code}
                            isFavorite={
                              favoriteTeamCode?.toUpperCase() ===
                              team.code.toUpperCase()
                            }
                            onSelect={setDrawerTeam}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 text-xs text-[#FAF6F0]/75">
                    Tap any team tile to explore its identity, rivalry spotlight, and save it as My Team.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Smooth Organic Bottom Wave Back to Cream */}
        <svg
          viewBox="0 0 1440 58"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 sm:-bottom-10 left-0 w-full h-9 sm:h-12"
        >
          <path
            d="M0 0H1440V22C1160 54 840 16 480 28C220 36 100 18 0 8V0Z"
            fill="#5C0E1B"
          />
        </svg>
      </section>

      {/* =================================================================== */}
      {/* 3. OR BROWSE BY CONFERENCE + QUICK TEAM SEARCH                      */}
      {/* =================================================================== */}
      <section
        aria-label="Browse by conference or search for a team"
        className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-10 sm:pt-14 sm:pb-12"
      >
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <span aria-hidden="true" className="h-[1px] w-12 sm:w-28 bg-[#5C0E1B]/25" />
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5C0E1B] text-center">
            Or Browse by Conference
          </p>
          <span aria-hidden="true" className="h-[1px] w-12 sm:w-28 bg-[#5C0E1B]/25" />
        </div>

        {/* Two Wide Conference Pill Buttons Matching Reference */}
        <div className="mt-6 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handleConferenceSelect('AFC')}
            aria-expanded={activeConference === 'AFC'}
            className={`group flex items-center justify-between gap-4 rounded-full px-6 py-4 transition-all duration-150 cursor-pointer ${
              activeConference === 'AFC'
                ? 'bg-[#5C0E1B] text-[#FAF6F0] shadow-[0_12px_26px_-10px_rgba(92,14,27,0.48)]'
                : 'bg-[#FFFDF9] text-[#5C0E1B] border border-[#5C0E1B]/25 hover:border-[#5C0E1B] shadow-[0_6px_16px_-10px_rgba(92,14,27,0.16)]'
            }`}
          >
            <div className="flex items-center gap-4 min-w-0 text-left">
              <span className="font-serif italic font-bold text-2xl sm:text-[1.75rem] leading-none shrink-0">
                AFC
              </span>
              <span
                aria-hidden="true"
                className={`w-px h-7 shrink-0 ${
                  activeConference === 'AFC' ? 'bg-[#FAF6F0]/30' : 'bg-[#5C0E1B]/20'
                }`}
              />
              <span className="text-xs sm:text-[13px] font-medium leading-tight opacity-90">
                American
                <br />
                Football Conference
              </span>
            </div>

            <ChevronDown
              className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                activeConference === 'AFC' ? 'rotate-180' : '-rotate-90 group-hover:translate-x-0.5'
              }`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => handleConferenceSelect('NFC')}
            aria-expanded={activeConference === 'NFC'}
            className={`group flex items-center justify-between gap-4 rounded-full px-6 py-4 transition-all duration-150 cursor-pointer ${
              activeConference === 'NFC'
                ? 'bg-[#5C0E1B] text-[#FAF6F0] shadow-[0_12px_26px_-10px_rgba(92,14,27,0.48)]'
                : 'bg-[#FFFDF9] text-[#5C0E1B] border border-[#5C0E1B]/25 hover:border-[#5C0E1B] shadow-[0_6px_16px_-10px_rgba(92,14,27,0.16)]'
            }`}
          >
            <div className="flex items-center gap-4 min-w-0 text-left">
              <span className="font-serif italic font-bold text-2xl sm:text-[1.75rem] leading-none shrink-0">
                NFC
              </span>
              <span
                aria-hidden="true"
                className={`w-px h-7 shrink-0 ${
                  activeConference === 'NFC' ? 'bg-[#FAF6F0]/30' : 'bg-[#5C0E1B]/20'
                }`}
              />
              <span className="text-xs sm:text-[13px] font-medium leading-tight opacity-90">
                National
                <br />
                Football Conference
              </span>
            </div>

            <ChevronDown
              className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                activeConference === 'NFC' ? 'rotate-180' : '-rotate-90 group-hover:translate-x-0.5'
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Optional Quick Team Search */}
        <div className="mt-6 flex justify-center">
          <div className="relative w-full max-w-sm">
            <Search
              className="w-4 h-4 text-[#6B5B57] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Quick find a team (e.g. Bills, Eagles, KC)..."
              aria-label="Quick search for a specific NFL team"
              className="w-full min-h-[42px] pl-10 pr-9 py-2 rounded-full bg-[#FFFDF9] border border-[#5C0E1B]/20 text-sm text-[#261816] placeholder:text-[#6B5B57] focus:outline-none focus:border-[#5C0E1B]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear team search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B5B57] hover:text-[#5C0E1B] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Search Results Strip (Only Shown When Searching) */}
        {searchQuery.trim() !== '' && (
          <div className="mt-6 rounded-3xl bg-[#FFFDF9] border border-[#5C0E1B]/12 p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3 mb-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5C0E1B] tabular-nums">
                {searchResults.length} matching {searchResults.length === 1 ? 'team' : 'teams'}
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-semibold text-[#5C0E1B] hover:underline cursor-pointer"
              >
                Clear search
              </button>
            </div>

            {searchResults.length === 0 ? (
              <p className="text-sm text-[#6B5B57]">
                No NFL franchise matched &ldquo;{searchQuery}&rdquo;. Try a city, nickname, or region above.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {searchResults.map((team) => (
                  <TeamTileCard
                    key={team.code}
                    team={team}
                    isSelected={drawerTeam?.code === team.code}
                    isFavorite={
                      favoriteTeamCode?.toUpperCase() === team.code.toUpperCase()
                    }
                    onSelect={setDrawerTeam}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Expanded Conference Panel (Only Shown When AFC or NFC Selected) */}
        <div ref={conferencePanelRef}>
          <AnimatePresence mode="wait">
            {activeConference && conferenceGroups && (
              <motion.div
                key={activeConference}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 rounded-3xl bg-[#FFFDF9] border border-[#5C0E1B]/15 p-5 sm:p-8 shadow-[0_18px_40px_-20px_rgba(92,14,27,0.2)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#5C0E1B]/12">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5C0E1B]">
                      {activeConference === 'AFC'
                        ? 'American Football Conference'
                        : 'National Football Conference'}
                    </p>
                    <h3 className="mt-1 font-serif italic font-bold text-2xl sm:text-3xl text-[#5C0E1B]">
                      All 16 {activeConference} Franchises
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveConference(null)}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-4 py-1.5 rounded-full bg-[#FAF1E4] hover:bg-[#FAD6DC] text-[#5C0E1B] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Close {activeConference}</span>
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {conferenceGroups.map((group) => (
                    <div key={group.division}>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5C0E1B] mb-3">
                        {activeConference} {group.division}
                      </p>
                      <div className="space-y-3">
                        {group.teams.map((team) => (
                          <TeamTileCard
                            key={team.code}
                            team={team}
                            isSelected={drawerTeam?.code === team.code}
                            isFavorite={
                              favoriteTeamCode?.toUpperCase() ===
                              team.code.toUpperCase()
                            }
                            onSelect={setDrawerTeam}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. FIND YOUR TEAM — BLUSH PINK EDITORIAL SECTION                    */}
      {/* =================================================================== */}
      <section
        aria-labelledby="find-team-heading"
        className="relative pt-14 pb-16 sm:pt-16 sm:pb-20"
      >
        {/* Decorative Olive Curved Accent Line Top-Left */}
        <svg
          viewBox="0 0 180 90"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-0 top-4 w-36 h-20 text-[#9EA570] z-10"
        >
          <path
            d="M-10 72C22 14 114 -4 148 56"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Full-Width Blush-Pink Flowing Wave */}
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full z-0"
        >
          <path
            d="M0 78C260 -4 560 12 880 54C1160 90 1330 22 1440 10V420H0V78Z"
            fill="#FAD6DC"
            fillOpacity="0.88"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-center">
            {/* Left Copy, Clipboard Vibe Preview & Working Team Selection Link */}
            <div className="md:col-span-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5C0E1B]">
                Not Sure Where to Start?
              </p>

              <div className="relative inline-block mt-2">
                <h2
                  id="find-team-heading"
                  className="font-serif italic font-bold text-[#5C0E1B] text-[2.65rem] sm:text-[3.45rem] leading-[0.94] tracking-[-0.02em]"
                >
                  Find
                  <br />
                  <span className="relative inline-block">
                    Your Team.
                    <svg
                      viewBox="0 0 240 16"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none block w-full h-3 mt-1 text-[#F8E8A6]"
                    >
                      <path
                        d="M4 9C70 4 170 4 236 10"
                        stroke="currentColor"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h2>

                <svg
                  viewBox="0 0 54 54"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute -right-12 -top-2 w-10 h-10 text-[#5C0E1B]"
                >
                  <path
                    d="M8 24L28 8M12 34L42 26M10 45L32 48"
                    stroke="currentColor"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <p className="mt-3.5 text-base sm:text-[1.06rem] leading-snug text-[#3B181C] max-w-[360px]">
                Not sure who to root for? Let&apos;s find your football personality.
              </p>

              {/* Interactive Vibe Match Preview Powered by Clipboard Selection */}
              <div className="mt-5 rounded-2xl bg-[#FFFDF9]/85 border border-[#5C0E1B]/12 p-4 max-w-md">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5C0E1B]">
                  {selectedPrompt.label}
                </p>
                <p className="mt-1 text-xs text-[#5E4E4A] leading-relaxed">
                  {selectedPrompt.summary}
                </p>
                <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {vibeTeams.map((team) => (
                    <button
                      key={team.code}
                      type="button"
                      onClick={() => setDrawerTeam(team)}
                      className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-[#FAF6F0] hover:bg-[#F8E8A6] border border-[#5C0E1B]/15 text-xs font-bold text-[#5C0E1B] transition-colors cursor-pointer truncate"
                    >
                      {team.code} · {team.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Working Action Opening Existing Team-Selection Flow (/my-team) */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/my-team"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#5C0E1B] text-[#FAF6F0] hover:bg-[#410812] text-sm font-semibold shadow-[0_10px_22px_-8px_rgba(92,14,27,0.48)] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Choose Your Team</span>
                  <ArrowRight className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right: Interactive Tilted Wooden Clipboard Checklist */}
            <div className="md:col-span-6 flex justify-center md:justify-end">
              <InteractiveTeamClipboard
                selectedPromptId={selectedPrompt.id}
                onSelectPrompt={setSelectedPrompt}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. TEAM DETAILS & PERSONALIZATION SLIDE-OVER DRAWER                 */}
      {/* =================================================================== */}
      <TeamDetailDrawer
        team={drawerTeam}
        isFavorite={Boolean(
          drawerTeam &&
            favoriteTeamCode?.toUpperCase() === drawerTeam.code.toUpperCase()
        )}
        onClose={() => setDrawerTeam(null)}
        onToggleFavorite={handleToggleFavorite}
      />
    </div>
  );
}
