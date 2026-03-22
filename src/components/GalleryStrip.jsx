import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

function imgFail(img) {
  const parent = img.parentElement;
  if (parent) parent.classList.add('no-img');
  img.remove();
}

function imgRetry(img) {
  const retries = parseInt(img.dataset.retries || '0');
  if (retries < 3) {
    img.dataset.retries = retries + 1;
    setTimeout(() => { const s = img.src; img.src = ''; img.src = s; }, 2000);
  } else {
    imgFail(img);
  }
}

const ROW1 = [
  'IMG-20190704-WA0011.jpg','IMG-20231001-WA0025.jpg','IMG_20210815_121926.jpg',
  'KZMF2615.JPG','IMG_20200331_132601_Burst01.jpg','IMG_20211107_144724.jpg',
  'IMG_20200111_102211.jpg','IMG_20210725_145233.jpg','IMG_20230528_202917994.jpg',
];
const ROW2 = [
  'DRNC8998.JPG','IMG_20230501_122302633.jpg','IMG_20200710_155805.jpg',
  'IMG-20230729-WA0004.jpg','00004029-PHOTO-2020-11-15-17-20-07.jpg','IMG_20230528_205137175.jpg',
  'IMG_20220709_100715.jpg','IMG-20250420-WA0006.jpg','IMG_20220311_002355.jpg',
];
const ROW3 = [
  'IMG-20220128-WA0008.jpg','IMG_20211107_142303.jpg','IMG_20211008_201612.jpg',
  'IMG-20230602-WA0035.jpg','IMG-20180829-WA0071.jpg','IMG-20230708-WA0033.jpg',
  'IMG_20211107_141312.jpg','IMG_20220412_002453.jpg','IMG_20230404_182117526.jpg',
];

const DURATIONS = [40, 36, 50];
const EPOCH_KEY = 'galleryAnimEpoch';

export default function GalleryStrip() {
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const row3Ref = useRef(null);
  const refs = [row1Ref, row2Ref, row3Ref];

  useEffect(() => {
    let epoch = parseInt(sessionStorage.getItem(EPOCH_KEY), 10);
    if (!epoch || isNaN(epoch)) {
      epoch = Date.now();
      sessionStorage.setItem(EPOCH_KEY, epoch);
    }
    const elapsedSec = (Date.now() - epoch) / 1000;
    refs.forEach((ref, i) => {
      if (ref.current) {
        const seek = -(elapsedSec % DURATIONS[i]);
        ref.current.style.animationDelay = seek + 's';
      }
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const items = document.querySelectorAll('.gs-item');
    if (!items.length) return;

    let rafId;
    function updateEffects() {
      const vw = window.innerWidth;
      const center = vw / 2;
      items.forEach((item) => {
        const rect = item.getBoundingClientRect();
        if (rect.right < 0 || rect.left > vw) {
          item.style.filter = '';
          item.style.opacity = '';
          return;
        }
        const itemCenter = rect.left + rect.width / 2;
        const dist = Math.abs(itemCenter - center);
        const ratio = Math.min(dist / (vw * 0.48), 1);
        const eased = ratio * ratio;
        const blur = (eased * 4).toFixed(1);
        const opacity = (1 - eased * 0.42).toFixed(2);
        item.style.filter = blur > 0 ? `blur(${blur}px)` : '';
        item.style.opacity = opacity;
      });
      rafId = requestAnimationFrame(updateEffects);
    }
    rafId = requestAnimationFrame(updateEffects);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const renderRow = (images, cls, ref) => (
    <div className="gs-row">
      <div className={`gs-row-inner ${cls}`} ref={ref}>
        {images.map((img) => (
          <div className="gs-item" key={img}>
            <img src={`${import.meta.env.BASE_URL}assets/images/gallery/${img}`} alt="" onError={(e) => imgRetry(e.target)} />
          </div>
        ))}
        {images.map((img) => (
          <div className="gs-item" key={`dup-${img}`} aria-hidden="true">
            <img src={`${import.meta.env.BASE_URL}assets/images/gallery/${img}`} alt="" onError={(e) => imgRetry(e.target)} />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section className="gallery-section" id="gallery" aria-label="Photo gallery">
      <div className="container">
        <div className="section-header fade-in">
          <h2>Moments in Time</h2>
          <p className="section-sub">A visual archive of a life beautifully lived</p>
        </div>
      </div>

      <div className="gallery-strip-wrapper">
        {renderRow(ROW1, 'gs-row-inner--fwd', row1Ref)}
        {renderRow(ROW2, 'gs-row-inner--rev', row2Ref)}
        {renderRow(ROW3, 'gs-row-inner--fwd gs-row-inner--slow', row3Ref)}
      </div>


      <div className="section-cta">
        <Link to="/gallery" className="nav-cta">View All Photos</Link>
      </div>
    </section>
  );
}
