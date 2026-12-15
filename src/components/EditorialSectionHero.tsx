import type { ReactNode } from 'react';
import { useState } from 'react';
import { BrushUnderline } from './BrushUnderline';

interface EditorialSectionHeroProps {
  kicker: string;
  titlePrefix: string;
  titleAccent: string;
  underlineVariant?: 'burgundy' | 'olive';
  description: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  action?: ReactNode;
  decorativeOverlay?: ReactNode;
  accentTint?: string;
}

export function EditorialSectionHero({
  kicker,
  titlePrefix,
  titleAccent,
  underlineVariant = 'burgundy',
  description,
  imageSrc,
  imageAlt,
  imagePosition = 'object-right',
  action,
  decorativeOverlay,
  accentTint,
}: EditorialSectionHeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="relative bg-[#FAF6F0] overflow-hidden border-b border-[#261816]/8">
      <div className="relative max-w-6xl mx-auto min-h-[290px] sm:min-h-[340px] lg:min-h-[370px] flex items-center">
        {/* Background Warm Gradient Fallback */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: accentTint
              ? `linear-gradient(125deg, #FAF6F0 38%, ${accentTint} 100%)`
              : 'linear-gradient(125deg, #FAF6F0 42%, #EDE1D3 100%)',
          }}
        />

        {/* Editorial Right-Side Photography */}
        {!imageError && (
          <img
            src={imageSrc}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={`absolute inset-y-0 right-0 w-full md:w-[68%] h-full object-cover ${imagePosition} select-none`}
          />
        )}

        {/* Seamless Ivory Scrim Blending Photography into Background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FAF6F0] via-[#FAF6F0]/92 sm:via-[#FAF6F0]/80 md:via-[#FAF6F0]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#FAF6F0]/75 via-transparent to-[#FAF6F0]/25 md:hidden"
        />

        {/* Optional Delicate Editorial Diagram Overlay */}
        {decorativeOverlay}

        {/* Foreground Typography */}
        <div className="relative z-10 w-full px-5 sm:px-8 py-11 sm:py-14 lg:py-16">
          <div className="max-w-lg">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B5B57]">
              {kicker}
            </p>

            <h1 className="mt-3 font-serif italic font-medium text-[2.4rem] sm:text-[3.15rem] lg:text-[3.5rem] leading-[1.04] tracking-[-0.02em] text-[#261816] text-balance">
              {titlePrefix}{' '}
              <span className="relative inline-block text-[#5B1822]">
                {titleAccent}
                <span className="block -mt-1.5">
                  <BrushUnderline variant={underlineVariant} className="w-full h-2.5" />
                </span>
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#5E4E4A] leading-relaxed max-w-md">
              {description}
            </p>

            {action && <div className="mt-7">{action}</div>}
          </div>
        </div>
      </div>

      {/* Organic Curved Bottom Edge into Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 -mt-5 sm:-mt-7 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 36"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-5 sm:h-7 block"
        >
          <path
            d="M0 16C340 36 680 2 1040 18C1220 26 1350 22 1440 12V36H0V16Z"
            fill="#FAF6F0"
          />
        </svg>
      </div>
    </section>
  );
}
