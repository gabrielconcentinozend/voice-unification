import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
// Bedrock reset MUST load before any other CSS — portaled nav dropdowns
// (product tray, menus) inherit their font stack from this.
import '@zendeskgarden/css-bedrock/dist/index.css'
import './styles/tokens.css'
import './styles/global.css'
import App from './App.tsx'

// @zendesk-ui/ai-assistant-chat's CopilotHeaderButton defaults to "open" on
// first arrival (no persisted 'copilot-open' key), on the assumption that a
// Copilot panel is present and also opens by default. v2 has no panel yet,
// so nothing ever persists a choice and it would open on every load. Seed
// the persisted state closed once — this only fires before anything has
// ever been saved, so a real choice (once a panel exists and starts calling
// saveCopilotState) is respected on every subsequent load.
if (localStorage.getItem('copilot-open') === null) {
  localStorage.setItem('copilot-open', 'false')
}

// GitHub Pages serves static files only, so a deep link like
// /prototype/build/procedures has nothing to answer it and 404s on refresh or
// when shared. Hash routing keeps every route inside a single served document.
// Dev keeps clean paths, since Vite handles the fallback there.
const Router = import.meta.env.PROD ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
)
