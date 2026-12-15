interface LearningProgressBarProps {
  completedCount: number;
  totalCount: number;
}

export function LearningProgressBar({
  completedCount,
  totalCount,
}: LearningProgressBarProps) {
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="border-b border-[#261816]/10 py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-8">
      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#6B5B57] shrink-0">
        Your Progress
      </span>

      <div
        className="flex-1 h-2 bg-[#E9DCCB] rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Course completion progress"
      >
        <div
          className="h-full bg-[#5B1822] rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>

      <span className="text-xs sm:text-sm font-medium text-[#261816] tabular-nums shrink-0">
        {completedCount} of {totalCount} lessons · {percent}%
      </span>
    </div>
  );
}
