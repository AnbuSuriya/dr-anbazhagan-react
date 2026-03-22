import { useEffect, useRef } from 'react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import GalleryPageGrid from '../components/GalleryPageGrid';

export default function GalleryPage() {
  const heroRef = useRef(null);

  useEffect(() => {
    if (!heroRef.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    heroRef.current.querySelectorAll('.fade-in').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Nav />
      <header className="gp-hero fade-in" ref={heroRef}>
        <span className="section-label">Visual Archive</span>
        <h1>Gallery</h1>
        <p className="section-sub">Every photograph, a memory. Every moment, a lifetime.</p>
      </header>
      <section className="gp-section" aria-label="Photo gallery">
        <GalleryPageGrid />
      </section>
      <Footer />
    </>
  );
}
