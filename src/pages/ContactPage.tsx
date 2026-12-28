import { FormEvent, useRef, useState } from 'react';
import { Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { HairlineArrow } from '../components/HairlineArrow';
import { usePageAnimations } from '../hooks/usePageAnimations';

export function ContactPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  usePageAnimations(ref);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div ref={ref} className="inner-page">
      <section className="inner-hero-band">
        <p className="eyebrow page-enter-stagger">Begin a conversation</p>
        <h1 className="mg-display-caps page-enter-stagger">
          Let&rsquo;s capture
          <br />
          your story.
        </h1>
        <p className="inner-hero-lead page-enter-stagger">
          Share your wedding dates, destination, and vision with us. Based in Gwalior,
          MemoryBox Studio travels across India and beyond.
        </p>
      </section>

      <section className="enquiry-section" style={{ borderTop: 0, paddingTop: 10 }}>
        <div className="inquiry-form reveal-image">
          {submitted ? (
            <div className="form-success">
              <p className="eyebrow">Thank you</p>
              <h3>Your story has reached us.</h3>
              <p style={{ color: 'var(--bronze-soft)', maxWidth: 520, margin: '0 auto 24px' }}>
                {BRAND.founder} and the MemoryBox Studio team will connect with you shortly.
                For immediate assistance, call{' '}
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
                Send another inquiry <HairlineArrow />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="c-type">Looking For *</label>
                  <select id="c-type" name="eventType" required defaultValue="Wedding">
                    <option value="Wedding">Wedding Photography &amp; Film</option>
                    <option value="Pre Wedding">Pre-Wedding Shoot</option>
                    <option value="Engagement">Engagement / Proposal</option>
                    <option value="Haldi / Sangeet">Haldi / Sangeet / Reception</option>
                    <option value="Portrait">Portrait / Family Session</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="c-date">Wedding / Event Date *</label>
                  <input id="c-date" name="eventDate" type="date" required />
                </div>

                <div className="form-field">
                  <label htmlFor="c-bride">Bride&rsquo;s Name *</label>
                  <input id="c-bride" name="brideName" type="text" placeholder="e.g. Meera" required />
                </div>

                <div className="form-field">
                  <label htmlFor="c-groom">Groom&rsquo;s Name *</label>
                  <input id="c-groom" name="groomName" type="text" placeholder="e.g. Aditya" required />
                </div>

                <div className="form-field">
                  <label htmlFor="c-email">Email Address *</label>
                  <input id="c-email" name="email" type="email" placeholder="you@example.com" required />
                </div>

                <div className="form-field">
                  <label htmlFor="c-phone">Phone / WhatsApp *</label>
                  <input id="c-phone" name="phone" type="tel" placeholder="+91 98765 43210" required />
                </div>

                <div className="form-field is-full">
                  <label htmlFor="c-venue">Venue / Location / City *</label>
                  <input id="c-venue" name="venue" type="text" placeholder="Gwalior, Delhi, Kashmir, Manali..." required />
                </div>

                <div className="form-field is-full">
                  <label htmlFor="c-story">Tell us your story</label>
                  <textarea id="c-story" name="story" rows={4} placeholder="Share your celebration timeline and vision..." />
                </div>
              </div>

              <div className="form-submit-row">
                <span className="form-note">Direct: {BRAND.phones.join(' · ')}</span>
                <button type="submit" className="outline-button outline-button--dark">
                  Share your vision <HairlineArrow />
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="contact-details-grid reveal-text">
          <a href={`mailto:${BRAND.email}`} className="contact-detail-card">
            <Mail size={18} strokeWidth={1.3} />
            <span className="eyebrow">Write to us</span>
            <strong>{BRAND.email}</strong>
          </a>
          <a href={BRAND.primaryPhoneTel} className="contact-detail-card">
            <Phone size={18} strokeWidth={1.3} />
            <span className="eyebrow">Call us</span>
            <strong>{BRAND.phones.join(' / ')}</strong>
          </a>
          <div className="contact-detail-card">
            <MapPin size={18} strokeWidth={1.3} />
            <span className="eyebrow">Studio address</span>
            <strong>{BRAND.address}</strong>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 26, justifyContent: 'center', marginTop: 38, flexWrap: 'wrap' }}>
          <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="mg-inline-link">
            <Instagram size={15} strokeWidth={1.4} /> Instagram
          </a>
          <a href={BRAND.youtube} target="_blank" rel="noopener noreferrer" className="mg-inline-link">
            <Youtube size={15} strokeWidth={1.4} /> YouTube
          </a>
        </div>
      </section>
    </div>
  );
}
