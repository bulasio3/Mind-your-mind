import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function NewsletterPanel() {
  const [emails, setEmails] = useState<string[]>([]), [message, setMessage] = useState('')
  useEffect(() => {
    void supabase?.from('newsletter_subscribers').select('email').order('created_at', { ascending: false })
      .then(({ data, error }) => { if (error) setMessage('Could not load subscribers: ' + error.message); else setEmails((data ?? []).map(r => r.email as string)) })
  }, [])
  async function remove(email: string) {
    if (!supabase || !confirm('Remove ' + email + '?')) return
    const { error } = await supabase.from('newsletter_subscribers').delete().eq('email', email)
    if (error) setMessage(error.message); else setEmails(list => list.filter(e => e !== email))
  }
  return <section className="admin-story-list">
    <div className="list-heading"><div><h2>Newsletter sign-ups</h2><p>{emails.length} shown</p></div>
      <button className="button button-secondary" disabled={!emails.length} onClick={() => void navigator.clipboard.writeText(emails.join(', ')).then(() => setMessage('Emails copied. Put them in Bcc when you send.'))}>Copy all emails</button></div>
    {message && <p className="admin-notice">{message}</p>}
    {emails.map(email => <div className="admin-toolbar" key={email}><span>{email}</span><button onClick={() => void remove(email)}>Remove</button></div>)}
  </section>
}
