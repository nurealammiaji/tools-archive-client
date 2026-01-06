import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router-dom";
import AllRoutes from './routes/AllRoutes';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={AllRoutes}>
      <App />
    </RouterProvider>
  </StrictMode>,
)
