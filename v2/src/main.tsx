import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
// Bedrock reset MUST load before any other CSS — portaled nav dropdowns
// (product tray, menus) inherit their font stack from this.
import '@zendeskgarden/css-bedrock/dist/index.css'
import './styles/tokens.css'
import './styles/global.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
