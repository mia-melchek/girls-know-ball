import { Heart } from 'lucide-react';
import type { Team } from '../../types/nfl';
import { TEAM_TILE_PALETTES } from './teamIdentityData';

interface TeamTileCardProps {
  team: Team;
  isSelected?: boolean;
  isFavorite?: boolean;
  onSelect: (team: Team) => void;
}

export function TeamTileCard({
  team,
  isSelected = false,
  isFavorite = false,
  onSelect,
}: TeamTileCardProps) {
  const palette = TEAM_TILE_PALETTES[team.code] ?? {
    bg: team.monogramInk,
    swooshPrimary: team.monogramBg,
    swooshAccent: '#FFFFFF',
    ink: '#FAF6F0',
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(team)}
      aria-label={`${team.city} ${team.name} — ${team.conference} ${team.division}${isFavorite ? ', your favorite team' : ''}`}
      className={`group relative w-full overflow-hidden rounded-2xl px-4 py-3.5 text-left transition-all duration-150 cursor-pointer hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-10px_rgba(24,10,12,0.45)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#F8E8A6] ${
        isSelected
          ? 'ring-3 ring-[#F8E8A6] shadow-[0_14px_28px_-10px_rgba(24,10,12,0.5)]'
          : 'shadow-[0_10px_20px_-12px_rgba(24,10,12,0.38)]'
      }`}
      style={{ backgroundColor: palette.bg, color: palette.ink }}
    >
      {/* Painterly Diagonal Secondary-Color Brush Swoosh */}
      <svg
        viewBox="0 0 180 96"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-95 transition-transform duration-200 group-hover:scale-105"
      >
        <path
          d="M52 104C96 86 138 62 184 22V66C150 86 116 98 86 106H52Z"
          fill={palette.swooshPrimary}
          fillOpacity="0.9"
        />
        <path
          d="M78 104C118 90 154 70 186 40V54C162 76 132 94 102 104H78Z"
          fill={palette.swooshAccent}
          fillOpacity="0.82"
        />
      </svg>

      {/* Favorite Heart Indicator */}
      {isFavorite && (
        <span
          aria-hidden="true"
          className="absolute top-2.5 right-2.5 z-10 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#FAF6F0]/90 text-[#5C0E1B] shadow-sm"
        >
          <Heart className="w-3.5 h-3.5 fill-current" />
        </span>
      )}

      {/* Typographic Monogram Code & Nickname */}
      <div className="relative z-10 pr-5">
        <p className="font-serif italic font-bold text-xl sm:text-[1.35rem] leading-none tracking-[-0.02em]">
          {team.code}
        </p>
        <p className="mt-1 font-serif italic text-[13px] sm:text-sm leading-tight opacity-92 truncate">
          {team.name}
        </p>
      </div>
    </button>
  );
}
