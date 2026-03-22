import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function imgFail(img) {
  img.style.display = 'none';
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && menuOpen) setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  function scrollTo(e, hash) {
    e.preventDefault();
    setMenuOpen(false);
    function doScroll() {
      const el = document.querySelector(hash);
      if (!el) return;
      const navEl = document.getElementById('nav');
      const offset = navEl ? navEl.offsetHeight : 72;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    if (isHome) {
      doScroll();
    } else {
      navigate('/');
      setTimeout(doScroll, 450);
    }
  }

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`} id="nav" aria-label="Main navigation">
        <div className="nav-inner">
          <Link to="/" className="nav-logo">
            <img className="nav-logo-sig" src={`${import.meta.env.BASE_URL}assets/images/hero/logo-sig.png`} alt="Dr. K. V. Anbazhagan" onError={(e) => imgFail(e.target)} />
            <span className="nav-logo-text">Dr. K. V. Anbazhagan</span>
          </Link>
          <ul className="nav-links" role="list">
            <li><Link to="/" aria-current={isHome ? 'page' : undefined}>Home</Link></li>
            <li><a href="#timeline" onClick={(e) => scrollTo(e, '#timeline')}>Legacy</a></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/stories">Stories</Link></li>
          </ul>
          <a href="#footer" className="nav-cta" onClick={(e) => scrollTo(e, '#footer')}>Write to Us</a>
          <button
            className="nav-hamburger"
            id="navHamburger"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <img src={`${import.meta.env.BASE_URL}assets/icons/Menu.svg`} alt="" width="24" height="24" aria-hidden="true" onError={(e) => { e.target.style.opacity = '0'; }} />
          </button>
        </div>
      </nav>

      <div className={`nav-mobile-menu${menuOpen ? ' open' : ''}`} id="navMobileMenu" aria-hidden={!menuOpen}>
        <div className="nav-mobile-header">
          <img className="nav-logo-sig" src={`${import.meta.env.BASE_URL}assets/images/hero/logo-sig.png`} alt="Dr. K. V. Anbazhagan" onError={(e) => imgFail(e.target)} />
          <button className="nav-mobile-close" id="navMobileClose" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            <img src={`${import.meta.env.BASE_URL}assets/icons/Close.svg`} alt="" width="24" height="24" aria-hidden="true" onError={(e) => { e.target.style.opacity = '0'; }} />
          </button>
        </div>
        <div className="nav-mobile-links">
          <Link to="/" className="nav-mobile-link" aria-current={isHome ? 'page' : undefined} onClick={() => setMenuOpen(false)}>Home</Link>
          <a href="#timeline" className="nav-mobile-link" onClick={(e) => scrollTo(e, '#timeline')}>Legacy</a>
          <Link to="/gallery" className="nav-mobile-link" onClick={() => setMenuOpen(false)}>Gallery</Link>
          <Link to="/stories" className="nav-mobile-link" onClick={() => setMenuOpen(false)}>Stories</Link>
        </div>
        <a href="#footer" className="nav-mobile-cta" onClick={(e) => scrollTo(e, '#footer')}>Write to Us</a>
      </div>
    </>
  );
}
