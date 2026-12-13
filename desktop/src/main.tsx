import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { AdbDesktopApi } from './types/models';
import './styles/app.css';

declare global {
  interface Window {
    adbApi: AdbDesktopApi;
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
