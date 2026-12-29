import { FormEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Eye, EyeOff, KeyRound, Lock, QrCode, ShieldCheck } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { HairlineArrow } from '../components/HairlineArrow';
import { QrScannerModal } from '../components/QrScannerModal';
import { usePageAnimations } from '../hooks/usePageAnimations';

const WEDFARE_BASE_URL = 'https://wedfare.vercel.app';

export function ClientLoginPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [eventCode, setEventCode] = useState('');
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState('');
  const [redirecting, setRedirecting] = useState(false);
  const [targetUrl, setTargetUrl] = useState('');
  const [qrOpen, setQrOpen] = useState(false);

  usePageAnimations(ref);

  const openAlbumUrl = (url: string) => {
    setTargetUrl(url);
    setRedirecting(true);
    window.setTimeout(() => {
      window.location.href = url;
    }, 800);
  };

  const handleQrDetected = (rawText: string) => {
    setQrOpen(false);
    setError('');
    const text = rawText.trim();

    // 1. Direct Wedfare / gallery URL (matches ClientQrModal output)
    if (/^https?:\/\//i.test(text)) {
      openAlbumUrl(text);
      return;
    }

    // 2. JSON payload { code, pin }
    if (text.startsWith('{')) {
      try {
        const parsed = JSON.parse(text) as { code?: string; pin?: string };
        if (parsed.code) {
          const cleanCode = String(parsed.code).trim().toUpperCase();
          const cleanPin = parsed.pin ? String(parsed.pin).trim() : '';
          setEventCode(cleanCode);
          if (cleanPin) {
            setPin(cleanPin);
            openAlbumUrl(
              `${WEDFARE_BASE_URL}/w/${encodeURIComponent(cleanCode)}?pin=${encodeURIComponent(cleanPin)}`
            );
            return;
          }
          return;
        }
      } catch {
        // fall through to raw code
      }
    }

    // 3. Raw Event Code (e.g. AARAV-2026)
    const codeOnly = text.toUpperCase().replace(/\s+/g, '');
    setEventCode(codeOnly);
    openAlbumUrl(`${WEDFARE_BASE_URL}/w/${encodeURIComponent(codeOnly)}`);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    const cleanCode = eventCode.trim().toUpperCase().replace(/\s+/g, '');
    const cleanPin = pin.trim();

    if (!cleanCode) {
      setError('Please enter your unique Event Code (shared by MemoryBox Studio).');
      return;
    }
    if (cleanPin.length < 4) {
      setError('Please enter your PIN to unlock your private gallery.');
      return;
    }

    const albumUrl = `${WEDFARE_BASE_URL}/client?code=${encodeURIComponent(cleanCode)}&pin=${encodeURIComponent(cleanPin)}`;
    setTargetUrl(albumUrl);
    setRedirecting(true);

    // Smooth brief pause so the editorial transition feels intentional before opening Wedfare
    window.setTimeout(() => {
      window.location.href = albumUrl;
    }, 900);
  };

  return (
    <div ref={ref} className="inner-page client-login-page">
      <section className="inner-hero-band">
        <p className="eyebrow page-enter-stagger">Private Client Portal</p>
        <h1 className="mg-display-caps page-enter-stagger">
          Client
          <br />
          Gallery Login
        </h1>
        <p className="inner-hero-lead page-enter-stagger">
          Enter the private Event Code and PIN shared with you by MemoryBox Studio to
          access your wedding photographs, AI selfie finder, Drive downloads, and album
          details.
        </p>
      </section>

      <section className="client-login-wrap">
        <div className="client-login-card reveal-image">
          <div className="client-login-crest">
            <img src={BRAND.logo} alt="MemoryBox Studio" />
            <span className="eyebrow">Powered by Wedfare</span>
          </div>

          {redirecting ? (
            <div className="client-login-redirecting">
              <div className="client-login-spinner" aria-hidden="true" />
              <p className="eyebrow">Connecting to Wedfare</p>
              <h2 className="mg-display-title" style={{ fontSize: 34, marginTop: 10 }}>
                Opening your private gallery…
              </h2>
              <p className="client-login-subnote">
                If you are not redirected automatically, use the button below.
              </p>
              <a
                href={targetUrl}
                className="outline-button outline-button--dark"
                rel="noopener noreferrer"
              >
                Open Gallery Now
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="client-login-field">
                <label htmlFor="wf-code">
                  <KeyRound size={12} strokeWidth={1.5} />
                  Event Code
                </label>
                <input
                  id="wf-code"
                  name="eventCode"
                  type="text"
                  autoComplete="username"
                  placeholder="e.g. AARAV-2026"
                  value={eventCode}
                  onChange={(e) => {
                    setEventCode(e.target.value.toUpperCase());
                    if (error) setError('');
                  }}
                  required
                />
              </div>

              <div className="client-login-field">
                <label htmlFor="wf-pin">
                  <Lock size={12} strokeWidth={1.5} />
                  Access PIN / Password
                </label>
                <div className="client-pin-wrap">
                  <input
                    id="wf-pin"
                    name="pin"
                    type={showPin ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your private PIN"
                    value={pin}
                    onChange={(e) => {
                      setPin(e.target.value);
                      if (error) setError('');
                    }}
                    required
                  />
                  <button
                    type="button"
                    className="client-pin-toggle"
                    onClick={() => setShowPin((v) => !v)}
                    aria-label={showPin ? 'Hide PIN' : 'Show PIN'}
                  >
                    {showPin ? <EyeOff size={16} strokeWidth={1.4} /> : <Eye size={16} strokeWidth={1.4} />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="client-login-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="outline-button outline-button--dark client-login-submit">
                Access My Gallery
                <HairlineArrow />
              </button>

              <div className="client-login-divider" aria-hidden="true">
                <span>or</span>
              </div>

              <button
                type="button"
                className="outline-button client-qr-btn"
                onClick={() => {
                  setError('');
                  setQrOpen(true);
                }}
              >
                <QrCode size={16} strokeWidth={1.4} />
                Scan QR Code to Enter
              </button>

              <div className="client-login-meta">
                <span className="client-login-secure">
                  <ShieldCheck size={14} strokeWidth={1.4} />
                  Protected via Wedfare Portal
                </span>
                <a
                  href={`${WEDFARE_BASE_URL}/client`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-portal-direct"
                >
                  Open full client panel <ArrowUpRight size={13} />
                </a>
              </div>
            </form>
          )}
        </div>

        <p className="client-login-help reveal-text">
          Don&rsquo;t have your Event Code or PIN yet?{' '}
          <Link to="/contact">Contact our studio</Link> or call{' '}
          <a href={BRAND.primaryPhoneTel}>{BRAND.phones[0]}</a>.
        </p>
      </section>

      <QrScannerModal
        open={qrOpen}
        onClose={() => setQrOpen(false)}
        onDetected={handleQrDetected}
      />
    </div>
  );
}
