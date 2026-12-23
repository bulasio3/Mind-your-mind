import { useState, type FormEvent } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import './lamp.css'

type Mode = 'signin' | 'forgot' | 'new'
const words = {
  signin: { title: 'Welcome back', sub: 'Sign in to look after your website.', button: 'Sign in' },
  forgot: { title: 'Reset your password', sub: 'Enter your email and we will send you a link.', button: 'Send reset link' },
  new: { title: 'Choose a new password', sub: 'Use at least 8 letters or numbers.', button: 'Save password' },
}

export default function LampSignIn({ start = 'signin', onSaved }: { start?: Mode; onSaved?: () => void }) {
  const [mode, setMode] = useState<Mode>(start), [lit, setLit] = useState(true), [show, setShow] = useState(false)
  const [email, setEmail] = useState(''), [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false), [error, setError] = useState(''), [note, setNote] = useState('')
  const change = (next: Mode) => { setMode(next); setError(''); setNote('') }

  async function submit(e: FormEvent) {
    e.preventDefault(); if (!supabase) return
    setError(''); setNote('')
    if (mode === 'new' && password.length < 8) { setError('Use at least 8 letters or numbers.'); return }
    setBusy(true)
    if (mode === 'signin') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError('We could not sign you in. Please check your email and password.')
    } else if (mode === 'forgot') {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/admin?reset=1' })
      if (error) setError('We could not send the email. Please try again later.')
      else setNote('If that email has an account, a link is on its way.')
    } else {
      const { error } = await supabase.auth.updateUser({ password })
      if (error) setError('We could not save it. Ask for a new link and try again.')
      else { window.history.replaceState(null, '', '/admin'); onSaved?.() }
    }
    setBusy(false)
  }

  return <main className={lit ? 'lamp-page lit' : 'lamp-page'}>
    <div className="lamp">
      <span className="lamp-glow" />
      <svg width="240" height="130" aria-hidden="true"><path d="M120 0V18" stroke="#10284d" strokeWidth="2" /><path d="M96 48Q96 18 120 18t24 30" fill="none" stroke="#1f7a4d" strokeWidth="4" /><path d="M98 52h44l-8-14h-28z" fill="#1f7a4d" /><path d="M100 52C82 68 82 94 100 108h40c18-14 18-40 0-56z" fill="#dff0ff88" stroke="#1f7a4d" strokeWidth="3" /><g className="flame"><path d="M120 62C136 82 134 104 120 106c-14-2-16-24 0-44z" fill="#ffc928" /><path d="M120 82c8 11 7 21 0 22-7-1-8-11 0-22z" fill="#fff3a6" /></g><path d="M94 108h52l8 18H86z" fill="#1f7a4d" /></svg>
      <button type="button" className="lamp-cord" aria-label="Lamp flame" aria-pressed={lit} onClick={() => setLit(!lit)} />
    </div>
    <section className="lamp-card">
      <h1>{words[mode].title}</h1><p>{words[mode].sub}</p>
      {!isSupabaseConfigured && <p className="lamp-error">The website connection is not set up yet.</p>}
      <form onSubmit={e => void submit(e)}>
        {mode !== 'new' && <label>Email<input type="email" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} /></label>}
        {mode !== 'forgot' && <label>{mode === 'new' ? 'New password' : 'Password'}<span className="lamp-pw"><input type={show ? 'text' : 'password'} autoComplete={mode === 'new' ? 'new-password' : 'current-password'} required value={password} onChange={e => setPassword(e.target.value)} /><button type="button" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></span></label>}
        {error && <p className="lamp-error" role="alert">{error}</p>}
        {note && <p role="status">{note}</p>}
        <button className="lamp-go" disabled={busy || !isSupabaseConfigured}>{busy ? 'Please wait…' : words[mode].button}</button>
      </form>
      {mode !== 'new' && <button type="button" className="lamp-link" onClick={() => change(mode === 'signin' ? 'forgot' : 'signin')}>{mode === 'signin' ? 'Forgot password?' : 'Back to sign in'}</button>}
      <a className="lamp-link" href="/">Back to the website</a>
    </section>
  </main>
}
