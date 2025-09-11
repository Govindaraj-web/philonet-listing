import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/globals.css"
import FeedPage from './pages/FeedPage/FeedPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FeedPage />
  </StrictMode>,
)
