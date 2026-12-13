import { useEffect, useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabase'
import { ABOUT_KEY, aboutDefaults, type AboutContent } from '../lib/about'

const fields: [keyof AboutContent, string, number][] = [
  ['heading', 'Heading', 1], ['statement', 'Opening statement', 3], ['cards', 'Value cards: one per line, as Title | Description', 6],
  ['partnerTitle', 'Partnership heading', 1], ['partnerText', 'Partnership text (leave empty to hide the box)', 5]
]

export default function AboutPanel({ userId }: { userId: string }) {
  const [draft, setDraft] = useState<AboutContent>(aboutDefaults)
  const [ready, setReady] = useState(false), [busy, setBusy] = useState(false), [message, setMessage] = useState(''), [error, setError] = useState('')
  useEffect(() => {
    if (!supabase) return
    void supabase.from('site_settings').select('setting_value').eq('setting_key', ABOUT_KEY).maybeSingle().then(({ data, error }) => {
      if (error) { setError('Could not load the About page: ' + error.message); return }
      if (data) setDraft({ ...aboutDefaults, ...(data.setting_value as Partial<AboutContent>) })
      setReady(true)
    })
  }, [])
  async function save(e: FormEvent) {
    e.preventDefault()
    if (!supabase || !ready) return
    setMessage(''); setError(''); setBusy(true)
    const value = Object.fromEntries(Object.entries(draft).map(([k, v]) => [k, v.trim()]))
    const { error } = await supabase.from('site_settings').upsert({ setting_key: ABOUT_KEY, setting_value: value, is_public: true, updated_by: userId })
    if (error) setError(error.message); else setMessage('About page saved.')
    setBusy(false)
  }
  return <section className="admin-story-list">
    <div className="list-heading"><div><h2>About page</h2><p>Public at /about. Only write what is true, especially about partners.</p></div></div>
    <form className="story-editor" onSubmit={save}>
      {fields.map(([key, label, rows]) => <label key={key}>{label}{rows > 1
        ? <textarea rows={rows} value={draft[key]} onChange={e => setDraft({ ...draft, [key]: e.target.value })} />
        : <input value={draft[key]} onChange={e => setDraft({ ...draft, [key]: e.target.value })} />}</label>)}
      {error && <p className="page-error">{error}</p>}{message && <p className="admin-notice">{message}</p>}
      <button className="button button-primary" disabled={!ready || busy}>{busy ? 'Saving…' : 'Save About page'}</button>
    </form>
  </section>
}
