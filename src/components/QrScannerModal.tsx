import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, ImageUp, X } from 'lucide-react';

interface QrScannerModalProps {
  open: boolean;
  onClose: () => void;
  onDetected: (decodedText: string) => void;
}

const READER_ELEMENT_ID = 'mb-qr-reader';

export function QrScannerModal({ open, onClose, onDetected }: QrScannerModalProps) {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<'starting' | 'scanning' | 'error'>('starting');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const scanner = new Html5Qrcode(READER_ELEMENT_ID);
    scannerRef.current = scanner;
    setStatus('starting');
    setErrorMsg('');

    const startCamera = async () => {
      try {
        await scanner.start(
          { facingMode: 'environment' },
          { fps: 10, qrbox: { width: 220, height: 220 } },
          (decoded) => {
            if (cancelled) return;
            cancelled = true;
            scanner
              .stop()
              .catch(() => {})
              .finally(() => onDetected(decoded));
          },
          () => {
            // ignore frame decode misses
          }
        );
        if (!cancelled) setStatus('scanning');
      } catch {
        if (!cancelled) {
          setStatus('error');
          setErrorMsg(
            'Camera access is unavailable or blocked. Allow camera permission or upload your QR card image below.'
          );
        }
      }
    };

    // Wait one tick so the dialog container is mounted in DOM
    const timer = window.setTimeout(startCamera, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      const instance = scannerRef.current;
      scannerRef.current = null;
      if (instance && instance.isScanning) {
        instance.stop().catch(() => {});
      }
    };
  }, [open, onDetected]);

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');

    try {
      const instance = scannerRef.current || new Html5Qrcode(READER_ELEMENT_ID);
      if (instance.isScanning) {
        await instance.stop().catch(() => {});
      }
      const decoded = await instance.scanFile(file, false);
      onDetected(decoded);
    } catch {
      setErrorMsg('Could not find a valid QR code in that image. Please try another photo.');
    } finally {
      e.target.value = '';
    }
  };

  if (!open) return null;

  return (
    <div
      className="lightbox-backdrop qr-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Scan your wedding QR code"
      onClick={onClose}
    >
      <div className="qr-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="qr-modal-head">
          <div>
            <p className="eyebrow">Wedfare QR Access</p>
            <h2 className="qr-modal-title">Scan your QR Card</h2>
          </div>
          <button
            type="button"
            className="qr-modal-close"
            onClick={onClose}
            aria-label="Close QR scanner"
          >
            <X size={22} strokeWidth={1.4} />
          </button>
        </div>

        <div className="qr-viewfinder-wrap">
          <div id={READER_ELEMENT_ID} className="qr-reader-box" />
          <div className="qr-corner qr-corner--tl" aria-hidden="true" />
          <div className="qr-corner qr-corner--tr" aria-hidden="true" />
          <div className="qr-corner qr-corner--bl" aria-hidden="true" />
          <div className="qr-corner qr-corner--br" aria-hidden="true" />
          {status === 'starting' && (
            <p className="qr-status-overlay">
              <Camera size={16} strokeWidth={1.4} /> Opening camera…
            </p>
          )}
        </div>

        {errorMsg && (
          <p className="qr-modal-error" role="alert">
            {errorMsg}
          </p>
        )}

        <p className="qr-modal-hint">
          Hold your MemoryBox / Wedfare QR card inside the frame to enter your gallery
          automatically.
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={handleFileUpload}
        />

        <button
          type="button"
          className="outline-button qr-upload-btn"
          onClick={() => fileInputRef.current?.click()}
        >
          <ImageUp size={15} strokeWidth={1.5} />
          Upload QR Image Instead
        </button>
      </div>
    </div>
  );
}
