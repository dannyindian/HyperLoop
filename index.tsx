
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');

// GLOBAL ERROR HANDLING FOR PRODUCTION
window.onerror = function(message, source, lineno, colno, error) {
  console.error("Critical System Error:", message, "at", source, ":", lineno);
  if (rootElement && rootElement.innerHTML === "") {
    rootElement.innerHTML = `
      <div style="font-family: sans-serif; padding: 40px; text-align: center; background: #0f172a; color: white; height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center;">
        <div style="background: #ef4444; width: 64px; height: 64px; border-radius: 20px; display: flex; align-items: center; justify-content: center; margin-bottom: 24px;">!</div>
        <h1 style="margin: 0 0 10px 0; font-weight: 900;">SYSTEM BOOT FAILURE</h1>
        <p style="color: #94a3b8; max-width: 400px; line-height: 1.6;">The uTII Solutions Admin Panel encountered a runtime execution error. Check browser console for logs.</p>
        <button onclick="window.location.reload()" style="margin-top: 24px; padding: 12px 24px; background: #6366f1; border: none; border-radius: 12px; color: white; font-weight: bold; cursor: pointer;">Attempt Force Restart</button>
      </div>
    `;
  }
};

if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
