import { ArrowRight, BookOpen, ClipboardCheck, HeartHandshake, MessageCircle } from 'lucide-react'
import SitePhoto from './SitePhoto'

const cards = [
  { icon: HeartHandshake, title: 'Therapy types', text: 'Understand the kinds of therapy and treatment.', href: '/therapy-types' },
  { icon: MessageCircle, title: 'Answers', text: 'Clear replies to common questions.', href: '/answers' },
  { icon: BookOpen, title: 'Featured reads', text: 'Articles to read at your own pace.', href: '/featured-reads', slot: 'home.reads' },
  { icon: ClipboardCheck, title: 'Mental health tests', text: 'Private reflection activities, not a diagnosis.', href: '/mental-health-tests' }
]

export default function HomepageCollections() {
  return <section className="explore section-wrap" id="explore">
    <h2>Explore</h2>
    <div className="explore-grid">{cards.map(({ icon: Icon, title, text, href, slot }) => <a href={href} key={href}>
      {slot && <SitePhoto slot={slot} alt="" optional />}
      <Icon size={28} /><h3>{title}</h3><p>{text}</p><span>Open <ArrowRight size={16} /></span>
    </a>)}</div>
  </section>
}
