import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { BRAND } from '../data/siteData';
import { HairlineArrow } from '../components/HairlineArrow';

export function AboutPage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count || 0);
        const suffix = el.dataset.suffix || '';
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${suffix}`;
          },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="inner-page">
      <section className="inner-hero-band">
        <p className="eyebrow">Meet the Artist</p>
        <h1 className="mg-display-caps">
          Capturing moments,
          <br />
          creating memories.
        </h1>
        <p className="inner-hero-lead">
          {BRAND.founder} — Founder &amp; Lead Photographer at MemoryBox Studio, based in
          Gwalior and capturing love stories across India.
        </p>
      </section>

      <section className="cinema-maison" style={{ paddingTop: 40 }}>
        <div className="cinema-maison-portrait">
          <div className="cinema-arch-outline" aria-hidden="true" />
          <img src="/images/hero-2.jpg" alt={BRAND.founder} />
          <p className="cinema-maison-credit">
            {BRAND.founder.toUpperCase()} · {BRAND.address.toUpperCase()}
          </p>
        </div>

        <div className="cinema-maison-copy">
          <img
            src={BRAND.logo}
            alt=""
            className="cinema-watermark-crest"
            aria-hidden="true"
          />
          <p className="eyebrow">Hey friend!</p>
          <h2 className="mg-display-caps">I&rsquo;m {BRAND.founder}</h2>
          <span className="mg-short-rule" aria-hidden="true" />
          <p className="cinema-world-p">
            With years of experience and a passion for visual storytelling, I specialize in
            wedding, portrait, candid, and pre-wedding photography defined by light, warmth,
            and quiet elegance.
          </p>
          <p className="cinema-world-p">
            From 2017 to 2024, MemoryBox Studio has been honoured with accolades including
            &ldquo;Top Wedding Photographer&rdquo; and earned over 100+ glowing five-star
            reviews across Google and leading wedding platforms.
          </p>
          <blockquote className="cinema-maison-quote">
            &ldquo;I love to meet new couples and families, and capture their cherished
            memories behind the lens.&rdquo;
          </blockquote>

          <div className="stats-row">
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

          <div style={{ marginTop: 36 }}>
            <Link to="/contact" className="outline-button">
              Work with Shubham <HairlineArrow />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
