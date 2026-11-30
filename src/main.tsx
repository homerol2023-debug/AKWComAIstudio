import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;
if (typeof gaId === 'string' && /^G-[A-Z0-9]{6,20}$/.test(gaId)) {
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(script);

  const win = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  win.dataLayer = win.dataLayer || [];
  win.gtag = function gtag(...args: unknown[]) {
    win.dataLayer?.push(args);
  };
  win.gtag('js', new Date());
  win.gtag('config', gaId);
}

createRoot(document.getElementById('root')!).render(<App />);
