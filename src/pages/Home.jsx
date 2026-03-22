import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Timeline from '../components/Timeline';
import GalleryStrip from '../components/GalleryStrip';
import StoriesSection from '../components/StoriesSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Timeline />
      <GalleryStrip />
      <StoriesSection />
      <Footer />
    </>
  );
}
