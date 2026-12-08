import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {inject} from '@vercel/analytics';
import App from './App.tsx';
import './index.css';

// Initialize Vercel Web Analytics
inject();

// Safely catch and suppress unhandled browser extension errors/rejections (e.g., MetaMask inpage.js)
const isBrowserExtensionNoise = (text: string) =>
  text.includes('chrome-extension://') ||
  text.includes('moz-extension://') ||
  text.includes('MetaMask') ||
  text.includes('nkbihfbeogaeaoehlefnkodbefgpgknn');

window.addEventListener(
  'error',
  (event) => {
    const details = [event.message, event.filename, event.error?.stack].filter(Boolean).join(' ');
    if (isBrowserExtensionNoise(details)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true,
);

window.addEventListener(
  'unhandledrejection',
  (event) => {
    const reason = event.reason;
    const details = [
      typeof reason === 'string' ? reason : reason?.message,
      reason?.stack,
      String(reason || ''),
    ]
      .filter(Boolean)
      .join(' ');
    if (isBrowserExtensionNoise(details)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true,
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
