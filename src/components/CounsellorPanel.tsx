import { useEffect, useState, type FormEvent } from 'react'
import CounsellorPhoto from './CounsellorPhoto'
import { supabase } from '../lib/supabase'
import { COUNSELLOR_KEY, emptyNote, type Note } from '../lib/counsellor'

export default function CounsellorPanel({ userId }: { userId: string }) {
  const [draft, setDraft] = useState<Note>(emptyNote)
  const [articles, setArticles] = useState<{ slug: string; title: string }[]>([])
  const [ready, setReady] = useState(false), [message, setMessage] = useState('')
  useEffect(() => {
    void supabase?.from('site_settings').select('setting_value').eq('setting_key', COUNSELLOR_KEY).maybeSingle().then(({ data, error }) => {
      if (error) { setMessage('Could not load this section: ' + error.message); return }
      if (data) setDraft({ ...emptyNote, ...(data.setting_value as Partial<Note>) })
      setReady(true)
    })
    void supabase?.from('homepage_resources').select('slug,title').eq('resource_type', 'read').eq('status', 'published').order('title').then(({ data }) => setArticles(data ?? []))
  }, [])
  async function save(e: FormEvent) {
    e.preventDefault()
    if (!supabase || !ready) return
    const { error } = await supabase.from('site_settings').upsert({ setting_key: COUNSELLOR_KEY, setting_value: draft, is_public: true, updated_by: userId })
    setMessage(error ? error.message : 'Saved.')
  }
  return <section className="admin-story-list"><CounsellorPhoto userId={userId} /><form className="story-editor" onSubmit={save}>
    <p>Add her photo above. Publish her article as a Featured read, then choose it below. Leave the name or comment empty to hide this section.</p>
    <label>Name<input value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} /></label>
    <label>Role<input value={draft.role} onChange={e => setDraft({ ...draft, role: e.target.value })} /></label>
    <label>Her comment<textarea rows={4} maxLength={400} value={draft.comment} onChange={e => setDraft({ ...draft, comment: e.target.value })} /></label>
    <label>Full article<select value={draft.link} onChange={e => setDraft({ ...draft, link: e.target.value })}><option value="">No article</option>{articles.map(a => <option key={a.slug} value={'/featured-reads/' + a.slug}>{a.title}</option>)}</select></label>
    {message && <p className="admin-notice">{message}</p>}
    <button className="button button-primary" disabled={!ready}>Save</button>
  </form></section>
}
