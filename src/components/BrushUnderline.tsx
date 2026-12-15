interface BrushUnderlineProps {
  variant?: 'olive' | 'burgundy' | 'champagne';
  className?: string;
}

const STROKE_COLORS: Record<NonNullable<BrushUnderlineProps['variant']>, string> = {
  olive: '#9A9D7C',
  burgundy: '#8E2836',
  champagne: '#C8A887',
};

export function BrushUnderline({ variant = 'olive', className = 'w-full h-2.5' }: BrushUnderlineProps) {
  return (
    <svg
      viewBox="0 0 180 12"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 8.5C44 3.5 112 2.2 177 6.8"
        stroke={STROKE_COLORS[variant]}
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  );
}
