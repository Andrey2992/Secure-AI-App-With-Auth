//import { ClerkProvider } from '@clerk/react';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import { BrowserRouter } from 'react-router-dom' // <- Añadimos esto
import './index.css'
import App from './App.jsx'

// Traemos la llave que Clerk guardó en tu archivo .env automáticamente
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error("Falta la llave VITE_CLERK_PUBLISHABLE_KEY en tu archivo .env")
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
        <App />
  </StrictMode>,
)