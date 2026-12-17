import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {HORIZONTAL_LOGO_PATH} from '../data/content';

interface NavbarProps {
  onPartnerClick: () => void;
}

const NAV_LINKS = [
  {label: 'About', href: '#about', id: 'about'},
  {label: 'Programmes', href: '#programmes', id: 'programmes'},
  {label: 'Impact', href: '#impact', id: 'impact'},
  {label: 'Gallery', href: '#gallery', id: 'gallery'},
  {label: 'Contact', href: '#contact', id: 'contact'},
];

export function Navbar({onPartnerClick}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    const id = href.startsWith('#') ? href.slice(1) : href;
    const target = document.getElementById(id);
    if (!target) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({behavior: prefersReduced ? 'auto' : 'smooth', block: 'start'});
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#E2DDD3]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Horizontal Brand Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#top');
            setActiveSection('');
          }}
          aria-label="Ikhaka Le Africa — Home"
          className="inline-flex items-center shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B6E43]"
        >
          <img
            src={HORIZONTAL_LOGO_PATH}
            alt="Ikhaka Le Africa — Community Safety"
            referrerPolicy="no-referrer"
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#524E48]"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B6E43] ${
                  isActive
                    ? 'text-[#1A1918] border-[#0B6E43] font-semibold'
                    : 'border-transparent hover:text-[#1A1918] hover:border-[#0B6E43]/60'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onPartnerClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B6E43] hover:bg-[#085433] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E43]"
          >
            Partner With Us
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#1A1918] border border-[#E2DDD3] bg-white hover:bg-[#EFECE5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E43]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F8F7F4] border-b border-[#E2DDD3] px-6 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className={`py-3 text-base font-medium border-b border-[#E2DDD3]/70 last:border-b-0 transition-colors ${
                    isActive ? 'text-[#0B6E43] font-semibold' : 'text-[#1A1918]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onPartnerClick();
              }}
              className="mt-3 w-full py-3 px-5 text-sm font-semibold text-white bg-[#0B6E43] hover:bg-[#085433] transition-colors cursor-pointer"
            >
              Partner With Us
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
