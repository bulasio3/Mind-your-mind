import { useEffect, useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabase'
import { CONTACT_KEY, emptyContact, type Contact } from '../lib/contact'

const fields: [keyof Contact, string, string][] = [
  ['email', 'Email', 'email'], ['phone', 'Telephone', 'tel'], ['whatsapp', 'WhatsApp number with country code', 'tel'],
  ['whatsappMessage', 'WhatsApp starting message (optional, shown when someone taps the WhatsApp button)', 'text'],
  ['address', 'Address', 'text'], ['hours', 'Opening hours', 'text'],
  ['facebook', 'Facebook page link (https://)', 'url'], ['instagram', 'Instagram link (https://)', 'url']
]

export default function ContactPanel({ userId }: { userId: string }) {
  const [draft, setDraft] = useState<Contact>(emptyContact)
  const [ready, setReady] = useState(false), [message, setMessage] = useState('')
  useEffect(() => {
    void supabase?.from('site_settings').select('setting_value').eq('setting_key', CONTACT_KEY).maybeSingle().then(({ data, error }) => {
      if (error) { setMessage('Could not load contact details: ' + error.message); return }
      if (data) setDraft({ ...emptyContact, ...(data.setting_value as Partial<Contact>) })
      setReady(true)
    })
  }, [])
  async function save(e: FormEvent) {
    e.preventDefault()
    if (!supabase || !ready) return
    const value = Object.fromEntries(Object.entries(draft).map(([k, v]) => [k, v.trim()]))
    const { error } = await supabase.from('site_settings').upsert({ setting_key: CONTACT_KEY, setting_value: value, is_public: true, updated_by: userId })
    setMessage(error ? error.message : 'Contact details saved.')
  }
  return <section className="admin-story-list">
    <div className="list-heading"><div><h2>Contact details</h2><p>These are public. Leave a box empty to hide it.</p></div></div>
    <form className="story-editor" onSubmit={save}>
      {fields.map(([key, label, type]) => <label key={key}>{label}<input type={type} value={draft[key]} onChange={e => setDraft({ ...draft, [key]: e.target.value })} /></label>)}
      {draft.whatsapp && (draft.whatsapp.trim().startsWith('0') || !draft.whatsapp.trim().startsWith('+')) && <p className="admin-notice">WhatsApp needs the country code to open the right chat, for example +256 7XX XXX XXX. A number starting with 0 will not work.</p>}
      {message && <p className="admin-notice">{message}</p>}
      <button className="button button-primary" disabled={!ready}>Save contact details</button>
    </form>
  </section>
}
