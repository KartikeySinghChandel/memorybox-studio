import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';
import { BRAND, CRAFT_PILLARS, HERO_MEDIA } from '../data/siteData';
import { HairlineArrow } from '../components/HairlineArrow';

gsap.registerPlugin(ScrollTrigger);

const DESTINATIONS = [
  {
    numeral: 'I / III',
    place: 'GWALIOR & BHOPAL',
    headline: 'A world apart\nEntirely yours',
    body: 'Enter a world where royal heritage meets timeless romance. Historic palaces, glowing courtyards, and luminous evening portraits captured in the heart of Madhya Pradesh.',
    cta: 'Discover Pre-Wedding',
    to: '/pre-wedding',
    img: '/images/shot-10.avif',
  },
  {
    numeral: 'II / III',
    place: 'DELHI & RISHIKESH',
    headline: 'Sacred light\nTimeless grace',
    body: 'From serene riverside vows in Rishikesh to grand destination celebrations in Delhi, every frame preserves emotion, movement, and quiet elegance.',
    cta: 'Explore Weddings',
    to: '/weddings',
    img: '/images/r1.jpg',
  },
  {
    numeral: 'III / III',
    place: 'KASHMIR & MANALI',
    headline: 'Alpine calm\nEndless poetry',
    body: 'Mountain stillness, golden light, and unscripted chemistry — curated destination pre-wedding stories designed to feel like pages from a luxury monograph.',
    cta: 'View Stories',
    to: '/pre-wedding',
    img: '/images/r3.jpg',
  },
];

export function HomePage() {
  const ref = useRef<HTMLDivElement>(null);
  const [filmOpen, setFilmOpen] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.cinema-hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 1.15,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-text').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.reveal-image').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(7% 0% 0% 0%)',
          opacity: 0,
          y: 34,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.to('.cinema-hero-bg', {
        yPercent: 10,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: '#invitation',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      {/* ── 01. CINEMA HERO (exact Maison MG luminous veil opening) ─────── */}
      <section className="home-scene cinema-hero" id="invitation">
        <video
          className="cinema-hero-bg"
          src="/videos/hero-film.mp4"
          poster={HERO_MEDIA.primary}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="MemoryBox Studio bride and groom cinematic wedding film"
        />
        <div className="cinema-hero-veil" aria-hidden="true" />

        <div className="cinema-hero-center">
          <img
            src={BRAND.logo}
            alt="MemoryBox Studio crest"
            className="cinema-hero-crest cinema-hero-stagger"
          />
          <h1 className="cinema-hero-wordmark cinema-hero-stagger">{BRAND.name}</h1>
          <p className="cinema-hero-sub cinema-hero-stagger">
            LUXURY WEDDING PHOTOGRAPHY &amp; FILMS
            <br />
            IN INDIA
          </p>
          <Link to="/contact" className="cinema-hero-inquire cinema-hero-stagger">
            INQUIRE <HairlineArrow width={26} />
          </Link>
        </div>

        <div className="cinema-hero-bottom-left cinema-hero-stagger">
          <em>Extraordinary Celebrations</em>
          <em>Timeless Elegance</em>
        </div>

        <a href="#note" className="cinema-hero-enter cinema-hero-stagger">
          <span>ENTER THE STUDIO</span>
          <span className="cinema-hero-enter-line" />
        </a>

        <div className="cinema-hero-bottom-right cinema-hero-stagger">
          <span>THE ART OF LIVING. THE ART OF CELEBRATING.</span>
          <button
            type="button"
            className="cinema-watch-btn"
            onClick={() => setFilmOpen(true)}
          >
            <Play size={11} strokeWidth={1.6} />
            WATCH FILM
          </button>
        </div>
      </section>

      {/* ── 02. A NOTE FROM THE STUDIO (home-note) ─────────────────────── */}
      <section className="home-note" id="note">
        <p className="eyebrow reveal-text">A note from the studio</p>
        <h2 className="mg-display-title reveal-text">
          Beyond the
          <br />
          Expected
        </h2>
        <p className="home-note-body reveal-text">
          Some celebrations transcend the occasion itself. A sense of theatre, an instinct for
          beauty, a feeling that stays long after the final blessing. At MemoryBox Studio,
          Shubham Solanki and team preserve weddings across India with light-filled artistry,
          quiet grace, and enduring soul.
        </p>
      </section>

      {/* ── 03. SPLIT FADE-BLEND CHAPTER 01 (cinema-world) ─────────────── */}
      <section className="cinema-world" id="world">
        <div className="cinema-world-media">
          <img
            src="/images/r1.jpg"
            alt="Destination wedding celebration captured by MemoryBox Studio"
            loading="lazy"
          />
          <div className="cinema-world-feather" aria-hidden="true" />
        </div>

        <div className="cinema-world-copy">
          <span className="cinema-chapter-roman" aria-hidden="true">I</span>
          <p className="eyebrow reveal-text">01 / The art of celebration</p>
          <h2 className="mg-display-caps reveal-text">
            The Art of
            <br />
            Extraordinary
            <br />
            Celebrations
          </h2>
          <span className="mg-short-rule reveal-text" aria-hidden="true" />
          <p className="cinema-world-p reveal-text">
            From the grandeur of a palace celebration in Gwalior to the serenity of a
            riverside ceremony in Rishikesh, India provides the setting. Light and emotion
            define everything else.
          </p>
          <p className="cinema-world-p reveal-text">
            Timeless wedding photography, cinematic films, genuine laughter, and a
            distinctive sense of calm. All crafted around you.
          </p>
          <Link to="/weddings" className="mg-inline-link reveal-text">
            Discover our weddings <HairlineArrow width={28} />
          </Link>
        </div>
      </section>

      {/* ── 04. THE ART OF DISTINCTION (home-attention) ────────────────── */}
      <section className="home-attention" id="attention">
        <header className="home-attention-head">
          <p className="eyebrow reveal-text">The art of distinction</p>
          <h2 className="mg-display-caps reveal-text">
            Elegance with character.
            <br />A personal signature.
          </h2>
        </header>

        <div className="home-attention-grid">
          {CRAFT_PILLARS.map((item) => (
            <article key={item.numeral} className="home-attention-card reveal-text">
              <span className="mg-roman">{item.numeral}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── 05. FOUNDER SPOTLIGHT WITH ARCHED FRAME (cinema-maison) ────── */}
      <section className="cinema-maison" id="maison">
        <div className="cinema-maison-portrait reveal-image">
          <div className="cinema-arch-outline" aria-hidden="true" />
          <img
            src="/images/hero-2.jpg"
            alt="Shubham Solanki — MemoryBox Studio"
            loading="lazy"
          />
          <p className="cinema-maison-credit">
            {BRAND.founder.toUpperCase()} · FOUNDER &amp; LEAD PHOTOGRAPHER
          </p>
        </div>

        <div className="cinema-maison-copy">
          <span className="cinema-chapter-roman" aria-hidden="true">II</span>
          <img
            src={BRAND.logo}
            alt=""
            className="cinema-watermark-crest"
            aria-hidden="true"
          />
          <p className="eyebrow reveal-text">02 / The artist behind the studio</p>
          <h2 className="mg-display-caps reveal-text">
            A life inspired
            <br />
            by beauty
          </h2>
          <span className="mg-short-rule reveal-text" aria-hidden="true" />
          <p className="cinema-maison-lead reveal-text">
            An eye shaped by light, emotion and authentic storytelling.
          </p>
          <blockquote className="cinema-maison-quote reveal-text">
            &ldquo;Over 250+ weddings captured across India have taught me that the most
            unforgettable frames are never forced — they live in the quiet glances, the
            shared laughter, and the warmth of the people who love you.&rdquo;
          </blockquote>
          <p className="cinema-maison-sig reveal-text">
            <strong>{BRAND.founder}</strong>
            <span>Founder &amp; Creative Director</span>
          </p>
          <Link to="/about" className="mg-inline-link reveal-text">
            Meet Shubham <HairlineArrow width={28} />
          </Link>
        </div>
      </section>

      {/* ── 06. A SENSE OF ELSEWHERE (home-elsewhere header) ───────────── */}
      <section className="home-elsewhere" id="elsewhere">
        <p className="eyebrow reveal-text">A sense of elsewhere</p>
        <h2 className="mg-display-caps reveal-text">
          Some places
          <br />
          stay with you.
        </h2>
        <p className="home-elsewhere-body reveal-text">
          The golden calm of Kashmir. The quiet poetry of Manali. The royal warmth of
          Gwalior and Bhopal. Wherever your story unfolds, we preserve its atmosphere forever.
        </p>
      </section>

      {/* ── 07. STICKY DESTINATION STACK (destination-stack) ───────────── */}
      <div className="destination-stack">
        {DESTINATIONS.map((dest) => (
          <section key={dest.numeral} className="dest-stack-panel">
            <img src={dest.img} alt={dest.place} className="dest-stack-bg" loading="lazy" />
            <div className="dest-stack-feather" aria-hidden="true" />
            <div className="dest-stack-copy">
              <span className="dest-stack-meta">MEMORY BOX · {dest.numeral}</span>
              <p className="eyebrow">{dest.place}</p>
              <h2 className="mg-display-caps">{dest.headline}</h2>
              <p className="dest-stack-body">{dest.body}</p>
              <Link to={dest.to} className="mg-inline-link">
                {dest.cta} <HairlineArrow width={28} />
              </Link>
            </div>
          </section>
        ))}
      </div>

      {/* ── 08. HERITAGE / TRADITIONS (home-traditions) ────────────────── */}
      <section className="home-traditions" id="heritage">
        <div className="home-traditions-media reveal-image">
          <img
            src="/images/r2.jpg"
            alt="Traditional Indian wedding ceremony moment"
            loading="lazy"
          />
        </div>
        <div className="home-traditions-copy">
          <p className="eyebrow reveal-text">Celebrations with meaning</p>
          <h2 className="mg-display-caps reveal-text">
            Your traditions.
            <br />
            Beautifully honoured.
          </h2>
          <p className="reveal-text">
            The beauty of rituals passed down through generations. The joy of bringing two
            families together. From haldi and mehendi to the pheras and final dance, we
            capture every moment as a timeless expression of love, warmth, and belonging.
          </p>
          <Link to="/testimonials" className="mg-inline-link reveal-text">
            Read couple stories <HairlineArrow width={28} />
          </Link>
        </div>
      </section>

      {/* ── 09. CLOSING SCENE (maison-loro) ────────────────────────────── */}
      <section className="maison-loro">
        <p className="eyebrow reveal-text">Your story begins with a feeling</p>
        <h2 className="mg-display-caps reveal-text">
          Imagine the
          <br />
          extraordinary
        </h2>
        <p className="maison-loro-body reveal-text">
          A place. An atmosphere. The people you love.
          <br />
          Together, we create memories that live forever.
        </p>
        <Link to="/contact" className="outline-button reveal-text">
          Begin your story
          <HairlineArrow />
        </Link>
        <div className="maison-loro-explore reveal-text">
          <Link to="/pre-wedding">Explore Pre-Wedding &amp; Destinations</Link>
        </div>
      </section>

      {/* ── Showreel Modal ─────────────────────────────────────────────── */}
      {filmOpen && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="MemoryBox Studio Wedding Film"
          onClick={() => setFilmOpen(false)}
        >
          <div className="film-modal-card" onClick={(e) => e.stopPropagation()}>
            <p className="eyebrow">Cinematic Wedding Films</p>
            <h3 className="mg-display-title" style={{ marginTop: 12, fontSize: 38 }}>
              Relive the emotion behind every story.
            </h3>
            <p style={{ color: 'var(--bronze-soft)', maxWidth: 460, margin: '16px auto 28px' }}>
              Watch our latest wedding teasers, cinematic highlights, and behind-the-scenes
              reels on our official YouTube &amp; Instagram channels.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a
                href={BRAND.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="outline-button outline-button--dark"
              >
                Watch on YouTube <HairlineArrow width={22} />
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="outline-button"
              >
                Instagram Reels <HairlineArrow width={22} />
              </a>
            </div>
            <button
              type="button"
              className="film-modal-close"
              onClick={() => setFilmOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
