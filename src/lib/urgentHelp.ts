import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export const URGENT_KEY = 'urgent.help'
export const emptyUrgent = { intro: '', lines: '', afterHours: '', reviewed: '' }
export type Urgent = typeof emptyUrgent
export type HelpLine = { name: string; number: string; hours: string; note: string }

// One line per service, written as: Name | Number | Hours | Note (hours and note optional).
export function parseLines(text: string): HelpLine[] {
  return text.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const [name = '', number = '', hours = '', ...note] = l.split('|').map(p => p.trim())
    return { name, number, hours, note: note.join(' | ') }
  }).filter(l => l.name)
}

export function useUrgent() {
  const [urgent, setUrgent] = useState<Urgent>(emptyUrgent)
  useEffect(() => {
    void supabase?.from('site_settings').select('setting_value').eq('setting_key', URGENT_KEY).maybeSingle()
      .then(({ data }) => { if (data) setUrgent({ ...emptyUrgent, ...(data.setting_value as Partial<Urgent>) }) })
  }, [])
  return urgent
}
