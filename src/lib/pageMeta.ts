/** Gives each page its own browser and search title and description. */
const pages: Record<string, [string, string]> = {
  '/about': ['About us', 'Who Mind Your Mind is and what it sets out to do.'],
  '/knowledge': ['Mental health information', 'Clear, friendly information about mental health and wellbeing.'],
  '/support': ['Support corner', 'Guidance and pathways to mental health support.'],
  '/directory': ['Find professional help', 'Find listed mental health support providers.'],
  '/urgent-help': ['Urgent help', 'Where to turn when you or someone else needs help now.'],
  '/community': ['Community', 'What to expect from the Mind Your Mind community.'],
  '/stories': ['Stories of Hope', 'Experiences shared with care and permission.'],
  '/faith': ['Faith and wellbeing', 'Faith as part of healing and wellbeing.'],
  '/contact': ['Contact us', 'How to reach Mind Your Mind by WhatsApp, phone or email.'],
  '/answers': ['Answers', 'Clear replies to common mental health questions.'],
  '/ask': ['Ask a question', 'Ask Mind Your Mind a question.'],
  '/featured-reads': ['Featured reads', 'Mental health articles to read at your own pace.'],
  '/therapy-types': ['Therapy and treatment types', 'Understand the kinds of therapy and treatment.'],
  '/mental-health-tests': ['Wellbeing reflections', 'Private reflection activities, not a diagnosis.'],
  '/privacy': ['Privacy', 'What we collect, why, and your choices.'],
  '/safety': ['Safety and guidelines', 'How we keep this space respectful and safe.'],
  '/disclaimer': ['Disclaimer', 'What the information on this site can and cannot do.']
}

export function setPageMeta(path: string) {
  const section = '/' + (path.split('/')[1] ?? '')
  const page = pages[section]
  if (!page) return
  const apply = (title: string) => {
    const full = title + ' | Mind Your Mind'
    if (document.title !== full) document.title = full
  }
  document.querySelector('meta[name="description"]')?.setAttribute('content', page[1])
  apply(page[0])
  // An article page takes its title from the article heading once it has loaded.
  if (path === section) return
  new MutationObserver(() => {
    const heading = document.querySelector('h1')?.textContent?.trim()
    if (heading) apply(heading)
  }).observe(document.body, { childList: true, subtree: true })
}
