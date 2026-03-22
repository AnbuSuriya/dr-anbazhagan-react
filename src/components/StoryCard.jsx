import { PALETTES, BUTTON_LABEL } from '../data/storiesData';

const TYPE_ICON = { audio: '♪', video: '▶' };

export default function StoryCard({ story, index, onOpen }) {
  const pal = PALETTES[index % PALETTES.length];
  const initials = story.name.split(/[\s,]+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
  const isMedia = story.type === 'audio' || story.type === 'video';
  const iconHTML = TYPE_ICON[story.type];
  const label = BUTTON_LABEL[story.type] || 'Open';

  function handleKey(e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(story.id); }
  }

  const mediaPreview = story.type === 'audio'
    ? (
      <div className="story-media-preview story-media-preview--audio" style={{ background: pal.bg }} aria-hidden="true">
        <div className="smp-avatar" style={{ background: pal.light, color: pal.accent }}>{initials}</div>
        <div className="smp-bars">
          {[...Array(7)].map((_, i) => <span key={i} style={{ background: pal.accent }}></span>)}
        </div>
      </div>
    )
    : (
      <div className="story-media-preview story-media-preview--video" style={{ background: pal.bg }} aria-hidden="true">
        <div className="smp-avatar" style={{ background: pal.light, color: pal.accent }}>{initials}</div>
        <div className="smp-play" style={{ background: pal.light, color: pal.accent }}>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z" /></svg>
        </div>
      </div>
    );

  return (
    <article
      className="story-card fade-in"
      data-story={story.id}
      data-type={story.type}
      tabIndex={0}
      role="button"
      aria-label={`${label} story from ${story.name}`}
      onClick={() => onOpen(story.id)}
      onKeyDown={handleKey}
      style={{ transitionDelay: `${index * 0.12}s` }}
    >
      <div className="story-card-body">
        {isMedia ? mediaPreview : <p className="story-quote">{story.quote}</p>}
        <div className="story-author">
          <strong>{story.name}</strong>
          <span>{story.role}</span>
        </div>
        <button
          className="story-read-btn"
          onClick={(e) => { e.stopPropagation(); onOpen(story.id); }}
        >
          {iconHTML && <span className="story-type-icon" aria-hidden="true">{iconHTML}</span>}
          {label}
        </button>
      </div>
    </article>
  );
}
