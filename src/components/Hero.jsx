import { useEffect, useRef } from 'react';

function imgFail(img) {
  const parent = img.parentElement;
  if (parent) {
    if (img.alt) parent.dataset.label = img.alt;
    parent.classList.add('no-img');
  }
  img.remove();
}

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const els = sectionRef.current?.querySelectorAll('.fade-in, .slide-left, .slide-right') || [];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="hero" id="hero" aria-label="Hero" ref={sectionRef}>
      <div className="hero-layout">
        <div className="hero-text fade-in">
          <h1>
            <span className="hero-line-top">Celebrating</span>
            <span className="hero-line-mid">70 Years of</span>
            <span className="hero-name">Dr. K. V. Anbazhagan</span>
          </h1>
          <p className="hero-sub">A life of healing, love, and service</p>
          <div className="hero-badge">
            <span className="badge-count">45+</span>
            <span className="badge-label">years of practice</span>
          </div>
        </div>

        <div className="hero-avatars" aria-hidden="true">
          <img className="hero-avatars-img" src={`${import.meta.env.BASE_URL}assets/images/hero/hero-avatars.png`} alt="" />
          <p>A Journey Through the Years</p>
        </div>

        <div className="hero-image fade-in fade-in--delay">
          <img
            src={`${import.meta.env.BASE_URL}assets/images/hero/doctor.png`}
            alt="Dr. K. V. Anbazhagan"
            onError={(e) => imgFail(e.target)}
          />
        </div>
      </div>
    </section>
  );
}
