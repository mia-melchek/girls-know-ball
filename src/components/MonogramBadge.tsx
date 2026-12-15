import type { Team } from '../types/nfl';

interface MonogramBadgeProps {
  team: Pick<Team, 'code' | 'monogramBg' | 'monogramInk'>;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'w-9 h-9 text-xs rounded-lg',
  md: 'w-12 h-12 text-base rounded-xl',
  lg: 'w-16 h-16 text-xl rounded-xl',
};

export function MonogramBadge({ team, size = 'md' }: MonogramBadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center font-serif italic font-semibold tracking-tight shrink-0 border border-[#261816]/8 ${SIZE_CLASSES[size]}`}
      style={{
        backgroundColor: team.monogramBg,
        color: team.monogramInk,
      }}
      aria-hidden="true"
    >
      {team.code}
    </span>
  );
}
