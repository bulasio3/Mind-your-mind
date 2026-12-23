/** Gives each page its own browser and search title and description. */
const pages: Record<string, [string, string]> = {
  '/about': ['About us', 'Learn who Mind Your Mind is, what we stand for and how we support healing, growth and restoration.'],
  '/knowledge': ['Mental health information', 'Clear, friendly information about mental health and wellbeing, to help you understand what you or someone else is going through.'],
  '/support': ['Support corner', 'Guidance, practical tools and pathways to professional mental health support.'],
  '/directory': ['Find professional help', 'Find listed mental health support providers and how to contact them.'],
  '/urgent-help': ['Urgent help', 'Where to turn when you or someone else needs help now.'],
  '/community': ['Community', 'What to expect from the Mind Your Mind community.'],
  '/stories': ['Stories of Hope', 'Stories of hope from people’s experiences, shared with care and permission.'],
  '/faith': ['Faith and wellbeing', 'Faith as part of healing and wellbeing.'],
  '/contact': ['Contact us', 'Talk to someone at Mind Your Mind by WhatsApp, phone or email.'],
  '/answers': ['Answers', 'Clear answers to common questions about mental health.'],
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
  const url = 'https://mindyomind.com' + (path.replace(/\/+$/, '') || '/')
  const link = document.querySelector('link[rel="canonical"]') ?? document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'canonical' }))
  link.setAttribute('href', url)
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
