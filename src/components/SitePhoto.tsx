import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

type SitePhotoProps = {
  slot: string
  alt: string
  fallbackUrl?: string
  className?: string
  loading?: 'eager' | 'lazy'
}

/** A centrally managed image placement. Admin-managed Supabase images override the fallback. */
export default function SitePhoto({ slot, alt, fallbackUrl, className = '', loading = 'lazy' }: SitePhotoProps) {
  const [imageUrl, setImageUrl] = useState(fallbackUrl ?? '')
  const [imageAlt, setImageAlt] = useState(alt)

  useEffect(() => {
    let active = true
    async function load() {
      if (!supabase) return
      const { data } = await supabase
        .from('site_images')
        .select('image_url,alt_text')
        .eq('image_key', slot)
        .eq('is_active', true)
        .maybeSingle()
      if (!active || !data?.image_url) return
      setImageUrl(data.image_url)
      setImageAlt(data.alt_text || alt)
    }
    void load()
    return () => { active = false }
  }, [slot, alt])

  if (!imageUrl) return null
  return <img className={className} src={imageUrl} alt={imageAlt} loading={loading} />
}
