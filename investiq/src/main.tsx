import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import Auth from './components/Auth'
import Header from './components/Header'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Auth />
    <Header />
  </StrictMode>,
)
