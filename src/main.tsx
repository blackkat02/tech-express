import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/1-primitives.css';
import './styles/2-semantic.css';
import './styles/3-components.css';
import './index.css';
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
