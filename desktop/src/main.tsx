import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { createBrowserAdbApi } from './browserAdbApi';
import { AdbDesktopApi } from './types/models';
import './styles/app.css';

declare global {
  interface Window {
    adbApi: AdbDesktopApi;
  }
}

if (!window.adbApi) {
  window.adbApi = createBrowserAdbApi();
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
