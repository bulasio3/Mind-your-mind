import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { COUNSELLOR_KEY, emptyNote, type Note } from '../lib/counsellor'
import SitePhoto from './SitePhoto'
import HomepageCollections from './HomepageCollections'

const CounsellorFloat = lazy(() => import('./CounsellorFloat'))

type Article = { slug: string; title: string; excerpt: string; category: string }

/** The counsellor's comment in a circle layout, then the newest articles. Each hides until it has content. */
export default function CounsellorNote() {
  const [note, setNote] = useState<Note>(emptyNote)
  const [articles, setArticles] = useState<Article[]>([])
  useEffect(() => {
    if (!supabase) return
    void supabase.from('site_settings').select('setting_value').eq('setting_key', COUNSELLOR_KEY).maybeSingle()
      .then(({ data }) => { if (data) setNote({ ...emptyNote, ...(data.setting_value as Partial<Note>) }) })
    void supabase.from('homepage_resources').select('slug,title,excerpt,category').eq('resource_type', 'read').eq('status', 'published').order('published_at', { ascending: false }).limit(3)
      .then(({ data }) => setArticles((data ?? []) as Article[]))
  }, [])
  return <>
    {articles.length > 0 && <section className="latest section-wrap">
      <h2>Wellness feed</h2>
      <HomepageCollections />
      <div className="latest-grid">{articles.map(a => <a href={'/featured-reads/' + a.slug} key={a.slug}><small>{a.category}</small><strong>{a.title}</strong><p>{a.excerpt}</p><span>Read more <ArrowRight size={16} /></span></a>)}</div>
    </section>}
    {articles.length === 0 && <HomepageCollections />}
    {note.name && note.comment && <Suspense fallback={null}><CounsellorFloat note={note} /></Suspense>}
    {note.name && note.comment && <section className="counsellor section-wrap">
      <div className="counsellor-photo"><SitePhoto slot="home.counsellor" alt={note.name} /></div>
      <figure><blockquote>{note.comment}</blockquote>
        <figcaption><strong>{note.name}</strong>{note.role && <span>{note.role}</span>}</figcaption>
        {note.link && <a href={note.link}>Read the full article <ArrowRight size={16} /></a>}
      </figure>
    </section>}

  </>
}
