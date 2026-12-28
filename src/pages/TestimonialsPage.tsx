import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS } from '../data/siteData';
import { HairlineArrow } from '../components/HairlineArrow';
import { usePageAnimations } from '../hooks/usePageAnimations';

export function TestimonialsPage() {
  const ref = useRef<HTMLDivElement>(null);
  usePageAnimations(ref);

  return (
    <div ref={ref} className="inner-page">
      <section className="inner-hero-band">
        <p className="eyebrow page-enter-stagger">So much love here</p>
        <h1 className="mg-display-caps page-enter-stagger">
          Words from
          <br />
          our couples.
        </h1>
        <p className="inner-hero-lead page-enter-stagger">
          100+ five-star reviews across Google and leading wedding platforms — reflections
          from the couples and families who trusted us with their most cherished days.
        </p>
      </section>

      <section className="completed-shell" style={{ borderTop: 0, paddingTop: 20 }}>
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
                <h2 className="testimonial-headline">&ldquo;{item.headline}&rdquo;</h2>
                <p className="testimonial-quote">{item.quote}</p>
                <div className="testimonial-author">
                  <span className="testimonial-name">{item.couple}</span>
                  <span className="testimonial-event">{item.event}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="maison-loro">
        <p className="eyebrow">Ready to create your story?</p>
        <h2 className="mg-display-caps">Let&rsquo;s begin the conversation.</h2>
        <Link to="/contact" className="outline-button" style={{ marginTop: 28 }}>
          Inquire now <HairlineArrow />
        </Link>
      </section>
    </div>
  );
}
