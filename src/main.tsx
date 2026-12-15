import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/prata/400.css';
import '@fontsource/tenor-sans/400.css';
import '@fontsource/manrope/300.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import './styles/global.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
