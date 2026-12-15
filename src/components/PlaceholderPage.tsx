import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { BrushUnderline } from './BrushUnderline';
import { EditorialButton } from './Button';

interface PlaceholderPageProps {
  kicker: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  icon: ReactNode;
  phaseNote?: string;
  secondaryLink?: {
    label: string;
    to: string;
  };
}

export function PlaceholderPage({
  kicker,
  titlePrefix,
  titleAccent,
  description,
  icon,
  phaseNote = 'This section is queued for the next build phase once the homepage design is approved.',
  secondaryLink,
}: PlaceholderPageProps) {
  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <div className="border-b border-[#261816]/12 pb-12 sm:pb-16">
        <div className="flex items-center gap-3 text-[#6B5B57]">
          <span className="text-xs font-medium tracking-[0.18em] uppercase">{kicker}</span>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h1 className="font-serif italic font-medium text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-[-0.02em] text-[#261816] text-balance">
              {titlePrefix}{' '}
              <span className="relative inline-block text-[#5B1822]">
                {titleAccent}
                <span className="block -mt-1">
                  <BrushUnderline variant="olive" className="w-full h-2.5" />
                </span>
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#6B5B57] leading-relaxed max-w-xl">
              {description}
            </p>
          </div>

          <div className="text-[#5B1822]/85 shrink-0">{icon}</div>
        </div>
      </div>

      <div className="pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <p className="text-sm text-[#6B5B57] max-w-md leading-relaxed">
          {phaseNote}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <EditorialButton to="/" variant="secondary">
            <ArrowLeft className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            <span>Back to Home</span>
          </EditorialButton>

          {secondaryLink && (
            <Link
              to={secondaryLink.to}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-sm font-medium text-[#5B1822] hover:text-[#431018] whitespace-nowrap shrink-0 transition-colors duration-150"
            >
              <span>{secondaryLink.label}</span>
              <ArrowRight className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
