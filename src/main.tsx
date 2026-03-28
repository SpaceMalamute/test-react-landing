import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <a href="#services" className="skip-link">
      Aller au contenu principal
    </a>
    <App />
  </StrictMode>,
)
