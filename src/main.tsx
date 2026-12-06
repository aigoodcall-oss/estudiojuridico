import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './index.css';

// Propuestas de color: ?tema=a | b | c  (por defecto "a")
const tema = new URLSearchParams(window.location.search).get('tema');
document.documentElement.dataset.tema = tema === 'b' || tema === 'c' ? tema : 'a';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
