'use client';
import { StrictMode } from 'react';
import App from './App';
import './index.css';
export default function SiteView() {
  return <div id="root"><StrictMode>
    <App />
  </StrictMode></div>;
}
