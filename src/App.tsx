import { FormEvent, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowUpRight,
  Instagram,
  Phone,
  Volume2,
  VolumeX,
  X,
  Youtube,
  Mail,
  MapPin,
} from 'lucide-react';
import {
  BRAND,
  CRAFT_PILLARS,
  FAQS,
  GalleryPhoto,
  HERO_MEDIA,
  PREWEDDING_GALLERY,
  SERVICES_PILLARS,
  TESTIMONIALS,
  WEDDING_GALLERY,
} from './data/siteData';
import { ambientScore } from './audio/ambientScore';
import { HairlineArrow } from './components/HairlineArrow';
import { Preloader } from './components/Preloader';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { href: '#weddings', label: 'Weddings' },
  { href: '#pre-wedding', label: 'Pre-Wedding' },
  { href: '#about', label: 'About Us' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#faq', label: 'Questions' },
  { href: '#contact', label: 'Inquiry' },
];

export default function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHero, setActiveHero] = useState(0);
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const heroImages = [HERO_MEDIA.primary, HERO_MEDIA.secondary];

  // Lenis smooth scroll + header scroll detection
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onScroll = () => setScrolled(window.scrollY > 56);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  // Gentle crossfade between hero images
  useEffect(() => {
    if (!entered) return;
    const timer = window.setInterval(() => {
      setActiveHero((prev) => (prev + 1) % heroImages.length);
    }, 6800);
    return () => clearInterval(timer);
  }, [entered, heroImages.length]);

  // GSAP scroll-driven reveals, image parallax, and animated stat counters
  useEffect(() => {
    if (!entered) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Hero copy entrance after curtain lifts
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 1.1,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Editorial text reveals
      gsap.utils.toArray<HTMLElement>('.reveal-text').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Image veil reveals (Maison MG signature clip + subtle scale)
      gsap.utils.toArray<HTMLElement>('.reveal-image').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(8% 0% 0% 0%)',
          opacity: 0,
          y: 34,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Full-bleed takeover parallax
      gsap.utils.toArray<HTMLElement>('.takeover-media').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // Milestone counter roll-up
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count || 0);
        const suffix = el.dataset.suffix || '';
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${suffix}`;
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, [entered]);

  // Keyboard close for dialogs
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleEnter = (withSound: boolean) => {
    setEntered(true);
    if (withSound) {
      ambientScore.playLandingChime();
      const started = ambientScore.start();
      setSoundOn(started);
    }
  };

  const toggleSound = () => {
    const playing = ambientScore.toggle();
    setSoundOn(playing);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div ref={mainRef}>
      <div className="grain-overlay" aria-hidden="true" />

      {!entered && <Preloader onEnter={handleEnter} />}

      {/* ── Fixed Editorial Header ─────────────────────────────────────── */}
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <a href="#top" className="wordmark" aria-label="MemoryBox Studio — Home">
          <img
            src={BRAND.logo}
            alt="MemoryBox Studio logo"
            className="wordmark-logo"
          />
          <span className="wordmark-text">
            {BRAND.name}
            <small>{BRAND.subName}</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-right">
          <button
            type="button"
            className="header-sound-btn"
            onClick={toggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute ambient score' : 'Play ambient score'}
          >
            {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
            <span>{soundOn ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="top">
        {/* ── Full-Bleed Cinematic Hero ─────────────────────────────────── */}
        <section className="hero" aria-label="MemoryBox Studio opening showcase">
          {heroImages.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={HERO_MEDIA.posterAlt}
              className={`hero-slide ${activeHero === i ? 'is-active' : ''}`}
            />
          ))}
          <div className="hero-scrim" aria-hidden="true" />

          <div className="hero-overlay-copy">
            <p className="hero-eyebrow hero-stagger">
              MemoryBox Studio · Gwalior &amp; Destination Weddings
            </p>
            <h1 className="hero-title hero-stagger">
              Timeless Love Stories,
              <br />
              Captured in Light
            </h1>
            <p className="hero-subtitle hero-stagger">
              Wedding photography, cinematic films &amp; pre-wedding storytelling by{' '}
              {BRAND.founder}.
            </p>
          </div>

          <div className="hero-scroll-cue" aria-hidden="true">
            <span>Scroll</span>
            <span className="hero-scroll-line" />
          </div>
        </section>

        {/* ── Editorial Opening Statement ──────────────────────────────── */}
        <section className="destination-statement">
          <p className="eyebrow reveal-text">A meaningful celebration</p>
          <h2 className="type-page reveal-text">
            MemoryBox Studio
            <br />
            in India
          </h2>
          <p className="reveal-text">
            Based in Gwalior, Madhya Pradesh, {BRAND.founder} and the MemoryBox Studio team
            specialize in wedding, candid, portrait, and pre-wedding photography. With a love
            for light and airy visuals, we preserve every ritual, glance, and burst of
            laughter as timeless art.
          </p>
          <p className="reveal-text">
            With over 250+ weddings captured across India&rsquo;s most cherished
            destinations, we craft luminous frames and cinematic films that let you relive
            the warmth of your celebration for generations.
          </p>

          <a href="#contact" className="outline-button reveal-text">
            Begin a conversation
            <HairlineArrow />
          </a>

          <div className="statement-destinations reveal-text" aria-label="Destinations served">
            {BRAND.destinations.map((city) => (
              <span key={city}>{city}</span>
            ))}
          </div>
        </section>

        {/* ── Wedding Shots Asymmetric Gallery ─────────────────────────── */}
        <section
          id="weddings"
          className="editorial-gallery"
          aria-labelledby="weddings-title"
        >
          <header>
            <p className="eyebrow reveal-text">Through the celebration</p>
            <h2 id="weddings-title" className="type-section reveal-text">
              Moments of meaning and joy.
            </h2>
          </header>

          <div className="editorial-gallery-grid">
            {WEDDING_GALLERY.map((photo, idx) => (
              <figure
                key={photo.id}
                className={`reveal-image ${idx === 2 || idx === 5 ? 'is-wide' : ''}`}
              >
                <button
                  type="button"
                  className="gallery-photo-btn"
                  onClick={() => setLightbox(photo)}
                  aria-label={`Enlarge photograph — ${photo.couple ?? photo.caption}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    style={{ objectPosition: photo.objectPosition }}
                  />
                  <span className="gallery-photo-hint">View Frame</span>
                </button>
                <figcaption>
                  <span>{photo.caption}</span>
                  <span className="caption-meta">
                    {photo.couple} · {photo.location}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ── Roman Numeral Pillars — The Craft ────────────────────────── */}
        <section className="completed-shell" aria-labelledby="craft-title">
          <header className="completed-heading">
            <p className="eyebrow reveal-text">The spirit of the studio</p>
            <h2 id="craft-title" className="type-section reveal-text">
              Generations of emotion.
              <br />A story like no other.
            </h2>
            <p className="reveal-text">
              An Indian wedding is a symphony of rituals, family warmth, and unguarded joy.
              From intimate vows to exuberant celebrations, every moment carries its own
              meaning, light, and rhythm.
            </p>
          </header>

          <div className="pillars-grid">
            {CRAFT_PILLARS.map((item) => (
              <article key={item.numeral} className="pillar-card reveal-text">
                <span className="pillar-numeral" aria-hidden="true">
                  {item.numeral}
                </span>
                <h3 className="type-subheading">{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── Full-Bleed Editorial Takeover 1 ──────────────────────────── */}
        <section className="takeover" aria-label="Meaning in every moment">
          <img
            src="/images/shot-16.avif"
            alt="Editorial Indian wedding portrait by MemoryBox Studio"
            className="takeover-media"
            loading="lazy"
          />
          <div className="takeover-scrim" aria-hidden="true" />
          <div className="takeover-copy">
            <p className="eyebrow">Wedding photography &amp; films</p>
            <h2 className="type-section">Meaning in every moment.</h2>
          </div>
        </section>

        {/* ── About Us & Founder (Shubham Solanki) ─────────────────────── */}
        <section id="about" className="completed-shell" aria-labelledby="about-title">
          <div className="split-about">
            <header>
              <p className="eyebrow reveal-text">About MemoryBox Studio</p>
              <h2 id="about-title" className="type-section reveal-text">
                Capturing moments,
                <br />
                creating memories.
              </h2>
              <p className="reveal-text" style={{ marginTop: '20px', color: 'var(--taupe)', fontSize: '19px', fontStyle: 'italic' }}>
                Founder &amp; Lead Photographer — {BRAND.founder}
              </p>
            </header>

            <div className="about-body">
              <p className="reveal-text">
                Hey friend — I&rsquo;m <strong>{BRAND.founder}</strong>, a professional
                wedding, portrait, candid, and pre-wedding photographer based in Gwalior.
                My style focuses on light and airy visuals that feel warm, natural, and
                authentically yours.
              </p>
              <p className="reveal-text">
                Honoured with accolades including &ldquo;Top Wedding Photographer&rdquo; and
                recognized across trusted wedding platforms from 2017 to 2024, every
                milestone is a reflection of the love and trust our couples share with us.
              </p>

              <blockquote className="about-quote reveal-text">
                &ldquo;I love meeting new couples and families, and preserving their most
                cherished memories behind the lens.&rdquo;
              </blockquote>

              <div className="stats-row reveal-text">
                {BRAND.stats.map((stat) => (
                  <div key={stat.label}>
                    <div
                      className="stat-value"
                      data-count={stat.value}
                      data-suffix={stat.suffix}
                    >
                      0{stat.suffix}
                    </div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Pre-Wedding Shots Asymmetric Gallery ─────────────────────── */}
        <section
          id="pre-wedding"
          className="editorial-gallery"
          aria-labelledby="prewedding-title"
        >
          <header>
            <p className="eyebrow reveal-text">Pre-Wedding Stories</p>
            <h2 id="prewedding-title" className="type-section reveal-text">
              Before the vows, a quiet poem.
            </h2>
          </header>

          <div className="editorial-gallery-grid is-reversed">
            {PREWEDDING_GALLERY.map((photo, idx) => (
              <figure
                key={photo.id}
                className={`reveal-image ${idx === 2 || idx === 5 ? 'is-wide' : ''}`}
              >
                <button
                  type="button"
                  className="gallery-photo-btn"
                  onClick={() => setLightbox(photo)}
                  aria-label={`Enlarge pre-wedding photograph — ${photo.couple ?? photo.caption}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    style={{ objectPosition: photo.objectPosition }}
                  />
                  <span className="gallery-photo-hint">View Frame</span>
                </button>
                <figcaption>
                  <span>{photo.caption}</span>
                  <span className="caption-meta">
                    {photo.couple} · {photo.location}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ── Signature Services & Packages ────────────────────────────── */}
        <section className="completed-shell" aria-labelledby="services-title">
          <header className="completed-heading">
            <p className="eyebrow reveal-text">The art of storytelling</p>
            <h2 id="services-title" className="type-section reveal-text">
              Your celebration. Anywhere in India.
            </h2>
          </header>

          <div className="pillars-grid">
            {SERVICES_PILLARS.map((item) => (
              <article key={item.numeral} className="pillar-card reveal-text">
                <span className="pillar-numeral" aria-hidden="true">
                  {item.numeral}
                </span>
                <h3 className="type-subheading">{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── Full-Bleed Editorial Takeover 2 ──────────────────────────── */}
        <section className="takeover" aria-label="Space for joy">
          <img
            src="/images/shot-26.avif"
            alt="Pre-wedding couple celebrating together"
            className="takeover-media"
            loading="lazy"
          />
          <div className="takeover-scrim" aria-hidden="true" />
          <div className="takeover-copy">
            <p className="eyebrow">MemoryBox Creations</p>
            <h2 className="type-section">A world of wonder in every frame.</h2>
          </div>
        </section>

        {/* ── Testimonials Section ─────────────────────────────────────── */}
        <section
          id="testimonials"
          className="testimonials-section"
          aria-labelledby="testimonials-title"
        >
          <div className="completed-shell" style={{ borderTop: 0 }}>
            <header className="completed-heading" style={{ marginInline: 'auto', textAlign: 'center' }}>
              <p className="eyebrow reveal-text">So much love here</p>
              <h2 id="testimonials-title" className="type-section reveal-text">
                Words from our couples.
              </h2>
            </header>

            <div className="testimonials-grid">
              {TESTIMONIALS.map((item) => (
                <article key={item.id} className="testimonial-card reveal-image">
                  <div className="testimonial-img-wrap">
                    <img src={item.image} alt={item.couple} loading="lazy" />
                  </div>
                  <div className="testimonial-content">
                    <div className="testimonial-stars" aria-label="5 out of 5 stars">
                      ★★★★★
                    </div>
                    <h3 className="testimonial-headline">&ldquo;{item.headline}&rdquo;</h3>
                    <p className="testimonial-quote">{item.quote}</p>
                    <div className="testimonial-author">
                      <span className="testimonial-name">{item.couple}</span>
                      <span className="testimonial-event">{item.event}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ Accordion ────────────────────────────────────────────── */}
        <section id="faq" className="completed-shell" aria-labelledby="faq-title">
          <header className="completed-heading" style={{ marginInline: 'auto', textAlign: 'center' }}>
            <p className="eyebrow reveal-text">A place to begin</p>
            <h2 id="faq-title" className="type-section reveal-text">
              Your first questions.
            </h2>
          </header>

          <div className="faq-list">
            {FAQS.map((item) => (
              <details key={item.q} className="faq-item reveal-text" name="mb-faq">
                <summary>
                  <span>{item.q}</span>
                  <span className="faq-plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── Closing Enquiry & Contact Form ───────────────────────────── */}
        <section id="contact" className="enquiry-section" aria-labelledby="contact-title">
          <p className="eyebrow reveal-text">The beginning of your story</p>
          <h2 id="contact-title" className="type-section reveal-text">
            A celebration of belonging.
            <br />A memory that lasts forever.
          </h2>
          <p className="enquiry-lead reveal-text">
            Tell us about your wedding dates, destination, and vision. We&rsquo;ll reply
            personally from our Gwalior studio with availability and custom collections.
          </p>

          <div className="inquiry-form reveal-image">
            {submitted ? (
              <div className="form-success">
                <p className="eyebrow">Thank you</p>
                <h3>Your story has reached us.</h3>
                <p style={{ color: 'var(--bronze-soft)', maxWidth: 520, margin: '0 auto 24px' }}>
                  Shubham Solanki and the MemoryBox Studio team will connect with you shortly.
                  For immediate assistance, call us at{' '}
                  <a href={BRAND.primaryPhoneTel} style={{ textDecoration: 'underline' }}>
                    {BRAND.phones[0]}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  className="outline-button"
                  onClick={() => setSubmitted(false)}
                >
                  Send another inquiry
                  <HairlineArrow />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="mb-type">Looking For *</label>
                    <select id="mb-type" name="eventType" required defaultValue="Wedding">
                      <option value="Wedding">Wedding Photography &amp; Film</option>
                      <option value="Pre Wedding">Pre-Wedding Shoot</option>
                      <option value="Engagement">Engagement / Proposal</option>
                      <option value="Haldi / Sangeet">Haldi / Sangeet / Reception</option>
                      <option value="Portrait">Portrait / Family Session</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="mb-date">Wedding / Event Date *</label>
                    <input id="mb-date" name="eventDate" type="date" required />
                  </div>

                  <div className="form-field">
                    <label htmlFor="mb-bride">Bride&rsquo;s Name *</label>
                    <input
                      id="mb-bride"
                      name="brideName"
                      type="text"
                      placeholder="e.g. Meera"
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="mb-groom">Groom&rsquo;s Name *</label>
                    <input
                      id="mb-groom"
                      name="groomName"
                      type="text"
                      placeholder="e.g. Aditya"
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="mb-email">Email Address *</label>
                    <input
                      id="mb-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="mb-phone">Phone / WhatsApp *</label>
                    <input
                      id="mb-phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>

                  <div className="form-field is-full">
                    <label htmlFor="mb-venue">Venue / Location / City *</label>
                    <input
                      id="mb-venue"
                      name="venue"
                      type="text"
                      placeholder="Gwalior, Delhi, Kashmir, Manali, Udaipur..."
                      required
                    />
                  </div>

                  <div className="form-field is-full">
                    <label htmlFor="mb-story">Tell us your story</label>
                    <textarea
                      id="mb-story"
                      name="story"
                      rows={3}
                      placeholder="Share your vision, events timeline, and the moments that matter most to you..."
                    />
                  </div>
                </div>

                <div className="form-submit-row">
                  <span className="form-note">
                    Direct call: {BRAND.phones[0]} · {BRAND.phones[1]}
                  </span>
                  <button type="submit" className="outline-button outline-button--dark">
                    Share your vision
                    <HairlineArrow />
                  </button>
                </div>
              </form>
            )}
          </div>

          <p style={{ marginTop: 34 }}>
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Follow {BRAND.instagramHandle} on Instagram
              <HairlineArrow />
            </a>
          </p>
        </section>
      </main>

      {/* ── Reference Footer ───────────────────────────────────────────── */}
      <footer className="reference-footer">
        <nav className="footer-nav" aria-label="Footer navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-contact-strip">
          <a href={`mailto:${BRAND.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <Mail size={14} strokeWidth={1.5} />
            {BRAND.email}
          </a>
          <a href={BRAND.primaryPhoneTel} style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <Phone size={14} strokeWidth={1.5} />
            {BRAND.phones.join(' · ')}
          </a>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <MapPin size={14} strokeWidth={1.5} />
            {BRAND.address}
          </span>
        </div>

        <a href="#top" className="footer-signature reveal-image" aria-label="Back to top">
          <img src={BRAND.logo} alt="MemoryBox — The Wedding Studio" loading="lazy" />
          <small>Gwalior · Destination Weddings Across India</small>
        </a>

        <div className="footer-bottom">
          <span>© 2026 MemoryBox Studio · Powered by Memory Box</span>
          <div className="footer-socials">
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              <Instagram size={13} strokeWidth={1.5} />
              Instagram
              <ArrowUpRight size={11} />
            </a>
            <a
              href={BRAND.youtube}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              <Youtube size={13} strokeWidth={1.5} />
              YouTube
              <ArrowUpRight size={11} />
            </a>
            <a
              href={BRAND.facebook}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              Facebook
              <ArrowUpRight size={11} />
            </a>
          </div>
        </div>
      </footer>

      {/* ── Persistent Floating Controls (Maison MG Signature) ─────────── */}
      <div className="ambient-controls">
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Sound on, click to pause score' : 'Sound off, click to play score'}
        >
          <span className={`sound-eq ${soundOn ? 'is-on' : ''}`} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>Sound</span>
          <span className="music-state">{soundOn ? 'on' : 'off'}</span>
        </button>
      </div>

      <a href="#contact" className="floating-inquiry">
        Inquire
        <HairlineArrow width={20} />
      </a>

      {/* ── Lightbox Dialog ────────────────────────────────────────────── */}
      {lightbox && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="Close photograph"
          >
            <X size={28} strokeWidth={1.4} />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
            {lightbox.caption}
            {(lightbox.couple || lightbox.location) && (
              <span>
                {lightbox.couple} · {lightbox.location}
              </span>
            )}
          </p>
        </div>
      )}

      {/* ── Mobile Menu Overlay ────────────────────────────────────────── */}
      {menuOpen && (
        <div className="mobile-menu-overlay" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu-top">
            <span className="eyebrow">{BRAND.name}</span>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X size={28} strokeWidth={1.4} />
            </button>
          </div>

          <nav className="mobile-menu-nav" aria-label="Mobile navigation">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                <span>0{idx + 1}</span>
                {link.label}
              </a>
            ))}
          </nav>

          <div>
            <p className="eyebrow" style={{ marginBottom: 10 }}>
              {BRAND.instagramHandle}
            </p>
            <p style={{ fontSize: 16, color: 'var(--bronze-soft)', margin: 0 }}>
              {BRAND.destinations.join(' · ')}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
