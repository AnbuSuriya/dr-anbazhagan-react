import { useEffect, useRef, useState } from 'react';

function imgFail(img) {
  const parent = img.parentElement;
  if (parent) {
    if (img.alt) parent.dataset.label = img.alt;
    parent.classList.add('no-img');
  }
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

function buildPhotos(imgs, title) {
  if (!imgs || !imgs.length) return null;
  return imgs.map((item, i) => {
    const src      = typeof item === 'string' ? item : item.src;
    const position = typeof item === 'object' && item.position ? item.position : '';
    const key      = src + i;
    return (
      <div key={key} className={`t-photo${i === 0 ? ' t-photo--large' : ''}`}>
        <img
          src={`${import.meta.env.BASE_URL}${src}`}
          alt={title}
          style={position ? { objectPosition: position } : undefined}
          onError={(e) => imgRetry(e.target)}
        />
      </div>
    );
  });
}

function TimelineSlide({ slide, isCurrent }) {
  const slideRef = useRef(null);

  useEffect(() => {
    if (!isCurrent || !slideRef.current) return;
    slideRef.current.querySelectorAll('.slide-left, .slide-right').forEach((el) => {
      el.classList.remove('visible');
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('visible')));
    });
  }, [isCurrent]);

  return (
    <div
      className="timeline-slide"
      ref={slideRef}
      role="group"
      aria-label={`${slide.year}: ${slide.title}`}
    >
      <div className="timeline-year-bg" aria-hidden="true">{slide.year}</div>
      <div className="timeline-content">
        <div className="timeline-text slide-left">
          <span className="t-year">{slide.year}</span>
          <h3>{slide.title}</h3>
          <p>{slide.body}</p>
        </div>
        <div className="timeline-photos slide-right">
          {buildPhotos(slide.img, slide.title)}
        </div>
      </div>
    </div>
  );
}

export default function Timeline() {
  const [slides, setSlides] = useState([]);
  const [current, setCurrent] = useState(0);
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const sectionRef = useRef(null);
  const currentRef = useRef(0);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}assets/data/timeline.json`)
      .then((r) => r.json())
      .then((data) => setSlides(data.timeline || []))
      .catch(console.error);
  }, []);

  // Fade-in for intro heading
  useEffect(() => {
    if (!sectionRef.current) return;
    const els = sectionRef.current.querySelectorAll('.fade-in');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  function goTo(index, total) {
    const clamped = Math.max(0, Math.min(index, total - 1));
    currentRef.current = clamped;
    setCurrent(clamped);
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${clamped * trackRef.current.clientWidth}px)`;
    }
  }

  // Scrollytelling
  useEffect(() => {
    if (!slides.length || !containerRef.current) return;
    const total = slides.length;

    function onPageScroll() {
      const sc = containerRef.current;
      if (!sc) return;
      const scrollableDistance = sc.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return;
      const containerTop = sc.getBoundingClientRect().top + window.scrollY;
      const scrolled = window.scrollY - containerTop;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableDistance));
      const newIndex = Math.round(progress * (total - 1));
      if (newIndex !== currentRef.current) goTo(newIndex, total);
    }

    window.addEventListener('scroll', onPageScroll, { passive: true });
    onPageScroll();
    return () => window.removeEventListener('scroll', onPageScroll);
  }, [slides]);

  // Keyboard navigation
  useEffect(() => {
    if (!slides.length) return;
    const total = slides.length;
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') goTo(currentRef.current + 1, total);
      if (e.key === 'ArrowLeft')  goTo(currentRef.current - 1, total);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [slides]);

  return (
    <section className="timeline-section" id="timeline" aria-label="Life timeline" ref={sectionRef}>
      <div className="life-story-intro fade-in">
        <div className="section-header">
          <h2>A Life of Healing &amp; Heart</h2>
          <p className="section-sub">The man behind the white coat</p>
        </div>
      </div>

      <div className="timeline-scroll-container" ref={containerRef}>
        <div className="timeline-sticky">
          <div className="timeline-track" id="timelineTrack" ref={trackRef} role="region" aria-label="Timeline slides">
            {slides.map((slide, i) => (
              <TimelineSlide key={slide.year} slide={slide} isCurrent={current === i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
