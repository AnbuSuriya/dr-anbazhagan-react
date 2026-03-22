import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import StoryModal from './StoryModal';

const HOME_STORIES = [
  { id: '21', type: 'text-only', quote: '"A doctor with patience with the patients."', name: 'Dhamu & Family', role: 'Patient, Vadavalli' },
  { id: '24', type: 'text-only', quote: '"நீங்கள் எங்கள் குடும்ப மருத்துவர் மட்டுமல்ல, நாங்கள் உண்மையிலேயே மதிக்கும் ஒருவர்."', name: 'விஜய் குமார்', role: 'விஜய் ஆட்டோ கேரேஜ்' },
  { id: '25', type: 'text-only', quote: '"பெயருக்கு ஏற்ற குணமா? குணத்திற்கு ஏற்ற பெயரா?"', name: 'Dr. P. S. பர்வதராஜன்', role: 'Doctor, RS Puram' },
];

export default function StoriesSection() {
  const [openStory, setOpenStory] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const els = sectionRef.current.querySelectorAll('.fade-in, .story-card');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="stories-section" id="stories" aria-label="Personal stories" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <h2>Words from the Heart</h2>
          <p className="section-sub">Memories shared by patients, friends, and family.</p>
        </div>

        <div className="stories-grid">
          {HOME_STORIES.map((s, i) => (
            <article
              key={s.id}
              className="story-card fade-in"
              data-story={s.id}
              tabIndex={0}
              role="button"
              aria-label={`Read story from ${s.name}`}
              style={{ transitionDelay: `${i * 0.12}s` }}
              onClick={() => setOpenStory(s.id)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenStory(s.id); } }}
            >
              <div className="story-card-body">
                <p className="story-quote">{s.quote}</p>
                <div className="story-author">
                  <strong>{s.name}</strong>
                  <span>{s.role}</span>
                </div>
                <button className="story-read-btn" onClick={(e) => { e.stopPropagation(); setOpenStory(s.id); }}>Read</button>
              </div>
            </article>
          ))}
        </div>

        <div className="section-cta">
          <Link to="/stories" className="nav-cta">See All Stories</Link>
        </div>
      </div>

      {openStory && <StoryModal storyId={openStory} onClose={() => setOpenStory(null)} />}
    </section>
  );
}
