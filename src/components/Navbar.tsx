import { Heart, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useUserPreferences } from '../hooks/useUserPreferences';

// Preserved routes for future navigation re-enablement:
// { label: 'The Drama', to: '/drama' },
// { label: 'Game Day', to: '/game-day' },
const NAV_LINKS = [
  { label: 'Learn', to: '/learn' },
  { label: 'Teams', to: '/teams' },
  { label: 'Make It Make Sense', to: '/make-it-make-sense' },
] as const;

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { favoriteTeam } = useUserPreferences();
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6F0]/95 backdrop-blur-sm border-b border-[#261816]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="font-serif italic font-semibold text-2xl tracking-[-0.02em] text-[#5B1822] whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity duration-150"
        >
          Girls Know Ball
        </Link>

        {/* Zone 2: Primary Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#5B1822] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#5B1822]'
                    : 'text-[#6B5B57] hover:text-[#261816]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <NavLink
            to="/my-team"
            className={({ isActive }) =>
              `hidden sm:inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full text-sm font-medium whitespace-nowrap shrink-0 border transition-all duration-150 ${
                isActive
                  ? 'bg-[#5B1822] text-[#FAF6F0] border-[#5B1822]'
                  : 'bg-[#FFFDF9] text-[#261816] border-[#261816]/15 hover:border-[#5B1822] hover:text-[#5B1822]'
              }`
            }
          >
            <Heart className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
            <span>{favoriteTeam ? `My Team · ${favoriteTeam.code}` : 'My Team'}</span>
          </NavLink>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#261816] hover:bg-[#F2ECE3] transition-colors duration-150 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#FAF6F0] border-t border-[#261816]/10 px-5 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#261816]/8">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `flex items-center justify-between min-h-[46px] py-2 text-base font-medium transition-colors ${
                    isActive ? 'text-[#5B1822]' : 'text-[#261816]'
                  }`
                }
              >
                <span>Home</span>
              </NavLink>
            </li>
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between min-h-[46px] py-2 text-base font-medium transition-colors ${
                      isActive ? 'text-[#5B1822]' : 'text-[#261816]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink
                to="/my-team"
                className={({ isActive }) =>
                  `flex items-center justify-between min-h-[46px] py-2 text-base font-medium transition-colors ${
                    isActive ? 'text-[#5B1822]' : 'text-[#261816]'
                  }`
                }
              >
                <span>{favoriteTeam ? `My Team (${favoriteTeam.code})` : 'My Team'}</span>
                <Heart className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
              </NavLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
