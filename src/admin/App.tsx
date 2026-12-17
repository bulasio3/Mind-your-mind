import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import type { Session } from '@supabase/supabase-js'
import { ArrowUpRight, ChevronRight, HeartHandshake, Inbox, LayoutDashboard, LogOut, Menu, X } from 'lucide-react'
import CounsellorPhoto from '../components/CounsellorPhoto'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import { SECTIONS } from '../components/AdminShell'
import CommunityModerationPanel from '../components/CommunityModerationPanel'
import CounsellorInboxPanel from '../components/CounsellorInboxPanel'
import { CrudManager, PageHeader, SettingsForm, type FieldDef } from './kit'
import { SETTINGS, answers, directory, resources, stories, topics } from './config'
import { Applications, Images, Newsletter, Overview } from './panels'

const GROUPS = [
  { title: 'Your content', ids: ['stories', 'answers', 'homepage', 'topics'] },
  { title: 'Care and community', ids: ['urgent', 'applications', 'directory', 'community'] },
  { title: 'Website details', ids: ['contact', 'counsellor', 'talk', 'trust', 'about', 'images'] },
  { title: 'Your audience', ids: ['newsletter'] },
]
const CRUD = { stories, answers, homepage: resources, topics, directory }

function useHash(): [string, (id: string) => void] {
  const read = () => { const h = window.location.hash.replace('#', ''); return SECTIONS.some(s => s.id === h) ? h : 'overview' }
  const [id, setId] = useState(read)
  useEffect(() => { const on = () => setId(read()); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  return [id, (next: string) => { window.location.hash = next === 'overview' ? '' : next; setId(next); window.scrollTo({ top: 0, behavior: 'smooth' }) }]
}

function CounsellorForm({ userId }: { userId: string }) {
  const [articles, setArticles] = useState<{ slug: string; title: string }[]>([])
  useEffect(() => { void supabase?.from('homepage_resources').select('slug,title').eq('resource_type', 'read').eq('status', 'published').order('title').then(({ data }) => setArticles(data ?? [])) }, [])
  const def = SETTINGS.counsellor
  const fields: FieldDef[] = useMemo(() => [...def.fields, { key: 'link', label: 'Full article', kind: 'select', options: [{ value: '', label: 'No article' }, ...articles.map(a => ({ value: '/featured-reads/' + a.slug, label: a.title }))] }], [def.fields, articles])
  return <><CounsellorPhoto userId={userId} /><SettingsForm settingKey={def.key} userId={userId} defaults={def.defaults} fields={fields} intro={def.intro} /></>
}

function SignIn() {
  const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [busy, setBusy] = useState(false), [error, setError] = useState('')
  async function login(e: FormEvent) {
    e.preventDefault(); if (!supabase) return
    setBusy(true); setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError('We could not sign you in. Please check your email and password.')
    setBusy(false)
  }
  return <main className="mm-login">
    <section className="mm-login-card">
      <div className="mm-brand-mark"><HeartHandshake size={26}/></div>
      <p className="mm-kicker">MIND YOUR MIND</p>
      <h1>Welcome back</h1>
      <p className="mm-muted">Sign in to look after your website.</p>
      {!isSupabaseConfigured && <p className="mm-alert">The website connection is not configured yet.</p>}
      {error && <p className="mm-alert">{error}</p>}
      <form onSubmit={e => void login(e)}>
        <label>Email address<input type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} required /></label>
        <label>Password<input type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required /></label>
        <button className="mm-primary-btn" type="submit" disabled={busy || !isSupabaseConfigured}>{busy ? 'Signing you in…' : 'Sign in'}</button>
      </form>
      <a className="mm-back-link" href="/">← Back to Mind Your Mind</a>
    </section>
  </main>
}

export default function App() {
  const [session, setSession] = useState<Session | null>(null), [checking, setChecking] = useState(true), [isAdmin, setIsAdmin] = useState(false)
  const [section, go] = useHash()
  const [mobileNav, setMobileNav] = useState(false)
  const checkRole = useCallback(async (s: Session | null) => {
    if (!supabase || !s) { setIsAdmin(false); setChecking(false); return }
    const { data, error } = await supabase.from('user_roles').select('role').eq('user_id', s.user.id).maybeSingle()
    setIsAdmin(!error && data?.role === 'admin'); setChecking(false)
  }, [])
  useEffect(() => {
    if (!supabase) { setChecking(false); return }
    let alive = true
    void supabase.auth.getSession().then(({ data }) => { if (alive) { setSession(data.session); void checkRole(data.session) } })
    const { data: l } = supabase.auth.onAuthStateChange((_e, s) => { setSession(s); void checkRole(s) })
    return () => { alive = false; l.subscription.unsubscribe() }
  }, [checkRole])

  if (checking) return <main className="mm-login"><div className="mm-login-card"><div className="mm-loader"/><p>Getting things ready…</p></div></main>
  if (!session) return <SignIn />
  if (!isAdmin) return <main className="mm-login"><section className="mm-login-card"><h1>This area is for the site team</h1><p className="mm-muted">This account does not have access to the website management area. Please contact the site owner.</p><button className="mm-secondary-btn" onClick={() => void supabase?.auth.signOut()}>Sign out</button><a className="mm-back-link" href="/">Back to the website</a></section></main>

  const userId = session.user.id
  const def = SECTIONS.find(s => s.id === section) ?? SECTIONS[0]
  const setting = SETTINGS[section]
  const crud = CRUD[section as keyof typeof CRUD]
  const isInbox = section === 'inbox'
  const friendlyTitles: Record<string, string> = { stories: 'Stories of hope', answers: 'Helpful answers', homepage: 'Homepage features', topics: 'Learning topics', urgent: 'Urgent help information', applications: 'Applications to join', directory: 'Support directory', contact: 'Contact details', counsellor: 'Counsellor feature', talk: 'Getting support', trust: 'Trust and safety', about: 'About the website', community: 'Community care', images: 'Website photos', newsletter: 'Newsletter readers', inbox: 'Private inbox' }
  const title = section === 'overview' ? 'Your website at a glance' : friendlyTitles[section] ?? def.title
  const content = <div className="mm-page-content">
    <PageHeader title={title} summary={section === 'overview' ? 'A calm place to keep everything up to date.' : def.summary} />
    {section === 'overview' && <Overview go={go} />}
    {crud && <CrudManager key={section} cfg={crud} userId={userId} />}
    {section === 'counsellor' && <CounsellorForm userId={userId} />}
    {section === 'community' && <CommunityModerationPanel />}
    {isInbox && <CounsellorInboxPanel userId={userId} />}
    {setting && section !== 'counsellor' && section !== 'community' && <SettingsForm key={section} settingKey={setting.key} userId={userId} defaults={setting.defaults} fields={setting.fields} intro={setting.intro} />}
    {section === 'applications' && <Applications />}
    {section === 'images' && <Images userId={userId} />}
    {section === 'newsletter' && <Newsletter />}
  </div>

  return <div className="mm-admin">
    <aside className={mobileNav ? 'mm-sidebar is-open' : 'mm-sidebar'}>
      <a className="mm-logo" href="/"><span className="mm-logo-icon"><HeartHandshake size={22}/></span><span><strong>Mind Your Mind</strong><small>Website care</small></span></a>
      <button className="mm-mobile-close" onClick={() => setMobileNav(false)} aria-label="Close menu"><X size={20}/></button>
      <button className={section === 'overview' ? 'mm-nav-link active' : 'mm-nav-link'} onClick={() => { go('overview'); setMobileNav(false) }}><LayoutDashboard size={18}/>Home</button>
      {GROUPS.map(group => <div className="mm-nav-group" key={group.title}><p>{group.title}</p>{group.ids.map(id => {
        const item = SECTIONS.find(s => s.id === id); if (!item) return null
        const Icon = item.icon
        return <button key={id} className={section === id ? 'mm-nav-link active' : 'mm-nav-link'} onClick={() => { go(id); setMobileNav(false) }}><Icon size={18}/><span>{({ stories:'Stories of hope', answers:'Helpful answers', homepage:'Homepage features', topics:'Learning topics', urgent:'Urgent help information', applications:'Applications to join', directory:'Support directory', community:'Community care', contact:'Contact details', counsellor:'Counsellor feature', talk:'Getting support', trust:'Trust and safety', about:'About the website', images:'Website photos', newsletter:'Newsletter readers' } as Record<string,string>)[id] ?? item.label}</span></button>
      })}</div>)}
      <div className="mm-sidebar-bottom"><span className="mm-avatar">{(session.user.email ?? 'M').slice(0,1).toUpperCase()}</span><div><strong>Site team</strong><small>{session.user.email}</small></div><button title="Sign out" onClick={() => void supabase?.auth.signOut()}><LogOut size={17}/></button></div>
    </aside>
    {mobileNav && <button className="mm-backdrop" onClick={() => setMobileNav(false)} aria-label="Close navigation"/>}
    <div className="mm-main">
      <header className="mm-topbar"><button className="mm-menu-toggle" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu size={21}/></button><div className="mm-breadcrumb">Website care <ChevronRight size={15}/><span>{isInbox ? 'Private inbox' : friendlyTitles[section] ?? def.title}</span></div><div className="mm-top-actions"><a href="/" target="_blank" rel="noreferrer">View website <ArrowUpRight size={16}/></a><button className={isInbox ? 'mm-inbox-btn selected' : 'mm-inbox-btn'} onClick={() => go(isInbox ? 'overview' : 'inbox')}><Inbox size={18}/>Private inbox</button></div></header>
      {content}
      <footer className="mm-footer">Mind Your Mind <span>·</span> A little care goes a long way.</footer>
    </div>
  </div>
}
