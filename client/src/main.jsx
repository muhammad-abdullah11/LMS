import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './Components/Contexts/AuthContext.jsx'
import DataProvider from './Components/Contexts/DataContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <AuthProvider>
    <DataProvider>
    <App />
    </DataProvider>
  </AuthProvider>
  </StrictMode>,
)
