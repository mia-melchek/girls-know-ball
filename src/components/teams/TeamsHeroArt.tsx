import { Check } from 'lucide-react';

export interface VibePrompt {
  id: string;
  label: string;
  suggestedCodes: string[];
  summary: string;
}

export const VIBE_PROMPTS: VibePrompt[] = [
  {
    id: 'big-city',
    label: 'Big City Energy?',
    suggestedCodes: ['NYG', 'CHI', 'LAR', 'DAL'],
    summary: 'Huge markets, bright primetime lights, and iconic stadium energy.',
  },
  {
    id: 'underdog',
    label: 'Underdog Mentality?',
    suggestedCodes: ['DET', 'BUF', 'CLE', 'CIN'],
    summary: 'Fiercely loyal fanbases built on grit, resilience, and unforgettable rallies.',
  },
  {
    id: 'rivalry',
    label: 'A Historic Rivalry?',
    suggestedCodes: ['GB', 'BAL', 'PHI', 'PIT'],
    summary: 'Centuries-old grudges where every divisional Sunday feels personal.',
  },
  {
    id: 'offense',
    label: 'A High-Powered Offense?',
    suggestedCodes: ['KC', 'MIA', 'SF', 'MIN'],
    summary: 'Explosive plays, creative play-calling, and non-stop highlight reels.',
  },
];

/**
 * Burgundy pennant with X's & O's play diagram over a butter-yellow organic shape
 */
export function TeamsPennantIllustration({
  className = 'w-full max-w-[440px] h-auto',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 460 280"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="pennant-cloth" x1="150" y1="60" x2="365" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D1221" />
          <stop offset="60%" stopColor="#5C0E1B" />
          <stop offset="100%" stopColor="#420812" />
        </linearGradient>
        <linearGradient id="pennant-pole" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7C1D2A" />
          <stop offset="50%" stopColor="#480A14" />
          <stop offset="100%" stopColor="#26040A" />
        </linearGradient>
      </defs>

      {/* Butter-Yellow Organic Shape */}
      <path
        d="M232 34C328 10 426 52 436 124C446 196 364 242 234 252C104 262 20 232 14 166C8 100 136 58 232 34Z"
        fill="#F8E8A6"
      />

      {/* Three Cherry Spark Lines Top-Right */}
      <g stroke="#5C0E1B" strokeWidth="4" strokeLinecap="round">
        <path d="M380 44L394 14" />
        <path d="M394 56L422 30" />
        <path d="M402 72L432 62" />
      </g>

      {/* Soft Shadow Beneath Pennant */}
      <path
        d="M162 72L388 134L142 200Z"
        fill="#3A1A14"
        fillOpacity="0.14"
        transform="translate(4, 10)"
      />

      {/* Angled Burgundy Felt Pennant */}
      <path
        d="M164 62L394 128L142 198Z"
        fill="url(#pennant-cloth)"
      />
      {/* Subtle Felt Stitch Trim */}
      <path
        d="M169 72L374 128L150 189"
        stroke="#FAF6F0"
        strokeOpacity="0.16"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Play Diagram Markings Inside Pennant */}
      <g
        stroke="#FAF6F0"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {/* Two X's */}
        <path d="M214 96L228 110M228 96L214 110" />
        <path d="M244 100L258 114M258 100L244 114" />

        {/* Three O's */}
        <circle cx="192" cy="144" r="8.5" />
        <circle cx="222" cy="141" r="8.5" />
        <circle cx="252" cy="138" r="8.5" />

        {/* Curved Route Arrow */}
        <path d="M270 136C282 132 290 124 294 112" />
        <path d="M284 116L294 110L299 121" />
      </g>

      {/* Flagpole Shaft & Finial */}
      <line
        x1="172"
        y1="32"
        x2="132"
        y2="254"
        stroke="#480A14"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="172" cy="30" r="8.5" fill="#5C0E1B" />
      <circle cx="169.5" cy="27.5" r="2.5" fill="#F8E8A6" fillOpacity="0.45" />
    </svg>
  );
}

interface ClipboardCardProps {
  selectedPromptId: string;
  onSelectPrompt: (prompt: VibePrompt) => void;
}

/**
 * Interactive wooden clipboard with brushed metal clip and selectable vibe prompts
 */
export function InteractiveTeamClipboard({
  selectedPromptId,
  onSelectPrompt,
}: ClipboardCardProps) {
  return (
    <div className="relative mx-auto w-full max-w-[330px] pt-6">
      {/* 3 Cherry Spark Marks Top-Right */}
      <svg
        viewBox="0 0 54 54"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute -right-10 top-6 w-10 h-10 text-[#5C0E1B] z-20"
      >
        <path
          d="M12 40L24 10M24 44L44 18M32 48L50 38"
          stroke="currentColor"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
      </svg>

      {/* Tilted Warm Wood Clipboard Frame */}
      <div className="relative rotate-[5deg] rounded-2xl bg-gradient-to-br from-[#B8734B] via-[#9D5B39] to-[#7B4024] p-3.5 sm:p-4 shadow-[0_24px_46px_-18px_rgba(62,22,12,0.48)] border border-[#5B2E19]/40">
        {/* Realistic Metallic Silver Clip at Top */}
        <div
          aria-hidden="true"
          className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
        >
          <div className="w-7 h-5 rounded-t-full border-[3.5px] border-[#8D8986] bg-[#FAF6F0]/30 shadow-inner" />
          <div className="w-28 h-5 rounded-md bg-gradient-to-b from-[#F4F1EE] via-[#C5BDBA] to-[#8C837F] border border-[#6C6460]/60 shadow-md flex items-center justify-around px-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#68605C]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#68605C]" />
          </div>
        </div>

        {/* Cream Notepad Paper Inside */}
        <div className="relative rounded-xl bg-[#FAF4E8] px-4 pt-6 pb-5 sm:px-5 shadow-inner border border-[#E5D7C3]">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5C0E1B]/70 mb-3">
            Pick a Vibe to Preview Teams
          </p>

          <div className="space-y-2.5">
            {VIBE_PROMPTS.map((prompt) => {
              const isChecked = selectedPromptId === prompt.id;
              return (
                <button
                  key={prompt.id}
                  type="button"
                  onClick={() => onSelectPrompt(prompt)}
                  aria-pressed={isChecked}
                  className={`group w-full flex items-center gap-3 text-left py-1.5 px-2 -mx-2 rounded-lg transition-colors cursor-pointer ${
                    isChecked
                      ? 'bg-[#FAD6DC]/55'
                      : 'hover:bg-[#F3E9D8]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-[4px] border-[1.75px] flex items-center justify-center shrink-0 transition-colors ${
                      isChecked
                        ? 'border-[#5C0E1B] bg-[#5C0E1B] text-[#FAF6F0]'
                        : 'border-[#5C0E1B]/45 bg-[#FFFDF9]'
                    }`}
                  >
                    {isChecked && (
                      <Check className="w-3.5 h-3.5 stroke-[2.8]" aria-hidden="true" />
                    )}
                  </span>

                  <span
                    className={`font-serif italic text-[15px] sm:text-base leading-snug ${
                      isChecked
                        ? 'font-bold text-[#5C0E1B] underline decoration-[#F396A7] underline-offset-4'
                        : 'text-[#3B181C] group-hover:text-[#5C0E1B]'
                    }`}
                  >
                    {prompt.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
