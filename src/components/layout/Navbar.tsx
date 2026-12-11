import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
// Uncomment ArrowUpRight and trackEvent when restoring Request Consultation CTA:
import { /* ArrowUpRight, */ Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/portfolioData';
import { useActiveSection } from '@/hooks/useActiveSection';
import { scrollToSection } from '@/utils/scroll';
// import { trackEvent } from '@/utils/analytics';
import { BrandMark } from '@/components/common/BrandMark';

// Original SECTION_IDS with services:
// const SECTION_IDS = ['hero', 'about', 'services', 'projects', 'contact'] as const;
const SECTION_IDS = ['hero', 'about', 'projects', 'contact'] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';
  const isInsightsRoute =
    location.pathname.startsWith('/insights') || location.pathname.startsWith('/author');
  const activeSection = useActiveSection(SECTION_IDS, isHome);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string, to: string | null) => {
    setMobileOpen(false);
    if (to && to !== '/') {
      navigate(to);
      return;
    }
    if (isHome) {
      scrollToSection(id);
    } else {
      navigate('/', { state: { scrollTo: id } });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen || !isHome
          ? 'border-b border-white/10 bg-[#090d16]/92 backdrop-blur-xl shadow-lg shadow-black/25'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => {
            if (isHome) scrollToSection('hero');
          }}
          aria-label="John Mfula Home"
          className="rounded-lg transition-opacity hover:opacity-90"
        >
          <BrandMark showRole />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              (link.id === 'insights' && isInsightsRoute) ||
              (isHome && activeSection === link.id);
            return link.to && link.to !== '/' ? (
              <Link
                key={link.id}
                to={link.to}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-accent'
                    : 'text-ink-secondary hover:bg-white/[0.04] hover:text-ink'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-accent"
                    aria-hidden="true"
                  />
                )}
              </Link>
            ) : (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id, link.to)}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-accent'
                    : 'text-ink-secondary hover:bg-white/[0.04] hover:text-ink'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-accent"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA — temporarily disabled commercial consultation link
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/consultation/"
            onClick={() =>
              trackEvent('consultation_cta_click', { source: 'navbar_desktop' })
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink shadow-md shadow-accent/20 transition hover:bg-emerald-300 active:scale-[0.98]"
          >
            Request Consultation
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        */}

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-ink transition hover:border-accent/40 hover:text-accent lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-canvas-elevated/98 px-4 pt-3 pb-6 backdrop-blur-xl lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                (link.id === 'insights' && isInsightsRoute) ||
                (isHome && activeSection === link.id);
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.id, link.to)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-medium transition ${
                      isActive
                        ? 'bg-accent/10 text-accent'
                        : 'text-ink-secondary hover:bg-white/[0.05] hover:text-ink'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
          {/* Temporarily disabled commercial consultation CTA
          <div className="mt-4 border-t border-white/10 pt-4">
            <Link
              to="/consultation/"
              onClick={() => {
                setMobileOpen(false);
                trackEvent('consultation_cta_click', { source: 'navbar_mobile' });
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition hover:bg-emerald-300"
            >
              Request Consultation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          */}
        </nav>
      )}
    </header>
  );
}
