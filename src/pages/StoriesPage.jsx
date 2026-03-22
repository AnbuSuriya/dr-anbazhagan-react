import Nav from '../components/Nav';
import Footer from '../components/Footer';
import StoriesPageContent from '../components/StoriesPageContent';

export default function StoriesPage() {
  return (
    <>
      <Nav />
      <header className="sp-hero">
        <span className="section-label">Messages &amp; Memories</span>
        <h1>Stories</h1>
        <p className="section-sub">Voices from those whose lives he touched.</p>
      </header>
      <section className="sp-section" aria-label="Stories">
        <StoriesPageContent />
      </section>
      <Footer />
    </>
  );
}
