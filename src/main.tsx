import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { warnAboutMissingContent } from './config/wedding';
import './index.css';

warnAboutMissingContent();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
