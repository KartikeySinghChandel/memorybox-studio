import { useEffect } from 'react';
import { X } from 'lucide-react';
import { GalleryPhoto } from '../data/siteData';

interface LightboxProps {
  photo: GalleryPhoto | null;
  onClose: () => void;
}

export function Lightbox({ photo, onClose }: LightboxProps) {
  useEffect(() => {
    if (!photo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close photograph"
      >
        <X size={28} strokeWidth={1.3} />
      </button>
      <img
        src={photo.src}
        alt={photo.alt}
        className="lightbox-img"
        onClick={(e) => e.stopPropagation()}
      />
      <p className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
        {photo.caption}
        {(photo.couple || photo.location) && (
          <span>
            {photo.couple} · {photo.location}
          </span>
        )}
      </p>
    </div>
  );
}
