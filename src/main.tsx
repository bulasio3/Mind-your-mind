import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import StoriesPage from './pages/StoriesPage'
import PublicPage from './pages/PublicPage'
import ProviderApplicationPage from './pages/ProviderApplicationPage'
import AnswersPage from './pages/AnswersPage'
import ResourcesPage from './pages/ResourcesPage'
import CommunityPage from './pages/CommunityPage'
import BackToTop from './components/BackToTop'
import UrgentHelpLink from './components/UrgentHelpLink'
import UrgentHelpPage from './pages/UrgentHelpPage'
import { setPageMeta } from './lib/pageMeta'
import './index.css'
import './refresh.css'

const path = window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/+$/, '')
const publicRoutes = ['/check-in', '/knowledge', '/support', '/community', '/faith', '/about', '/contact', '/ask', '/directory', '/resources', '/privacy', '/safety', '/disclaimer']
// One admin only: the old address opens the new dashboard.
if (path === '/admin') window.location.replace('/admin.html')
setPageMeta(path)
const resourceKind = path.startsWith('/mental-health-tests') ? 'test' : path.startsWith('/featured-reads') ? 'read' : path.startsWith('/therapy-types') ? 'therapy' : null
const resourceBase = resourceKind === 'test' ? '/mental-health-tests' : resourceKind === 'read' ? '/featured-reads' : '/therapy-types'
const resourceSlug = resourceKind && path.startsWith(resourceBase + '/') ? path.slice(resourceBase.length + 1) : undefined
const answerPath = path.startsWith('/answers')
const answerSlug = path.startsWith('/answers/') ? path.slice('/answers/'.length) : undefined
const Page = path === '/community' ? CommunityPage : path === '/admin' ? () => null : resourceKind ? () => <ResourcesPage kind={resourceKind} slug={resourceSlug} /> : answerPath ? () => <AnswersPage slug={answerSlug} /> : path === '/stories' ? StoriesPage : path === '/urgent-help' ? UrgentHelpPage : path === '/apply-to-list' ? ProviderApplicationPage : publicRoutes.includes(path) ? () => <PublicPage page={path.slice(1) as Parameters<typeof PublicPage>[0]['page']} /> : App

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Page /><UrgentHelpLink /><BackToTop /></React.StrictMode>)
