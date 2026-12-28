import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const BASE = import.meta.env.BASE_URL;
const FRAMES = [
  `${BASE}assets/images/Footer/Photo-1.jpg`,
  `${BASE}assets/images/Footer/Photo-2.jpg`,
  `${BASE}assets/images/Footer/Photo-3.jpg`,
  `${BASE}assets/images/Footer/Photo-4.jpg`,
  `${BASE}assets/images/Footer/Photo-5.jpg`,
  `${BASE}assets/images/Footer/Photo-6.jpg`,
  `${BASE}assets/images/Footer/Photo-7.jpg`,
  `${BASE}assets/images/Footer/Photo-8.jpg`,
  `${BASE}assets/images/Footer/Photo-9.jpg`,
  `${BASE}assets/images/Footer/Photo-10.png`,
];

export default function Footer() {
  const [currentFrame, setCurrentFrame] = useState(0);
  const seqRef = useRef(null);
  const timerRef = useRef(null);

  // ── Paste your Google Apps Script Web App URL here ──────────
  const GAS_URL = 'https://script.google.com/macros/s/AKfycbwQoeM66HrVSrI1LgDd7galm-Sy1g8JQ2-pzGnFY64rFpSnlEOuoloaazfoHN2zVjU0/exec';
  // ────────────────────────────────────────────────────────────

  const [formState, setFormState] = useState({ name: '', location: '', phone: '', email: '', known: '', message: '' });
  const [fileLabel, setFileLabel] = useState('Choose files');
  const [fileHint, setFileHint] = useState('Images and videos accepted');
  const [submitMsg, setSubmitMsg] = useState('');
  const [submitOk, setSubmitOk] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showMsg, setShowMsg] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    if (!seqRef.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          if (!timerRef.current) {
            timerRef.current = setInterval(() => setCurrentFrame((f) => (f + 1) % FRAMES.length), 900);
          }
        } else {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
      });
    }, { threshold: 0.5 });
    io.observe(seqRef.current);
    return () => { io.disconnect(); clearInterval(timerRef.current); };
  }, []);

  // Fade-in observer
  const footerRef = useRef(null);
  useEffect(() => {
    if (!footerRef.current) return;
    const els = footerRef.current.querySelectorAll('.fade-in');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  function handleFileChange(e) {
    const n = e.target.files.length;
    if (n === 0) { setFileLabel('Choose files'); setFileHint('Images and videos accepted'); }
    else if (n === 1) { setFileLabel(e.target.files[0].name); setFileHint(e.target.files[0].name); }
    else { setFileLabel(`${n} files selected`); setFileHint(Array.from(e.target.files).map((f) => f.name).join(', ')); }
  }

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload  = () => resolve(reader.result.split(',')[1]);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!formRef.current.checkValidity()) { formRef.current.reportValidity(); return; }
    setSubmitting(true);

    try {
      const fd          = new FormData(formRef.current);
      const filesInput  = formRef.current.querySelector('input[type="file"]');
      const files       = [];

      if (filesInput && filesInput.files.length > 0) {
        for (const file of filesInput.files) {
          if (file.size > 15 * 1024 * 1024) {
            setSubmitMsg(`"${file.name}" is over 15 MB. Please choose a smaller file.`);
            setSubmitOk(false);
            setShowMsg(true);
            setSubmitting(false);
            setTimeout(() => setShowMsg(false), 6000);
            return;
          }
          const base64 = await fileToBase64(file);
          files.push({ name: file.name, type: file.type, data: base64 });
        }
      }

      const payload = {
        name:        fd.get('name')        || '',
        location:    fd.get('location')    || '',
        phone:       fd.get('phone')       || '',
        email:       fd.get('email')       || '',
        known_since: fd.get('known_since') || '',
        message:     fd.get('message')     || '',
        files,
      };

      // Send to Google Apps Script - no-cors avoids preflight issues
      await fetch(GAS_URL, {
        method:  'POST',
        mode:    'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body:    JSON.stringify(payload),
      });

      // With no-cors the response is opaque; assume success after send
      setSubmitMsg('Thank you - your message has been received!');
      setSubmitOk(true);
    } catch {
      setSubmitMsg('Could not send. Check your connection and try again.');
      setSubmitOk(false);
    }

    setShowMsg(true);
    setSubmitting(false);
    formRef.current.reset();
    setFileLabel('Choose files');
    setFileHint('Images and videos accepted');
    setTimeout(() => setShowMsg(false), 6000);
  }

  return (
    <footer className="footer" id="footer" aria-label="Footer" ref={footerRef}>
      <div className="footer-inner">
        <div className="footer-emblem" aria-hidden="true">
          <div className="footer-circle-seq" id="footerSeq" aria-hidden="true" ref={seqRef}>
            {FRAMES.map((src, i) => (
              <img key={src} className={`seq-frame${i === currentFrame ? ' active' : ''}`} src={src} alt="" />
            ))}
          </div>
        </div>
        <h2 className="footer-name">Dr. K. V. Anbazhagan</h2>
        <p className="footer-message">"70 years. A thousand lives touched. One extraordinary heart."</p>
      </div>

      <div className="footer-form-wrap">
        <div className="footer-form-inner">
          <div className="section-header fade-in">
            <span className="section-label">Get in Touch</span>
            <h2>Write to Us</h2>
            <p className="section-sub">Share a memory, a message, or simply your wishes for Dr. Anbazhagan on this milestone.</p>
          </div>
          <form
            className="wtu-form fade-in"
            id="wtuForm"
            noValidate
            ref={formRef}
            onSubmit={handleSubmit}
          >
            <div className="wtu-row">
              <div className="wtu-field">
                <label htmlFor="wtuName">Your Name <span className="wtu-req">*</span></label>
                <input type="text" id="wtuName" name="name" placeholder="Full name" required autoComplete="name" />
              </div>
              <div className="wtu-field">
                <label htmlFor="wtuLocation">Location &amp; How you know him <span className="wtu-req">*</span></label>
                <input type="text" id="wtuLocation" name="location" placeholder="e.g. Patient, Chennai" required />
              </div>
            </div>
            <div className="wtu-row">
              <div className="wtu-field">
                <label htmlFor="wtuPhone">Phone <span className="wtu-label-opt">(optional)</span></label>
                <input type="tel" id="wtuPhone" name="phone" placeholder="+91 98765 43210" autoComplete="tel" />
              </div>
              <div className="wtu-field">
                <label htmlFor="wtuEmail">Email <span className="wtu-label-opt">(optional)</span></label>
                <input type="email" id="wtuEmail" name="email" placeholder="you@example.com" autoComplete="email" />
              </div>
            </div>
            <div className="wtu-field">
              <label htmlFor="wtuKnown">How long have you known him? <span className="wtu-label-opt">(optional)</span></label>
              <input type="text" id="wtuKnown" name="known_since" placeholder="e.g. 15 years, since 2008..." />
            </div>
            <div className="wtu-field">
              <label htmlFor="wtuMessage">Your Message <span className="wtu-req">*</span></label>
              <textarea id="wtuMessage" name="message" rows="5" placeholder="A memory, a wish, a thought..." required></textarea>
            </div>
            <div className="wtu-field">
              <label>Attach Photos or Videos <span className="wtu-label-opt">(optional)</span></label>
              <label className="wtu-file-btn" htmlFor="wtuFiles">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                </svg>
                <span id="wtuFileLabel">{fileLabel}</span>
                <input type="file" id="wtuFiles" name="files" accept="image/*,video/*" multiple onChange={handleFileChange} />
              </label>
              <span className="wtu-file-hint" id="wtuFileHint">{fileHint}</span>
            </div>
            <button type="submit" className="wtu-submit" disabled={submitting}>
              {submitting ? 'Sending…' : 'Send Message'}
            </button>
            <p
              className={`wtu-success${showMsg ? ' visible' : ''}`}
              aria-live="polite"
              style={!submitOk ? { color: '#c0392b' } : {}}
            >
              {submitMsg}
            </p>
          </form>
        </div>
      </div>

      <div className="footer-strip">
        <div className="footer-strip-inner">
          <div className="footer-strip-top">
            <nav className="footer-strip-nav" aria-label="Footer navigation">
              <a href="#hero" onClick={(e) => { e.preventDefault(); const el = document.querySelector('#hero'); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' }); }}>Home</a>
              <a href="#timeline" onClick={(e) => { e.preventDefault(); const el = document.querySelector('#timeline'); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' }); }}>Legacy</a>
              <Link to="/gallery">Gallery</Link>
              <Link to="/stories">Stories</Link>
              <a href="#footer" onClick={(e) => { e.preventDefault(); document.querySelector('#footer')?.scrollIntoView({ behavior: 'smooth' }); }}>Write to Us</a>
            </nav>
            <span className="footer-made-love">Made with <span className="heart">&#10084;</span> by <strong>Aswin</strong> &amp; <strong>Anbu</strong></span>
          </div>
          <div className="footer-divider"></div>
          <div className="footer-strip-bottom">
            <span className="footer-copy">&#169; {new Date().getFullYear()} &middot; Dr. K. V. Anbazhagan</span>
            <div className="footer-credit-de">
              <span>Powered by</span>
              <a href="https://dawnember.in/" target="_blank" rel="noopener" aria-label="DawnEmber">
                <img src={`${BASE}assets/images/Dawnember/logo-name.svg`} alt="DawnEmber" onError={(e) => { e.target.style.display = 'none'; }} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
