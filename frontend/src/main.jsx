import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App Router={BrowserRouter} />
  </StrictMode>
)

// Built pages already contain their HTML. The dev server starts with an empty page.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
