// main.jsx
import React from 'react';
import { createRoot } from 'react-dom/client'
import * as Sentry from "@sentry/react";
import { Provider } from 'react-redux';
// import { store } from './data/store'; 
import App from './App';
import './index.css';

Sentry.init({
  dsn: "https://4ddf9ea81f50dd43c8a2a0eeddd3451d@o4510835089997824.ingest.de.sentry.io/4510835096813648", // À récupérer sur sentry.io
  integrations: [Sentry.browserTracingIntegration()],
  tracesSampleRate: 1.0,
});

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
      <App />
  </React.StrictMode>
);