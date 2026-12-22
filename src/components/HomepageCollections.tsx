const links = [['Therapy types', '/therapy-types'], ['Answers', '/answers'], ['Featured reads', '/featured-reads'], ['Wellbeing reflections', '/mental-health-tests']]

export default function HomepageCollections() {
  return <nav className="explore-row section-wrap" id="explore" aria-label="Browse our library">
    <strong>Browse</strong>{links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
  </nav>
}
