import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC } from '../data/clinic';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Doctor', href: '#doctor' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#dce8e6]/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:h-16 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[#102a2a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f766e]"
        >
          {CLINIC.name}
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#456060] underline-offset-4 transition-colors duration-150 hover:text-[#0f766e] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f766e]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#book"
            className="hidden shrink-0 whitespace-nowrap rounded-xl bg-[#0f766e] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0d625c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e] md:inline-flex"
          >
            Book Visit
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#102a2a] transition-colors duration-150 hover:bg-[#f0fdfa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#dce8e6] bg-white px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#f0f5f4] text-base font-medium text-[#102a2a] transition-colors hover:text-[#0f766e]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#0f766e] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0d625c]"
            >
              Book Visit
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
