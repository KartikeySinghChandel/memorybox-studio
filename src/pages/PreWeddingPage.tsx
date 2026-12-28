import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { GalleryPhoto, PREWEDDING_GALLERY, SERVICES_PILLARS } from '../data/siteData';
import { HairlineArrow } from '../components/HairlineArrow';
import { Lightbox } from '../components/Lightbox';
import { usePageAnimations } from '../hooks/usePageAnimations';

export function PreWeddingPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);
  usePageAnimations(ref);

  return (
    <div ref={ref} className="inner-page">
      <section className="inner-hero-band">
        <p className="eyebrow page-enter-stagger">Pre-Wedding Stories &amp; Portraits</p>
        <h1 className="mg-display-caps page-enter-stagger">
          Before the vows,
          <br />a quiet poem.
        </h1>
        <p className="inner-hero-lead page-enter-stagger">
          Relaxed, editorial pre-wedding shoots across Kashmir, Manali, Rishikesh, Delhi,
          Bhopal, and Gwalior — guided naturally so every frame feels effortlessly yours.
        </p>
      </section>

      <section className="editorial-gallery" aria-label="Pre-wedding shots gallery">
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
          <p className="eyebrow">Signature Collections</p>
          <h2 className="mg-display-caps">
            Your celebration.
            <br />
            Anywhere in India.
          </h2>
        </header>
        <div className="home-attention-grid">
          {SERVICES_PILLARS.map((item) => (
            <article key={item.numeral} className="home-attention-card reveal-text">
              <span className="mg-roman">{item.numeral}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="maison-loro">
        <p className="eyebrow">Popping the question or planning your shoot?</p>
        <h2 className="mg-display-caps">Let&rsquo;s plan something timeless.</h2>
        <Link to="/contact" className="outline-button" style={{ marginTop: 28 }}>
          Book your session
          <HairlineArrow />
        </Link>
      </section>

      <Lightbox photo={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
