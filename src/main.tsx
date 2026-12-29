import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  if (import.meta.env.DEV) {
    // Unregister any stale dev service worker so updated /fleet/ photos always load fresh
    navigator.serviceWorker.getRegistrations().then((regs) => {
      for (const reg of regs) {
        void reg.unregister();
      }
    });
    if ('caches' in window) {
      caches.keys().then((keys) => {
        for (const key of keys) {
          if (key.includes('mtsl-fleet-photos')) {
            void caches.delete(key);
          }
        }
      });
    }
  } else {
    registerSW({immediate: true});
    // Purge legacy CacheFirst bucket if present from earlier builds
    if ('caches' in window) {
      caches.delete('mtsl-fleet-photos').catch(() => {});
    }
  }
}

createRoot(document.getElementById('root')!).render(<App />);
