import { useEffect, useState, type ReactNode } from 'react'
import { Camera, Info, Contact, Heart, Home, LayoutGrid, LifeBuoy, Mail, MessageCircleQuestion, Phone, ShieldCheck, Users, UserCheck, Library, type LucideIcon } from 'lucide-react'
import { supabase } from '../lib/supabase'

export type SectionId = 'overview' | 'stories' | 'answers' | 'homepage' | 'topics' | 'urgent' | 'applications' | 'directory' | 'contact' | 'trust' | 'talk' | 'counsellor' | 'about' | 'community' | 'inbox' | 'images' | 'newsletter'

export type Section = { id: SectionId; label: string; group: string; icon: LucideIcon; title: string; summary: string; tasks: string[] }

export const SECTIONS: Section[] = [
  { id: 'overview', label: 'Overview', group: '', icon: Home, title: 'Welcome back', summary: 'Everything you manage on the website, organised by what you want to do.', tasks: [] },
  { id: 'stories', label: 'Stories of Hope', group: 'Content', icon: Heart, title: 'Stories of Hope', summary: 'Create, edit, publish or remove the personal stories shown on the website.', tasks: ['Publish a new story once you have the storyteller’s permission', 'Save a draft and finish it later', 'Unpublish a story if the person asks'] },
  { id: 'answers', label: 'Answers', group: 'Content', icon: MessageCircleQuestion, title: 'Answers library', summary: 'Short answers to common mental health questions, with who wrote and reviewed each one.', tasks: ['Add an answer to a question people ask often', 'Record the reviewer and the review date', 'Hide an answer that needs updating'] },
  { id: 'homepage', label: 'Homepage cards', group: 'Content', icon: LayoutGrid, title: 'Homepage cards', summary: 'The therapy types, featured reads and mental health tests shown on the homepage.', tasks: ['Add a new featured read', 'Change the order of the cards', 'Unpublish a test while it is being checked'] },
  { id: 'topics', label: 'Knowledge topics', group: 'Content', icon: Library, title: 'Knowledge centre topics', summary: 'The topics listed in the Knowledge centre.', tasks: ['Add a new topic', 'Edit a topic’s description', 'Reorder topics'] },
  { id: 'urgent', label: 'Urgent help', group: 'Support and safety', icon: Phone, title: 'Urgent help page', summary: 'The phone numbers and guidance for people who need help right now.', tasks: ['Add a helpline after you have called it and confirmed it', 'Update opening hours', 'Record the date you last checked the numbers'] },
  { id: 'applications', label: 'Provider applications', group: 'Support and safety', icon: UserCheck, title: 'Provider applications', summary: 'Requests from organisations and professionals who want to be listed.', tasks: ['Review a new application', 'Mark it under review, accepted or rejected', 'Move an accepted provider into the directory'] },
  { id: 'directory', label: 'Support directory', group: 'Support and safety', icon: LifeBuoy, title: 'Support directory', summary: 'Verified providers that visitors can find on the website.', tasks: ['Add a provider you have checked yourself', 'Publish or hide a listing', 'Correct a phone number or address'] },
  { id: 'contact', label: 'Contact details', group: 'Website settings', icon: Contact, title: 'Contact details', summary: 'Your WhatsApp, telephone, email, address and social links.', tasks: ['Add the WhatsApp number with the country code', 'Change the contact email', 'Add your social media links'] },
  { id: 'counsellor', label: 'Counsellor note', group: 'Website settings', icon: Users, title: 'Counsellor note', summary: 'A photo, comment and article from your counsellor on the homepage.', tasks: ['Add her comment', 'Choose her article'] },
  { id: 'talk', label: 'Talk to someone', group: 'Website settings', icon: Users, title: 'Talk to someone', summary: 'How visitors reach a counsellor or psychiatrist.', tasks: ['Set reply time, fee and languages', 'Describe how it works'] },
  { id: 'trust', label: 'Trust bar', group: 'Website settings', icon: ShieldCheck, title: 'Homepage trust bar', summary: 'Short statements near the top of the homepage that tell visitors who runs the site.', tasks: ['Say who runs the website', 'Name who reviews the content, with the date', 'Leave a box empty to hide it'] },
  { id: 'about', label: 'About page', group: 'Website settings', icon: Info, title: 'About page', summary: 'Who Mind Your Mind is, what it stands for and who it works with.', tasks: ['Update the opening statement', 'Describe the partnership with SIITA Nest', 'Edit the value cards'] },
  { id: 'community', label: 'Community moderation', group: 'Support and safety', icon: Users, title: 'Community moderation', summary: 'Review flagged discussions, manage member reports and moderate published Community content.', tasks: ['Approve or hide flagged discussions and replies', 'Review reports submitted by members', 'Permanently remove content that breaches community rules'] },
  { id: 'inbox', label: 'Ask a Counsellor inbox', group: 'Support and safety', icon: MessageCircleQuestion, title: 'Private questions inbox', summary: 'Read private questions submitted by signed-in visitors and send private responses.', tasks: ['Review new private questions', 'Reply without publishing personal information', 'Close a question when the conversation is complete'] },
  { id: 'images', label: 'Website images', group: 'Website settings', icon: Camera, title: 'Website images', summary: 'Photographs used across the website.', tasks: ['Replace the homepage photograph', 'Add a short description for screen readers', 'Check how a photo looks before it goes live'] },
  { id: 'newsletter', label: 'Newsletter sign-ups', group: 'Audience', icon: Mail, title: 'Newsletter sign-ups', summary: 'People who asked to receive updates.', tasks: ['Copy the list of emails', 'Remove someone who asks to be removed', 'Check a new sign-up arrived'] },
]

export const isSection = (v: string): v is SectionId => SECTIONS.some(s => s.id === v)

export function useSection(): [SectionId, (s: SectionId) => void] {
  const read = (): SectionId => { const h = window.location.hash.replace('#', ''); return isSection(h) ? h : 'overview' }
  const [section, setSection] = useState<SectionId>(read)
  useEffect(() => { const on = () => setSection(read()); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  const go = (s: SectionId) => { window.location.hash = s === 'overview' ? '' : s; setSection(s); window.scrollTo({ top: 0 }) }
  return [section, go]
}

export function AdminSidebar({ section, go, email, onSignOut }: { section: SectionId; go: (s: SectionId) => void; email: string; onSignOut: () => void }) {
  const groups = ['', 'Content', 'Support and safety', 'Website settings', 'Audience']
  return <aside className="admin-sidebar">
    <nav aria-label="Admin sections">
      {groups.map(g => <div className="admin-nav-group" key={g || 'top'}>
        {g && <strong>{g}</strong>}
        {SECTIONS.filter(s => s.group === g).map(s => { const I = s.icon; return <button key={s.id} className={section === s.id ? 'active' : ''} onClick={() => go(s.id)} aria-current={section === s.id ? 'page' : undefined}><I size={18} />{s.label}</button> })}
      </div>)}
    </nav>
    <div className="admin-account"><small>Signed in as</small><span>{email}</span><button onClick={onSignOut}>Sign out</button></div>
  </aside>
}

export function SectionHeader({ section, action }: { section: Section; action?: ReactNode }) {
  return <div className="admin-section-head">
    <div><span className="eyebrow">{(section.group || 'Overview').toUpperCase()}</span><h1>{section.title}</h1><p>{section.summary}</p>
      {section.tasks.length > 0 && <ul className="admin-tasks" aria-label="Common tasks">{section.tasks.map(t => <li key={t}>{t}</li>)}</ul>}</div>
    {action}
  </div>
}

type Counts = { published: number; drafts: number; applications: number; subscribers: number; answers: number }

export function Overview({ go, storyCounts }: { go: (s: SectionId) => void; storyCounts: { published: number; drafts: number } }) {
  const [c, setC] = useState<Partial<Counts>>({})
  useEffect(() => {
    if (!supabase) return
    const count = async (table: string, status?: [string, string]) => {
      let q = supabase!.from(table).select('*', { count: 'exact', head: true }); if (status) q = q.eq(status[0], status[1])
      const { count: n } = await q; return n ?? 0
    }
    void Promise.all([count('provider_applications', ['status', 'pending']), count('newsletter_subscribers'), count('answers', ['status', 'published'])])
      .then(([applications, subscribers, answers]) => setC({ applications, subscribers, answers }))
  }, [])
  const stat = (n: number | undefined, label: string, to: SectionId, hint?: string) => <button className="admin-stat" onClick={() => go(to)}><strong>{n ?? '–'}</strong><span>{label}</span>{hint && <small>{hint}</small>}</button>
  const quick: { id: SectionId; title: string; text: string }[] = [
    { id: 'stories', title: 'Publish a story', text: 'Write one, or finish a draft.' },
    { id: 'urgent', title: 'Update urgent help numbers', text: 'Keep helplines accurate and dated.' },
    { id: 'contact', title: 'Change contact details', text: 'WhatsApp, telephone and email.' },
    { id: 'applications', title: 'Review a provider application', text: 'Check who wants to be listed.' },
    { id: 'answers', title: 'Add an answer', text: 'Respond to a common question.' },
    { id: 'images', title: 'Change a website photo', text: 'Replace the homepage image.' },
  ]
  return <>
    <div className="admin-stats">
      {stat(storyCounts.published, 'Published stories', 'stories', storyCounts.drafts ? storyCounts.drafts + ' draft' + (storyCounts.drafts === 1 ? '' : 's') : undefined)}
      {stat(c.answers, 'Published answers', 'answers')}
      {stat(c.applications, 'Applications waiting', 'applications', c.applications ? 'Needs your review' : undefined)}
      {stat(c.subscribers, 'Newsletter sign-ups', 'newsletter')}
    </div>
    <h2 className="admin-subhead">What would you like to do?</h2>
    <div className="admin-quick">{quick.map(q => <button key={q.id} onClick={() => go(q.id)}><strong>{q.title}</strong><span>{q.text}</span></button>)}</div>
    <div className="admin-checklist"><h2>Before you share the website widely</h2>
      <ul><li>Call each urgent help number and enter the date you checked it.</li><li>Add a contact email so the privacy page works.</li><li>Make sure a qualified professional has reviewed answers and articles before showing a reviewer.</li><li>Publish stories only with informed permission.</li></ul></div>
  </>
}
