import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'benquerer-ds/styles.css';
import { Application } from './templates/application';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Elemento raiz da demonstração ausente.');
}

createRoot(root).render(
  <StrictMode>
    <Application />
  </StrictMode>,
);
