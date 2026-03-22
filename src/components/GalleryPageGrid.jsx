import { useState, useEffect, useRef, useCallback } from 'react';
import { GALLERY_ROWS } from '../data/galleryData';

const ALL_IMAGES = GALLERY_ROWS.flat();
const BATCH = 40;
const TOTAL = ALL_IMAGES.length;

function imgRetry(img, onFail) {
  const retries = parseInt(img.dataset.retries || '0');
  if (retries < 3) {
    img.dataset.retries = retries + 1;
    setTimeout(() => { const s = img.src; img.src = ''; img.src = s; }, 2000);
  } else {
    onFail();
  }
}

// Deterministic skeleton heights - gives masonry the right feel before images load
const HEIGHTS = [180, 240, 160, 220, 200, 260, 140, 190, 230, 170];
function skeletonH(i) { return HEIGHTS[i % HEIGHTS.length]; }

export default function GalleryPageGrid() {
  const [rendered, setRendered]     = useState(BATCH);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const sentinelRef = useRef(null);
  const gridRef     = useRef(null);

  // Infinite scroll - load next batch when sentinel enters viewport
  useEffect(() => {
    if (rendered >= TOTAL) return;
    const io = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) setRendered((r) => Math.min(r + BATCH, TOTAL)); },
      { rootMargin: '600px' }
    );
    if (sentinelRef.current) io.observe(sentinelRef.current);
    return () => io.disconnect();
  }, [rendered]);

  const openLightbox = useCallback((idx) => {
    setLightboxIdx(idx);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIdx(null);
    document.body.style.overflow = '';
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape')      closeLightbox();
      if (e.key === 'ArrowRight')  setLightboxIdx((i) => (i + 1) % TOTAL);
      if (e.key === 'ArrowLeft')   setLightboxIdx((i) => (i - 1 + TOTAL) % TOTAL);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxIdx, closeLightbox]);

  const pct = Math.round((rendered / TOTAL) * 100);

  return (
    <>
      <div className="gp-masonry" id="gpMasonry" ref={gridRef}>
        {ALL_IMAGES.slice(0, rendered).map((img, i) => (
          <div
            key={`${img}-${i}`}
            className="gp-item"
            style={{ minHeight: skeletonH(i) }}
            onClick={() => openLightbox(i)}
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/images/gallery/${img}`}
              alt=""
              loading="lazy"
              onLoad={(e) => {
                const el = e.target.parentElement;
                el.style.minHeight = '';   // let natural image height take over
                el.classList.add('loaded');
              }}
              onError={(e) => imgRetry(e.target, () => { e.target.parentElement.style.display = 'none'; })}
            />
          </div>
        ))}
      </div>

      {/* Sentinel + progress */}
      <div ref={sentinelRef} className="gp-sentinel" />
      {rendered < TOTAL && (
        <div className="gp-progress-wrap">
          <div className="gp-progress-bar">
            <div className="gp-progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <span className="gp-progress-label">{rendered} of {TOTAL} photos</span>
        </div>
      )}

      {/* Lightbox */}
      <div
        className={`gp-lightbox${lightboxIdx !== null ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Photo viewer"
        aria-hidden={lightboxIdx === null}
        onClick={closeLightbox}
      >
        <button className="gp-lightbox-close" aria-label="Close photo" onClick={closeLightbox}>&#10005;</button>
        <button
          className="gp-lightbox-prev"
          aria-label="Previous photo"
          onClick={(e) => { e.stopPropagation(); setLightboxIdx((i) => (i - 1 + TOTAL) % TOTAL); }}
        >&#8249;</button>
        {lightboxIdx !== null && (
          <img
            className="gp-lightbox-img"
            src={`${import.meta.env.BASE_URL}assets/images/gallery/${ALL_IMAGES[lightboxIdx]}`}
            alt=""
            onClick={(e) => e.stopPropagation()}
          />
        )}
        <button
          className="gp-lightbox-next"
          aria-label="Next photo"
          onClick={(e) => { e.stopPropagation(); setLightboxIdx((i) => (i + 1) % TOTAL); }}
        >&#8250;</button>
      </div>
    </>
  );
}
