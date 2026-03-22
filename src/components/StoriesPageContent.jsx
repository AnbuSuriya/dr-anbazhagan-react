import { useState, useEffect, useRef } from 'react';
import { STORIES_LIST, FAMILY_LIST } from '../data/storiesData';
import StoryCard from './StoryCard';
import StoryModal from './StoryModal';

export default function StoriesPageContent() {
  const [activeTab, setActiveTab] = useState('stories');
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openStory, setOpenStory] = useState(null);
  const contentRef = useRef(null);

  // Animate cards into view
  useEffect(() => {
    if (!contentRef.current) return;
    const els = contentRef.current.querySelectorAll('.fade-in, .story-card');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [activeTab]);

  const filteredStories = STORIES_LIST.filter((s) => {
    const typeMatch = activeFilter === 'all' || s.type === activeFilter;
    const textMatch = !searchQuery || (s.name + s.role + s.quote).toLowerCase().includes(searchQuery);
    return typeMatch && textMatch;
  });

  return (
    <div className="stories-page-content" ref={contentRef}>
      {/* Tabs */}
      <div className="sp-tabs" role="tablist">
        <button
          className={`sp-tab${activeTab === 'stories' ? ' active' : ''}`}
          role="tab"
          aria-selected={activeTab === 'stories'}
          data-tab="stories"
          onClick={() => setActiveTab('stories')}
        >
          Stories
        </button>
        <button
          className={`sp-tab${activeTab === 'family' ? ' active' : ''}`}
          role="tab"
          aria-selected={activeTab === 'family'}
          data-tab="family"
          onClick={() => setActiveTab('family')}
        >
          Birthday Film
        </button>
      </div>

      {/* Stories panel */}
      <div id="spPanelStories" className={`sp-panel${activeTab !== 'stories' ? ' sp-panel--hidden' : ''}`} role="tabpanel">
        {/* Search */}
        <div className="sp-search-wrap">
          <input
            type="search"
            id="storiesSearch"
            className="sp-search"
            placeholder="Search by name or role…"
            aria-label="Search stories"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value.trim().toLowerCase())}
          />
        </div>

        {/* Filters */}
        <div className="sp-filters" role="group" aria-label="Filter by type">
          {['all', 'text-only', 'audio'].map((f) => (
            <button
              key={f}
              className={`sp-filter-btn${activeFilter === f ? ' active' : ''}`}
              data-filter={f}
              onClick={() => setActiveFilter(f)}
            >
              {f === 'all' ? 'All' : f === 'text-only' ? 'Written' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="stories-grid" id="storiesGrid">
          {filteredStories.map((s, i) => (
            <StoryCard key={s.id} story={s} index={i} onOpen={setOpenStory} />
          ))}
        </div>
        {filteredStories.length === 0 && (
          <p id="spNoResults" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-mid)' }}>
            No stories match your search.
          </p>
        )}
      </div>

      {/* Birthday Film panel */}
      <div id="spPanelFamily" className={`sp-panel${activeTab !== 'family' ? ' sp-panel--hidden' : ''}`} role="tabpanel">
        <div className="birthday-film-wrap">
          <div className="birthday-film-placeholder">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none" />
            </svg>
            <p>Birthday Wishes Film — Coming Soon</p>
            <span>A 31-minute compilation of heartfelt wishes from family, friends &amp; patrons</span>
          </div>
        </div>
      </div>

      {openStory && <StoryModal storyId={openStory} onClose={() => setOpenStory(null)} />}
    </div>
  );
}
