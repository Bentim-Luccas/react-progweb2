// Ponto de entrada do React. Importa os estilos globais e o componente principal.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// O createRoot associa o React ao elemento #root do HTML. Em desenvolvimento, o StrictMode ativa verificações extras.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
