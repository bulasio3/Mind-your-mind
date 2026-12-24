import { useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import type { Note } from '../lib/counsellor'
import SitePhoto from './SitePhoto'

/** Desktop only: the counsellor floats at the left of the page. */
export default function CounsellorFloat({ note }: { note: Note }) {
  const [open, setOpen] = useState(true)
  const ready = note.link && !/coming soon/i.test(note.comment)
  return <aside className={'counsellor-float' + (open ? ' open' : '')} aria-label={'Counsellor ' + note.name}>
    <button type="button" className="float-photo" aria-label={(open ? 'Hide ' : 'Show ') + note.name} aria-expanded={open} onClick={() => setOpen(!open)}>
      <SitePhoto slot="home.counsellor" alt="" />
    </button>
    {open && <div className="float-body">
      <button type="button" className="float-close" aria-label="Close" onClick={() => setOpen(false)}><X size={18} /></button>
      <strong>{note.name}</strong>{note.role && <span>{note.role}</span>}
      {ready ? <a href={note.link}>Read her article <ArrowRight size={15} /></a> : <p>{note.comment}</p>}
    </div>}
  </aside>
}
