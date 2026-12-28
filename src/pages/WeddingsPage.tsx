import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CRAFT_PILLARS, FAQS, GalleryPhoto, WEDDING_GALLERY } from '../data/siteData';
import { HairlineArrow } from '../components/HairlineArrow';
import { Lightbox } from '../components/Lightbox';
import { usePageAnimations } from '../hooks/usePageAnimations';

export function WeddingsPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);
  usePageAnimations(ref);

  return (
    <div ref={ref} className="inner-page">
      <section className="inner-hero-band">
        <p className="eyebrow page-enter-stagger">Wedding Photography &amp; Films</p>
        <h1 className="mg-display-caps page-enter-stagger">
          Moments of meaning
          <br />
          and quiet joy.
        </h1>
        <p className="inner-hero-lead page-enter-stagger">
          From intimate home ceremonies to grand multi-day destination weddings, MemoryBox
          Studio documents every ritual with light-filled elegance and genuine emotion.
        </p>
      </section>

      <section className="editorial-gallery" aria-label="Wedding shots gallery">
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

      <section className="completed-shell">
        <header className="completed-heading">
          <p className="eyebrow">The wedding approach</p>
          <h2 className="mg-display-caps">
            Generations of tradition.
            <br />A celebration like no other.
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

      <section className="completed-shell">
        <header className="completed-heading" style={{ marginInline: 'auto', textAlign: 'center' }}>
          <p className="eyebrow">A place to begin</p>
          <h2 className="mg-display-caps">Your first questions.</h2>
        </header>
        <div className="faq-list">
          {FAQS.map((item) => (
            <details key={item.q} className="faq-item reveal-text" name="weddings-faq">
              <summary>
                <span>{item.q}</span>
                <span className="faq-plus" aria-hidden="true">+</span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="maison-loro">
        <p className="eyebrow">Reserve your dates</p>
        <h2 className="mg-display-caps">
          A celebration of belonging.
          <br />A moment that is yours.
        </h2>
        <Link to="/contact" className="outline-button" style={{ marginTop: 28 }}>
          Share your vision
          <HairlineArrow />
        </Link>
      </section>

      <Lightbox photo={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
