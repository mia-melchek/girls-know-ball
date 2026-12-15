import { Link } from 'react-router-dom';
import { SAMPLE_DATA_DISCLAIMER } from '../data/sampleData';

// Preserved links: { label: 'Know the Drama', to: '/drama' }, { label: 'Game Day', to: '/game-day' }
const FOOTER_COLUMNS = [
  {
    heading: 'Editorial',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Learn the Game', to: '/learn' },
      { label: 'Make It Make Sense', to: '/make-it-make-sense' },
    ],
  },
  {
    heading: 'League & HQ',
    links: [
      { label: 'Teams', to: '/teams' },
      { label: 'My Team', to: '/my-team' },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#F2ECE3] border-t border-[#261816]/10 mt-auto">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div className="max-w-sm">
            <Link
              to="/"
              className="font-serif italic font-semibold text-2xl tracking-[-0.02em] text-[#5B1822] inline-block"
            >
              Girls Know Ball
            </Link>
            <p className="mt-2.5 text-sm text-[#6B5B57] leading-relaxed">
              Know the Game. Know the Drama. An editorial guide to football strategy, rivalries, and league storylines.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h2 className="text-xs font-medium tracking-[0.14em] uppercase text-[#6B5B57]">
                  {col.heading}
                </h2>
                <ul className="mt-3.5 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-sm text-[#261816]/85 hover:text-[#5B1822] transition-colors duration-150"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#261816]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6B5B57]">
          <p>© {new Date().getFullYear()} Girls Know Ball. All rights reserved.</p>
          <p>{SAMPLE_DATA_DISCLAIMER}</p>
        </div>
      </div>
    </footer>
  );
}
