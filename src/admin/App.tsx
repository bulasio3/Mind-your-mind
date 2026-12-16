import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import type { Session } from '@supabase/supabase-js'
import { AppShell } from '@astryxdesign/core/AppShell'
import { SideNav, SideNavHeading, SideNavItem, SideNavSection } from '@astryxdesign/core/SideNav'
import { VStack, HStack } from '@astryxdesign/core/Layout'
import { Text, Heading } from '@astryxdesign/core/Text'
import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { Banner } from '@astryxdesign/core/Banner'
import { TextInput } from '@astryxdesign/core/TextInput'
import { FormLayout } from '@astryxdesign/core/FormLayout'
import CounsellorPhoto from '../components/CounsellorPhoto'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import { SECTIONS } from '../components/AdminShell'
import CommunityModerationPanel from '../components/CommunityModerationPanel'
import CounsellorInboxPanel from '../components/CounsellorInboxPanel'
import { CrudManager, PageHeader, SettingsForm, type FieldDef } from './kit'
import { SETTINGS, answers, directory, resources, stories, topics } from './config'
import { Applications, Images, Newsletter, Overview } from './panels'

const GROUPS = ['Content', 'Support and safety', 'Website settings', 'Audience']
const CRUD = { stories, answers, homepage: resources, topics, directory }

function useHash(): [string, (id: string) => void] {
  const read = () => { const h = window.location.hash.replace('#', ''); return SECTIONS.some(s => s.id === h) ? h : 'overview' }
  const [id, setId] = useState(read)
  useEffect(() => { const on = () => setId(read()); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  return [id, (next: string) => { window.location.hash = next === 'overview' ? '' : next; setId(next); window.scrollTo({ top: 0 }) }]
}

function CounsellorForm({ userId }: { userId: string }) {
  const [articles, setArticles] = useState<{ slug: string; title: string }[]>([])
  useEffect(() => { void supabase?.from('homepage_resources').select('slug,title').eq('resource_type', 'read').eq('status', 'published').order('title').then(({ data }) => setArticles(data ?? [])) }, [])
  const def = SETTINGS.counsellor
  const fields: FieldDef[] = useMemo(() => [...def.fields, { key: 'link', label: 'Full article', kind: 'select', options: [{ value: '', label: 'No article' }, ...articles.map(a => ({ value: '/featured-reads/' + a.slug, label: a.title }))] }], [def.fields, articles])
  return <><CounsellorPhoto userId={userId} /><SettingsForm settingKey={def.key} userId={userId} defaults={def.defaults} fields={fields} intro={def.intro} /></>
}

function SignIn({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [busy, setBusy] = useState(false), [error, setError] = useState('')
  async function login(e: FormEvent) {
    e.preventDefault(); if (!supabase) return
    setBusy(true); setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError('Sign-in failed. Check your details or contact the platform owner.')
    else onDone()
    setBusy(false)
  }
  return <VStack gap={5} hAlign="center" padding={8}><VStack gap={5} style={{ width: 'min(440px, 100%)' }}>
    <VStack gap={1}><Heading level={1}>Mind Your Mind</Heading><Text type="body" color="secondary">Administration. Sign in with your administrator account.</Text></VStack>
    {!isSupabaseConfigured && <Banner status="warning" title="Not connected" description="Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to the Vercel environment variables." />}
    {error && <Banner status="error" title={error} container="card" />}
    <Card padding={6}><form onSubmit={e => void login(e)}><VStack gap={4}><FormLayout>
      <TextInput label="Email" type="email" autoComplete="username" value={email} onChange={setEmail} isRequired />
      <TextInput label="Password" type="password" autoComplete="current-password" value={password} onChange={setPassword} isRequired />
    </FormLayout><Button type="submit" label={busy ? 'Signing in…' : 'Sign in'} variant="primary" isDisabled={busy || !isSupabaseConfigured} /></VStack></form></Card>
    <Button label="Back to the website" variant="ghost" href="/" />
  </VStack></VStack>
}

export default function App() {
  const [session, setSession] = useState<Session | null>(null), [checking, setChecking] = useState(true), [isAdmin, setIsAdmin] = useState(false)
  const [section, go] = useHash()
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

  if (checking) return <VStack padding={8}><Text type="body" color="secondary">Checking your session…</Text></VStack>
  if (!session) return <SignIn onDone={() => undefined} />
  if (!isAdmin) return <VStack gap={4} padding={8} hAlign="center"><VStack gap={4} style={{ width: 'min(480px, 100%)' }}>
    <Banner status="warning" title="This account is not an administrator" description="Ask the platform owner to add your account as an admin." />
    <HStack gap={3}><Button label="Sign out" variant="secondary" onClick={() => void supabase?.auth.signOut()} /><Button label="Back to the website" variant="ghost" href="/" /></HStack></VStack></VStack>

  const userId = session.user.id
  const def = SECTIONS.find(s => s.id === section) ?? SECTIONS[0]
  const setting = SETTINGS[section]
  const crud = CRUD[section as keyof typeof CRUD]
  const sideNav = <SideNav header={<SideNavHeading heading="Mind Your Mind" subheading="Administration" />}
    footer={<VStack gap={2}><Text type="body" color="secondary">{session.user.email}</Text><HStack gap={2}><Button size="sm" variant="secondary" label="Sign out" onClick={() => void supabase?.auth.signOut()} /><Button size="sm" variant="ghost" label="View site" href="/" /></HStack></VStack>}>
    <SideNavItem label="Overview" icon={SECTIONS[0].icon} isSelected={section === 'overview'} onClick={() => go('overview')} />
    {GROUPS.map(g => <SideNavSection key={g} title={g}>{SECTIONS.filter(s => s.group === g).map(s =>
      <SideNavItem key={s.id} label={s.label} icon={s.icon} isSelected={section === s.id} onClick={() => go(s.id)} />)}</SideNavSection>)}
  </SideNav>

  return <AppShell sideNav={sideNav} contentPadding={6} variant="elevated">
    <VStack gap={6}>
      <PageHeader title={def.id === 'overview' ? 'Welcome back' : def.title} summary={def.summary} tasks={def.tasks} />
      {section === 'overview' && <Overview go={go} />}
      {crud && <CrudManager key={section} cfg={crud} userId={userId} />}
      {section === 'counsellor' && <CounsellorForm userId={userId} />}
      {section === 'community' && <CommunityModerationPanel />}
      {section === 'inbox' && <CounsellorInboxPanel userId={userId} />}
      {setting && section !== 'counsellor' && section !== 'community' && <SettingsForm key={section} settingKey={setting.key} userId={userId} defaults={setting.defaults} fields={setting.fields} intro={setting.intro} />}
      {section === 'applications' && <Applications />}
      {section === 'images' && <Images userId={userId} />}
      {section === 'newsletter' && <Newsletter />}
    </VStack>
  </AppShell>
}
