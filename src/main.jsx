import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import 'lenis/dist/lenis.css'
import { LanguageProvider } from './i18n/LanguageContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </React.StrictMode>,
)

// Hand off from the boot loader in index.html to the app's own intro (both are black).
requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById('boot')?.remove()))
