import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import GalleryPage from './pages/GalleryPage';
import StoriesPage from './pages/StoriesPage';
import LoadingScreen from './components/LoadingScreen';
import './styles/loading.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <ScrollToTop />
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/stories" element={<StoriesPage />} />
      </Routes>
    </>
  );
}

export default App;
