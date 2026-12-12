import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export const CONTACT_KEY = 'contact.details'
export const emptyContact = { email: '', phone: '', whatsapp: '', whatsappMessage: '', address: '', hours: '', facebook: '', instagram: '' }
export type Contact = typeof emptyContact

// Links built from what the admin typed, so tapping opens the right app.
export const whatsappDigits = (c: Contact) => c.whatsapp.replace(/\D/g, '')
export const whatsappLink = (c: Contact) => {
  const d = whatsappDigits(c)
  return d ? 'https://wa.me/' + d + (c.whatsappMessage.trim() ? '?text=' + encodeURIComponent(c.whatsappMessage.trim()) : '') : ''
}
export const phoneLink = (c: Contact) => { const p = c.phone.replace(/[^\d+]/g, ''); return p ? 'tel:' + p : '' }
export const emailLink = (c: Contact) => c.email.trim() ? 'mailto:' + c.email.trim() : ''

export function useContact() {
  const [contact, setContact] = useState<Contact>(emptyContact)
  useEffect(() => {
    void supabase?.from('site_settings').select('setting_value').eq('setting_key', CONTACT_KEY).maybeSingle()
      .then(({ data }) => { if (data) setContact({ ...emptyContact, ...(data.setting_value as Partial<Contact>) }) })
  }, [])
  return contact
}
