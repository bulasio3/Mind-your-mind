import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export const CONTACT_KEY = 'contact.details'
export const emptyContact = { email: '', phone: '', whatsapp: '', address: '', hours: '', facebook: '', instagram: '' }
export type Contact = typeof emptyContact

export function useContact() {
  const [contact, setContact] = useState<Contact>(emptyContact)
  useEffect(() => {
    void supabase?.from('site_settings').select('setting_value').eq('setting_key', CONTACT_KEY).maybeSingle()
      .then(({ data }) => { if (data) setContact({ ...emptyContact, ...(data.setting_value as Partial<Contact>) }) })
  }, [])
  return contact
}
