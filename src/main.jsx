import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const rootElement = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

if (import.meta.env.DEV) {
  createRoot(rootElement).render(app)
} else {
  hydrateRoot(rootElement, app)
}
