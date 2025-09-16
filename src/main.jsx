import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import "./styles/globals.css"
import PublicFeed from './pages/FeedPage/PublicFeed'
import PrivateFeed from './pages/FeedPage/PrivateFeed'

const router = createBrowserRouter ([
  {
    path:'/',
    element: <PublicFeed />
  },
  {
    path: '/private',
    element: <PrivateFeed />
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
