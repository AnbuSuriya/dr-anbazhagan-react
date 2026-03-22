import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter as BrowserRouter } from 'react-router-dom';
import App from './App.jsx';

import './styles/variables.css';
import './styles/global.css';
import './styles/hero.css';
import './styles/timeline.css';
import './styles/gallery.css';
import './styles/gallery-page.css';
import './styles/stories.css';
import './styles/footer.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
