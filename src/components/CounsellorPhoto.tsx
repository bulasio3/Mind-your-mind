import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

/** Upload her photo straight from the Counsellor note screen. */
export default function CounsellorPhoto({ userId }: { userId: string }) {
  const [url, setUrl] = useState(''), [message, setMessage] = useState(''), [busy, setBusy] = useState(false)
  useEffect(() => {
    void supabase?.from('site_images').select('image_url').eq('image_key', 'home.counsellor').maybeSingle().then(({ data }) => setUrl((data?.image_url as string) ?? ''))
  }, [])
  async function upload(file?: File) {
    if (!supabase || !file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 8 * 1024 * 1024) { setMessage('Choose a JPG, PNG or WebP photo up to 8 MB.'); return }
    setBusy(true); setMessage('Uploading…')
    const path = 'home.counsellor/' + crypto.randomUUID() + '.' + (file.type === 'image/jpeg' ? 'jpg' : file.type.split('/')[1])
    const stored = await supabase.storage.from('site-images').upload(path, file, { contentType: file.type })
    if (stored.error) { setMessage(stored.error.message); setBusy(false); return }
    const next = supabase.storage.from('site-images').getPublicUrl(path).data.publicUrl
    const { error } = await supabase.from('site_images').upsert({ image_key: 'home.counsellor', image_url: next, alt_text: 'Our counsellor', placement: 'section', is_active: true, updated_by: userId }, { onConflict: 'image_key' })
    if (error) setMessage(error.message); else { setUrl(next); setMessage('Photo saved.') }
    setBusy(false)
  }
  return <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16, padding: '12px 0' }}>
    {url && <img src={url} alt="Current counsellor photo" width={96} height={96} style={{ borderRadius: '50%', objectFit: 'cover' }} />}
    <label style={{ display: 'grid', gap: 6 }}>Her photo (only with her permission)
      <input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e => void upload(e.target.files?.[0])} />
    </label>
    {message && <span role="status">{message}</span>}
  </div>
}
