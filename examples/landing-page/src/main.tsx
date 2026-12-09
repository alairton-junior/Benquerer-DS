import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'benquerer-ds/styles.css';
import { LandingPage } from './templates/landing-page';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Elemento raiz da landing page ausente.');
}

createRoot(root).render(
  <StrictMode>
    <LandingPage />
  </StrictMode>,
);
