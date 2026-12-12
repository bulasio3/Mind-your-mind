import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import AdminPage from './pages/AdminPage'
import StoriesPage from './pages/StoriesPage'
import PublicPage from './pages/PublicPage'
import ProviderApplicationPage from './pages/ProviderApplicationPage'
import AnswersPage from './pages/AnswersPage'
import ResourcesPage from './pages/ResourcesPage'
import BackToTop from './components/BackToTop'
import UrgentHelpLink from './components/UrgentHelpLink'
import QuickExit from './components/QuickExit'
import UrgentHelpPage from './pages/UrgentHelpPage'
import './index.css'
import './refresh.css'

const path = window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/+$/, '')
const publicRoutes = ['/check-in', '/knowledge', '/support', '/community', '/faith', '/about', '/contact', '/ask', '/directory', '/resources', '/privacy', '/safety', '/disclaimer']
const resourceKind = path.startsWith('/mental-health-tests') ? 'test' : path.startsWith('/featured-reads') ? 'read' : path.startsWith('/therapy-types') ? 'therapy' : null
const resourceBase = resourceKind === 'test' ? '/mental-health-tests' : resourceKind === 'read' ? '/featured-reads' : '/therapy-types'
const resourceSlug = resourceKind && path.startsWith(resourceBase + '/') ? path.slice(resourceBase.length + 1) : undefined
const answerPath = path.startsWith('/answers')
const answerSlug = path.startsWith('/answers/') ? path.slice('/answers/'.length) : undefined
const Page = path === '/admin' ? AdminPage : resourceKind ? () => <ResourcesPage kind={resourceKind} slug={resourceSlug} /> : answerPath ? () => <AnswersPage slug={answerSlug} /> : path === '/stories' ? StoriesPage : path === '/urgent-help' ? UrgentHelpPage : path === '/apply-to-list' ? ProviderApplicationPage : publicRoutes.includes(path) ? () => <PublicPage page={path.slice(1) as Parameters<typeof PublicPage>[0]['page']} /> : App

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Page /><UrgentHelpLink /><QuickExit /><BackToTop /></React.StrictMode>)
