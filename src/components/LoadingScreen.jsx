import { useEffect, useState } from 'react';

export default function LoadingScreen({ onDone }) {
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHiding(true);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  function handleTransitionEnd() {
    if (hiding) onDone();
  }

  return (
    <div
      className={`loading-screen${hiding ? ' loading-screen--hide' : ''}`}
      onTransitionEnd={handleTransitionEnd}
    >
      <div className="ls-center">
        {/* Moto-style ring spinner */}
        <div className="ls-ring-wrap">
          <svg className="ls-ring" viewBox="0 0 120 120" fill="none" aria-hidden="true">
            {/* Background track */}
            <circle cx="60" cy="60" r="50" stroke="rgba(111,151,238,0.15)" strokeWidth="5" />
            {/* Animated arc */}
            <circle
              cx="60" cy="60" r="50"
              stroke="url(#ls-grad)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="314"
              strokeDashoffset="314"
              className="ls-arc"
            />
            <defs>
              <linearGradient id="ls-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6F97EE" />
                <stop offset="100%" stopColor="#4a7de8" />
              </linearGradient>
            </defs>
          </svg>

          {/* Logo inside ring */}
          <div className="ls-logo-wrap">
            <img
              src={`${import.meta.env.BASE_URL}assets/images/hero/logo-sig.png`}
              alt=""
              className="ls-logo"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
        </div>

        {/* Name */}
        <p className="ls-name">Dr. K. V. Anbazhagan</p>
        <p className="ls-tagline">70 Years of Healing &amp; Heart</p>
      </div>
    </div>
  );
}
