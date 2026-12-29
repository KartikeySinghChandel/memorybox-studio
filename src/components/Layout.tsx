import { ReactNode, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Volume2, VolumeX, X } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { HairlineArrow } from './HairlineArrow';

interface LayoutProps {
  children: ReactNode;
  soundOn: boolean;
  onToggleSound: () => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'The Studio', end: true },
  { to: '/about', label: 'Meet Shubham' },
  { to: '/weddings', label: 'Weddings' },
  { to: '/pre-wedding', label: 'Pre-Wedding' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
  { to: '/client-login', label: 'Client Login' },
];

export function Layout({ children, soundOn, onToggleSound }: LayoutProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    setMenuOpen(false);
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 120);
      const doc = document.documentElement.scrollHeight - window.innerHeight;
      const pct = doc > 0 ? y / doc : 0;
      if (pct < 0.34) setChapter(0);
      else if (pct < 0.68) setChapter(1);
      else setChapter(2);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  return (
    <div className={`mg-shell ${isHome ? 'is-home' : 'is-inner'}`}>
      <div className="grain-overlay" aria-hidden="true" />

      {/* ── Maison MG Signature Header ─────────────────────────────────── */}
      <header className={`mg-header ${isHome ? 'is-home-header' : 'is-inner-header'} ${scrolled ? 'is-scrolled' : ''}`}>
        {!isHome && (
          <Link to="/" className="mg-wordmark" aria-label="MemoryBox Studio — Home">
            <img src={BRAND.logo} alt="" className="mg-wordmark-crest" />
            <span>
              {BRAND.name}
              <small>In India</small>
            </span>
          </Link>
        )}

        <nav className="mg-desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'is-active' : '')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mg-header-right">
          <span className="mg-lang" aria-label="Edition">
            <strong>EN</strong>
            <span>/</span>
            <span>IN</span>
          </span>
          <button
            type="button"
            className="mg-menu-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* ── Top-Right Floating INQUIRE Button (exact Maison MG signature) ─ */}
      {(scrolled || !isHome) && location.pathname !== '/contact' && (
        <Link to="/contact" className="mg-floating-inquire">
          Inquire
          <HairlineArrow width={22} />
        </Link>
      )}

      {/* ── Right-Edge Chapter Progress Indicator (01 — / 02 — / 03 —) ── */}
      {isHome && (
        <aside className="mg-chapter-rail" aria-hidden="true">
          {[0, 1, 2].map((idx) => (
            <div key={idx} className={`mg-chapter-tick ${chapter === idx ? 'is-active' : ''}`}>
              <span className="mg-chapter-num">0{idx + 1}</span>
              <span className="mg-chapter-line" />
            </div>
          ))}
        </aside>
      )}

      {/* ── Page Content ───────────────────────────────────────────────── */}
      <main id="main" key={location.pathname} className="mg-page-transition">
        {children}
      </main>

      {/* ── Exact Maison MG Reference Footer ───────────────────────────── */}
      <footer className="reference-footer">
        <nav className="footer-nav" aria-label="Explore the Studio">
          {NAV_ITEMS.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>

        <nav className="footer-destinations" aria-label="Destinations">
          {BRAND.destinations.map((city) => (
            <Link key={city} to="/pre-wedding">
              {city}
            </Link>
          ))}
        </nav>

        <div className="footer-bottom">
          <span>© 2026 MemoryBox Studio · Gwalior, M.P.</span>
          <Link to="/contact">Begin your story</Link>
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          <a href={BRAND.primaryPhoneTel}>{BRAND.phones[0]}</a>
          <a
            className="footer-instagram"
            href={BRAND.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram <ArrowUpRight size={13} strokeWidth={1.4} />
          </a>
        </div>

        <Link className="footer-signature" to="/" aria-label="MemoryBox Studio — Home">
          <img src={BRAND.logo} alt="MemoryBox — The Wedding Studio" loading="lazy" />
          <span className="footer-sig-wordmark">{BRAND.name}</span>
          <small>In India</small>
        </Link>

        <div className="footer-sub-links">
          <a href={BRAND.youtube} target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
          <span>·</span>
          <a href={BRAND.facebook} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
          <span>·</span>
          <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer">
            {BRAND.instagramHandle}
          </a>
        </div>
      </footer>

      {/* ── Exact Bottom-Left Rounded Sound Pill ───────────────────────── */}
      <div className="mg-sound-pill-wrap">
        <button
          type="button"
          className="mg-sound-pill"
          onClick={onToggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Sound on, pause music' : 'Sound off, play music'}
        >
          {soundOn ? <Volume2 size={14} strokeWidth={1.3} /> : <VolumeX size={14} strokeWidth={1.3} />}
          <span>Sound</span>
          <span className="music-state">{soundOn ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      {/* ── Mobile Menu Overlay ────────────────────────────────────────── */}
      {menuOpen && (
        <div className="mobile-menu-overlay" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu-top">
            <span className="eyebrow">{BRAND.name}</span>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X size={28} strokeWidth={1.3} />
            </button>
          </div>

          <nav className="mobile-menu-nav" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item, idx) => (
              <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>
                <span>0{idx + 1}</span>
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="eyebrow">{BRAND.destinations.join(' · ')}</p>
        </div>
      )}
    </div>
  );
}
