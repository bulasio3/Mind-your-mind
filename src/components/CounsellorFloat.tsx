import { useEffect, useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import '@astryxdesign/core/astryx.css'
import { Card } from '@astryxdesign/core/Card'
import { Badge } from '@astryxdesign/core/Badge'
import { Button } from '@astryxdesign/core/Button'
import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import type { Note } from '../lib/counsellor'
import SitePhoto from './SitePhoto'

/** Desktop only: a counsellor profile card at the left of the page. */
export default function CounsellorFloat({ note }: { note: Note }) {
  // Full card at the top of the page, small photo once the visitor scrolls. A click overrides it.
  const [scrolled, setScrolled] = useState(() => window.scrollY > 160)
  const [choice, setChoice] = useState<boolean | null>(null)
  const open = choice ?? !scrolled
  const setOpen = (next: boolean) => setChoice(next)
  useEffect(() => {
    const check = () => { const down = window.scrollY > 160; setScrolled(down); if (!down) setChoice(c => (c === true ? null : c)) }
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])
  const soon = /coming soon/i.test(note.comment)
  return <aside className={open ? 'counsellor-float open' : 'counsellor-float'} aria-label={'Counsellor ' + note.name}>
      {open ? <Card padding={0}>
        <div className="float-cover">
          <SitePhoto slot="home.counsellor" alt={note.name} />
          <button type="button" className="float-close" aria-label="Close" onClick={() => setOpen(false)}><X size={16} /></button>
        </div>
        <div className="float-body">
          <Heading level={3}>{note.name}</Heading>
          {note.role && <Text type="supporting">{note.role}</Text>}
          {soon ? <Badge variant="neutral" label="Article coming soon" /> : <>
            <p>{note.comment}</p>
            {note.link && <Button variant="primary" label="Read article" href={note.link} endContent={<ArrowRight size={15} />} />}
          </>}
        </div>
      </Card> : <button type="button" className="float-mini" aria-label={'Show ' + note.name} onClick={() => setOpen(true)}>
        <SitePhoto slot="home.counsellor" alt="" />
      </button>}
  </aside>
}
