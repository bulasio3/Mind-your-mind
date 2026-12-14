import { useCallback, useEffect, useState } from 'react'
import { VStack, HStack } from '@astryxdesign/core/Layout'
import { Grid } from '@astryxdesign/core/Grid'
import { Text, Heading } from '@astryxdesign/core/Text'
import { Button } from '@astryxdesign/core/Button'
import { Badge } from '@astryxdesign/core/Badge'
import { Card } from '@astryxdesign/core/Card'
import { ClickableCard } from '@astryxdesign/core/ClickableCard'
import { TextInput } from '@astryxdesign/core/TextInput'
import { Selector } from '@astryxdesign/core/Selector'
import { FileInput } from '@astryxdesign/core/FileInput'
import { Thumbnail } from '@astryxdesign/core/Thumbnail'
import { List } from '@astryxdesign/core/List'
import { Item } from '@astryxdesign/core/Item'
import { EmptyState } from '@astryxdesign/core/EmptyState'
import { AlertDialog } from '@astryxdesign/core/AlertDialog'
import { supabase } from '../lib/supabase'
import { Notice, errText, useNotice, type Row } from './kit'
import { defaultGuide, guides, placements } from './placements'

/* ---------- Overview ---------- */
export type SectionLink = (id: string) => void
export function Overview({ go }: { go: SectionLink }) {
  const [c, setC] = useState<Record<string, number | undefined>>({})
  useEffect(() => {
    if (!supabase) return
    const count = async (table: string, eq?: [string, string]) => {
      let q = supabase!.from(table).select('*', { count: 'exact', head: true }); if (eq) q = q.eq(eq[0], eq[1])
      const { count: n } = await q; return n ?? 0
    }
    void Promise.all([count('stories', ['status', 'published']), count('stories', ['status', 'draft']), count('answers', ['status', 'published']), count('provider_applications', ['status', 'pending']), count('newsletter_subscribers')])
      .then(([stories, drafts, answers, applications, subscribers]) => setC({ stories, drafts, answers, applications, subscribers }))
  }, [])
  const stat = (n: number | undefined, label: string, to: string, hint?: string) => <ClickableCard key={label} label={label} onClick={() => go(to)}>
    <VStack gap={1}><Heading level={2}>{n ?? '–'}</Heading><Text type="body">{label}</Text>{hint && <Text type="body" color="secondary">{hint}</Text>}</VStack></ClickableCard>
  const quick: [string, string, string][] = [
    ['stories', 'Publish a story', 'Write one, or finish a draft.'], ['urgent', 'Update urgent help numbers', 'Keep helplines accurate and dated.'],
    ['contact', 'Change contact details', 'WhatsApp, telephone and email.'], ['applications', 'Review a provider application', 'Check who wants to be listed.'],
    ['answers', 'Add an answer', 'Respond to a common question.'], ['images', 'Change a website photo', 'Replace the homepage image.']]
  return <VStack gap={8}>
    <Grid columns={{ minWidth: 200, max: 4 }} gap={4}>
      {stat(c.stories, 'Published stories', 'stories', c.drafts ? c.drafts + ' in draft' : undefined)}
      {stat(c.answers, 'Published answers', 'answers')}
      {stat(c.applications, 'Applications waiting', 'applications', c.applications ? 'Needs your review' : undefined)}
      {stat(c.subscribers, 'Newsletter sign-ups', 'newsletter')}
    </Grid>
    <VStack gap={3}><Heading level={2}>What would you like to do?</Heading>
      <Grid columns={{ minWidth: 260, max: 3 }} gap={3}>{quick.map(([id, title, text]) => <ClickableCard key={id} label={title} variant="muted" onClick={() => go(id)}><VStack gap={1}><Heading level={3}>{title}</Heading><Text type="body" color="secondary">{text}</Text></VStack></ClickableCard>)}</Grid></VStack>
    <Card padding={6}><VStack gap={3}><Heading level={3}>Before you share the website widely</Heading>
      <Text type="body">Call each urgent help number and enter the date you checked it.</Text>
      <Text type="body">Add a contact email so the privacy page works.</Text>
      <Text type="body">Only show a content reviewer once a qualified professional has really reviewed the content.</Text>
      <Text type="body">Publish stories only with informed permission.</Text></VStack></Card>
  </VStack>
}

/* ---------- Newsletter ---------- */
export function Newsletter() {
  const [emails, setEmails] = useState<string[]>([]), [toRemove, setToRemove] = useState(''), n = useNotice()
  useEffect(() => {
    void supabase?.from('newsletter_subscribers').select('email').order('created_at', { ascending: false })
      .then(({ data, error }) => { if (error) n.fail('Could not load subscribers: ' + error.message); else setEmails((data ?? []).map(r => r.email as string)) })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  async function remove() {
    const email = toRemove; setToRemove('')
    if (!supabase || !email) return
    const { error } = await supabase.from('newsletter_subscribers').delete().eq('email', email)
    if (error) n.fail(error.message); else { setEmails(l => l.filter(e => e !== email)); n.ok('Removed ' + email + '.') }
  }
  return <VStack gap={4}>
    <Notice notice={n.notice} error={n.error} />
    <HStack justify="between" vAlign="center" wrap="wrap"><Text type="body" color="secondary">{emails.length} sign-ups</Text>
      <Button label="Copy all emails" variant="secondary" isDisabled={!emails.length} onClick={() => void navigator.clipboard.writeText(emails.join(', ')).then(() => n.ok('Emails copied. Put them in Bcc when you send.'))} /></HStack>
    {emails.length === 0 ? <EmptyState title="No sign-ups yet" description="People who join the newsletter on the homepage will appear here." />
      : <List hasDividers>{emails.map(e => <Item key={e} label={e} endContent={<Button size="sm" variant="ghost" label="Remove" onClick={() => setToRemove(e)} />} />)}</List>}
    <AlertDialog isOpen={Boolean(toRemove)} onOpenChange={o => { if (!o) setToRemove('') }} title="Remove this email?" description={toRemove + ' will no longer receive updates.'} actionLabel="Remove" actionVariant="destructive" cancelLabel="Keep" onAction={() => void remove()} />
  </VStack>
}

/* ---------- Provider applications ---------- */
const APP_BADGE: Record<string, { label: string; variant: 'warning' | 'info' | 'success' | 'error' }> = {
  pending: { label: 'Pending', variant: 'warning' }, under_review: { label: 'Under review', variant: 'info' }, accepted: { label: 'Accepted', variant: 'success' }, rejected: { label: 'Rejected', variant: 'error' } }
export function Applications() {
  const [items, setItems] = useState<Row[]>([]), [loading, setLoading] = useState(true), [toDelete, setToDelete] = useState<Row | null>(null), n = useNotice()
  const refresh = useCallback(async () => {
    if (!supabase) return
    const { data, error } = await supabase.from('provider_applications').select('*').order('created_at', { ascending: false })
    if (error) n.fail(error.message); else setItems((data ?? []) as Row[])
    setLoading(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => { void refresh() }, [refresh])
  async function setStatus(r: Row, status: string) {
    if (!supabase) return
    const { error } = await supabase.from('provider_applications').update({ status, reviewed_at: new Date().toISOString() }).eq('id', r.id)
    if (error) n.fail(error.message); else { n.ok('Application status updated.'); await refresh() }
  }
  async function remove() {
    const r = toDelete; setToDelete(null)
    if (!supabase || !r) return
    const { error } = await supabase.from('provider_applications').delete().eq('id', r.id)
    if (error) n.fail(error.message); else { n.ok('Application deleted.'); await refresh() }
  }
  const line = (label: string, v?: string) => v ? <Text key={label} type="body"><b>{label}: </b>{v}</Text> : null
  return <VStack gap={4}>
    <Text type="body" color="secondary">{items.filter(x => x.status === 'pending' || x.status === 'under_review').length} awaiting review. Accepting an application does not publish it; add the provider to the Support directory once you have verified them.</Text>
    <Notice notice={n.notice} error={n.error} />
    {loading ? <Text type="body" color="secondary">Loading…</Text> : items.length === 0 ? <EmptyState title="No applications yet" description="Requests to be listed will appear here." />
      : <VStack gap={4}>{items.map(r => { const b = APP_BADGE[r.status] ?? APP_BADGE.pending
        return <Card key={r.id} padding={5}><VStack gap={3}>
          <HStack justify="between" vAlign="start" wrap="wrap" gap={3}><VStack gap={1}><Heading level={3}>{r.provider_name}</Heading><Text type="body" color="secondary">{[r.organisation_name, r.provider_type].filter(Boolean).join(' · ')}</Text></VStack><Badge variant={b.variant} label={b.label} /></HStack>
          <VStack gap={1}>{line('Where', [r.address, r.city, r.district].filter(Boolean).join(', '))}{line('Phone', r.phone)}{line('Email', r.email)}{line('Website', r.website)}{line('Description', r.description)}{line('Services', r.services)}{line('Fees', r.fees)}{line('Referral', r.referral_info)}{line('Qualifications', r.qualifications)}{line('Registration', r.registration_details)}{line('Received', r.created_at ? new Date(r.created_at).toLocaleDateString() : '')}</VStack>
          <HStack gap={2} wrap="wrap"><Button size="sm" variant="secondary" label="Mark under review" onClick={() => void setStatus(r, 'under_review')} /><Button size="sm" variant="primary" label="Accept" onClick={() => void setStatus(r, 'accepted')} /><Button size="sm" variant="secondary" label="Reject" onClick={() => void setStatus(r, 'rejected')} /><Button size="sm" variant="ghost" label="Delete" onClick={() => setToDelete(r)} /></HStack>
        </VStack></Card> })}</VStack>}
    <AlertDialog isOpen={Boolean(toDelete)} onOpenChange={o => { if (!o) setToDelete(null) }} title="Delete this application?" description={`The application from ${toDelete?.provider_name ?? ''} will be permanently removed.`} actionLabel="Delete" actionVariant="destructive" cancelLabel="Keep it" onAction={() => void remove()} />
  </VStack>
}

/* ---------- Website images ---------- */
export function Images({ userId }: { userId: string }) {
  const [images, setImages] = useState<Row[]>([]), [key, setKey] = useState(placements[0].key), [file, setFile] = useState<File | null>(null)
  const [url, setUrl] = useState(''), [alt, setAlt] = useState(''), [busy, setBusy] = useState(false), n = useNotice()
  const active = placements.find(p => p.key === key) ?? placements[0]
  const current = images.find(i => i.image_key === key)
  const refresh = useCallback(async () => {
    if (!supabase) return
    const { data, error } = await supabase.from('site_images').select('image_key,image_url,alt_text,placement,is_active,updated_at').order('image_key')
    if (error) n.fail('Could not load website images: ' + error.message); else setImages((data ?? []) as Row[])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => { void refresh() }, [refresh])
  useEffect(() => { setUrl(current?.image_url ?? ''); setAlt(current?.alt_text || active.alt); setFile(null) }, [key, current?.image_url, current?.alt_text, active.alt])
  async function save() {
    if (!supabase) return
    setBusy(true); n.clear()
    try {
      let imageUrl = url.trim()
      if (file) {
        if (!file.type.startsWith('image/') || file.size > 8 * 1024 * 1024) throw new Error('Choose an image file up to 8 MB.')
        const ext = file.type === 'image/jpeg' ? 'jpg' : file.type.split('/')[1]
        const path = key + '/' + crypto.randomUUID() + '.' + ext
        const { error } = await supabase.storage.from('site-images').upload(path, file, { contentType: file.type, upsert: false })
        if (error) throw error
        imageUrl = supabase.storage.from('site-images').getPublicUrl(path).data.publicUrl
      }
      if (!imageUrl) throw new Error('Choose an image file or enter an image address.')
      const parsed = new URL(imageUrl)
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') throw new Error('Use a valid HTTPS or HTTP image address.')
      const { error } = await supabase.from('site_images').upsert({ image_key: key, image_url: imageUrl, alt_text: alt.trim() || active.alt, placement: active.placement, is_active: true, updated_by: userId }, { onConflict: 'image_key' })
      if (error) throw error
      await refresh(); setFile(null)
      const loads = await new Promise<boolean>(res => { const t = new Image(); t.onload = () => res(true); t.onerror = () => res(false); t.src = imageUrl })
      if (loads) n.ok('Image saved and published. It loads correctly, so the website now uses it.')
      else n.fail('Saved, but this image would not load from its address, so visitors will not see it. Upload the file directly instead of pasting a link.')
    } catch (e) { n.fail(errText(e, 'Unable to save this image.')) }
    setBusy(false)
  }
  return <Card padding={6}><VStack gap={5}>
    <Notice notice={n.notice} error={n.error} />
    <Selector label="Where will this photo appear?" hasSearch options={placements.map(p => ({ value: p.key, label: p.label + (images.some(i => i.image_key === p.key) ? '  ✓' : '') }))} value={key} onChange={setKey} />
    <Text type="body" color="secondary">{guides[key] ?? defaultGuide}</Text>
    {(url || current?.image_url) && <Thumbnail src={file ? URL.createObjectURL(file) : url} alt={alt} label="Current image" />}
    <FileInput label="Upload a photo" accept="image/jpeg,image/png,image/webp,image/avif" mode="input" value={file} onChange={f => setFile(Array.isArray(f) ? (f[0] ?? null) : f)} description="JPEG, PNG, WebP or AVIF, up to 8 MB." isOptional />
    <TextInput label="Or paste an image address" type="url" value={url} onChange={setUrl} isOptional description="Uploading the file is more reliable than a link." />
    <TextInput label="Short description for screen readers" value={alt} onChange={setAlt} description="Describe what is in the photo." />
    <HStack><Button label={busy ? 'Saving…' : 'Save photo'} variant="primary" isDisabled={busy} onClick={() => void save()} /></HStack>
  </VStack></Card>
}
