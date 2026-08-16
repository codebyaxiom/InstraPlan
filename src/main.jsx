import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Import Core Design System
import './styles/index.css';
import './styles/animations.css';
import './styles/utilities.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
