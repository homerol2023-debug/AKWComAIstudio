import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router-dom';
import {BrandLogo} from './BrandLogo';

const NAV_LINKS = [
  {label: 'About', to: '/about'},
  {label: 'Solutions', to: '/solutions'},
  {label: 'Industries', to: '/industries'},
  {label: 'Partners', to: '/partners'},
  {label: 'Insights', to: '/insights'},
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {pathname} = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single Brand Logo */}
        <Link
          to="/"
          aria-label="AKW Computers Home"
          className="flex items-center shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          <BrandLogo size="header" blendOnWhite />
        </Link>

        {/* Zone 2: 5 Single-line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({isActive}) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-blue-700 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-blue-700'
                    : 'text-slate-700 hover:text-[#0B162C] hover:underline hover:decoration-slate-300 hover:underline-offset-4'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#1D63FF] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0"
          >
            Talk to Experts
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 md:hidden focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            <Link
              to="/"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({isActive}) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-800 hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="mt-2 inline-flex h-11 items-center justify-center rounded-lg bg-[#1D63FF] px-4 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Talk to Our Experts
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
