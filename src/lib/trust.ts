import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export const TRUST_KEY = 'site.trust'
export const emptyTrust = { whoWeAre: '', reviewedBy: '' }
export type Trust = typeof emptyTrust

export function useTrust() {
  const [trust, setTrust] = useState<Trust>(emptyTrust)
  useEffect(() => {
    void supabase?.from('site_settings').select('setting_value').eq('setting_key', TRUST_KEY).maybeSingle()
      .then(({ data }) => { if (data) setTrust({ ...emptyTrust, ...(data.setting_value as Partial<Trust>) }) })
  }, [])
  return trust
}
