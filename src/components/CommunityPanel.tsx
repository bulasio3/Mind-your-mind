import { useEffect, useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabase'
import { COMMUNITY_KEY, communityDefaults, type CommunityContent } from '../lib/community'

const fields: [keyof CommunityContent, string, number][] = [
  ['heading', 'Heading', 1], ['intro', 'Introduction', 3], ['cards', 'Detail cards: one per line, as Title | Description', 9],
  ['noticeTitle', 'Notice title', 1], ['noticeText', 'Notice text', 3], ['joinLabel', 'Join button text', 1],
  ['joinUrl', 'Join link, starting https:// (leave empty to hide the button)', 1]
]

export default function CommunityPanel({ userId }: { userId: string }) {
  const [draft, setDraft] = useState<CommunityContent>(communityDefaults)
  const [ready, setReady] = useState(false), [busy, setBusy] = useState(false), [message, setMessage] = useState(''), [error, setError] = useState('')
  useEffect(() => {
    if (!supabase) return
    void supabase.from('site_settings').select('setting_value').eq('setting_key', COMMUNITY_KEY).maybeSingle().then(({ data, error }) => {
      // Saving stays disabled after a failed load, so saved wording is never overwritten by defaults.
      if (error) { setError('Could not load the Community page: ' + error.message); return }
      if (data) setDraft({ ...communityDefaults, ...(data.setting_value as Partial<CommunityContent>) })
      setReady(true)
    })
  }, [])
  async function save(e: FormEvent) {
    e.preventDefault()
    if (!supabase || !ready) return
    setMessage(''); setError('')
    const joinUrl = draft.joinUrl.trim()
    if (joinUrl && !joinUrl.startsWith('https://')) { setError('The join link must start with https://'); return }
    setBusy(true)
    const { error } = await supabase.from('site_settings').upsert({ setting_key: COMMUNITY_KEY, setting_value: { ...draft, joinUrl }, is_public: true, updated_by: userId })
    if (error) setError(error.message); else setMessage('Community page saved.')
    setBusy(false)
  }
  return <section className="admin-story-list">
    <div className="list-heading"><div><h2>Community page</h2><p>Edit what visitors see under Discover our community.</p></div></div>
    <form className="story-editor" onSubmit={save}>
      {fields.map(([key, label, rows]) => <label key={key}>{label}{rows > 1
        ? <textarea rows={rows} value={draft[key]} onChange={e => setDraft({ ...draft, [key]: e.target.value })} />
        : <input value={draft[key]} onChange={e => setDraft({ ...draft, [key]: e.target.value })} />}</label>)}
      {error && <p className="page-error">{error}</p>}{message && <p className="admin-notice">{message}</p>}
      <button className="button button-primary" disabled={!ready || busy}>{busy ? 'Saving…' : 'Save Community page'}</button>
    </form>
  </section>
}
