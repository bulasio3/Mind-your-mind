import { useEffect, useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabase'
import { TALK_KEY, talkDefaults, type Talk } from '../lib/talk'

const fields: [keyof Talk, string, number][] = [['heading', 'Heading', 1], ['intro', 'Introduction', 2], ['replyTime', 'Usual reply time', 1], ['fee', 'Fee (or "Free")', 1], ['languages', 'Languages', 1], ['steps', 'How it works: one step per line, as Title | Description', 5], ['note', 'Safety note', 3]]

export default function TalkPanel({ userId }: { userId: string }) {
  const [draft, setDraft] = useState<Talk>(talkDefaults)
  const [ready, setReady] = useState(false), [message, setMessage] = useState('')
  useEffect(() => {
    void supabase?.from('site_settings').select('setting_value').eq('setting_key', TALK_KEY).maybeSingle().then(({ data, error }) => {
      if (error) { setMessage('Could not load this section: ' + error.message); return }
      if (data) setDraft({ ...talkDefaults, ...(data.setting_value as Partial<Talk>) })
      setReady(true)
    })
  }, [])
  async function save(e: FormEvent) {
    e.preventDefault()
    if (!supabase || !ready) return
    const { error } = await supabase.from('site_settings').upsert({ setting_key: TALK_KEY, setting_value: draft, is_public: true, updated_by: userId })
    setMessage(error ? error.message : 'Saved.')
  }
  return <section className="admin-story-list"><form className="story-editor" onSubmit={save}>
    <p>Phone, WhatsApp, email and hours come from Contact details. Empty boxes are hidden.</p>
    {fields.map(([key, label, rows]) => <label key={key}>{label}{rows > 1
      ? <textarea rows={rows} value={draft[key]} onChange={e => setDraft({ ...draft, [key]: e.target.value })} />
      : <input value={draft[key]} onChange={e => setDraft({ ...draft, [key]: e.target.value })} />}</label>)}
    {message && <p className="admin-notice">{message}</p>}
    <button className="button button-primary" disabled={!ready}>Save</button>
  </form></section>
}
