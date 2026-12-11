import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import AdminPage from './pages/AdminPage'
import StoriesPage from './pages/StoriesPage'
import './index.css'
const path=window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/+$/, '')
const Page=path==='/admin'?AdminPage:path==='/stories'?StoriesPage:App
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Page/></React.StrictMode>)
