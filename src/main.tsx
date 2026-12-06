import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './index.css';

// Tema elegido: A (foto de fondo). Las propuestas B y C siguen en index.css por si se quieren revisar.
document.documentElement.dataset.tema = 'a';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
