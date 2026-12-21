import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const YEAR = parseInt(import.meta.env.VITE_YEAR) || 2027;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App year={YEAR} />
  </React.StrictMode>,
);
