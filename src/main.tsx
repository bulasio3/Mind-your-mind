import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import AdminPage from './pages/AdminPage'
import StoriesPage from './pages/StoriesPage'
import PublicPage from './pages/PublicPage'
import ProviderApplicationPage from './pages/ProviderApplicationPage'
import AnswersPage from './pages/AnswersPage'
import './index.css'

const path = window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/+$/, '')
const publicRoutes = ['/check-in', '/knowledge', '/support', '/community', '/faith', '/about', '/contact', '/ask', '/directory', '/resources', '/privacy', '/safety', '/disclaimer']
const answerPath = path.startsWith('/answers')
const answerSlug = path.startsWith('/answers/') ? path.slice('/answers/'.length) : undefined
const Page = path === '/admin' ? AdminPage : answerPath ? () => <AnswersPage slug={answerSlug} /> : path === '/stories' ? StoriesPage : path === '/apply-to-list' ? ProviderApplicationPage : publicRoutes.includes(path) ? () => <PublicPage page={path.slice(1) as Parameters<typeof PublicPage>[0]['page']} /> : App

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Page /></React.StrictMode>)
