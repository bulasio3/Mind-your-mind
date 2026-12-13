import { useEffect, useState } from 'react'
import { Leaf } from 'lucide-react'
import { supabase } from '../lib/supabase'

type SitePhotoProps = {
  slot: string
  alt: string
  fallbackUrl?: string
  className?: string
  loading?: 'eager' | 'lazy'
  /** Render nothing until a photo has been uploaded. */
  optional?: boolean
}

/** A centrally managed image placement. Admin-managed Supabase images override the fallback. */
export default function SitePhoto({ slot, alt, fallbackUrl, className = '', loading = 'lazy', optional = false }: SitePhotoProps) {
  const [imageUrl, setImageUrl] = useState(fallbackUrl?.trim() ?? '')
  const [imageAlt, setImageAlt] = useState(alt)
  const [usingFallback, setUsingFallback] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    async function load() {
      if (!supabase) return
      const { data, error } = await supabase
        .from('site_images')
        .select('image_url,alt_text')
        .eq('image_key', slot)
        .eq('is_active', true)
        .maybeSingle()

      if (!active) return
      if (error) {
        console.error(`Could not load homepage image placement "${slot}":`, error)
        return
      }
      const savedUrl = data?.image_url?.trim()
      if (!savedUrl) return
      setImageUrl(savedUrl)
      setImageAlt(data?.alt_text?.trim() || alt)
      setUsingFallback(false)
    }
    void load()
    return () => { active = false }
  }, [slot, alt])

  // A new address (for example the admin-saved photo arriving) gets a fresh try.
  useEffect(() => { setFailed(false) }, [imageUrl])

  // A soft colour block, never a broken image icon or stray caption text.
  if (optional && (!imageUrl || failed)) return null
  if (!imageUrl || failed) return <div className="img-placeholder" role="img" aria-label={imageAlt}><Leaf size={44} strokeWidth={1.5} /></div>

  return (
    <img
      className={className}
      src={imageUrl}
      alt={imageAlt}
      loading={loading}
      decoding="async"
      onError={() => {
        if (!usingFallback && fallbackUrl?.trim() && imageUrl !== fallbackUrl.trim()) {
          console.error(`Saved image failed to render for placement "${slot}". Showing the built-in fallback image.`)
          setImageUrl(fallbackUrl.trim())
          setImageAlt(alt)
          setUsingFallback(true)
          return
        }
        console.error(`Image failed to render for placement "${slot}".`)
        setFailed(true)
      }}
    />
  )
}
