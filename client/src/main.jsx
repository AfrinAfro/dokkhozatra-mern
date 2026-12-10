import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App.jsx';
import { DEFAULT_TRANSITION } from './lib/motion.js';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MotionConfig transition={DEFAULT_TRANSITION}>
        <App />
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>
);
