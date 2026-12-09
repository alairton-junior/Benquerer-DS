import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'benquerer-ds/styles.css';
import { DeliveryPage } from './templates/delivery-page';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Elemento raiz da página de entrega ausente.');
}

createRoot(root).render(
  <StrictMode>
    <DeliveryPage />
  </StrictMode>,
);
