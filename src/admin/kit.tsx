import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { VStack, HStack } from '@astryxdesign/core/Layout'
import { Text, Heading } from '@astryxdesign/core/Text'
import { Button } from '@astryxdesign/core/Button'
import { Banner } from '@astryxdesign/core/Banner'
import { Badge } from '@astryxdesign/core/Badge'
import { Card } from '@astryxdesign/core/Card'
import { TextInput } from '@astryxdesign/core/TextInput'
import { TextArea } from '@astryxdesign/core/TextArea'
import { Selector } from '@astryxdesign/core/Selector'
import { Switch } from '@astryxdesign/core/Switch'
import { FileInput } from '@astryxdesign/core/FileInput'
import { FormLayout } from '@astryxdesign/core/FormLayout'
import { List } from '@astryxdesign/core/List'
import { Item } from '@astryxdesign/core/Item'
import { EmptyState } from '@astryxdesign/core/EmptyState'
import { AlertDialog } from '@astryxdesign/core/AlertDialog'
import { supabase } from '../lib/supabase'

export type Row = Record<string, any>
export type Opt = string | { value: string; label: string }
export type FieldDef = {
  key: string; label: string; kind?: 'text' | 'area' | 'select' | 'number' | 'check' | 'url' | 'email' | 'tel'
  options?: Opt[]; rows?: number; max?: number; help?: string; required?: boolean; show?: (d: Row) => boolean
}

export const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const errText = (e: unknown, fallback: string) => e instanceof Error ? e.message : (e && typeof e === 'object' && 'message' in e ? String((e as { message: unknown }).message) : fallback)

/* ---------- notices ---------- */
export function useNotice() {
  const [notice, setNotice] = useState(''), [error, setError] = useState('')
  return { notice, error, ok: (m: string) => { setNotice(m); setError('') }, fail: (m: string) => { setError(m); setNotice('') }, clear: () => { setNotice(''); setError('') } }
}
export function Notice({ notice, error }: { notice: string; error: string }) {
  if (error) return <Banner status="error" title={error} container="card" />
  if (notice) return <Banner status="success" title={notice} container="card" />
  return null
}

/* ---------- page header ---------- */
export function PageHeader({ title, summary, tasks, action }: { title: string; summary: string; tasks?: string[]; action?: ReactNode }) {
  return <VStack gap={3}>
    <HStack gap={4} justify="between" vAlign="start" wrap="wrap">
      <VStack gap={1}><Heading level={1}>{title}</Heading><Text type="body" color="secondary">{summary}</Text></VStack>
      {action}
    </HStack>
    {tasks && tasks.length > 0 && <HStack gap={2} wrap="wrap">{tasks.map(t => <Badge key={t} variant="neutral" label={t} />)}</HStack>}
  </VStack>
}

/* ---------- fields ---------- */
export function Fields({ fields, draft, set }: { fields: FieldDef[]; draft: Row; set: (key: string, value: any) => void }) {
  return <FormLayout>
    {fields.filter(f => !f.show || f.show(draft)).map(f => {
      const common = { key: f.key, label: f.label, description: f.help }
      if (f.kind === 'check') return <Switch {...common} value={Boolean(draft[f.key])} onChange={v => set(f.key, v)} />
      if (f.kind === 'area') return <TextArea {...common} rows={f.rows ?? 4} maxLength={f.max} isRequired={f.required} value={String(draft[f.key] ?? '')} onChange={v => set(f.key, v)} />
      if (f.kind === 'select') return <Selector {...common} options={(f.options ?? []).map(o => typeof o === 'string' ? { value: o, label: o } : o)} value={String(draft[f.key] ?? '')} onChange={v => set(f.key, v)} />
      if (f.kind === 'number') return <TextInput {...common} inputMode="numeric" value={String(draft[f.key] ?? 0)} onChange={v => set(f.key, Number(v.replace(/\D/g, '')) || 0)} />
      return <TextInput {...common} type={f.kind === 'url' ? 'url' : f.kind === 'email' ? 'email' : f.kind === 'tel' ? 'tel' : 'text'} isRequired={f.required} value={String(draft[f.key] ?? '')} onChange={v => set(f.key, v)} />
    })}
  </FormLayout>
}

/* ---------- settings stored in site_settings ---------- */
export function SettingsForm({ settingKey, userId, defaults, fields, intro, saveLabel = 'Save changes', publicNote }: {
  settingKey: string; userId: string; defaults: Row; fields: FieldDef[]; intro?: string; saveLabel?: string; publicNote?: string
}) {
  const [draft, setDraft] = useState<Row>(defaults), [ready, setReady] = useState(false), [busy, setBusy] = useState(false)
  const n = useNotice()
  useEffect(() => {
    if (!supabase) return
    void supabase.from('site_settings').select('setting_value').eq('setting_key', settingKey).maybeSingle().then(({ data, error }) => {
      if (error) { n.fail('Could not load this section: ' + error.message); return }
      if (data) setDraft({ ...defaults, ...(data.setting_value as Row) })
      setReady(true)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settingKey])
  async function save() {
    if (!supabase || !ready) return
    setBusy(true)
    const value = Object.fromEntries(Object.entries(draft).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]))
    const { error } = await supabase.from('site_settings').upsert({ setting_key: settingKey, setting_value: value, is_public: true, updated_by: userId })
    if (error) n.fail(error.message); else n.ok('Saved. The website now shows your changes.')
    setBusy(false)
  }
  return <Card padding={6}><VStack gap={5}>
    {intro && <Text type="body" color="secondary">{intro}</Text>}
    <Notice notice={n.notice} error={n.error} />
    <Fields fields={fields} draft={draft} set={(k, v) => setDraft(d => ({ ...d, [k]: v }))} />
    {publicNote && <Text type="body" color="secondary">{publicNote}</Text>}
    <HStack><Button label={busy ? 'Saving…' : saveLabel} variant="primary" isDisabled={!ready || busy} onClick={() => void save()} /></HStack>
  </VStack></Card>
}

/* ---------- list, edit, publish and delete for a table ---------- */
export type CrudConfig = {
  table: string; noun: string; plural: string
  order: { col: string; asc?: boolean }[]
  fields: FieldDef[]; blank: Row
  toDraft: (r: Row) => Row
  toRow: (draft: Row, ctx: { existing?: Row; items: Row[]; userId: string; file: File | null }) => Promise<Row> | Row
  title: (r: Row) => string; subtitle?: (r: Row) => string
  badge?: (r: Row) => { label: string; variant: 'success' | 'warning' | 'neutral' | 'error' | 'info' }
  toggle?: (r: Row, next: 'draft' | 'published') => Row | string
  fileLabel?: string; filter?: { key: string; label: string; options: { value: string; label: string }[] }
  intro?: string; deleteWarning?: string
}

export function CrudManager({ cfg, userId }: { cfg: CrudConfig; userId: string }) {
  const [items, setItems] = useState<Row[]>([]), [loading, setLoading] = useState(true)
  const [mode, setMode] = useState<'list' | 'edit'>('list'), [draft, setDraft] = useState<Row>(cfg.blank), [editing, setEditing] = useState<Row | undefined>()
  const [file, setFile] = useState<File | null>(null), [busy, setBusy] = useState(false), [toDelete, setToDelete] = useState<Row | null>(null)
  const [filter, setFilter] = useState('all')
  const n = useNotice()
  const refresh = useCallback(async () => {
    if (!supabase) return
    let q = supabase.from(cfg.table).select('*')
    for (const o of cfg.order) q = q.order(o.col, { ascending: o.asc ?? true })
    const { data, error } = await q
    if (error) n.fail(error.message); else setItems((data ?? []) as Row[])
    setLoading(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cfg.table])
  useEffect(() => { void refresh() }, [refresh])

  function start(r?: Row) { setEditing(r); setDraft(r ? cfg.toDraft(r) : cfg.blank); setFile(null); n.clear(); setMode('edit'); window.scrollTo({ top: 0 }) }
  async function save() {
    if (!supabase) return
    setBusy(true); n.clear()
    try {
      const row = await cfg.toRow(draft, { existing: editing, items, userId, file })
      const r = editing ? await supabase.from(cfg.table).update(row).eq('id', editing.id) : await supabase.from(cfg.table).insert(row)
      if (r.error) throw r.error
      n.ok(row.status === 'published' ? `${cfg.noun} published.` : `${cfg.noun} saved.`)
      setMode('list'); await refresh()
    } catch (e) { n.fail(errText(e, `Could not save this ${cfg.noun.toLowerCase()}.`)) }
    setBusy(false)
  }
  async function toggle(r: Row, next: 'draft' | 'published') {
    if (!supabase || !cfg.toggle) return
    const patch = cfg.toggle(r, next)
    if (typeof patch === 'string') { n.fail(patch); return }
    const { error } = await supabase.from(cfg.table).update(patch).eq('id', r.id)
    if (error) n.fail(error.message); else { n.ok(next === 'published' ? `${cfg.noun} published.` : `${cfg.noun} unpublished.`); await refresh() }
  }
  async function remove() {
    if (!supabase || !toDelete) return
    const { error } = await supabase.from(cfg.table).delete().eq('id', toDelete.id)
    setToDelete(null)
    if (error) n.fail(error.message); else { n.ok(`${cfg.noun} deleted.`); await refresh() }
  }
  const shown = cfg.filter && filter !== 'all' ? items.filter(r => r[cfg.filter!.key] === filter) : items

  if (mode === 'edit') return <Card padding={6}><VStack gap={5}>
    <HStack justify="between" vAlign="center" wrap="wrap"><Heading level={2}>{editing ? `Edit ${cfg.noun.toLowerCase()}` : `New ${cfg.noun.toLowerCase()}`}</Heading><Button label="Back to list" variant="ghost" onClick={() => setMode('list')} /></HStack>
    <Notice notice={n.notice} error={n.error} />
    <Fields fields={cfg.fields} draft={draft} set={(k, v) => setDraft(d => ({ ...d, [k]: v }))} />
    {cfg.fileLabel && <FileInput label={cfg.fileLabel} accept="image/jpeg,image/png,image/webp,image/avif" value={file} onChange={f => setFile(Array.isArray(f) ? (f[0] ?? null) : f)} mode="input" isOptional description="JPEG, PNG, WebP or AVIF, up to 5 MB." />}
    <HStack gap={3}><Button label={busy ? 'Saving…' : draft.status === 'published' ? `Publish ${cfg.noun.toLowerCase()}` : 'Save draft'} variant="primary" isDisabled={busy} onClick={() => void save()} /><Button label="Cancel" variant="secondary" onClick={() => setMode('list')} /></HStack>
  </VStack></Card>

  return <VStack gap={4}>
    <Notice notice={n.notice} error={n.error} />
    <HStack gap={3} justify="between" vAlign="end" wrap="wrap">
      {cfg.filter ? <Selector label={cfg.filter.label} width={240} options={[{ value: 'all', label: 'All' }, ...cfg.filter.options]} value={filter} onChange={setFilter} /> : <Text type="body" color="secondary">{items.length} in total</Text>}
      <Button label={`New ${cfg.noun.toLowerCase()}`} variant="primary" onClick={() => start()} />
    </HStack>
    {loading ? <Text type="body" color="secondary">Loading…</Text> : shown.length === 0
      ? <EmptyState title={`No ${cfg.plural.toLowerCase()} yet`} description={`Create the first ${cfg.noun.toLowerCase()} when you are ready.`} actions={<Button label={`New ${cfg.noun.toLowerCase()}`} variant="primary" onClick={() => start()} />} />
      : <Card padding={2}><List hasDividers>{shown.map(r => {
        const b = cfg.badge?.(r)
        const published = r.status === 'published'
        return <Item key={r.id} label={cfg.title(r)} description={cfg.subtitle?.(r)} onClick={() => start(r)}
          endContent={<HStack gap={2} vAlign="center" wrap="wrap">
            {b && <Badge variant={b.variant} label={b.label} />}
            {cfg.toggle && <Button size="sm" variant="secondary" label={published ? 'Unpublish' : 'Publish'} onClick={e => { e.stopPropagation(); void toggle(r, published ? 'draft' : 'published') }} />}
            <Button size="sm" variant="secondary" label="Edit" onClick={e => { e.stopPropagation(); start(r) }} />
            <Button size="sm" variant="ghost" label="Delete" onClick={e => { e.stopPropagation(); setToDelete(r) }} />
          </HStack>} />
      })}</List></Card>}
    <AlertDialog isOpen={Boolean(toDelete)} onOpenChange={o => { if (!o) setToDelete(null) }} title={`Delete this ${cfg.noun.toLowerCase()}?`}
      description={cfg.deleteWarning ?? `“${toDelete ? cfg.title(toDelete) : ''}” will be permanently removed. This cannot be undone.`}
      actionLabel="Delete" actionVariant="destructive" cancelLabel="Keep it" onAction={() => void remove()} />
  </VStack>
}
