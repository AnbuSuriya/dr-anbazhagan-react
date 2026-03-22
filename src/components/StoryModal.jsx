import { useEffect, useRef } from 'react';
import { STORY_DETAIL } from '../data/storiesData';

export default function StoryModal({ storyId, onClose }) {
  const overlayRef = useRef(null);
  const closeBtnRef = useRef(null);
  const story = storyId ? STORY_DETAIL[storyId] : null;

  useEffect(() => {
    if (!story) return;
    document.body.style.overflow = 'hidden';
    setTimeout(() => closeBtnRef.current?.focus(), 50);
    return () => { document.body.style.overflow = ''; };
  }, [story]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  function handleOverlayClick(e) {
    if (e.target === overlayRef.current) onClose();
  }

  function handleModalClose() {
    const media = overlayRef.current?.querySelector('audio, video');
    if (media) media.pause();
    onClose();
  }

  if (!story) return null;

  return (
    <div
      className="modal-overlay open"
      id="storyModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      aria-hidden="false"
      ref={overlayRef}
      onClick={handleOverlayClick}
    >
      <div className="modal-box">
        <button className="modal-close" ref={closeBtnRef} aria-label="Close story" onClick={handleModalClose}>&#10005;</button>
        <div className="modal-content" id="modalContent">
          {story.type === 'audio' && story.audio && (
            <div className="modal-audio-wrap">
              <audio controls className="modal-audio" src={`/${story.audio}`}>
                Your browser does not support the audio element.
              </audio>
            </div>
          )}
          {story.type === 'video' && story.video && (
            <div className="modal-video-wrap">
              <video controls className="modal-video" src={`/${story.video}`} playsInline>
                Your browser does not support the video element.
              </video>
            </div>
          )}
          <h3 id="modalTitle">{story.name}</h3>
          <span className="modal-role">{story.role}</span>
          {story.paragraphs && story.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          {story.transcript && story.transcript.trim() && (
            <div className="modal-transcript">
              <p className="modal-transcript-label">Transcript</p>
              <p>{story.transcript.trim()}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
