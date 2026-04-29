import React from 'react';
import ReactDOM from 'react-dom/client'; // 1. Must include /client
import './index.css';
import App from './App';

// 2. Use createRoot instead of render
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
