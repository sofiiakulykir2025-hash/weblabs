import React from 'react';
import ReactDOM from 'react-dom/client';
import { PrintersProvider } from './context/PrintersContext';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PrintersProvider>
      <App />
    </PrintersProvider>
  </React.StrictMode>
);
