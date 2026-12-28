import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import './InstallApp.css'
import App from './App.jsx'
import InstallApp from './InstallApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <InstallApp />
    <App />
  </StrictMode>,
)